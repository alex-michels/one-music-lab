import { test, expect } from 'vitest';
import {
  copyPhrase,
  copyQuestion,
  copyListening,
  copyRoots,
  compareCopy,
  direction,
} from '../lib/ear-copy.ts';
import { phraseTiming } from '../lib/phrase-timing.ts';
import { planListenStep } from '../lib/lesson-listening.ts';

test('The guide sounds two different tunes that share the same two arrows', () => {
  const [tonic, first, second] = copyListening;
  expect(tonic.midis).toEqual([60]);
  expect(first.midis).toEqual([60, 62, 60]);
  expect(first.pulses).toEqual([1, 1, 2]);
  expect(second.midis).toEqual([60, 64, 62]);
  expect(second.pulses).toEqual([2, 1, 1]);
  for (const { midis, pulses } of [first, second]) {
    expect(midis.slice(1).map((m, i) => direction(midis[i], m))).toEqual([
      2, 0,
    ]);
    expect(phraseTiming(pulses, 3).total).toBeCloseTo(1.46);
  }
  expect(phraseTiming(first.pulses, 3).events.map((e) => e.start)).toEqual([
    0, 0.375, 0.75,
  ]);
  expect(phraseTiming(second.pulses, 3).events.map((e) => e.start)).toEqual([
    0, 0.75, 1.125,
  ]);
  expect(phraseTiming(first.pulses, 3).events.at(-1).duration).toBeCloseTo(
    0.71,
  );
});

test('All 30 one- and two-bar tasks fit their meters and transfer exact degree, spelling, and duration', () => {
  const distinct = new Set();
  for (const key of copyRoots)
    for (let i = 0; i < 10; i++) {
      const { notes, keys, total, model } = copyPhrase(i, key);
      const midis = {
        C: [60, 62, 64, 65, 67],
        G: [55, 57, 59, 60, 62],
        F: [65, 67, 69, 70, 72],
      }[key];
      expect(model.midis).toEqual(notes.map((n) => midis[n.degree - 1]));
      expect(model.pulses.reduce((a, b) => a + b)).toBe(total);
      expect([4, 8]).toContain(total);
      expect(planListenStep(model).total).toBeCloseTo(total * 0.375 - 0.04);
      expect(planListenStep({ ...model, wave: 'sine' }).wave).toBe('sine');
      distinct.add(JSON.stringify([model.midis, model.pulses]));
      expect(copyPhrase(i + 10, key).notes).toEqual(notes);
      expect(compareCopy(notes, structuredClone(notes))).toBeNull();
      if (key === 'F') {
        expect(keys[3].ru).toBe('си-бемоль');
        expect(keys[3].de).toBe('B');
      }
      if (key === 'G') expect(keys[2].de).toBe('H');
    }
  expect(distinct.size).toBe(30);
  const vectors = Array.from({ length: 30 }, (_, i) => copyQuestion(i));
  expect(new Set(vectors.map((v) => v.answer))).toEqual(new Set([0, 1, 2]));
  expect(vectors[0].options[vectors[0].answer].label.ru).toBe('↓ Ниже');
  expect(vectors[6].options[vectors[6].answer].label.en).toBe('→ Same pitch');
  expect(vectors[4].options[vectors[4].answer].label.de).toBe('↑ Höher');
});

test('The first mismatch distinguishes a held note from a reattack, a leap from a step, and an incorrect starting pitch', () => {
  const { notes } = copyPhrase(0, 'C');
  for (const [index, patch, kind] of [
    [0, { degree: 2 }, 'start'],
    [1, { degree: 1 }, 'direction'],
    [1, { degree: 3 }, 'size'],
    [2, { pulses: 1 }, 'length'],
  ]) {
    const answer = structuredClone(notes);
    Object.assign(answer[index], patch);
    expect(compareCopy(notes, answer)).toEqual({ index, kind });
  }
  expect(compareCopy(notes, notes.slice(0, 2))).toEqual({
    index: 2,
    kind: 'missing',
  });
  expect(compareCopy(notes, [...notes, notes[0]])).toEqual({
    index: 3,
    kind: 'extra',
  });
});

test('No empty, malformed, mixed-mode or overlong patterns reach Web Audio', () => {
  const sample = copyListening[1];
  for (const options of [
    { together: true },
    { voicesPerChord: 4 },
    { midis: [] },
    { pulses: [1, 0, 1] },
    { pulses: [1, 3, 1] },
  ])
    expect(() => planListenStep({ ...sample, ...options })).toThrow(RangeError);
  expect(() => phraseTiming([], 0)).toThrow(RangeError);
  expect(() => phraseTiming(Array(9).fill(2), 9)).toThrow(RangeError);
  expect(phraseTiming(Array(8).fill(2), 8).total).toBeCloseTo(5.96);
  for (const index of [-1, 0.5, NaN])
    expect(() => copyPhrase(index, 'C')).toThrow(RangeError);
  expect(() => copyPhrase(1, 'X')).toThrow(RangeError);
});
