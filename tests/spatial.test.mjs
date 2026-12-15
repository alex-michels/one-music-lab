/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { SpatialLab } from '../components/spatial-lab.tsx';
import {
  classSequence,
  renderSpatial,
  shepardComponents,
  spatialListening,
  spatialQuestion,
} from '../lib/spatial.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import spatial from '../lib/content/topics/spatial.ts';
import sources from '../lib/content/spatial-sources.ts';
import {
  lessonSchema,
  conceptSchema,
  sourceSchema,
} from '../lib/content/schema.ts';

const first = (pcm) => pcm.findIndex((x) => x !== 0);
const power = (pcm) => pcm.reduce((sum, x) => sum + x * x, 0);
const bounded = (pcm) =>
  pcm.every((x) => Number.isFinite(x) && Math.abs(x) <= 0.5);
const pan = (position) => ({ kind: 'pan', position, mono: false });
const itd = (delayUs) => ({ kind: 'itd', delayUs, mono: false });
const hrtf = (azimuth) => ({ kind: 'hrtf', azimuth, mono: false });
const echo = (lagMs, lead = 'left') => ({
  kind: 'echo',
  lagMs,
  lead,
  mono: false,
});

test('Pan changes level with equal onset times and constant summed channel power. A later left signal preserves the original samples', () => {
  const centre = renderSpatial(pan(0));
  const loud = renderSpatial(pan(100));
  expect(power(loud.pcm)).toBe(0);
  expect(power(centre.pcm)).toBeCloseTo(power(loud.stereo) / 2, 5);
  for (const position of [-100, -50, 0, 50, 100]) {
    const { pcm, stereo } = renderSpatial(pan(position));
    expect(power(pcm) + power(stereo)).toBeCloseTo(power(loud.stereo), 5);
    if (Math.abs(position) < 100) expect(first(pcm)).toBe(first(stereo));
  }
  for (const offset of [-500, -250, 0, 250, 500]) {
    const { pcm, stereo } = renderSpatial(itd(offset));
    expect(first(pcm) - first(stereo)).toBe((offset * 12) / 1000);
    const a = first(pcm),
      b = first(stereo);
    expect(pcm.slice(a, a + 780)).toEqual(stereo.slice(b, b + 780));
    expect(power(pcm)).toBeCloseTo(power(stereo));
  }
});

test('A later copy changes sides with the lead. The mono fold-down preserves the two starts and loses the left/right distinction', () => {
  const early = renderSpatial(echo(100));
  const reverse = renderSpatial(echo(100, 'right'));
  expect(power(early.pcm.slice(0, 1200))).toBeGreaterThan(
    power(early.stereo.slice(0, 1200)),
  );
  expect(power(early.pcm.slice(1200, 2400))).toBeLessThan(
    power(early.stereo.slice(1200, 2400)),
  );
  expect(first(early.pcm.slice(1200)) + 1200 - first(early.pcm)).toBe(1200);
  expect(early.pcm).toEqual(reverse.stereo);
  expect(early.stereo).toEqual(reverse.pcm);
  for (const example of [
    pan(-50),
    itd(500),
    echo(0),
    echo(2),
    echo(10),
    echo(40),
    echo(100),
  ]) {
    const stereo = renderSpatial(example);
    const mono = renderSpatial({ ...example, mono: true });
    expect(mono.stereo).toBeUndefined();
    expect(
      mono.pcm.every(
        (x, i) => x === Math.fround((stereo.pcm[i] + stereo.stereo[i]) / 2),
      ),
    ).toBe(true);
    expect(bounded(mono.pcm)).toBe(true);
    expect(bounded(stereo.pcm)).toBe(true);
    expect(bounded(stereo.stereo)).toBe(true);
  }
});

test('HRTF supplies mono input and a direction, whereas dry replay never requests a panner, even at zero azimuth', () => {
  for (const angle of [-90, -45, 0, 45, 90]) {
    const input = renderSpatial(hrtf(angle));
    const dry = renderSpatial({ ...hrtf(angle), mono: true });
    expect(input.azimuth).toBe(angle);
    expect(input.stereo).toBeUndefined();
    expect(dry.azimuth).toBeUndefined();
    expect(dry.pcm).toEqual(input.pcm);
    expect(power(input.pcm)).toBeGreaterThan(0);
  }
});

test('Twelve notes retain their duration while pitch spacing and repetition rate change independently', () => {
  for (const wide of [true, false])
    for (const fast of [true, false]) {
      const { pcm, sampleRate } = renderSpatial({ kind: 'scene', wide, fast });
      expect(sampleRate).toBe(12000);
      const slot = fast ? 1440 : 3600;
      expect(pcm).toHaveLength(12 * slot);
      for (let i = 0; i < 12; i++) {
        const tone = pcm.slice(i * slot, (i + 1) * slot);
        let up = 0;
        for (let j = 1; j < 1080; j++)
          if (tone[j] > 0 && tone[j - 1] <= 0) up++;
        const hz = i % 2 === 0 ? 440 : wide ? 880 : 494;
        expect(Math.abs(up - hz * 0.09)).toBeLessThan(1);
        expect(power(tone.slice(1080))).toBe(0);
      }
    }
});

test('A finite Shepard cycle closes sample for sample in either direction. A tritone has two equal paths around the class circle', () => {
  for (let start = 0; start < 12; start++) {
    const parts = shepardComponents(start);
    expect(parts.reduce((sum, p) => sum + p.weight, 0)).toBeCloseTo(1, 12);
    expect(parts.every((p) => p.hz >= 55 && p.hz < 3520 && p.weight >= 0)).toBe(
      true,
    );
    for (let i = 1; i < parts.length; i++)
      expect(parts[i].hz / parts[i - 1].hz).toBeCloseTo(2);
    const pair = classSequence({ kind: 'tritone', start });
    expect((pair[0] + 12 - pair[1]) % 12).toBe(6);
    expect((pair[1] + 12 - pair[0]) % 12).toBe(6);
  }
  for (const direction of [1, -1]) {
    const example = { kind: 'shepard', direction, start: 0 };
    const classes = classSequence(example);
    expect(classes[1]).toBe(direction === 1 ? 1 : 11);
    expect(new Set(classes).size).toBe(12);
    expect(classes.at(-1)).toBe(classes[0]);
    const { pcm } = renderSpatial(example);
    expect(pcm).toHaveLength(53040);
    expect(pcm.slice(0, 4080)).toEqual(pcm.slice(-4080));
    expect(pcm.slice(0, 4080)).not.toEqual(pcm.slice(4080, 8160));
    expect(bounded(pcm)).toBe(true);
  }
});

test('Invalid parameters are rejected instead of producing an unbounded or ambiguous playback request', () => {
  for (const bad of [
    { kind: 'unknown', mono: false },
    { ...pan(50), mono: 0 },
    pan(NaN),
    itd(300),
    hrtf(100),
    echo(-1),
    echo(2, 'both'),
    { kind: 'scene', wide: 1, fast: true },
    { kind: 'scene', wide: false, fast: 1 },
    { kind: 'tritone', start: 12 },
    { kind: 'tritone', start: -1 },
    { kind: 'shepard', start: 1.5, direction: 1 },
    { kind: 'shepard', start: 3, direction: 0 },
  ]) {
    expect(() => renderSpatial(bad)).toThrow(RangeError);
  }
  for (const pc of [-1, 0.5, 12, Infinity])
    expect(() => shepardComponents(pc)).toThrow(RangeError);
  for (const i of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1])
    expect(() => spatialQuestion(i)).toThrow(RangeError);
});

test('The guide and twelve problems assess signal properties and interpretation, with no prescribed personal pitch direction', () => {
  const examples = spatialListening.map(planListenStep);
  expect(examples.map((plan) => plan.total)).toEqual([1.2, 1.2, 4.42, 1.1]);
  for (const { sample } of examples) {
    expect(sample.spatial).toBe(true);
    expect(sample.sampleRate).toBe(12000);
    expect(bounded(sample.pcm)).toBe(true);
    expect(power(sample.pcm)).toBeGreaterThan(0);
  }
  expect(power(examples[0].sample.pcm)).toBeGreaterThan(
    power(examples[0].sample.stereo),
  );
  expect(first(examples[1].sample.pcm) - first(examples[1].sample.stereo)).toBe(
    6,
  );
  const solutions = [
    'Amplitude pan',
    'Loudspeaker crosstalk',
    'Fusion',
    'A full cycle under a fixed envelope',
    'Channel delay',
    'Generic ear filters',
    'Localization dominance',
    'Six steps on both paths',
    'HRTF filtering',
    'Mono fold-down',
    'Stream segregation',
    'Their impressions differ',
  ];
  for (const [i, answer] of solutions.entries()) {
    const q = spatialQuestion(i);
    expect(q.options[q.answer].label.en).toBe(answer);
    expect(spatialQuestion(i + 12)).toEqual(q);
    for (const lang of ['ru', 'de', 'en']) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.options.map((o) => o.feedback[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
    }
  }
  expect(lessonSchema.parse(spatial.lesson).guide.example[2].ru).toContain(
    '+500',
  );
  expect(spatial.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    spatial.topic.conceptIds,
  );
  expect(spatial.topic.conceptIds).toEqual(
    Array.from({ length: 15 }, (_, i) => `concept-${441 + i}`),
  );
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  for (const concept of spatial.concepts)
    expect(ids).toContain(concept.sourceId);
  expect(spatial.exercises[0].sourceIds).toEqual([...ids, 'source-062']);
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(SpatialLab, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  host = root = null;
});
const choose = (field, index, value) =>
  act(async () => {
    const control = field.querySelectorAll('select')[index];
    control.value = String(value);
    control.dispatchEvent(new Event('change', { bubbles: true }));
  });
const click = (field, index) =>
  act(async () => field.querySelectorAll('button')[index].click());

test('Silent learners compare the same levels, delays, scene and spectrum and can omit any personal report', async () => {
  await mount({ lang: 'en' });
  const [channel, scene, illusion] = host.querySelectorAll('fieldset');
  expect(host.querySelector('.listen-button')).toBeNull();
  await choose(channel, 1, 100);
  expect(channel.textContent).toContain('Left · 0 ms · ×0');
  await choose(channel, 0, 1);
  expect(channel.textContent).toContain('Left · 0.5 ms · ×1');
  await choose(channel, 1, -250);
  expect(channel.textContent).toContain('Right · 0.25 ms · ×1');
  await choose(channel, 0, 2);
  await choose(channel, 1, -90);
  expect(channel.querySelector('figcaption').textContent).toContain('−90°');
  await choose(channel, 0, 3);
  await choose(channel, 1, 1);
  await choose(channel, 2, 100);
  expect(channel.textContent).toContain('Left · 100 ms · ×0.9');
  await choose(scene, 0, 1);
  await choose(scene, 1, 0);
  expect(scene.querySelector('figcaption').textContent).toContain(
    '440 ↔ 494 Hz · 6 pairs · 120 ms',
  );
  expect(scene.querySelectorAll('rect')).toHaveLength(12);
  expect(illusion.querySelector('[hidden]')).not.toBeNull();
  await click(illusion, 0);
  const firstSpectrum = illusion.querySelector('figure').textContent;
  await choose(illusion, 3, 12);
  expect(illusion.querySelector('figure').textContent).toBe(firstSpectrum);
  await choose(illusion, 3, 11);
  expect(illusion.querySelector('figure').textContent).not.toBe(firstSpectrum);
  await choose(illusion, 0, 1);
  await click(illusion, 0);
  expect(illusion.textContent).toContain('0 → 11 → 10');
  await choose(illusion, 2, 2);
  await choose(illusion, 0, 2);
  expect(illusion.querySelectorAll('select')[2].value).toBe('0');
  await choose(illusion, 1, 10);
  await click(illusion, 0);
  expect(illusion.textContent).toContain('10 → 4');
  expect(illusion.textContent).toContain('The two paths are equal');
  await mount({ lang: 'de' });
  expect(illusion.textContent).toContain('Wege sind gleich');
  await mount({ lang: 'ru' });
  expect(channel.textContent).toContain('Слева · 100 мс · ×0,9');
  expect(illusion.textContent).toContain('Пути равны');
});

test('A failed HRTF attempt can immediately be replayed as dry mono. Changes cancel sound and never autoplay', async () => {
  const listen = vi
    .fn()
    .mockRejectedValueOnce(new Error('HRTF unsupported'))
    .mockResolvedValue(undefined);
  const stopSound = vi.fn();
  await mount({ lang: 'en', listen, stopSound });
  const [channel, scene, illusion] = host.querySelectorAll('fieldset');
  await choose(channel, 0, 2);
  expect(listen).not.toHaveBeenCalled();
  await click(channel, 0);
  expect(channel.textContent).toContain('could not start');
  expect(listen.mock.calls.at(-1)[0].sample.azimuth).toBe(45);
  await click(channel, 1);
  expect(listen.mock.calls.at(-1)[0].sample.azimuth).toBeUndefined();
  expect(channel.textContent).not.toContain('could not start');
  await choose(channel, 0, 0);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await click(channel, 1);
  expect(listen.mock.calls.at(-1)[0].sample.stereo).toBeUndefined();
  await choose(channel, 1, 50);
  await click(scene, 0);
  await choose(scene, 1, 0);
  await click(illusion, 0);
  await choose(illusion, 1, 2);
  expect(stopSound).toHaveBeenCalledTimes(4);
  expect(listen).toHaveBeenCalledTimes(5);
});
