import { test, expect } from 'vitest';
import {
  cycles,
  cycleStep,
  cycleModeLabels,
  checkLayer,
  cyclesListening,
  cyclesQuestion,
  groupStarts,
  slotSamples,
  slotMs,
} from '../lib/cycles.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import content from '../lib/content/topics/cycles.ts';
import sources from '../lib/content/cycles-sources.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';
test('V03 separates successive groups from simultaneous layers and credits the specific traditions used in the lab', () => {
  expect(content.topic.roadmapIds).toEqual(['150', '151', '152']);
  expect(content.topic.prerequisites).toEqual([
    'beat-division',
    'listening-context',
  ]);
  expect(content.lesson.prerequisites).toEqual(content.topic.prerequisites);
  expect(content.concepts.map((c) => c.title.ru)).toEqual(
    expect.arrayContaining([
      'Аксак',
      'Полиритмия',
      'Тинтал',
      'Максум',
      'Гонган в Udan Mas',
    ]),
  );
  for (const source of sources) {
    expect(sourceSchema.parse(source).verification).toBe('checked');
    expect(source.evidence).toContain('docs/cycles.md');
    expect(content.exercises[0].sourceIds).toContain(source.id);
  }
  for (const concept of content.concepts) {
    expect(sources.some((s) => s.id === concept.sourceId)).toBe(true);
    for (const value of [concept.title, concept.aliases, concept.body])
      localTextSchema.parse(value);
  }
  for (const cycle of cycles) {
    for (const value of [
      cycle.label,
      cycle.task,
      cycle.clue,
      ...cycle.layers.map((item) => item.label),
    ])
      localTextSchema.parse(value);
  }
});
test('Additive groups keep seven units including the last gap, whereas the two polyrhythms realign only on the next downbeat', () => {
  const expected = [
    [2, 2, 3],
    [3, 2, 2],
    [2, 3, 2],
  ];
  expected.forEach((g, i) => {
    const {
      size,
      layers: [{ marks }],
    } = cycles[i];
    expect(size).toBe(7);
    expect(marks[0]).toBe(1);
    expect(marks.map((n, j) => (marks[j + 1] ?? 8) - n)).toEqual(g);
  });
  for (const invalid of [
    [],
    [3, 4],
    [1, 3, 3],
    [2, 2, 2],
    [2, 3, 3],
    [2, 2.5, 2.5],
  ])
    expect(() => groupStarts(invalid)).toThrow(RangeError);
  expect(cycles[3].layers.map((l) => l.marks)).toEqual([
    [1, 3, 5],
    [1, 4],
  ]);
  expect(cycles[4].layers.map((l) => l.marks)).toEqual([
    [1, 4, 7, 10],
    [1, 5, 9],
  ]);
  for (const c of [cycles[3], cycles[4]]) {
    const [a, b] = c.layers;
    expect(a.marks.filter((n) => b.marks.includes(n))).toEqual([1]);
    for (const { marks } of c.layers) {
      expect(marks.map((n, i) => (marks[i + 1] ?? c.size + 1) - n)).toEqual(
        Array(marks.length).fill(c.size / marks.length),
      );
    }
  }
});
test('Tīntāl gestures, Maqsum prototype and the Paku Alaman Udan Mas example use distinct markers including the missing kempul and the joint closing stroke.', () => {
  const [tal, maqsum, java] = cycles.slice(5);
  expect(tal.size).toBe(16);
  expect(tal.layers.map((l) => [l.label.en, l.marks])).toEqual([
    ['Clap', [1, 5, 13]],
    ['Wave', [9]],
  ]);
  expect(maqsum.size).toBe(8);
  expect(maqsum.layers.map((l) => [l.label.en, l.marks])).toEqual([
    ['Dum', [1, 5]],
    ['Tak', [2, 4, 7]],
  ]);
  expect(maqsum.layers[0].hz).toBeLessThan(maqsum.layers[1].hz);
  expect(java.size).toBe(16);
  expect(java.layers.map((l) => [l.label.en, l.marks])).toEqual([
    ['Kenong', [4, 8, 12, 16]],
    ['Kempul', [6, 10, 14]],
    ['Kethuk', [1, 3, 5, 7, 9, 11, 13, 15]],
    ['Gong', [16]],
  ]);
  expect(java.layers.some((l) => l.marks.includes(2))).toBe(false);
});
test('Feedback identifies the first missing or stray attack regardless of input order. Invalid or repeated slot numbers cannot represent a single layer.', () => {
  for (const c of cycles)
    for (const [part, layer] of c.layers.entries()) {
      expect(checkLayer(c, part, [...layer.marks].reverse())).toMatchObject({
        correct: true,
        slot: null,
      });
      expect(checkLayer(c, part, [])).toMatchObject({
        correct: false,
        slot: layer.marks[0],
      });
    }
  const extra = checkLayer(cycles[3], 0, [1, 2, 5]);
  expect(extra.slot).toBe(2);
  expect(extra.feedback.ru).toContain('Лишняя');
  expect(checkLayer(cycles[4], 0, [1, 4, 10]).feedback.de).toContain('Feld 7.');
  for (const [part, marks] of [
    [-1, []],
    [0.2, []],
    [2, []],
    [0, [0]],
    [1, [7]],
    [1, [1.5]],
    [1, [NaN]],
    [1, [2, 2]],
    [1, [1, 2, 3, 4, 5, 6, 7]],
  ]) {
    expect(() => checkLayer(cycles[3], part, marks)).toThrow(RangeError);
  }
  expect(() => cycleStep({ ...cycles[0], size: 999 }, 0, [], 'model')).toThrow(
    RangeError,
  );
});
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const passage = (pcm, index) =>
  pcm.subarray(index * slotSamples, (index + 1) * slotSamples);
function peak(values) {
  let result = 0;
  for (const value of values) result = Math.max(result, Math.abs(value));
  return result;
}
test('Two passes fit a bounded mono sample. Every onset and release is smooth and every target stroke drops out only on the second pass.', () => {
  expect(slotMs).toBe(300);
  expect(slotSamples).toBe(3600);
  for (const c of cycles) {
    const reference = planListenStep(cycleStep(c, 0, [], 'model'));
    expect(reference.total).toBeCloseTo(c.size * 0.6, 8);
    const { pcm, sampleRate, cycle } = reference.sample;
    expect(cycle).toBe(true);
    expect(sampleRate).toBe(12000);
    expect(pcm.length).toBeLessThanOrEqual(115200);
    expect(peak(pcm)).toBeLessThan(0.7);
    expect(
      same(pcm.subarray(0, pcm.length / 2), pcm.subarray(pcm.length / 2)),
    ).toBe(true);
    for (const [part, layer] of c.layers.entries()) {
      const sound = (mode, marks = []) =>
        cycleStep(c, part, marks, mode).synth().pcm;
      const guided = sound('hold'),
        solo = sound('solo'),
        empty = sound('mine');
      expect(same(pcm, sound('mine', layer.marks))).toBe(true);
      for (let i = 0; i < c.size; i++) {
        const cue = passage(pcm, i);
        expect(cue[0]).toBe(0);
        expect(Math.abs(cue[1])).toBeLessThan(0.001);
        expect(peak(cue.subarray(2304))).toBe(0);
        expect(same(cue, passage(guided, i))).toBe(true);
        const hidden = passage(guided, i + c.size);
        expect(same(hidden, passage(empty, i))).toBe(true);
        const expected = layer.marks.includes(i + 1);
        expect(!same(cue, hidden)).toBe(expected);
        expect(peak(passage(solo, i)) > 0.08).toBe(expected);
      }
    }
  }
  expect(cyclesListening.map(planListenStep).map((p) => p.total)).toEqual([
    4.2, 4.2, 3.6, 7.2,
  ]);
  expect(Object.keys(cycleModeLabels)).toHaveLength(4);
});
test('Practice varies hand and long beat, with answers tied to the correct cultural and metrical meaning.', () => {
  const tasks = Array.from({ length: 30 }, (_, i) => cyclesQuestion(i));
  const answer = (i) => tasks[i].options[tasks[i].answer].label.en;
  expect([0, 10, 20].map(answer)).toEqual([
    '1 · 3 · 5',
    '1 · 4 · 6',
    '1 · 3 · 6',
  ]);
  expect([1, 11, 2, 12].map(answer)).toEqual([
    '1 · 3 · 5',
    '1 · 4',
    '1 · 4 · 7 · 10',
    '1 · 5 · 9',
  ]);
  expect([3, 4, 5, 6, 7, 8, 9].map(answer)).toEqual([
    '1',
    'Wave',
    '2 · 4 · 7',
    'Gong',
    'No',
    'No',
    'The count alone cannot identify them',
  ]);
  for (const q of tasks) {
    for (const text of [
      q.prompt,
      ...q.hints,
      ...q.options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(text);
    for (const lang of ['en', 'ru', 'de']) {
      expect(q.hints[0][lang]).not.toBe(q.hints[1][lang]);
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(2);
      expect(new Set(q.options.map((o) => o.feedback[lang])).size).toBe(2);
    }
  }
  for (const bad of [-1, 0.2, Infinity, NaN])
    expect(() => cyclesQuestion(bad)).toThrow(RangeError);
});
