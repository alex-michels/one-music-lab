import { test, expect } from 'vitest';
import { envelopeDuration } from '../lib/preview-envelope.ts';
import { planListenStep } from '../lib/lesson-listening.ts';

const envelope = {
  attack: 0.02,
  decay: 0.1,
  sustain: 0.2,
  hold: 0.6,
  release: 0.1,
  amplitudes: [1, 0, 0, 0, 0],
};
const step = {
  label: { en: 'A', ru: 'ля', de: 'A' },
  midis: [57],
  wave: 'sine',
  together: true,
  envelope,
};

test('Five harmonic weights describe a single pitched tone and the caption spans all four linear stages', () => {
  const plan = planListenStep(step);
  expect(plan.frequencies).toEqual([220, 440, 660, 880, 1100]);
  expect(plan.spacing).toBe(0);
  expect(plan.total).toBeCloseTo(0.82);
  expect(plan.duration).toBe(plan.total);
  const max = {
    ...envelope,
    attack: 0.6,
    decay: 0.4,
    sustain: 1,
    release: 0.8,
    amplitudes: [0.1, 0.2, 0.3, 0.3, 0.1],
  };
  expect(envelopeDuration(max)).toBeCloseTo(2.4);
  expect(
    planListenStep({ ...step, envelope: max }).envelope.amplitudes,
  ).toEqual(max.amplitudes);
});
test('Reject incompatible musical instructions before Web Audio starts', () => {
  for (const edit of [
    { midis: [] },
    { midis: [57, 64] },
    { wave: 'triangle' },
    { together: false },
    { voicesPerChord: 4 },
    { pulses: [1] },
  ])
    expect(() => planListenStep({ ...step, ...edit })).toThrow(RangeError);
});
test('Out of bounds times, missing harmonics and weights with a wrong sum do not get silently normalised', () => {
  for (const [key, values] of Object.entries({
    attack: [0.019, 0.601, Infinity],
    decay: [0.099, 0.401],
    sustain: [0.199, 1.001, NaN],
    release: [0.099, 0.801],
    hold: [0.599, 0.601],
    amplitudes: [
      [1, 0, 0, 0],
      [1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0.5, -0.1, 0.2, 0.2, 0.2],
      [0.5, NaN, 0.25, 0.25, 0],
      [0.2, 0.2, 0.2, 0.2, 0.201],
      Array(5),
    ],
  }))
    for (const n of values)
      expect(() => envelopeDuration({ ...envelope, [key]: n })).toThrow(
        RangeError,
      );
});
