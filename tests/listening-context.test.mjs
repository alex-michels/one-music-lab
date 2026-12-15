import { expect, test } from 'vitest';
import { terms } from '../lib/content/adapters.ts';
import topicBundle from '../lib/content/topics/listening-context.ts';
import contextSources from '../lib/content/context-sources.ts';
import {
  conceptSchema,
  exerciseSchema,
  experimentSchema,
  lessonSchema,
  sourceSchema,
  topicSchema,
} from '../lib/content/schema.ts';
import {
  compareContext,
  contextListening,
  contextQuestion,
  exampleSet,
  layers,
  witnesses,
  witnessQuestion,
} from '../lib/listening-context.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import { phraseTiming } from '../lib/phrase-timing.ts';

test('The F14 chapter keeps its permanent IDs, scope and dependency on ear training', () => {
  const { topic, lesson, experiment, exercises, concepts } = topicBundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'musical-context',
    prerequisites: ['sound', 'tempo', 'chords'],
    roadmapIds: ['073', '074', '075', '076', '077', '078'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'sound',
    'ear-copy',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  const exercise = exerciseSchema.parse(exercises[0]);
  expect(exercise).toMatchObject({
    id: 'study-listening-context',
    kind: 'study',
  });
  expect(topic.exerciseIds).toContain(exercise.id);
  const ids = contextSources.map((entry) => sourceSchema.parse(entry).id);
  expect(new Set(exercise.sourceIds)).toEqual(new Set(ids));
  for (const record of contextSources) {
    expect(record.verification).toBe('checked');
    expect(record.evidence).toContain('docs/listening-context.md');
    expect(record.locator.length).toBeGreaterThan(30);
  }
  for (const c of concepts) {
    expect(conceptSchema.parse(c).id).not.toBe(c.title.en);
    expect(topic.conceptIds).toContain(c.id);
    for (const source of [c.sourceId, ...c.furtherSourceIds])
      expect(ids).toContain(source);
  }
});

test('The written-transmission concept connects both interviews without losing its own independent key or languages', () => {
  const { topic, concepts, lesson } = topicBundle;
  const key = 'context-written';
  expect(topic.conceptIds).toContain(key);
  const result = terms.find((term) => term.id === key);
  expect(result.lesson).toBe('listening-context');
  expect(result.source.url).toMatch(/manuel-cowboy-donley$/);
  expect(
    result.furtherSources.some((source) =>
      source.url.endsWith('jazz-musician-matthew-whitaker'),
    ),
  ).toBe(true);
  const entry = concepts.find((term) => term.id === key);
  expect(entry.topicId).toBe(lesson.id);
  expect(entry.reference).toBe(true);
  expect(entry.title.ru).toBe('Письменная передача музыки');
  expect(entry.body.ru).toMatch(/аккордов.*Брайлю/);
  expect(entry.body.de).toMatch(/Akkordbezeichnungen.*Braillenoten/);
  expect(entry.body.en).toMatch(/Chord labels.*braille/);
  const accounts = contextSources.filter((item) =>
    [entry.sourceId, ...entry.furtherSourceIds].includes(item.id),
  );
  expect(accounts.find((s) => s.id === 'source-188').url).toMatch(
    /manuel-cowboy-donley$/,
  );
  expect(accounts.find((s) => s.id === 'source-189').locator).toMatch(
    /Fourth interview question/,
  );
});

test('The four original examples isolate rhythm, pitch and tone colour with the same duration, count and contour', () => {
  const plans = contextListening.map(planListenStep);
  expect(plans).toHaveLength(4);
  expect(plans[0].frequencies.map(Math.round)).toEqual([262, 330, 294, 294]);
  expect(plans[1].frequencies).toEqual(plans[0].frequencies);
  expect(plans[2].frequencies.map(Math.round)).toEqual([262, 349, 294, 294]);
  expect(plans[3]).toEqual({ ...plans[0], wave: 'sine' });
  expect(plans[0].wave).toBe('triangle');
  expect(
    plans.map((p) => phraseTiming(p.pulses, 4).events.map((e) => e.start)),
  ).toEqual([
    [0, 0.375, 1.125, 1.5],
    [0, 0.75, 1.125, 1.5],
    [0, 0.375, 1.125, 1.5],
    [0, 0.375, 1.125, 1.5],
  ]);
  for (let n = 0; n < 3; n++) {
    const [a, b, c, d] = exampleSet(n);
    expect(b.midis).toEqual(a.midis);
    expect(b.pulses).not.toEqual(a.pulses);
    expect(c.pulses).toEqual(a.pulses);
    expect(c.midis.filter((m, i) => m !== a.midis[i])).toHaveLength(1);
    expect(d.midis).toEqual(a.midis);
    expect(d.pulses).toEqual(a.pulses);
    expect(d.wave).not.toBe(a.wave);
    for (const step of [a, b, c, d]) {
      expect(planListenStep(step).total).toBeCloseTo(2.21);
      expect(step.midis).toHaveLength(4);
    }
  }
});

test('A contour loses all three differences. Only the sound plan preserves timbre in each language', () => {
  const canDistinguish = [
    [false, true, true, true],
    [false, false, true, true],
    [false, false, false, true],
  ];
  for (let index = 0; index < 3; index++)
    for (let v = 1; v <= 3; v++)
      for (const [layer] of layers.entries()) {
        const comparison = compareContext(index, v, layer);
        const answer = canDistinguish[v - 1][layer];
        expect(comparison.different).toBe(answer);
        for (const lang of ['en', 'ru', 'de']) {
          expect(comparison.first[lang] !== comparison.second[lang]).toBe(
            answer,
          );
          expect(comparison.explanation[lang]).not.toMatch(
            /undefined|#?№0|sound 0|Ton 0/,
          );
        }
      }
  expect(compareContext(0, 1, 0).first.ru).toBe('вверх · вниз · на месте');
  expect(compareContext(0, 2, 2).second.ruMarkup).toContain('[[фа]] × 2');
  expect(compareContext(1, 2, 0).second.en).toBe('same · down · up');
  expect(compareContext(2, 1, 1).second.de).toBe('1 · 2 · 2 · 1');
  expect(compareContext(1, 2, 2).explanation.de).toContain('Ton 3');
  expect(compareContext(2, 1, 0).explanation.ru).toContain('№2');
});

test('The interview answers stay attributed and the transfer cases distinguish evidence from cultural claims', () => {
  const solution = (i) => {
    const q = contextQuestion(i);
    return q.options[q.answer].label;
  };
  expect(witnesses[0].locator.en).toContain('2014');
  expect(witnesses[1].locator.en).toContain('2020');
  expect(solution(1).en).toContain('read chords');
  expect(solution(3).ru).toContain('Брайлю');
  expect(solution(5).de).toContain('aufwärts, abwärts, gleich');
  expect(solution(7).ru).toContain('согласие');
  expect(solution(9).en).toContain('ask the player');
  expect(solution(11).en).toContain('time scale');
  for (const i of [0, 6, 12]) expect(solution(i).en).toBe('Timing');
  for (const i of [2, 8, 14]) expect(solution(i).ru).toBe('Высота');
  for (const i of [4, 10, 13]) expect(solution(i).de).toBe('Klangfarbe');
  for (const lang of ['en', 'ru', 'de']) {
    const prompts = new Set();
    for (let i = 0; i < 15; i++) {
      const item = contextQuestion(i);
      expect(item).toEqual(contextQuestion(i + 15));
      prompts.add(item.prompt[lang]);
      expect(item.hints).toHaveLength(2);
      expect(new Set(item.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(item.options.map((o) => o.feedback[lang])).size).toBe(3);
      for (const field of [
        ...item.hints,
        ...item.options.map((o) => o.feedback),
        item.prompt,
      ]) {
        expect(field[lang]).not.toMatch(/undefined|\[\[/);
        expect(field[lang].length).toBeGreaterThan(15);
      }
    }
    expect(prompts.size).toBe(15);
  }
});

test('Bad indices cannot silently choose another speaker, notation or audio plan', () => {
  for (const bad of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1]) {
    expect(() => contextQuestion(bad)).toThrow(RangeError);
    expect(() => exampleSet(bad)).toThrow(RangeError);
    expect(() => witnessQuestion(bad)).toThrow(RangeError);
    expect(() => compareContext(0, bad, 0)).toThrow(RangeError);
    expect(() => compareContext(0, 1, bad)).toThrow(RangeError);
  }
  expect(() => exampleSet(3)).toThrow(RangeError);
  expect(() => witnessQuestion(2)).toThrow(RangeError);
  expect(() => compareContext(0, 0, 0)).toThrow(RangeError);
  expect(() => compareContext(0, 4, 0)).toThrow(RangeError);
  expect(() => compareContext(0, 1, 4)).toThrow(RangeError);
});
