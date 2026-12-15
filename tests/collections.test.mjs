import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/collections.ts';
import sources from '../lib/content/collections-sources.ts';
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
  analyse,
  assessPhrase,
  collectionPitch,
  collectionStep,
  collectionsListening,
  collectionsQuestion,
  compareModel,
  keyboard,
  models,
  positions,
  range,
  tonics,
} from '../lib/collections.ts';

test('V02 connects the four curriculum items with sources on analysis, pedagogy and cultural scope', () => {
  const { topic, lesson, experiment, concepts, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'pitch-collections',
    module: 'V02',
    roadmapIds: ['146', '147', '148', '149'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual(['scales']);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-collections');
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
  expect(byTitle('Pentatonic scale').body.en).toContain('yona-nuki');
  expect(byTitle('Diminished scale').body.ru).toContain('0, 3, 6 и 9');
  expect(byTitle('Chromatic scale').body.de).toContain('Schreibweise');
});

const degrees = [
  [0, 2, 4, 7, 9],
  [0, 3, 5, 7, 10],
  [0, 2, 4, 6, 8, 10],
  range(12),
  [0, 1, 3, 4, 6, 7, 9, 10],
  [0, 2, 3, 5, 6, 8, 9, 11],
  [0, 1, 4, 5, 8, 9],
  [0, 1, 3, 4],
  [0, 1, 4, 5],
];
const counts = [12, 12, 2, 1, 3, 3, 4, 3, 4];
test('All nine models close once, and the number of transpositions agrees with enumerating the distinct sets', () => {
  for (const [i, m] of models.entries()) {
    const notes = positions(m.gaps, m.period);
    expect(notes).toEqual(degrees[i]);
    const all = range(m.period).map((k) => analyse(notes, m.period, k, false));
    const distinct = new Set(all.map(({ changed }) => changed.join(' ')));
    expect(distinct.size).toBe(counts[i]);
    expect(all[0].distinct).toBe(distinct.size);
    expect(all[0].gaps).toEqual(m.gaps);
    expect(all[0].closing).toBe(m.period);
    expect(all[0].shifts).toEqual(
      range(m.period).filter((n) => n > 0 && n % counts[i] === 0),
    );
    const mirror = analyse(notes, m.period, 0, true);
    for (const k of range(m.period)) {
      const reflected = analyse(notes, m.period, k, true);
      const back = analyse(reflected.changed, m.period, k, true);
      expect(back.changed).toEqual(notes);
      expect(reflected.added.length === 0).toBe(mirror.reflections.includes(k));
      expect(reflected.removed).toHaveLength(reflected.added.length);
    }
    expect(compareModel(m, notes).en).toContain('Every step matches');
  }
});

test('The major pentatonic reflects onto itself at index 4 but no rotation within an octave does this', () => {
  const m = analyse([4, 0, 9, 2, 7], 12, 4, true);
  expect(m.shifts).toEqual([]);
  expect(m.reflections).toEqual([4]);
  expect(m.changed).toEqual([0, 2, 4, 7, 9]);
  expect([0, 4, 7, 2, 0].map((n) => m.mapping[n])).toEqual([4, 0, 9, 2, 4]);
  const shift = analyse(degrees[0], 12, 2, false);
  expect(shift.added).toEqual([6, 11]);
  expect(shift.removed).toEqual([0, 7]);
  expect(shift.changed).toEqual([2, 4, 6, 9, 11]);
  expect(analyse(shift.changed, 12, 0, false).closing).toBe(14);
  expect(analyse([0, 2, 5], 12, 0, false).reflections).toEqual([]);
  expect(analyse([0], 6, 5, false).gaps).toEqual([6]);
});

test('Feedback identifies the first wrong step, including an extra note before closure and the first missing degree', () => {
  const m = models[0];
  expect(compareModel(m, [0]).en).toContain('Add position 2');
  expect(compareModel(m, [0, 2, 3, 4, 7, 9]).en).toContain('Remove position 3');
  expect(compareModel(m, [0, 2, 4, 7, 9, 11]).ru).toContain(
    'Уберите позицию 11',
  );
  expect(compareModel(m, [0, 2, 4, 7]).de).toContain('Ergänze Position 9');
  expect(compareModel(m, [9, 7, 4, 2, 0]).de).toContain(
    'Alle Schritte stimmen',
  );
});

test('Creative rubric distinguishes outside notes, weak variety, ending and absent characteristic move, then accepts alternatives', () => {
  const m = models[0],
    set = degrees[0];
  expect(assessPhrase(m, set, [0, 4, 5, 2, 0]).en).toContain(
    'Note 3 uses position 5',
  );
  expect(assessPhrase(m, set, [0, 4, 7, 0, 2]).en).toContain('fifth attack');
  expect(assessPhrase(m, set, [0, 2, 0, 2, 0]).en).toContain('three different');
  expect(assessPhrase(m, set, [0, 2, 4, 2, 0]).en).toContain('3 semitones');
  expect(assessPhrase(models[3], degrees[3], [0, 2, 4, 2, 0]).de).toContain(
    '1 Halbtonschritt ',
  );
  expect(assessPhrase(m, [0, 4, 7], [0, 4, 7, 4, 0]).en).toContain(
    'Add position 2',
  );
  expect(assessPhrase(m, [0, 4, 7, 8, 9], [0, 4, 7, 4, 0]).en).toContain(
    'Add position 2',
  );
  expect(assessPhrase(m, set, [0, 4, 7, 2, 0]).en).toContain('Notes 2 and 3');
  expect(assessPhrase(m, set, [7, 4, 7, 4, 0]).ru).toContain('Фраза подходит');
  for (const [i, model] of models.entries()) {
    const set = degrees[i];
    const leads = set.filter((n, j) => set[j + 1] - n === model.leap);
    expect(leads.length).toBeGreaterThan(0);
    const a = leads[0],
      b = a + model.leap,
      c = set.find((n) => n !== a && n !== b);
    expect(assessPhrase(model, set, [a, b, c, a, 0]).en).toContain(
      'phrase fits',
    );
  }
});

test('Equal-tempered examples include the return and retain the same intervals under all twelve choices of tonic', () => {
  const plans = collectionsListening.map(planListenStep);
  expect(plans.map((p) => p.frequencies.length)).toEqual([6, 7, 13, 9]);
  for (const p of plans) {
    expect(p.frequencies.at(-1) / p.frequencies[0]).toBeCloseTo(2, 10);
    expect(p.total).toBeCloseTo(p.frequencies.length * 0.375 - 0.04, 8);
  }
  for (const root of tonics) {
    for (const period of [6, 8, 12]) {
      const plan = planListenStep(
        collectionStep(models[0].name, root, [0, period]),
      );
      expect(plan.frequencies[1] / plan.frequencies[0]).toBeCloseTo(
        2 ** (period / 12),
        10,
      );
    }
  }
  expect(keyboard(60, [0, 4, 7, 12]).en).toBe('C4 · E4 · G4 · C5');
  expect(keyboard(60, [10, 11, 12]).de).toBe('b′ · h′ · c″');
  expect(collectionPitch(63).ruMarkup).toBe('[[ми-бемоль]] первой октавы');
  expect(collectionPitch(94).ru).toBe('си-бемоль третьей октавы');
  expect(collectionStep(models[0].name, 71, [23]).midis).toEqual([94]);
});

test('All 21 study tasks have distinct prompts, checks for closure and minimal shifts, feedback and transfer across contexts', () => {
  const cycle = Array.from({ length: 21 }, (_, i) => collectionsQuestion(i));
  for (const lang of ['en', 'ru', 'de']) {
    expect(new Set(cycle.map((q) => q.prompt[lang])).size).toBe(21);
    for (const q of cycle) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      for (const option of q.options)
        expect(option.feedback[lang].length).toBeGreaterThan(14);
    }
  }
  const answers = cycle.map((q) => q.options[q.answer].label.en);
  for (let i = 0; i < degrees.length; i++) {
    const index = i * 2 + Math.floor(i / 3);
    expect(answers[index]).toBe('Positions ' + degrees[i].join(' · '));
    expect(answers[index + 1]).toBe('Shift ' + counts[i]);
  }
  expect(answers[6]).toContain('without semitones');
  expect(answers[13]).toBe('C4 · E4 · G4 · D4 · C4');
  expect(answers[20]).toBe('Position 7');
  expect(collectionsQuestion(21)).toEqual(cycle[0]);
});

test('Malformed step patterns, selections, phrases and unbounded playback cannot become exercises', () => {
  for (const [steps, p] of [
    [[2, 2], 12],
    [[1, -1, 6], 6],
    [[1.5, 4.5], 6],
    [range(7), 6],
    [[2, 2, 3], 7],
  ])
    expect(() => positions(steps, p)).toThrow(RangeError);
  for (const args of [
    [[], 12, 1],
    [[1], 5, 0],
    [[0, 0], 8, 1],
    [[0, 6], 6, 3],
    [[0.1], 6, 0],
    [[1], 6, 6],
    [range(7), 6, 1],
  ])
    expect(() => analyse(...args, false)).toThrow(RangeError);
  expect(() => compareModel(models[0], [1, 2, 3])).toThrow(RangeError);
  for (const phrase of [[0], [1, 2, 3, 4, 12]])
    expect(() => assessPhrase(models[0], [0], phrase)).toThrow(RangeError);
  for (const n of [59, 95, 60.5])
    expect(() => collectionPitch(n)).toThrow(RangeError);
  for (const [root, notes] of [
    [59, [0]],
    [60, []],
    [61, [24]],
    [62, [0.5]],
    [60, range(14)],
    [60, [-1]],
  ])
    expect(() => collectionStep(models[0].name, root, notes)).toThrow(
      RangeError,
    );
  for (const i of [NaN, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])
    expect(() => collectionsQuestion(i)).toThrow(RangeError);
});
