import { expect, test } from 'vitest';
import {
  compareEffects,
  effectControls,
  bypass,
  effectsQuestion,
  effectSteps,
  recipes,
} from '../lib/effects.ts';
import { planListenStep } from '../lib/lesson-listening.ts';

const signal = (change) =>
  compareEffects({ ...bypass, ...change }).wet.sample.pcm;
const energy = (clip) =>
  Math.sqrt(clip.reduce((s, x) => s + x * x, 0) / clip.length);
const magnitude = (signal, hz) => {
  let real = 0,
    imag = 0;
  signal.forEach((v, i) => {
    const phase = (i * hz * Math.PI) / 6000;
    real += v * Math.cos(phase);
    imag += v * Math.sin(phase);
  });
  return Math.hypot(real, imag);
};
const bandRatio = (x) => magnitude(x, 1320) / magnitude(x, 220);
const bites = (x) =>
  energy(x.subarray(4200, 5400)) / energy(x.subarray(600, 1800));

test('The full rack fits at every setting including stacked echoes, uses a common RMS and leaves headroom', () => {
  let count = 0,
    worst = 0;
  const { eq, ratio, delay, tail } = effectControls;
  for (const a of eq)
    for (const b of ratio)
      for (const c of delay)
        for (const d of tail) {
          const y = signal({ eq: a, ratio: b, delay: c, tail: d });
          count++;
          expect(y.length).toBe(16800);
          expect(energy(y)).toBeCloseTo(0.036, 7);
          worst = Math.max(worst, ...y.map(Math.abs));
          expect(y.at(-1)).toBe(0);
        }
  expect(worst).toBeLessThan(0.7);
  expect(count).toBe(81);
});

test('EQ changes the sixth partial relative to the fundamental while compression changes the contrast between the two sustained notes', () => {
  const dry = signal({});
  expect(bites(dry)).toBeCloseTo(4, 5);
  for (const eq of [-9, 9]) {
    const gain = 20 * Math.log10(bandRatio(signal({ eq })) / bandRatio(dry));
    expect(gain).toBeCloseTo(eq, 0);
  }
  expect(bites(signal({ ratio: 2 }))).toBeLessThan(3);
  expect(bites(signal({ ratio: 4 }))).toBeLessThan(bites(signal({ ratio: 2 })));
  expect(bites(signal({ ratio: 4 }))).toBeGreaterThan(1);
});

test('One 200 ms delay repeats at half amplitude and a longer tail contributes reflections after the short room falls silent', () => {
  const y = signal({ delay: 200 });
  expect(energy(y.subarray(2160, 2400))).toEqual(0);
  for (let i = 12; i < 1200; i += 63)
    expect(y[i + 2400]).toBeCloseTo(0.5 * y[i], 7);
  expect(energy(y.subarray(8160))).toBe(0);
  expect(energy(signal({ tail: 300 }).subarray(10000))).toBe(0);
  expect(energy(signal({ tail: 600 }).subarray(10000))).toBeGreaterThan(0);
});

test('Bypass preserves every sample. Playback takes a snapshot, restarts cleanly and rejects malformed settings', () => {
  const settings = { ...bypass };
  const steps = effectSteps(settings);
  settings.delay = 100;
  const [a, b] = steps.map(planListenStep);
  expect(a.sample.pcm).toEqual(b.sample.pcm);
  expect(b.total).toBe(1.4);
  a.sample.pcm.fill(0);
  expect(energy(planListenStep(steps[0]).sample.pcm)).toBeCloseTo(0.036, 7);
  for (const bad of [
    { delay: Infinity },
    { ratio: 0 },
    { tail: -1 },
    { eq: NaN },
    {},
  ]) {
    expect(() => compareEffects(bad)).toThrow(RangeError);
  }
  for (const r of recipes)
    expect(compareEffects(r.target).wet.peaks.length).toBe(70);
});
test('Transfer questions distinguish output excess, sample duration, spectral filtering, reverberation and RMS', () => {
  for (const bad of [-1, 0.5, NaN])
    expect(() => effectsQuestion(bad)).toThrow(RangeError);
  const answers = Array.from({ length: 8 }, (_, i) => effectsQuestion(i));
  expect(answers.map((q) => q.options[q.answer].label.en)).toEqual([
    '3 dB',
    '100 ms',
    'EQ at −9 dB',
    'Mean square of the samples',
    '6 dB',
    '200 ms',
    'Reverb',
    'Mean square of the samples',
  ]);
  expect(effectsQuestion(8)).toEqual(answers[0]);
  for (const q of answers)
    for (const lang of ['en', 'ru', 'de']) {
      expect(q.options[1].feedback[lang].length).toBeGreaterThan(18);
      expect(q.hints[0][lang]).not.toBe(q.hints[1][lang]);
    }
});
