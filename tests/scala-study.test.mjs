import { test, expect } from 'vitest';
import { scalaQuestion, scalaListening } from '../lib/scala-study.ts';
import scala from '../lib/content/topics/scala.ts';
import sources from '../lib/content/scala-sources.ts';
import {
  conceptSchema,
  exerciseSchema,
  experimentSchema,
  lessonSchema,
  sourceSchema,
  topicSchema,
} from '../lib/content/schema.ts';
import { planListenStep } from '../lib/lesson-listening.ts';

const solution = (i, lang = 'en') => {
  const q = scalaQuestion(i);
  return q.options[q.answer].label[lang];
};

test('Four adjacent-key examples keep the anchor at 440 Hz. The exact ratios complete one octave when repeated', () => {
  const divisions = [19, 24, 31, 53];
  const displayed = ['456.35', '452.89', '449.95', '445.79'];
  expect(scalaListening).toHaveLength(4);
  for (const [i, step] of scalaListening.entries()) {
    const plan = planListenStep(step);
    const [base, next] = plan.frequencies;
    expect(plan.wave).toBe('sine');
    expect(plan.frequencies).toHaveLength(2);
    expect(base).toBe(440);
    expect((next / base) ** divisions[i]).toBeCloseTo(2, 11);
    expect(plan.spacing).toBe(0);
    expect(plan.total).toBe(4);
    expect(plan.gain).toBe(0.4);
    expect(step.label.en).toContain(displayed[i] + ' Hz');
    expect(step.label.ru).toContain(displayed[i].replace('.', ',') + ' Гц');
    expect(step.label.de).toContain(displayed[i].replace('.', ',') + ' Hz');
  }
});

test('The four rounds build different equal grids and transpose the reference without changing the step in cents', () => {
  const widths = [63.16, 50, 38.71, 22.64];
  const anchors = [440, 432, 442, 415];
  for (const [i, width] of widths.entries()) {
    const row = i * 4;
    expect(parseFloat(solution(row))).toBe(width);
    const hz = parseFloat(solution(row + 1));
    const cents = 1200 * Math.log2(hz / anchors[i]);
    // Both the target in Hz and the printed cent width are rounded.
    expect(Math.abs(cents - width)).toBeLessThan(0.03);
    expect(scalaQuestion(row + 1).prompt.en).toContain(anchors[i] + ' Hz');
  }
  expect(solution(4, 'ru')).toBe('50 центов');
  expect(solution(0, 'ru')).toBe('63,16 цента');
  expect(solution(1, 'de')).toBe('456,35 Hz');
});

test('A 5/4 reference and 3/2 target are a 6/5 apart. A tritave triples frequency and a repeated x remains unmapped', () => {
  for (const [i, base] of [550, 500, 540, 525].entries()) {
    const n = 4 * i + 2;
    expect(scalaQuestion(n).prompt.en).toContain(base + ' Hz');
    expect(parseFloat(solution(n)) / base).toBeCloseTo(1.2);
  }
  expect(solution(2, 'ru')).toBe('660 Гц');
  expect(solution(3)).toBe('900 Hz');
  expect(solution(7, 'de')).toBe('100.0 · 2/1');
  expect(solution(11, 'ru')).toBe('Без назначения');
  expect(solution(15)).toBe('The scale period');
});

test('All sixteen scenarios offer two successive clues and distinct reasons for each answer in three languages', () => {
  for (const lang of ['en', 'ru', 'de']) {
    const prompts = new Set();
    for (let i = 0; i < 16; i++) {
      const { prompt, hints, options } = scalaQuestion(i);
      prompts.add(prompt[lang]);
      expect(new Set(hints.map((h) => h[lang])).size).toBe(2);
      expect(new Set(options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(options.map((o) => o.feedback[lang])).size).toBe(3);
      for (const field of [prompt, ...hints, ...options.map((o) => o.feedback)])
        expect(field[lang].length).toBeGreaterThan(15);
      expect(solution(i + 16, lang)).toBe(solution(i, lang));
    }
    expect(prompts.size).toBe(16);
  }
  expect(solution(Number.MAX_SAFE_INTEGER)).toBe(solution(15));
  for (const i of [-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])
    expect(() => scalaQuestion(i)).toThrow(RangeError);
});

test('The lesson, exercise and definitions point to the scale syntax, mapping documentation, archive and glossary', () => {
  expect(topicSchema.parse(scala.topic).roadmapIds).toEqual(['091', '092']);
  const lesson = lessonSchema.parse(scala.lesson);
  expect(lesson.prerequisites).toEqual(['temperaments', 'tuning']);
  expect(experimentSchema.parse(scala.experiment).preset).toEqual({
    hz: 440,
    wave: 'sine',
  });
  const exercise = exerciseSchema.parse(scala.exercises[0]);
  const sourceIds = sources.map((s) => sourceSchema.parse(s).id);
  expect(new Set(exercise.sourceIds)).toEqual(new Set(sourceIds));
  expect(exercise.sourceIds).toContain(lesson.sourceId);
  expect(scala.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    scala.topic.conceptIds,
  );
  for (const concept of scala.concepts)
    expect(sourceIds).toContain(concept.sourceId);
  for (const lang of ['en', 'ru', 'de']) {
    const example = lesson.guide.example.map((row) => row[lang]).join(' ');
    expect(example).toContain('4, 0, 127, 60, 62, 550, 3');
    expect(example).toContain('0, x, 1, 2');
    expect(example).toContain('550 × 4/5 = 440');
    expect(example).toContain('440 × 3/2 = 660');
    expect(example).toContain('1100');
  }
});
