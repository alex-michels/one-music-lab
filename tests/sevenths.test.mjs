import { test, expect } from 'vitest';
import {
  bases,
  recipes,
  bassNames,
  buildSeventh,
  chordSounds,
  cutStudy,
  lineNames,
  resolutionStep,
  seventhsListening,
  seventhsQuestion,
} from '../lib/sevenths.ts';

test('All twelve models sound in ascending order. Every inversion of the six seventh chords preserves spelling, register of the bass and pitch classes.', () => {
  expect(bases).toEqual(['C', 'D', 'F', 'G', 'A']);
  const thirds = [
    [4, 3, 3],
    [4, 3, 4],
    [3, 4, 3],
    [3, 3, 4],
    [3, 3, 3],
    [3, 4, 4],
  ];
  const stacks = [
    'C – E – G – B♭',
    'C – E – G – B',
    'C – E♭ – G – B♭',
    'C – E♭ – G♭ – B♭',
    'C – E♭ – G♭ – B𝄫',
    'C – E♭ – G – B',
    'C – E – G – B♭ – D',
    'C – E♭ – G – B♭ – D – F',
    'C – E – G – B♭ – D – F – A',
    'C – E – G – D',
    'C – F – G – B♭',
    'C – E – G – A',
  ];
  expect(recipes).toHaveLength(stacks.length);
  let count = 0;
  for (const root of bases)
    for (const [shape, reference] of stacks.entries()) {
      const full = buildSeventh(root, shape, 0).stacked.map((m) => m.pitch);
      if (root === 'C') expect(lineNames(full, 'en')).toBe(reference);
      if (shape < 6)
        expect(full.slice(1).map((p, i) => p.midi - full[i].midi)).toEqual(
          thirds[shape],
        );
      for (let bass = 0; bass < (shape < 6 ? 4 : 1); bass++) {
        const played = buildSeventh(root, shape, bass).sounding.map(
          (m) => m.pitch,
        );
        expect(played[0]).toEqual(full[bass]);
        expect(played.every((p, i) => !i || played[i - 1].midi < p.midi)).toBe(
          true,
        );
        const names = (ps) =>
          ps.map((p) => [p.letter, p.accidental, p.midi % 12]).sort();
        expect(names(played)).toEqual(names(full));
        const [broken, block] = chordSounds(played);
        expect(broken.midis).toEqual(block.midis);
        expect(block.together).toBe(true);
        expect(block.midis).toEqual(played.map((p) => p.midi));
        count++;
      }
    }
  expect(count).toBe(150);
  const d = buildSeventh('C', 4, 3);
  expect(d.symbol).toBe('C°7/B𝄫');
  expect(
    lineNames(
      d.sounding.map((c) => c.pitch),
      'ru',
    ),
  ).toBe('си-дубль-бемоль – до – ми-бемоль – соль-бемоль');
  expect(
    lineNames(
      d.sounding.map((c) => c.pitch),
      'de',
    ),
  ).toBe('Heses – C – Es – Ges');
});
test('An omitted note can change the label or the available voices. A wrong omission is restored before a surplus note is muted.', () => {
  expect(cutStudy('C', 0, [7]).kept.map((p) => p.midi)).toEqual([
    48, 52, 55, 62,
  ]);
  expect(cutStudy('G', 1, [11]).kept.map((p) => p.midi)).toEqual([
    55, 59, 62, 65, 69, 76,
  ]);
  expect(cutStudy('C', 2, [9, 5])).toMatchObject({ correct: true });
  expect(cutStudy('D', 3, [5]).kept.map((p) => p.midi)).toEqual([50, 54, 60]);
  expect(cutStudy('C', 0, [3]).feedback.ru).toMatch(/Верните ми/);
  expect(cutStudy('C', 0, []).feedback.ru).toContain('си-бемоль');
  expect(cutStudy('G', 0, [5, 7]).correct).toBe(false);
  expect(cutStudy('G', 0, [7]).feedback.de).toContain('None');
  const [resolution, ninth, added, ambiguous] = seventhsListening;
  expect(resolution.midis.slice(0, 4)).toEqual([43, 53, 59, 62]);
  expect(resolutionStep.midis.slice(4)).toEqual([48, 52, 60, 60]);
  expect(ninth.midis.filter((n) => !added.midis.includes(n))).toEqual([58]);
  expect(ambiguous.midis).toEqual([48, 52, 55, 57]);
  const inverted = buildSeventh('A', 2, 1).sounding;
  expect(inverted.map((n) => n.pitch.midi % 12)).toEqual(
    ambiguous.midis.map((n) => n % 12),
  );
});
test('Bass and chord identity are separate questions. Each answer has a matching explanation across roots.', () => {
  const answer = (i, lang) => {
    const q = seventhsQuestion(i);
    return q.options[q.answer].label[lang];
  };
  expect(answer(0, 'ru')).toContain('Малый мажорный');
  expect(answer(5, 'en')).toBe('Minor-major seventh');
  expect(answer(7, 'de')).toBe('Mollundezimakkord');
  expect(answer(9, 'ru')).toContain('добавленной ноной');
  for (let i = 12; i < 20; i++)
    expect(answer(i, 'ru')).toBe(bassNames[(i - 12) % 4].ru);
  expect([20, 21, 22, 23].map((i) => answer(i, 'ru'))).toEqual([
    'си-бемоль',
    'соль',
    'ми',
    'ля',
  ]);
  const prompts = new Set();
  for (let i = 0; i < 120; i++) {
    const q = seventhsQuestion(i);
    prompts.add(q.prompt.ru);
    expect(q.prompt.ru).not.toMatch(/undefined|\[\[/);
    for (const lang of ['ru', 'en', 'de']) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(
        q.options.length,
      );
      for (const option of q.options)
        expect(option.feedback[lang].length).toBeGreaterThan(24);
    }
  }
  expect(prompts.size).toBe(104);
});
test('Invalid inputs cannot produce unlabelled notes, impossible basses or duplicate omissions', () => {
  for (const args of [
    ['B', 0, 0],
    ['C', 2.2, 0],
    ['G', -1, 0],
    ['C', 12, 0],
    ['C', 0, 1.5],
    ['C', 0, -1],
    ['C', 0, 4],
    ['C', 6, 1],
  ])
    expect(() => buildSeventh(...args)).toThrow(RangeError);
  for (const task of [-1, 2.1, 4])
    expect(() => cutStudy('C', task, [])).toThrow(RangeError);
  for (const invalid of [[1], [7, 7], [13], [NaN]])
    expect(() => cutStudy('C', 0, invalid)).toThrow(RangeError);
  for (const i of [NaN, -1, 0.5, Number.MAX_SAFE_INTEGER + 1])
    expect(() => seventhsQuestion(i)).toThrow(RangeError);
});
