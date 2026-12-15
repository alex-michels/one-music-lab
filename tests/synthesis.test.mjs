/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { SynthesisLab } from '../components/synthesis-lab.tsx';
import {
  patchPlan,
  reference,
  renderPatch,
  synthesisListening,
  synthesisQuestion,
} from '../lib/synthesis.ts';
import bundle from '../lib/content/topics/synthesis.ts';
import sources from '../lib/content/synthesis-sources.ts';
import {
  conceptSchema,
  sourceSchema,
  lessonSchema,
} from '../lib/content/schema.ts';

function component(signal, hz) {
  let re = 0,
    im = 0;
  for (let i = 0; i < signal.length; i++) {
    const phase = (2 * Math.PI * hz * i) / 12000;
    re += signal[i] * Math.cos(phase);
    im += signal[i] * Math.sin(phase);
  }
  return (2 * Math.hypot(re, im)) / signal.length;
}
const power = (pcm) => pcm.reduce((s, x) => s + x * x, 0);
test('The carrier alone has no first side pair. FM creates both and the upper second order really folds above Nyquist', () => {
  const single = renderPatch(reference.fm).pcm;
  expect(component(single, 440)).toBeCloseTo(0.32, 2);
  expect(component(single, 550)).toBeLessThan(0.002);
  const fm = { ...reference.fm, index: 1 };
  const modulated = renderPatch(fm).pcm;
  expect(component(modulated, 330)).toBeGreaterThan(0.12);
  expect(component(modulated, 550)).toBeGreaterThan(0.12);
  const high = { ...fm, index: 3, modulator: 3200 };
  expect(patchPlan(high)).toMatchObject({ second: 6840, folded: 5160 });
  expect(component(renderPatch(high).pcm, 5160)).toBeGreaterThan(0.13);
  expect(component(modulated, 5160)).toBeLessThan(0.001);
});
test('Linear interpolation approaches a unit sine, wraps at the table boundary, and reads two neighbours per voice', () => {
  const coarse = patchPlan(reference.table);
  const smooth = { ...reference.table, linear: true };
  expect(patchPlan(smooth).error).toBeLessThan(0.05);
  expect(patchPlan(smooth).error).toBeLessThan(coarse.error / 5);
  expect(patchPlan({ ...smooth, size: 128 }).error).toBeLessThan(0.001);
  const wav = renderPatch(smooth).pcm;
  // At sample 81 the oscillator is 97% through its third cycle, between entries 7 and 0.
  expect(wav[81]).toBeCloseTo(0.32 * (0 - Math.SQRT1_2) * 0.24, 6);
  const duet = { ...smooth, voices: 2 };
  expect(patchPlan(duet).reads).toBe(48000);
  const mix = renderPatch(duet).pcm;
  for (const f of [440, 550]) expect(component(mix, f)).toBeGreaterThan(0.14);
  expect(component(mix, 660)).toBeLessThan(0.003);
});
test('Hann grains start and end at zero, fit complete windows and reduce the jump at the join', () => {
  const hard = renderPatch(reference.grain).pcm;
  const soft = renderPatch({ ...reference.grain, hann: true }).pcm;
  expect(Math.abs(hard[2400] - hard[2399])).toBeGreaterThan(0.3);
  expect(Math.abs(soft[2400] - soft[2399])).toBeLessThan(0.00001);
  const dense = { ...reference.grain, hann: true, density: 50 };
  expect(patchPlan(dense)).toMatchObject({
    count: 49,
    width: 480,
    hop: 240,
    overlap: 2,
    contributions: 23520,
  });
  expect(renderPatch(dense).pcm[2400]).toBeCloseTo(
    0.16 * Math.cos(2 * Math.PI * 8.8),
    4,
  );
  expect(patchPlan({ ...dense, length: 10, density: 10 })).toMatchObject({
    count: 10,
    overlap: 1,
  });
});
test('Half-sample averaging predicts the measured pluck and changing the return factor leaves the excitation unchanged', () => {
  const damp = renderPatch(reference.string).pcm;
  const long = { ...reference.string, gain: 0.999 };
  const held = renderPatch(long).pcm;
  expect(held.slice(0, 28)).toEqual(damp.slice(0, 28));
  expect(power(held.slice(6000))).toBeGreaterThan(
    100 * power(damp.slice(6000)),
  );
  const plan = patchPlan(long);
  expect(plan.actual[0]).toBeCloseTo(436.36, 2);
  expect(component(held, 436.36)).toBeGreaterThan(3 * component(held, 440));
  expect(patchPlan({ ...long, target: 220 }).actual[0]).toBeCloseTo(220.18, 2);
  expect(held[100]).toBeCloseTo(((held[73] + held[72]) * 0.999) / 2, 7);
});
test('All lesson examples and worst-case four-voice renders have bounded finite samples with silent ends', () => {
  const full = [
    { ...reference.grain, density: 100 },
    { ...reference.fm, index: 3, modulator: 3200 },
    reference.table,
    { ...reference.string, gain: 0.999, target: 220 },
  ];
  const samples = [
    ...synthesisListening.map((s) => s.synth()),
    ...full.map((p) => renderPatch({ ...p, voices: 4 })),
  ];
  expect(samples).toHaveLength(8);
  for (const { sampleRate, pcm } of samples) {
    expect(sampleRate).toBe(12000);
    expect(pcm).toHaveLength(12000);
    expect(Math.abs(pcm[0]) + Math.abs(pcm.at(-1))).toBe(0);
    expect(pcm.every((x) => Math.abs(x) <= 0.32001)).toBe(true);
    expect(power(pcm)).toBeGreaterThan(0.01);
  }
  for (const bad of [
    { kind: 'x', voices: 1 },
    ...[-1, 0, 1.5, 5, Infinity].map((v) => ({
      ...reference.table,
      voices: v,
    })),
    { ...reference.fm, index: NaN },
    { ...reference.fm, modulator: 0 },
    { ...reference.table, size: 0 },
    { ...reference.table, linear: 1 },
    { ...reference.grain, length: 0 },
    { ...reference.grain, density: 0 },
    { ...reference.grain, hann: 'on' },
    { ...reference.string, target: 12 },
    { ...reference.string, gain: 1 },
  ]) {
    expect(() => renderPatch(bad)).toThrow(RangeError);
  }
});
test('The twelve transfer cases teach different operations with localized feedback and linked evidence', () => {
  for (const bad of [NaN, -1, 1.2, Infinity])
    expect(() => synthesisQuestion(bad)).toThrow(RangeError);
  const expected = [
    '660 Hz',
    'Linear interpolation',
    'Apply a Hann window',
    'Integer delay',
    '330 Hz',
    'Table step',
    'Double the start rate',
    'Feedback gain',
    '5160 Hz',
    'Voice count',
    'Halve grain duration',
    'Initial excitation',
  ];
  const cases = expected.map((label, i) => {
    const q = synthesisQuestion(i);
    expect(q.options[q.answer].label.en).toBe(label);
    expect(synthesisQuestion(i + 12)).toEqual(q);
    for (const lang of ['en', 'ru', 'de']) {
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      expect(new Set(q.options.map((o) => o.feedback[lang])).size).toBe(3);
    }
    return q.prompt.ru;
  });
  expect(new Set(cases).size).toBe(12);
  expect(lessonSchema.parse(bundle.lesson).guide.example[2].de).toContain(
    '48000',
  );
  expect(bundle.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    Array.from({ length: 16 }, (_, i) => 'concept-' + (501 + i)),
  );
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  expect(bundle.exercises[0].sourceIds).toEqual(ids);
  for (const c of bundle.concepts) expect(ids).toContain(c.sourceId);
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(SynthesisLab, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  host = root = null;
});
const choose = (index, value) =>
  act(async () => {
    const control = host.querySelectorAll('select')[index];
    control.value = String(value);
    control.dispatchEvent(new Event('change', { bubbles: true }));
  });
const click = (index) =>
  act(async () => host.querySelectorAll('button')[index].click());
const compare = async (message) => {
  await click(0);
  expect(host.querySelector('output').textContent).toContain(message);
};
test('Silent construction of four patches gives a specific next action at every stage and updates the comparison', async () => {
  await mount({ lang: 'en' });
  expect(host.querySelectorAll('button')).toHaveLength(2);
  expect(host.querySelectorAll('svg')).toHaveLength(4);
  expect(host.querySelectorAll('select')[1].options).toHaveLength(4);
  await compare('Divide');
  await choose(1, 4);
  expect(host.querySelector('output').textContent).toBe('');
  await compare('one voice');
  await choose(1, 1);
  await choose(2, 3200);
  await choose(3, 3);
  await compare('spacing');
  expect(host.textContent).toContain('6840 Hz → 5160 Hz');
  await choose(2, 110);
  await compare('Matched');
  await click(1);
  expect(host.querySelectorAll('select')[3].value).toBe('0');
  await choose(0, 1);
  await compare('Two voices');
  await choose(1, 2);
  await choose(2, 128);
  await compare('memory budget');
  await choose(2, 8);
  await compare('neighbours');
  await choose(3, 1);
  await compare('Matched');
  expect(host.querySelectorAll('figure')[1].textContent).toContain('48000');
  await choose(0, 2);
  await choose(2, 10);
  await compare('duration');
  await choose(2, 40);
  await compare('window');
  await choose(4, 1);
  await compare('halfway');
  await choose(3, 50);
  await compare('49 complete');
  await choose(0, 3);
  await compare('Halve');
  await choose(2, 220);
  await compare('closer to one');
  await choose(3, 0.999);
  await compare('Matched');
  await mount({ lang: 'ru' });
  expect(host.textContent).toContain('Получилось');
  expect(host.textContent).toContain('220,1835 Гц');
  await mount({ lang: 'de' });
  expect(host.textContent).toContain('Geschafft');
  expect(host.textContent).toContain('220,1835 Hz');
});
test('Patch edits cancel playback. Silent edits never play and comparison keeps A fixed', async () => {
  const listen = vi.fn().mockResolvedValue(undefined),
    stopSound = vi.fn();
  await mount({ lang: 'en', listen, stopSound });
  await choose(3, 1);
  expect(listen).not.toHaveBeenCalled();
  await click(2);
  expect(component(listen.mock.calls[0][0].sample.pcm, 550)).toBeLessThan(
    0.002,
  );
  await click(3);
  expect(component(listen.mock.calls[1][0].sample.pcm, 550)).toBeGreaterThan(
    0.12,
  );
  const calls = stopSound.mock.calls.length;
  await choose(2, 330);
  expect(stopSound).toHaveBeenCalledTimes(calls + 1);
  expect(listen).toHaveBeenCalledTimes(2);
});
