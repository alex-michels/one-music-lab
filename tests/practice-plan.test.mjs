import { test, expect } from 'vitest';
import {
  planListening,
  patterns,
  planQuestion,
  compareContour,
  schedules,
  roundScore,
  encodeDiary,
  decodeDiary,
  maxEntries,
  maxNote,
} from '../lib/practice-plan.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import content from '../lib/content/topics/practice-plan.ts';
import sources from '../lib/content/practice-sources.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';

test('F12 links each numbered outcome to a checked definition or exercise, with topic and lesson prerequisites kept distinct', () => {
  expect(content.topic.roadmapIds).toEqual([
    '062',
    '063',
    '064',
    '065',
    '066',
    '067',
    '068',
  ]);
  expect(content.topic.prerequisites).toEqual([
    'durations',
    'scales',
    'cadences',
  ]);
  expect(content.lesson.prerequisites).toEqual(['sound']);
  expect(content.lesson.experimentId).toBe(content.experiment.id);
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  expect(sources.every((s) => s.verification === 'checked')).toBe(true);
  expect(content.exercises[0].sourceIds).toEqual(ids);
  for (const entry of content.concepts) {
    expect(ids).toContain(entry.sourceId);
    expect(content.topic.conceptIds).toContain(entry.id);
    for (const field of [entry.title, entry.aliases, entry.body])
      localTextSchema.parse(field);
  }
  expect(content.lesson.guide.example[0].ruMarkup).toContain('[[до]]');
});

test('Two training melodies share the outside directions. X reverses A, is withheld from the lesson and sounds only on demand', () => {
  expect(planListening).toEqual([patterns.A, patterns.B]);
  const examples = Object.values(patterns).map(planListenStep);
  const [c, d, e] = [261.626, 293.665, 329.628];
  const pitches = [
    [c, d, e, d],
    [c, e, d, c],
    [e, d, c, d],
  ];
  examples.forEach(({ frequencies, spacing, total }, i) => {
    expect(total).toBeLessThan(3);
    expect(spacing).toBeGreaterThan(0);
    expect(frequencies.map((f) => +f.toFixed(3))).toEqual(pitches[i]);
  });
  expect(compareContour('A', '↑↑↓')).toEqual({
    target: '↑↑↓',
    matches: 3,
    first: -1,
  });
  expect(compareContour('B', '↑↑↓')).toEqual({
    target: '↑↓↓',
    matches: 2,
    first: 1,
  });
  expect(compareContour('X', '↑↑↓')).toEqual({
    target: '↓↓↑',
    matches: 0,
    first: 0,
  });
  expect(compareContour('B', '↑↓↑').first).toBe(2);
  expect(schedules.blocked.join('')).toBe('AABB');
  expect(schedules.interleaved.join('')).toBe('ABAB');
  const attempts = ['↑↑↓', '↑↑↓', '↑↓↓', '↑↓↓'];
  expect(roundScore({ order: 'blocked', answers: attempts })).toBe(4);
  expect(roundScore({ order: 'interleaved', answers: attempts })).toBe(2);
});

test('A learner distinguishes retention from transfer, localises an error and avoids interpreting an order effect as cause', () => {
  const seen = new Set();
  for (let i = 0; i < 8; i++) {
    const { prompt, hints, options, answer } = planQuestion(i);
    seen.add(prompt.en);
    for (const s of [
      prompt,
      ...hints,
      ...options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(s);
    for (const lang of ['en', 'ru', 'de']) {
      expect(new Set(options.map((o) => o.label[lang])).size).toBe(
        options.length,
      );
      expect(new Set(options.map((o) => o.feedback[lang])).size).toBe(
        options.length,
      );
    }
    expect(options[answer].label.en).toMatch(
      [
        /three directions/,
        /2–3/,
        /^A B A B$/,
        /tomorrow/,
        /first pair/,
        /new four-note/,
        /breakfast/,
        /second round/,
      ][i],
    );
  }
  expect(seen.size).toBe(8);
  const item = planQuestion(5);
  expect(item.options.find((_, i) => i !== item.answer).feedback.ru).toMatch(
    /сохранение в памяти/,
  );
  expect(planQuestion(8)).toEqual(planQuestion(0));
  for (const n of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1])
    expect(() => planQuestion(n)).toThrow(RangeError);
});
const followUp = {
  at: 1700000000100,
  recall: '↑↑↓',
  transfer: '↓↓↑',
  reflection: 'Nächstes Mal ein anderes Beispiel.',
};
const row = {
  goal: 'Сверить ход',
  cue: 'Накануне урока',
  order: 'blocked',
  finished: 1700000000000,
  answers: ['↑↑↓', '↑↓↓', '↑↓↓', '↑↑↓'],
  followUp,
};
test('The separate JSON record preserves measured contours, cue and reflection without inventing a delayed result', () => {
  const entries = [
    { ...row, goal: 'x'.repeat(maxNote) },
    { ...row, order: 'interleaved', followUp: null },
  ];
  expect(decodeDiary(encodeDiary(entries))).toEqual(entries);
  expect(decodeDiary(encodeDiary(Array(maxEntries).fill(row)))).toHaveLength(
    maxEntries,
  );
  expect(decodeDiary(encodeDiary([]))).toEqual([]);
});

test('Reject incompatible or partial snapshots including unexpected data, invalid arrows, dates and size overflows', () => {
  for (const data of [
    null,
    { version: 2, entries: [] },
    { version: 1, entries: [], profile: {} },
    { version: 1, entries: {} },
    { version: 1, entries: Array(maxEntries + 1).fill(row) },
  ])
    expect(() => decodeDiary(JSON.stringify(data))).toThrow();
  for (const entry of [
    null,
    { ...row, extra: 1 },
    { ...row, order: 'all' },
    { ...row, goal: 5 },
    { ...row, cue: 'x'.repeat(maxNote + 1) },
    { ...row, finished: -1 },
    { ...row, finished: 8640000000000001 },
    { ...row, answers: null },
    { ...row, answers: row.answers.slice(1) },
    { ...row, answers: [0, 1, 2, 3] },
    ...[
      undefined,
      {},
      false,
      { ...followUp, at: 1.2 },
      { ...followUp, transfer: '↑↑↓↑' },
      { ...followUp, recall: '→→→' },
      { ...followUp, reflection: 9 },
    ].map((followUp) => ({ ...row, followUp })),
  ])
    expect(() => decodeDiary(encodeDiary([entry]))).toThrow();
  expect(() => decodeDiary('{')).toThrow();
  expect(() => decodeDiary(' '.repeat(100001))).toThrow(RangeError);
});
