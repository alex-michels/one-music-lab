/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { ResonanceLab } from '../components/resonance-lab.tsx';
import {
  brassPair,
  cylinder,
  filterStudy,
  resonanceListening,
  resonanceQuestion,
} from '../lib/resonance.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import resonance from '../lib/content/topics/resonance.ts';
import sources from '../lib/content/resonance-sources.ts';
import {
  conceptSchema,
  lessonSchema,
  sourceSchema,
} from '../lib/content/schema.ts';

test('A 50 cm air column changes its lowest resonance by an octave. Pressure nodes and antinodes exchange places at a closed end', () => {
  const open = cylinder(50, false, 1);
  const closed = cylinder(50, true, 1);
  expect(open.frequencies).toEqual([340, 680, 1020, 1360]);
  expect(closed.frequencies).toEqual([170, 510, 850, 1190]);
  expect(open.nodes).toEqual([0, 2]);
  expect(open.antinodes).toEqual([1]);
  expect(closed.nodes).toEqual([1]);
  expect(closed.antinodes).toEqual([0]);
  expect(closed.pressure[0].amplitude).toBe(1);
  expect(open.pressure[0].amplitude).toBe(0);
  for (const stop of [false, true]) {
    for (let i = 1; i <= 4; i++) {
      const { quarters, nodes, antinodes, pressure, frequencies } = cylinder(
        50,
        stop,
        i,
      );
      expect(pressure.at(-1).amplitude).toBeCloseTo(0);
      for (const node of nodes)
        expect(
          pressure.find((p) => p.x === node / quarters).amplitude,
        ).toBeCloseTo(0);
      for (const peak of antinodes)
        expect(
          pressure.find((p) => p.x === peak / quarters).amplitude,
        ).toBeCloseTo(1);
      // The wavelength inferred from the number of quarter waves gives the shown mode.
      expect(340 / (2 / quarters)).toBeCloseTo(frequencies[i - 1]);
    }
    expect(cylinder(34, stop, 2).frequencies.map((f) => f / 2)).toEqual(
      cylinder(68, stop, 2).frequencies,
    );
    for (const length of [34, 42.5, 50, 68, 85]) {
      const plan = planListenStep(cylinder(length, stop, 4).step);
      expect(plan.frequencies[0]).toBeGreaterThanOrEqual(100);
      expect(plan.frequencies.at(-1)).toBeLessThanOrEqual(2000);
      expect(plan.spacing).toBe(0);
    }
  }
});

test('A stationary linear filter reweights the five existing harmonics and cannot create a line between them', () => {
  const profile = filterStudy(220, 440, 1100);
  expect(profile.gains).toEqual([1, 6, 1, 1, 8]);
  expect(profile.source[1] / profile.source[0]).toBeCloseTo(0.5);
  expect(profile.output[1] / profile.output[0]).toBeCloseTo(3);
  expect(profile.output[4] / profile.output[0]).toBeCloseTo(1.6);
  const moved = filterStudy(220, 660, 1100);
  expect(moved.gains).toEqual([1, 1, 6, 1, 8]);
  const raised = filterStudy(440, 660, 1100);
  expect(raised.gains).toEqual([1, 1, 1, 1, 1]);
  expect(raised.frequencies).not.toContain(660);
  expect(raised.frequencies).not.toContain(1100);
  for (const f of [220, 440])
    for (const a of [440, 660])
      for (const b of [1100, 1320, 1760]) {
        const data = filterStudy(f, a, b);
        const [before, after] = data.steps.map(planListenStep);
        expect(after.frequencies).toEqual(before.frequencies);
        expect(after.frequencies).toEqual([f, 2 * f, 3 * f, 4 * f, 5 * f]);
        expect(before.envelope.amplitudes).toEqual(data.source);
        expect(after.envelope.amplitudes).toEqual(data.output);
        expect(
          after.envelope.amplitudes.reduce((u, v) => u + v, 0),
        ).toBeCloseTo(1);
        expect(after.total).toBeCloseTo(1.3);
        expect(data.curve.find((node) => node.f === b).gain).toBe(8);
      }
});

test('Neighbouring ideal brass notes stay the same distance apart in Hz but move closer in cents', () => {
  expect(brassPair(110, 2).cents).toBeCloseTo(701.955);
  expect(brassPair(110, 4).cents).toBeCloseTo(386.314);
  for (const base of [110, 165, 220]) {
    let interval = Infinity;
    for (let n = 2; n <= 8; n++) {
      const { cents, step } = brassPair(base, n);
      const [lower, upper] = planListenStep(step).frequencies;
      expect(upper - lower).toBe(base);
      expect(cents).toBeLessThan(interval);
      expect(upper).toBeLessThanOrEqual(1980);
      interval = cents;
    }
  }
});

test('Impossible dimensions, unsupported filters, invalid or fractional mode numbers are rejected before sound', () => {
  for (const bad of [0, NaN, Infinity, -1]) {
    expect(() => cylinder(bad, true, 1)).toThrow(RangeError);
    expect(() => filterStudy(bad, 440, 1100)).toThrow(RangeError);
    expect(() => filterStudy(220, bad, 1100)).toThrow(RangeError);
    expect(() => filterStudy(220, 440, bad)).toThrow(RangeError);
    expect(() => brassPair(bad, 2)).toThrow(RangeError);
  }
  for (const bad of [0, 1.3, 5])
    expect(() => cylinder(50, false, bad)).toThrow(RangeError);
  for (const bad of [1, 2.4, 9])
    expect(() => brassPair(220, bad)).toThrow(RangeError);
  for (const bad of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1])
    expect(() => resonanceQuestion(bad)).toThrow(RangeError);
});

test('The guide, listening pairs and worked responses agree across four lengths and three languages', () => {
  const [open, closed, source, shaped] = resonanceListening.map(planListenStep);
  expect(open.frequencies[1]).toBe(680);
  expect(closed.frequencies[1]).toBe(510);
  expect(source.frequencies).toEqual(shaped.frequencies);
  expect(shaped.envelope.amplitudes[1]).toBe(
    Math.max(...shaped.envelope.amplitudes),
  );
  const answers = [
    '680 Hz',
    '510 Hz',
    'Emphasize a band near 440 Hz',
    '1000 Hz',
    '750 Hz',
    'No line at 1100 Hz',
    '500 Hz',
    '375 Hz',
    'It narrows',
    '400 Hz',
    '300 Hz',
    'The ideal series is an approximation',
  ];
  const { guide } = lessonSchema.parse(resonance.lesson);
  for (const [i, answer] of answers.entries()) {
    const q = resonanceQuestion(i);
    expect(q.options[q.answer].label.en).toBe(answer);
    expect(resonanceQuestion(i + 12)).toEqual(q);
    for (const lang of ['en', 'ru', 'de']) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.options.map((o) => o.feedback[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      expect(guide.example[2][lang]).toContain('3 × 170 = 510');
    }
  }
  expect(resonance.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    resonance.topic.conceptIds,
  );
  expect(resonance.topic.conceptIds).toEqual(
    Array.from({ length: 16 }, (_, i) => `concept-${381 + i}`),
  );
  const cited = sources.map((s) => sourceSchema.parse(s).id);
  expect(resonance.exercises[0].sourceIds).toEqual(cited);
  for (const c of resonance.concepts) expect(cited).toContain(c.sourceId);
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(ResonanceLab, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  root = host = null;
});
const select = (field, i, value) =>
  act(async () => {
    const control = field.querySelectorAll('select')[i];
    control.value = String(value);
    control.dispatchEvent(new Event('change', { bubbles: true }));
  });
const play = (field, i) =>
  act(async () => field.querySelectorAll('button')[i].click());

test('Every experiment can be completed silently. Numeric alternatives follow the selected diagram, source and pair', async () => {
  await mount({ lang: 'en' });
  const [pipes, voice, brass] = host.querySelectorAll('fieldset');
  expect(host.querySelector('button')).toBeNull();
  expect(pipes.querySelector('figure').textContent).toContain(
    'Nodes · 0 · 50 cm',
  );
  await select(pipes, 1, 1);
  await select(pipes, 2, 2);
  expect(pipes.querySelector('output').textContent).toContain(
    '3 × 170 = 510 Hz',
  );
  expect(pipes.querySelector('figure').textContent).toContain(
    'Nodes · 16.67 · 50 cm',
  );
  await select(pipes, 0, 42.5);
  expect(pipes.querySelector('output').textContent).toContain(
    '3 × 200 = 600 Hz',
  );
  expect(voice.querySelector('output').textContent).toContain(
    'component 440 Hz',
  );
  await select(voice, 1, 660);
  expect(voice.querySelector('output').textContent).toContain(
    'component 660 Hz',
  );
  await select(voice, 0, 440);
  expect(voice.querySelector('output').textContent).toContain(
    'component 440 Hz',
  );
  await select(voice, 2, 1320);
  expect(voice.querySelector('output').textContent).toContain(
    'component 1320 Hz',
  );
  expect(voice.querySelectorAll('tbody tr')[2].textContent).toContain('×8');
  expect(brass.querySelector('output').textContent).toContain('701.96 cents');
  await select(brass, 0, 220);
  await select(brass, 1, 4);
  expect(brass.querySelector('output').textContent).toContain(
    '1100 − 880 = 220 Hz',
  );
  await mount({ lang: 'ru' });
  expect(brass.querySelector('output').textContent).toContain('386,31 цента');
  expect(pipes.querySelector('figure').textContent).toContain('42,5 см');
  await mount({ lang: 'de' });
  expect(voice.querySelector('output').textContent).toContain('Abstand 440 Hz');
  expect(brass.querySelector('output').textContent).toContain('386,31 Cent');
});

test('Sound starts on command, a diagram-only change keeps the same spectrum, and changed sounds cancel playback', async () => {
  const listen = vi.fn().mockResolvedValue(undefined);
  const stopSound = vi.fn();
  await mount({ lang: 'en', listen, stopSound });
  const [pipes, voice, brass] = host.querySelectorAll('fieldset');
  expect(listen).not.toHaveBeenCalled();
  await play(pipes, 0);
  expect(listen.mock.calls.at(-1)[0].frequencies).toEqual([
    340, 680, 1020, 1360,
  ]);
  await select(pipes, 2, 4);
  expect(stopSound).not.toHaveBeenCalled();
  await select(pipes, 1, 1);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await play(voice, 1);
  expect(listen.mock.calls.at(-1)[0].envelope.amplitudes).toEqual(
    filterStudy(220, 440, 1100).output,
  );
  await select(voice, 2, 1320);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await play(brass, 0);
  expect(listen.mock.calls.at(-1)[0].frequencies).toEqual([220, 330]);
  await select(brass, 1, 8);
  expect(stopSound).toHaveBeenCalledTimes(3);
  expect(listen).toHaveBeenCalledTimes(3);
});
