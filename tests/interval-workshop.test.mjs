import { expect, test } from 'vitest';
import {
  intervalForms,
  intervalName,
  intervalFeedback,
  intervalQuestion,
  intervalRoots,
  intervalSteps,
  writtenInterval,
} from '../lib/interval-workshop.ts';
import { MAX_LISTEN_SECONDS, planListenStep } from '../lib/lesson-listening.ts';
import { pitchLabel, pitchName } from '../lib/notation.ts';
import content from '../lib/content/topics/intervals.ts';
import sources from '../lib/content/interval-sources.ts';
import {
  conceptSchema,
  lessonSchema,
  sourceSchema,
} from '../lib/content/schema.ts';

const languages = ['en', 'ru', 'de'];
const simple = (id, operation) => writtenInterval('C', 4, id, operation);
const labels = (pair, lang = 'en') =>
  pair.pitches.map((p) => pitchLabel(p, lang));
const position = (pitch) => 7 * pitch.octave + pitch.letter;
const feedback = (question, label) =>
  intervalFeedback(
    question,
    question.options.findIndex((option) => option.label.en === label),
  );

test('A repeated pitch, a third and an octave have different inversions and different extensions', () => {
  expect(labels(simple('P1', 'invert'))).toEqual(['C4', 'C5']);
  expect(labels(simple('P8', 'invert'))).toEqual(['C5', 'C5']);
  expect(labels(simple('P8', 'expand'))).toEqual(['C4', 'C6']);
  expect(labels(simple('M3', 'invert'))).toEqual(['E4', 'C5']);
  expect(labels(simple('M3', 'expand'))).toEqual(['C4', 'E5']);
  expect(intervalName(simple('M3', 'invert')).ru).toBe('Малая секста');
  expect(intervalName(simple('m3', 'expand')).de).toBe('Kleine Dezime');
  expect(intervalName(simple('P5', 'expand')).en).toBe('Perfect twelfth');
});

test('The same keyboard distance preserves the two different letter spans and accidentals in every register', () => {
  for (const [a, b, semitones, first, second] of [
    ['A2', 'm3', 3, 'D♯4', 'E♭4'],
    ['A4', 'd5', 6, 'F♯4', 'G♭4'],
    ['M6', 'd7', 9, 'A4', 'B𝄫4'],
  ]) {
    expect(labels(simple(a))[1]).toBe(first);
    expect(labels(simple(b))[1]).toBe(second);
    for (const root of intervalRoots)
      for (const register of [3, 4]) {
        const x = writtenInterval(root, register, a);
        const y = writtenInterval(root, register, b);
        expect(x.pitches[1].midi).toBe(y.pitches[1].midi);
        expect(x.pitches[1].midi - x.pitches[0].midi).toBe(semitones);
        expect(position(y.pitches[1]) - position(x.pitches[1])).toBe(1);
      }
  }
  expect(labels(simple('d7'), 'ru')[1]).toBe('си-дубль-бемоль, первая октава');
  expect(labels(writtenInterval('Bb', 3, 'P5'), 'de')).toEqual(['b', 'f′']);
  expect(labels(writtenInterval('F', 4, 'A4'), 'de')).toEqual(['f′', 'h′']);
  expect(intervalName(simple('A4', 'invert')).de).toBe('Verminderte Quinte');
  expect(intervalName(simple('d7', 'invert')).en).toBe('Augmented second');
});

test('All 16 pairs obey the complementary number, quality and pitch rules, including B-flat across C', () => {
  const inverse = { P: 'P', M: 'm', m: 'M', d: 'A', A: 'd' };
  expect(Object.keys(intervalForms)).toHaveLength(16);
  for (const root of intervalRoots)
    for (const id of Object.keys(intervalForms))
      for (const register of [3, 4]) {
        const pair = writtenInterval(root, register, id);
        const complement = writtenInterval(root, register, id, 'invert');
        const expanded = writtenInterval(root, register, id, 'expand');
        const [low, high] = pair.pitches;
        expect(complement.pitches[0]).toEqual(high);
        expect(complement.pitches[1]).toMatchObject({
          letter: low.letter,
          accidental: low.accidental,
          midi: low.midi + 12,
        });
        expect(complement.quality).toBe(inverse[pair.quality]);
        expect(complement.number + pair.number).toBe(9);
        expect(complement.semitones + pair.semitones).toBe(12);
        expect(expanded.pitches[0]).toEqual(low);
        expect(expanded.quality).toBe(pair.quality);
        expect(expanded.pitches[1].midi).toBe(high.midi + 12);
        expect(expanded.number).toBe(pair.number + 7);
        for (const example of [pair, complement, expanded]) {
          const [a, b] = example.pitches;
          expect(b.midi - a.midi).toBe(example.semitones);
          expect(position(b) - position(a) + 1).toBe(example.number);
          for (const lang of languages)
            expect(intervalName(example)[lang]).not.toMatch(/undefined/);
        }
      }
});

test('The aural presentation reverses direction without moving either pitch and sounds them simultaneously on request', () => {
  const [up, down, together] = intervalSteps(simple('P8'), 'sine').map(
    planListenStep,
  );
  expect(up.frequencies[0]).toBeCloseTo(261.626, 2);
  expect(up.frequencies[1]).toBeCloseTo(2 * up.frequencies[0], 8);
  expect(up.spacing).toBeGreaterThan(up.duration);
  expect(down.frequencies).toEqual([...up.frequencies].reverse());
  expect(together.frequencies).toEqual(up.frequencies);
  expect(together.spacing).toBe(0);
  for (const plan of [up, down, together]) {
    expect(plan.wave).toBe('sine');
    expect(plan.total).toBeLessThan(MAX_LISTEN_SECONDS);
  }
});

test.each(['read', 'invert', 'expand', 'ear', 'key'])(
  '%s practice covers all roots and has a single unambiguous answer per presentation',
  (mode) => {
    const variants = new Set();
    const widths = new Set();
    for (let i = 0; i < 80; i++) {
      const question = intervalQuestion(mode, i, 4);
      const { options, picked, scale } = question;
      const root = pitchName(scale[0], 'en');
      variants.add(root);
      widths.add(picked.answer.semitones);
      expect(options).toHaveLength(4);
      for (const lang of languages)
        expect(new Set(options.map((choice) => choice.label[lang])).size).toBe(
          4,
        );
      const results = options.map((_, index) =>
        intervalFeedback(question, index),
      );
      expect(options.filter((_, index) => results[index].correct)).toEqual([
        picked,
      ]);
      if (mode === 'ear') {
        expect(
          new Set(options.map((choice) => choice.answer.semitones)).size,
        ).toBe(4);
        if (picked.answer.semitones === 6)
          expect(picked.label.en).toBe('Tritone');
      }
      if (mode === 'key') {
        const [a, b] = picked.degrees;
        expect(picked.answer.pitches).toEqual([scale[a - 1], scale[b - 1]]);
        expect(picked.answer.number).toBe(b - a + 1);
        expect(picked.label.en).toContain(a + ' → ' + b);
      }
    }
    expect(variants).toEqual(new Set(['C', 'F', 'G', 'D', 'B♭']));
    if (mode === 'ear')
      expect([...widths].sort((a, b) => a - b)).toEqual([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
      ]);
  },
);

test('A major key can contain a minor third. One major third can occupy different degrees.', () => {
  const c = intervalQuestion('key', 0, 4);
  const g = intervalQuestion('key', 1, 3);
  expect(labels(c.picked.answer)).toEqual(['C4', 'E4']);
  const upper = g.options.find((item) => item.degrees[0] === 4);
  expect(labels(upper.answer)).toEqual(['C4', 'E4']);
  expect(c.picked.label.en).toBe('1 → 3 · Major third');
  expect(upper.label.en).toBe('4 → 6 · Major third');
  expect(g.picked.label.en).toBe('3 → 5 · Minor third');
  expect(labels(g.picked.answer, 'de')).toEqual(['h', 'd′']);
  const [context] = intervalSteps(g.picked.answer, 'triangle', g.scale);
  expect(context.midis).toEqual([55, 59, 62, 67, 55, 59, 62]);
  expect(planListenStep(context).total).toBeLessThan(MAX_LISTEN_SECONDS);
  expect(feedback(c, '4 → 6 · Major third').feedback.en).toContain('tonic');
});

test('Corrections distinguish spelling, counting, quality, too narrow and too wide', () => {
  const read = intervalQuestion('read', 1, 4);
  expect(feedback(read, 'Augmented second').feedback.en).toMatch(/spelling/);
  expect(feedback(read, 'Major third').feedback.en).toMatch(/quality/);
  expect(feedback(read, 'Major second').feedback.en).toMatch(/number/);
  const ear = intervalQuestion('ear', 0, 3);
  expect(feedback(ear, 'Perfect fifth').feedback.en).toMatch(/narrower/);
  expect(feedback(ear, 'Minor third').feedback.en).toMatch(/wider/);
  expect(feedback(ear, 'Major third').correct).toBe(true);
  for (const invalid of [-1, 0.5, Infinity, NaN]) {
    expect(() => intervalQuestion('ear', invalid, 4)).toThrow(RangeError);
    expect(() => intervalFeedback(read, invalid)).toThrow(RangeError);
  }
  expect(() => intervalFeedback(read, 4)).toThrow(RangeError);
});

test('All new sources are checked with locators and linked from the lesson or the workshop practice', () => {
  lessonSchema.parse(content.lesson);
  for (const entry of content.concepts) conceptSchema.parse(entry);
  expect(content.topic.conceptIds).toEqual(
    content.concepts.map(({ id }) => id),
  );
  const cited = [content.lesson.sourceId, ...content.exercises[0].sourceIds];
  for (const source of sources) {
    expect(sourceSchema.parse(source).verification).toBe('checked');
    expect(cited).toContain(source.id);
  }
  for (const entry of content.concepts.filter((item) => item.order >= 152))
    expect(cited).toContain(entry.sourceId);
});
