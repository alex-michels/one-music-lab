import { test, expect } from 'vitest';
import {
  regroup,
  accentsListening,
  accentsQuestion,
  beamGroups,
  checkWriting,
  exercises,
  lineSteps,
  writingSteps,
  strokes,
  validTie,
} from '../lib/accents.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';
import content from '../lib/content/topics/accents.ts';
import sources from '../lib/content/accents-sources.ts';

test('N01 separates the historical Generalauftakt from counting a pickup and connects all five curriculum items', () => {
  expect(content.topic.roadmapIds).toEqual(['119', '120', '121', '122', '123']);
  expect(content.topic.prerequisites).toEqual(['beat-division', 'chords']);
  expect(content.lesson.prerequisites).toEqual(['beat-division', 'dots-ties']);
  for (const entry of sources) {
    const checked = sourceSchema.parse(entry);
    expect(checked.verification).toBe('checked');
    expect(checked.evidence).toContain('docs/accents.md');
    expect(content.exercises[0].sourceIds).toContain(entry.id);
  }
  expect(content.concepts.map((c) => c.title.ru)).toEqual(
    expect.arrayContaining([
      'Затакт',
      'Генеральный затакт',
      'Метрический вес',
      'Синкопа',
      'Гемиола',
      'Смена размера',
    ]),
  );
  for (const lang of ['en', 'ru', 'de']) {
    const body = content.lesson.paragraphs.map((p) => p[lang]).join(' ');
    expect(body).toContain('3:2');
    expect(body).toContain('6/8');
    expect(body).toContain('3/4');
  }
});

test('Changing the meter rebeams six equal attacks without silently changing the accent layer', () => {
  const ordinary = regroup('6/8', 'triples');
  const hemiola = regroup('6/8', 'pairs');
  const simple = regroup('3/4', 'pairs');
  for (const line of [ordinary, hemiola, simple]) {
    expect(strokes(line).map((n) => n.start)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(strokes(line).every((n) => n.length === 1)).toBe(true);
  }
  expect(beamGroups(ordinary)).toEqual([
    [0, 1, 2],
    [3, 4, 5],
  ]);
  expect(beamGroups(hemiola)).toEqual(beamGroups(ordinary));
  expect(beamGroups(simple)).toEqual([
    [0, 1],
    [2, 3],
    [4, 5],
  ]);
  const marks = (line) =>
    strokes(line)
      .filter((n) => n.marked)
      .map((n) => n.start + 1);
  expect(marks(ordinary)).toEqual([1, 4]);
  expect(marks(hemiola)).toEqual([1, 3, 5]);
  expect(strokes(simple)).toEqual(strokes(hemiola));
  expect(marks(regroup('6/8', 'even'))).toEqual([]);
});

const peak = (arr) => arr.reduce((max, x) => Math.max(max, Math.abs(x)), 0);
test('The middle two recordings match sample for sample. Accent peaks change, gates join only under a tie.', () => {
  const plans = accentsListening.map(planListenStep);
  for (const { sample, total } of plans) {
    expect(sample.sampleRate).toBe(12000);
    expect(sample.pcm).toHaveLength(Math.round(total * 12000));
    expect(total).toBeLessThanOrEqual(1.2);
    expect(peak(sample.pcm)).toBeLessThan(0.341);
    expect(Math.abs(sample.pcm[0]) + Math.abs(sample.pcm.at(-1))).toBe(0);
  }
  const [base, hemiola, simple, sync] = plans.map((p) => p.sample.pcm);
  expect(hemiola.every((v, i) => v === simple[i])).toBe(true);
  const levels = (pcm) =>
    Array.from({ length: 6 }, (_, i) =>
      Number(peak(pcm.slice(i * 2400, (i + 1) * 2400)).toFixed(2)),
    );
  expect(levels(base)).toEqual([0.34, 0.16, 0.16, 0.34, 0.16, 0.16]);
  expect(levels(hemiola)).toEqual([0.34, 0.16, 0.34, 0.16, 0.34, 0.16]);
  expect(peak(sync.slice(2380, 2420))).toBeLessThan(0.004);
  expect(peak(sync.slice(4780, 4820))).toBeGreaterThan(0.15);
  expect(peak(sync.slice(7180, 7220))).toBeLessThan(0.004);
});

test('A learner can write the same offbeat idea across a beat, into beat 3 or from a pickup across a barline', () => {
  const solutions = [
    [
      [true, true, true, true],
      2,
      [
        [0, 1],
        [1, 2],
        [3, 1],
      ],
    ],
    [
      [true, false, true, true, true, false],
      4,
      [
        [0, 1],
        [2, 1],
        [3, 2],
      ],
    ],
    [
      [true, true, false, true, true],
      1,
      [
        [0, 2],
        [3, 1],
        [4, 1],
      ],
    ],
  ];
  for (const [i, [notes, tie, expected]] of solutions.entries()) {
    const goal = exercises[i];
    expect(checkWriting(goal, notes, tie).correct).toBe(true);
    expect(strokes(goal.line).map((n) => [n.start, n.length])).toEqual(
      expected,
    );
    expect(checkWriting(goal, notes, 0).feedback.de).toContain('erneut');
    for (const text of [goal.label, goal.hint, goal.why])
      localTextSchema.parse(text);
  }
  expect(beamGroups(exercises[1].line)).toEqual([[2, 3]]);
  expect(beamGroups(exercises[2].line)).toEqual([[3, 4]]);
  const pickup = writingSteps(exercises[2], exercises[2].line).map(
    planListenStep,
  );
  expect(pickup).toHaveLength(2);
  expect(pickup[0].total).toBe(1);
  expect(peak(pickup[0].sample.pcm.slice(4800, 7200))).toBe(0);
});

test('Avoid impossible ties and distinguish a missing head, a rest and an extra or displaced attack', () => {
  const full = [true, true, true, true],
    broken = [true, false, true, true];
  const invalid = { ...exercises[0].line, notes: broken };
  expect(validTie(invalid)).toBe(false);
  expect(validTie({ ...invalid, tie: 1 })).toBe(false);
  expect(() => strokes(invalid)).toThrow(RangeError);
  expect(checkWriting(exercises[0], broken, 2).feedback.ru).toContain('паузой');
  expect(checkWriting(exercises[0], broken, 0).feedback.en).toContain(
    'Position 2 needs a notehead',
  );
  expect(
    checkWriting(exercises[1], Array(6).fill(true), 0).feedback.en,
  ).toContain('Position 2 must be silent');
  expect(checkWriting(exercises[0], full, 1).feedback.ru).toContain(
    'позиции 2',
  );
  expect(writingSteps(exercises[0], invalid)).toHaveLength(1);
  expect(
    lineSteps({ ...invalid, tie: 0, notes: Array(4).fill(false) }),
  ).toHaveLength(0);
  expect(strokes({ ...invalid, tie: 0 })).toHaveLength(3);
});

test('Reject unsafe or malformed inputs before calculating an audio plan', () => {
  for (const changes of [
    { meter: '5/4' },
    { pickup: 0 },
    { meter: '3/4', pickup: true },
    { notes: [true] },
    { notes: Array(4) },
    { tie: 1.5 },
    { tie: -1 },
    { tie: 4 },
    { pattern: '__proto__' },
  ])
    expect(() => lineSteps({ ...exercises[0].line, ...changes })).toThrow(
      RangeError,
    );
  for (const index of [0.2, -1, Number.MAX_SAFE_INTEGER + 1])
    expect(() => accentsQuestion(index)).toThrow(RangeError);
});

test('Practice varies pickups, beat grids and where the tie should begin. Reasons rely on context.', () => {
  for (let i = 0; i < 24; i++) {
    const q = accentsQuestion(i);
    for (const copy of [
      q.prompt,
      ...q.hints,
      ...q.options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(copy);
    for (const lang of ['en', 'ru', 'de']) {
      for (const key of ['label', 'feedback'])
        expect(new Set(q.options.map((o) => o[key][lang])).size).toBe(
          q.options.length,
        );
      expect(q.hints[0][lang]).not.toEqual(q.hints[1][lang]);
    }
  }
  const answer = (i) => {
    const q = accentsQuestion(i);
    return q.options[q.answer].label;
  };
  expect([0, 8, 16].map((i) => answer(i).en)).toEqual(['2', '3', '4']);
  expect(answer(1).de).toContain('größeren Einheit');
  expect(answer(2).ru).toBe('1, 4');
  expect(answer(10).en).toBe('1, 3, 5');
  expect(answer(3).ru).toContain('раз');
  expect(answer(4).en).toBe('2 → 3');
  expect(answer(12).de).toBe('4 → 5');
  expect(answer(5).ru).toBe('Гемиола');
  expect(answer(6).de).toContain('Taktwechsel');
  expect(answer(7).en).toBe('1');
});
