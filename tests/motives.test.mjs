import { expect, test } from 'vitest';
import {
  backwards,
  barsText,
  beatName,
  contrast,
  majorKeys,
  melodyStep,
  memoryMelody,
  motiveListening,
  motiveQuestion,
  motiveScale,
  newEnding,
  opening,
} from '../lib/motives.ts';
import { pitchName } from '../lib/notation.ts';
import bundle from '../lib/content/topics/motives.ts';
import references from '../lib/content/motive-sources.ts';
import {
  conceptSchema,
  exerciseSchema,
  experimentSchema,
  lessonSchema,
  sourceSchema,
  topicSchema,
} from '../lib/content/schema.ts';

test('The four layers agree on the creative task and the sourced terms have exact locators', () => {
  const { topic, lesson, experiment, concepts, exercises } = bundle;
  expect(topicSchema.parse(topic).roadmapIds).toEqual([
    '051',
    '052',
    '053',
    '054',
    '055',
    '056',
  ]);
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'durations',
    'scales',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  const exercise = exerciseSchema.parse(exercises[0]);
  expect(exercise.id).toBe('study-motives');
  expect(topic.exerciseIds).toContain(exercise.id);
  const ids = new Set(references.map((s) => sourceSchema.parse(s).id));
  for (const source of references) {
    expect(source.verification).toBe('checked');
    expect(source.locator.length).toBeGreaterThan(35);
    expect(source.evidence).toContain('docs/motives.md');
    expect(exercise.sourceIds).toContain(source.id);
  }
  expect(ids.has(lesson.sourceId)).toBe(true);
  for (const concept of concepts) {
    expect(ids.has(conceptSchema.parse(concept).sourceId)).toBe(true);
    expect(topic.conceptIds).toContain(concept.id);
    for (const lang of ['en', 'ru', 'de']) {
      expect(concept.body[lang].length).toBeGreaterThan(60);
      expect(concept.aliases[lang].trim()).toBeTruthy();
    }
  }
  expect(lesson.guide.example[1].ruMarkup).toContain('[[ми]] – [[до]]');
  expect(lesson.guide.example[3].ru).toContain('ля – до – ми');
});

test('The four lesson examples match the score, with a single changed final beat and a real transposition', () => {
  const start = [60, 62, 64, 62];
  expect(motiveListening.map((s) => s.midis)).toEqual([
    start,
    [...start, ...start],
    [...start, 60, 62, 64, 60],
    [62, 64, 66, 64],
  ]);
  expect(motiveListening[3].label.ruMarkup).toContain('[[ре]]');
  expect(barsText(opening)).toBe('1 2 | 3 2');
  expect(beatName(7)).toEqual({
    en: 'Bar 4, beat 2',
    ru: 'Такт 4, доля 2',
    de: 'Takt 4, Schlag 2',
  });
});

test('A transposition preserves every interval and spells the new key, including German B and H', () => {
  const degrees = [1, 2, 3, 4, 5, 6, 7, 8];
  for (const [i, key] of majorKeys.entries()) {
    const shift = [0, 2, 5, 7][i];
    const midis = melodyStep(motiveListening[0].label, degrees, key).midis;
    expect(midis.map((n) => n - shift)).toEqual([
      60, 62, 64, 65, 67, 69, 71, 72,
    ]);
    expect(midis[7] - midis[0]).toBe(12);
  }
  expect(pitchName(motiveScale('F')[3], 'de')).toBe('B');
  expect(pitchName(motiveScale('G')[2], 'de')).toBe('H');
  expect(pitchName(motiveScale('D')[2], 'ru')).toBe('фа-диез');
  expect(melodyStep(motiveListening[0].label, [8], 'G').midis).toEqual([79]);
  for (const degreesBad of [
    [],
    [1, 2, 3, 4, 5, 6, 7, 8, 1],
    [9],
    [0],
    [-1],
    [NaN],
    [1.5],
  ])
    expect(() => melodyStep(motiveListening[0].label, degreesBad, 'C')).toThrow(
      RangeError,
    );
});

test('The reply remains editable for tonic endings, repeated notes and symmetrical motives', () => {
  const low = [1, 1, 1, 1],
    rising = [1, 2, 3, 5],
    high = [8, 8, 8, 8];
  expect(newEnding(low)).toEqual([1, 1, 1, 2]);
  expect(newEnding(high)).toEqual([8, 8, 8, 1]);
  expect(backwards(rising)).toEqual([5, 3, 2, 1]);
  expect(backwards([1, 2, 2, 1])).toEqual([1, 2, 2, 1]);
  expect(contrast(low)).toEqual(rising);
  expect(contrast(rising)).toEqual([5, 4, 3, 1]);
  expect(contrast([5, 4, 3, 1])).toEqual(rising);
});

test('Eight hidden models per length begin on a known reference, fit the bar count and do not share mutable answers', () => {
  for (const bars of [2, 3, 4]) {
    const results = new Set();
    for (let i = 0; i < 8; i++) {
      const line = memoryMelody(bars, i);
      expect(line).toHaveLength(2 * bars);
      expect(line[0]).toBe(1);
      expect(line.every((n) => n >= 1 && n <= 8)).toBe(true);
      results.add(line.join(''));
      line[0] = 0;
      expect(memoryMelody(bars, i + 8)[0]).toBe(1);
    }
    expect(results.size).toBe(8);
  }
  for (const n of [1, 5, 2.1, NaN])
    expect(() => memoryMelody(n, 0)).toThrow(RangeError);
  for (const n of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1]) {
    expect(() => memoryMelody(2, n)).toThrow(RangeError);
    expect(() => motiveQuestion(n)).toThrow(RangeError);
  }
});

const solution = (i, lang = 'en') => {
  const item = motiveQuestion(i);
  return item.options[item.answer].label[lang];
};

test('Practice distinguishes which beat changed, contour, pitch, harmonic inference and exact interval', () => {
  expect(solution(0)).toBe('1 2 | 3 2');
  expect(solution(5)).toBe('1 3 | 4 1');
  expect(solution(10)).toBe('3 4 | 3 2');
  expect(solution(1, 'ru')).toBe('Направления движения');
  expect(solution(2, 'ru')).toBe('ре – ми – фа-диез – ми');
  expect(solution(7, 'de')).toBe('F – A – B – G');
  expect(solution(12)).toBe('A – B – C – B');
  expect(solution(3)).toBe('Bar 1, beat 2');
  expect(solution(8)).toBe('Bar 2, beat 1');
  expect(solution(13)).toBe('Bar 2, beat 2');
  expect(motiveQuestion(3).options[0].feedback.ru).toContain('Сравните 2 и 3');
  expect(solution(4)).toBe('The melody reaches the tonic.');
  expect(motiveQuestion(4).options[1].feedback.en).toContain('above vi');
});

test('Every exercise has different localized choices, two useful hints and choice-specific feedback', () => {
  for (const lang of ['en', 'ru', 'de']) {
    const prompts = new Set();
    for (let i = 0; i < 30; i++) {
      const item = motiveQuestion(i);
      prompts.add(item.prompt[lang]);
      expect(item.options[item.answer]).toBeDefined();
      expect(new Set(item.options.map((o) => o.label[lang])).size).toBe(
        item.options.length,
      );
      expect(new Set(item.options.map((o) => o.feedback[lang])).size).toBe(
        item.options.length,
      );
      expect(item.hints).toHaveLength(2);
      for (const field of [
        ...item.hints,
        ...item.options.map((o) => o.feedback),
        item.prompt,
      ]) {
        expect(field[lang].trim().length).toBeGreaterThan(10);
        expect(field[lang]).not.toMatch(/undefined|\[\[/);
      }
    }
    expect(prompts.size).toBe(30);
  }
});
