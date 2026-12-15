/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { TimbreWorkshop } from '../components/timbre-workshop.tsx';
import {
  applications,
  comparisons,
  digitalLevel,
  pressureModel,
  referenceTone,
  toneShape,
  toneStep,
} from '../lib/timbre-workshop.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import timbre from '../lib/content/topics/timbre.ts';
import sources from '../lib/content/timbre-sources.ts';
import {
  conceptSchema,
  sourceSchema,
  lessonSchema,
} from '../lib/content/schema.ts';

test('A normalized harmonic mix is invariant under scaling. The audible plan ends at the final point of the linear ADSR diagram', () => {
  const tone = { ...referenceTone, weights: [8, 0, 4, 0, 2] };
  const { points, envelope } = toneShape(tone);
  expect(toneShape({ ...tone, weights: [4, 0, 2, 0, 1] }).envelope).toEqual(
    envelope,
  );
  expect(envelope.amplitudes).toEqual([4 / 7, 0, 2 / 7, 0, 1 / 7]);
  expect(points.map(([time]) => Math.round(time * 1000))).toEqual([
    0, 100, 300, 900, 1300,
  ]);
  expect(points.map(([, amp]) => amp)).toEqual([0, 1, 0.5, 0.5, 0]);
  const plan = planListenStep(toneStep(comparisons[0].label, tone));
  expect(plan.frequencies).toEqual([220, 440, 660, 880, 1100]);
  expect(plan.envelope).toEqual(envelope);
  expect(plan.spacing).toBe(0);
  expect(plan.total).toBe(points.at(-1)[0]);
  const ends = toneShape({
    weights: [1, 10, 10, 10, 10],
    attack: 0.6,
    decay: 0.4,
    sustain: 1,
    release: 0.8,
  }).points;
  expect(ends[4][0]).toBeCloseTo(2.4);
  expect(ends.slice(1, 4).map(([, amp]) => amp)).toEqual([1, 1, 1]);
  for (const [index, { tone: example }] of comparisons.entries()) {
    const changed = Object.keys(referenceTone).filter(
      (key) => example[key] !== referenceTone[key],
    );
    expect(changed).toEqual([
      ['weights', 'attack', 'decay', 'sustain', 'release'][index],
    ]);
  }
});

test('The fundamental cannot vanish and fractional, negative, missing or excessive weights never reach the player', () => {
  for (const weights of [
    [10],
    [0, 2, 0, 4, 5],
    [1, -1, 2, 3, 4],
    [1, 1, 1, 11, 0],
    [1, 1, 0.5, 1, 0],
    [1, 1, NaN, 1, 0],
    Array(5),
  ]) {
    expect(() => toneShape({ ...referenceTone, weights })).toThrow(RangeError);
  }
  expect(() => toneShape({ ...referenceTone, attack: 0 })).toThrow(RangeError);
});

test('The dB change depends on gain, the dBFS peak also depends on the input. Silence is never digital full scale', () => {
  expect(digitalLevel(1, 1)).toEqual({ output: 1, dbfs: 0, change: 0 });
  expect(digitalLevel(0.5, 0.5).change).toBeCloseTo(-6.02);
  expect(digitalLevel(0.5, 0.5).dbfs).toBeCloseTo(-12.04);
  expect(digitalLevel(0.1, 1).dbfs).toBe(-20);
  expect(digitalLevel(0, 1)).toEqual({ output: 0, dbfs: -Infinity, change: 0 });
  expect(digitalLevel(1, 0)).toEqual({
    output: 0,
    dbfs: -Infinity,
    change: -Infinity,
  });
  for (const n of [NaN, Infinity, -0.01, 1.01]) {
    expect(() => digitalLevel(n, 1)).toThrow(RangeError);
    expect(() => digitalLevel(1, n)).toThrow(RangeError);
  }
});

test('Only the far-field model predicts a quarter of the intensity and half the pressure at double distance', () => {
  expect(pressureModel(0.02, 1, 'free').spl).toBeCloseTo(60);
  expect(pressureModel(0.002, 1, 'free').spl).toBeCloseTo(40);
  const doubled = pressureModel(0.02, 2, 'free');
  expect(doubled.pressure).toBeCloseTo(0.01);
  expect(doubled.intensityRatio).toBe(0.25);
  expect(doubled.spl).toBeCloseTo(53.98);
  expect(doubled.change).toBeCloseTo(-6.02);
  expect(pressureModel(0.002, 8, 'free').change).toBeCloseTo(-18.06);
  for (const scene of ['room', 'near', 'headphones'])
    expect(pressureModel(0.02, 2, scene)).toBeNull();
  for (const [p, r] of [
    [0, 1],
    [0.02, 0],
    [NaN, 8],
    [0.002, Infinity],
  ])
    expect(() => pressureModel(p, r, 'free')).toThrow(RangeError);
});

test('The legacy lab stays at 440 Hz, with hearing guidance, spectral, acoustic and musical sources also reachable through the study', () => {
  expect(timbre.experiment.preset).toEqual({ hz: 440, wave: 'triangle' });
  const lesson = lessonSchema.parse(timbre.lesson);
  const study = timbre.exercises.find((item) => item.id === 'study-timbre');
  expect(study.sourceIds).toContain('source-062');
  for (const source of sources)
    expect(study.sourceIds).toContain(sourceSchema.parse(source).id);
  for (const concept of timbre.concepts) {
    expect(timbre.topic.conceptIds).toContain(conceptSchema.parse(concept).id);
    expect(study.sourceIds).toContain(concept.sourceId);
  }
  for (const lang of ['ru', 'de', 'en']) {
    const terms = lesson.paragraphs.map((p) => p[lang]).join(' ');
    for (const word of ['ADSR', 'dBFS', 'SPL', '4πr²'])
      expect(terms).toContain(word);
    for (const item of applications) {
      expect(new Set(item.choices.map((c) => c[lang])).size).toBe(3);
      expect(item.why[lang].length).toBeGreaterThan(30);
    }
  }
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props = {}) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() =>
    root.render(createElement(TimbreWorkshop, { lang: 'en', ...props })),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  host = root = null;
  vi.restoreAllMocks();
});
const fields = () => [...host.querySelectorAll('fieldset')];
const button = (node, name) =>
  [...node.querySelectorAll('button')].find((el) => el.textContent === name);
const click = (node, name) => act(async () => button(node, name).click());
const select = (node, index, value) =>
  act(async () => {
    const el = node.querySelectorAll('select')[index];
    el.value = String(value);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });

test('The silent route exposes the same amplitudes and envelope landmarks. Digital and acoustic controls remain independent', async () => {
  await mount();
  const [mix, models, pair] = fields();
  expect(host.querySelector('.listen-button')).toBeNull();
  expect(pair.querySelectorAll('figure')).toHaveLength(2);
  await mount({ listen: vi.fn() });
  expect(host.querySelector('.listen-button')).toBeNull();
  expect(pair.querySelectorAll('figure')).toHaveLength(2);
  expect(mix.querySelector('figure').textContent).toContain('33.3 %');
  await select(mix, 2, 0);
  expect(mix.querySelector('figure').textContent).toContain('100 %');
  await select(mix, 5, 0.6);
  await select(mix, 6, 0.4);
  await select(mix, 7, 1);
  await select(mix, 8, 0.8);
  expect(mix.textContent).toContain('Plateau 1000 ms (100 %)');
  expect(mix.textContent).toContain('End 2400 ms (0 %)');
  await click(mix, 'Use all five harmonics');
  expect(mix.textContent).toContain('1100 Hz6.7 %');
  await click(mix, 'Reset to pure tone');
  expect(mix.textContent).toContain('End 1300 ms (0 %)');
  const [sample, air] = models.querySelectorAll('output');
  expect(air.textContent).toContain('53.98 dB SPL');
  await select(models, 0, 0.5);
  expect(sample.textContent).toContain('−12.04 dBFS');
  expect(air.textContent).toContain('53.98 dB SPL');
  await select(models, 1, 0);
  expect(sample.textContent).toContain('−∞ dBFS');
  await select(models, 3, 0.002);
  await select(models, 4, 3);
  expect(air.textContent).toContain('1/9');
  expect(air.textContent).toContain('30.46 dB SPL');
  for (const scene of ['room', 'near', 'headphones']) {
    await select(models, 2, scene);
    expect(air.textContent).toContain('does not apply');
    expect(air.textContent).not.toContain('dB SPL');
    expect(models.querySelectorAll('select')).toHaveLength(3);
  }
  await select(models, 2, 'free');
  await mount({ lang: 'ru' });
  expect(air.textContent).toContain('30,46 дБ SPL');
  expect(sample.textContent).toContain('Тишина');
  await mount({ lang: 'de' });
  expect(air.textContent).toContain('30,46 dB SPL');
  expect(mix.textContent).toContain('Loslassen 900 ms');
});

test('A learner can correct a comparison, see every envelope change and transfer the distinction to rooms and scores', async () => {
  await mount();
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const [, , pair, task] = fields();
  expect(button(pair, 'Check').disabled).toBe(true);
  await click(pair, 'Hint');
  expect(pair.textContent).toContain('First check');
  await click(pair, 'Hint');
  await select(pair, 0, 1);
  await click(pair, 'Check');
  expect(pair.textContent).toContain('Try again.');
  expect(button(pair, 'Next').disabled).toBe(true);
  for (const [i, needle] of [
    '660 and 1100',
    '500 ms later',
    '400 ms instead',
    '20%',
    '900 ms',
  ].entries()) {
    await select(pair, 0, i);
    expect(pair.querySelector('output').textContent).toBe('');
    await click(pair, 'Check');
    expect(pair.querySelector('output').textContent).toContain('Correct.');
    expect(pair.querySelector('output').textContent).toContain(needle);
    await click(pair, 'Next');
    expect(document.activeElement).toBe(pair.querySelector('legend'));
    expect(button(pair, 'Check').disabled).toBe(true);
  }
  for (const answer of [
    '1/9',
    'Insufficient data',
    'Insufficient data',
    'Register',
    'Texture',
    'Dynamics',
    'Timbre',
  ]) {
    const index = [...task.querySelectorAll('option')].find(
      (o) => o.textContent === answer,
    ).value;
    await select(task, 0, index);
    await click(task, 'Check');
    expect(task.querySelector('output').textContent).toContain('Correct.');
    await click(task, 'Next');
    expect(document.activeElement).toBe(task.querySelector('p'));
  }
  expect(task.textContent).toContain('1 / 7');
});

test('Only successful scheduled comparisons unlock an ear answer. Editing and changing question cancel prior playbacks', async () => {
  const listen = vi.fn().mockResolvedValue(undefined);
  const stopSound = vi.fn();
  await mount({ listen, stopSound });
  const [mix, , pair] = fields();
  expect(listen).not.toHaveBeenCalled();
  expect(pair.querySelector('figure')).toBeNull();
  expect(pair.querySelector('select')).toBeNull();
  await click(mix, 'My sound');
  expect(listen.mock.calls[0][0].envelope.amplitudes).toEqual([
    2 / 3,
    0,
    1 / 3,
    0,
    0,
  ]);
  await select(mix, 2, 0);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await click(pair, 'Tone A');
  listen.mockRejectedValueOnce(new Error('Audio unavailable'));
  await click(pair, 'Tone B');
  expect(pair.textContent).toContain('could not start');
  expect(pair.querySelector('select')).toBeNull();
  await click(pair, 'Tone B');
  expect(listen.mock.calls.at(-1)[0].envelope.amplitudes).toEqual([
    0.6, 0, 0.3, 0, 0.1,
  ]);
  await select(pair, 0, 0);
  await click(pair, 'Check');
  await click(pair, 'Next');
  expect(stopSound).toHaveBeenCalledTimes(2);
  expect(pair.querySelector('select')).toBeNull();
  let resolve;
  listen.mockImplementationOnce(
    () =>
      new Promise((r) => {
        resolve = r;
      }),
  );
  await click(pair, 'Tone A');
  await click(pair, 'Tone B');
  await act(() => resolve());
  expect(pair.querySelector('select')).toBeNull();
  await click(pair, 'Compare visually');
  expect(stopSound).toHaveBeenCalledTimes(3);
  expect(pair.querySelectorAll('figure')).toHaveLength(2);
  expect(pair.querySelector('select')).not.toBeNull();
  await mount({ listen });
  expect(stopSound).toHaveBeenCalledTimes(3);
  expect(host.querySelector('.listen-button')).toBeNull();
});
