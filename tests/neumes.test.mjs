import { expect, test } from 'vitest';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  editions,
  groups,
  mensuration,
  neumesQuestion,
  opening,
  penultimate,
  recta,
  resolution,
  syllables,
} from '../lib/neumes.ts';
import { planListenStep } from '../lib/lesson-listening.ts';

test('The source is the catalogued Met JPEG. The reading preserves the descending third and stacked rising pair', () => {
  const bytes = readFileSync('public/met-96-32-8.jpg');
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(
    '2455699c7497c3639157ca030beba01d0af503a6681e06bb7531cf4d560281b8',
  );
  // First notes relative to C on the third red line, from an independent reading.
  expect(groups.map((g) => g.notes.map((i) => opening[i] - 60))).toEqual([
    [],
    [2],
    [0, -3],
    [-1, 0],
    [2, 4],
  ]);
  const x = [119, 207, 277, 295, 334, 380, 438, 438];
  for (const [i, p] of x.entries()) {
    const box = groups.find((g) =>
      i ? g.notes.includes(i - 1) : !g.notes.length,
    );
    expect(p).toBeGreaterThan(box.x);
    expect(p).toBeLessThan(box.x + box.width);
  }
  const [a, b] = editions.map(planListenStep);
  expect(a.frequencies).toEqual(b.frequencies);
  expect(a.frequencies[2]).toBeCloseTo(220, 9);
  expect(a.pulses.every((v) => v === 1)).toBe(true);
  expect(b.pulses).toEqual([2, 1, 1, 1, 1, 1, 2]);
  expect(b.total - a.total).toBeCloseTo(0.75, 9);
});
test('Two mensurations have six minims and distinct signs, with both boundary cases and unsupported divisions', () => {
  expect(
    [
      [2, 2],
      [3, 2],
      [2, 3],
      [3, 3],
    ].map(([a, b]) => mensuration(a, b)),
  ).toEqual([
    { sign: 'C', count: 4 },
    { sign: '○', count: 6 },
    { sign: 'C·', count: 6 },
    { sign: '⊙', count: 9 },
  ]);
  for (const n of [0, 1, 2.1, 4, NaN]) {
    expect(() => mensuration(n, 3)).toThrow(RangeError);
    expect(() => mensuration(2, n)).toThrow(RangeError);
  }
});
test('Every regular form puts the semitone in the same place. A cadential alteration acts on one part only', () => {
  expect(recta.map((h) => syllables[h.notes.indexOf(60)])).toEqual([
    'ut',
    'fa',
    'sol',
  ]);
  for (const { notes } of recta)
    expect(notes.slice(1).map((n, i) => n - notes[i])).toEqual([2, 2, 1, 2, 2]);
  expect(
    [...penultimate, resolution].map((step) => step.midis[1] - step.midis[0]),
  ).toEqual([8, 9, 12]);
  expect(penultimate[0].midis[0]).toBe(penultimate[1].midis[0]);
});
test('The learner must justify the clef, mensuration, mutation, shared final and evidence for a new sign', () => {
  const questions = Array.from({ length: 20 }, (_, i) => neumesQuestion(i));
  const answer = (i) => questions[i].options[questions[i].answer].label.en;
  expect([1, 6, 11, 16].map(answer)).toEqual(['4', '6', '6', '9']);
  expect([2, 7, 12].map(answer)).toEqual(['ut', 'fa', 'sol']);
  expect(answer(0)).toContain('space');
  expect(answer(3)).toContain('evidence');
  expect(answer(4)).toContain('scribe');
  for (const q of questions)
    for (const lang of ['en', 'ru', 'de']) {
      expect(q.options[1].feedback[lang].length).toBeGreaterThan(15);
      expect(q.hints[0][lang]).not.toBe(q.hints[1][lang]);
    }
  for (const i of [NaN, -1, 1.5])
    expect(() => neumesQuestion(i)).toThrow(RangeError);
});
