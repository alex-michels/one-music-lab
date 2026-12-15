import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/tablature.ts';
import sources from '../lib/content/tablature-sources.ts';
import {
  conceptSchema,
  exerciseSchema,
  experimentSchema,
  lessonSchema,
  sourceSchema,
  topicSchema,
} from '../lib/content/schema.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import {
  draw,
  line,
  reading,
  readingStep,
  tablatureListening,
  tablatureQuestion,
  tone,
  views,
} from '../lib/tablature.ts';

test('N05 joins specific sources for playing instructions, historical conventions and ensemble practice', () => {
  const { topic, lesson, experiment, concepts, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'notation-traditions',
    module: 'N05',
    roadmapIds: ['138', '139', '140'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'staff',
    'listening-context',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-tablature');
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  expect(new Set(exercises[0].sourceIds)).toEqual(new Set(ids));
  const used = new Set();
  for (const entry of concepts) {
    const c = conceptSchema.parse(entry);
    expect(topic.conceptIds).toContain(c.id);
    for (const id of [c.sourceId, ...c.furtherSourceIds]) used.add(id);
    for (const lang of ['en', 'ru', 'de'])
      expect(c.body[lang].length).toBeGreaterThan(55);
  }
  expect(used).toEqual(new Set(ids));
  const byTitle = (title) => concepts.find((c) => c.title.en === title);
  expect(byTitle('Jianpu').body.en).toContain('gongche');
  expect(byTitle('New German organ tablature').body.ru).toContain('си-бемоль');
  expect(byTitle('Italian lute tablature').body.de).toContain(
    'untersten Linie',
  );
  expect(byTitle('Performer choice in graphic scores').body.en).toContain(
    'Kragraga',
  );
});

test('The five strips decode into the same concert pitches through five different kinds of information', () => {
  expect(reading('guitar', 0, false).symbols).toEqual(['3', '5', '7', '5']);
  expect(reading('lute', 0, false).symbols).toEqual(['a', 'c', 'e', 'c']);
  expect(reading('organ', 0, false).symbols).toEqual(['g', 'a', 'h', 'a']);
  expect(reading('jianpu', 0, false).symbols).toEqual(['1', '2', '3', '2']);
  expect(reading('drawing', 0, false).symbols).toEqual(['L', 'M', 'H', 'M']);
  for (const v of views) {
    expect(reading(v, 0, false).midis).toEqual([67, 69, 71, 69]);
    expect(reading(v, 1, false).midis).toEqual([71, 67, 69, 67]);
    expect(reading(v, 2, false).midis).toEqual([69, 71, 67, 69]);
    if (v !== 'jianpu')
      expect(reading(v, 1, true)).toEqual(reading(v, 1, false));
  }
  expect(reading('organ', [0, 0, 1, 1], false).symbols).toEqual([
    'g',
    'g',
    'a',
    'a',
  ]);
  expect(reading('guitar', [2, 0, 2, 0], false).symbols).toEqual([
    '7',
    '3',
    '7',
    '3',
  ]);
  expect(() => reading('lute', [0, 1, 2, -1], false)).toThrow(RangeError);
  const shifted = reading('jianpu', 1, true);
  expect(shifted.symbols).toEqual(['3', '1', '2', '1']);
  expect(shifted.midis).toEqual([64, 60, 62, 60]);
  expect(line(shifted.midis).ruMarkup).toContain('[[ми]] первой октавы');
  expect(tone(71).de).toBe('h′');
});

test('Both interpretations repeat identical levels and preserve every rise and fall for all 81 possible drawings', () => {
  for (let i = 0; i < 81; i++) {
    const levels = Array.from(
      { length: 4 },
      (_, j) => Math.floor(i / 3 ** j) % 3,
    );
    for (const wide of [true, false]) {
      const notes = draw(levels, wide);
      expect(notes).toHaveLength(4);
      for (let j = 1; j < 4; j++)
        expect(Math.sign(notes[j] - notes[j - 1])).toBe(
          Math.sign(levels[j] - levels[j - 1]),
        );
    }
  }
  expect(draw([1, 1, 1, 1], true)).toEqual([69, 69, 69, 69]);
  expect(draw([2, 0, 2, 0], false)).toEqual([71, 67, 71, 67]);
  expect(draw([2, 0, 2, 0], true)).toEqual([74, 64, 74, 64]);
});

test('The three listening examples separate transposition and changed intervals with exactly the same pulse', () => {
  const plans = tablatureListening.map(planListenStep);
  for (const plan of plans) {
    expect(plan.total).toBeCloseTo(2.96, 9);
    expect(plan.wave).toBe('sine');
    expect(plan.spacing).toBe(0.375);
    expect(plan.pulses).toEqual([2, 2, 2, 2]);
  }
  const [base, lower, wider] = plans.map((p) => p.frequencies);
  expect(base[0]).toBeCloseTo(391.995, 3);
  expect(lower[0]).toBeCloseTo(261.626, 3);
  for (let i = 0; i < 4; i++)
    expect(base[i] / lower[i]).toBeCloseTo(2 ** (7 / 12), 8);
  expect(wider[0]).toBeCloseTo(329.628, 3);
  expect(wider[2]).toBeCloseTo(587.33, 2);
  for (const row of [base, wider]) {
    expect(row[1]).toBe(440);
    expect(row[3]).toBe(440);
  }
  const answer = [67, 67, 69, 71];
  const custom = readingStep(tone(67), answer);
  answer[0] = 71;
  expect(custom.midis[0]).toBe(67);
});

test('A complete study cycle checks all strips, then tests action, register, local knowledge, contour and timing', () => {
  const cycle = Array.from({ length: 20 }, (_, i) => tablatureQuestion(i));
  for (const lang of ['en', 'ru', 'de']) {
    expect(new Set(cycle.map((q) => q.prompt[lang])).size).toBe(20);
    for (const q of cycle) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      for (const option of q.options)
        expect(option.feedback[lang].length).toBeGreaterThan(14);
    }
  }
  const answers = cycle.map((q) => q.options[q.answer].label.en);
  for (const start of [0, 4, 8, 12, 16]) {
    expect(answers.slice(start, start + 3)).toEqual([
      'G4 – A4 – B4 – A4',
      'B4 – G4 – A4 – G4',
      'A4 – B4 – G4 – A4',
    ]);
    const q = cycle[start];
    expect(
      q.options
        .filter((_, i) => i !== q.answer)
        .map((o) => o.feedback.en.slice(0, 12)),
    ).toEqual(['Check beat 2', 'Check beat 4']);
  }
  expect(answers[3]).toContain('reverse the course order');
  expect(answers[7]).toContain('sounding pitches');
  expect(answers[11]).toContain('ask a player');
  expect(answers[15]).toBe('E4 – A4 – D5 – A4');
  expect(answers[19]).toContain('stated time rule');
  expect(tablatureQuestion(20)).toEqual(cycle[0]);
});

test('Invalid drawings, unsupported notes and malformed exercise indices cannot create an example', () => {
  for (const bad of [
    [0, 1, 2],
    [0, 2, 2, 1.5],
    [1, 1, 1, -1],
    [0, 0, 0, 3],
  ])
    expect(() => draw(bad, false)).toThrow(RangeError);
  for (const bad of [
    [67, 69],
    [71, 74, 73, 71],
  ])
    expect(() => readingStep(tone(67), bad)).toThrow(RangeError);
  expect(() => tone(68)).toThrow(RangeError);
  expect(() => reading('unknown', 0, false)).toThrow(RangeError);
  for (const i of [NaN, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    expect(() => reading('guitar', i, false)).toThrow(RangeError);
    expect(() => tablatureQuestion(i)).toThrow(RangeError);
  }
  expect(() => reading('organ', 3, true)).toThrow(RangeError);
});
