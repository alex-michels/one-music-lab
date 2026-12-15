import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/chord-symbols.ts';
import sources from '../lib/content/chord-symbols-sources.ts';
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
  chordNotes,
  chordPitch,
  chordSymbolsListening,
  chordSymbolsQuestion,
  codes,
  contextStep,
  families,
  harmony,
  languages,
  reasonFor,
  settings,
  sizes,
  stack,
  stackStep,
} from '../lib/chord-symbols.ts';

test('H03 connects each historical convention to its source and keeps all four analyses together', () => {
  const { topic, lesson, experiment, concepts, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'chord-structure',
    module: 'H03',
    roadmapIds: ['166', '167', '168', '169'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'sevenths',
    'cadences',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-chord-symbols');
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  const expected = new Set([
    ...ids,
    'source-102',
    'source-103',
    'source-110',
    'source-111',
  ]);
  expect(new Set(exercises[0].sourceIds)).toEqual(expected);
  const used = new Set();
  for (const entry of concepts) {
    const c = conceptSchema.parse(entry);
    expect(topic.conceptIds).toContain(c.id);
    for (const id of [c.sourceId, ...c.furtherSourceIds]) used.add(id);
    for (const lang of ['en', 'ru', 'de'])
      expect(c.body[lang].length).toBeGreaterThan(55);
  }
  expect(used).toEqual(expected);
  const byTitle = (title) => concepts.find((c) => c.title.en === title);
  expect(byTitle('Functional notation').body.en).toContain('Hugo Riemann');
  expect(byTitle('Silent reference chord').body.ru).toContain('(D⁷) [S]');
  expect(byTitle('Mixed-interval chord').body.de).toContain('D–G–H–C');
});

test('The same pitch classes spell ascending perfect fourths and fifths in different registers', () => {
  const fourths = stack(50, [4, 4]);
  const fifths = stack(48, [5, 5]);
  expect(fourths.notes).toEqual([50, 55, 60]);
  expect(fourths.gaps).toEqual([5, 5]);
  expect(fifths.notes).toEqual([48, 55, 62]);
  expect(fifths.gaps).toEqual([7, 7]);
  expect(new Set(fifths.notes.map((n) => n % 12))).toEqual(
    new Set(fourths.notes.map((n) => n % 12)),
  );
  expect(families[fourths.family].ru).toBe('Кварты');
  expect(families[fifths.family].de).toBe('Quinten');
  expect(stack(48, [4, 4])).toMatchObject({
    notes: [48, 53, 59],
    gaps: [5, 6],
    family: 3,
    augmented: true,
  });
  expect(stack(50, [4, 3, 2])).toMatchObject({
    notes: [50, 55, 59, 60],
    gaps: [5, 4, 1],
    family: 0,
  });
  expect(stack(48, [2, 2, 2])).toMatchObject({
    notes: [48, 50, 52, 53],
    family: 1,
  });
  expect(stack(48, [4, 5]).repeated).toBe(true);
  expect(chordNotes([58, 59, 60]).de).toBe('b · h · c′');
  expect(chordPitch(41).ru).toBe('фа большой октавы');
  expect(chordPitch(43).de).toBe('G');
  expect(chordPitch(66).ruMarkup).toBe('[[фа-диез]] первой октавы');
  expect(chordPitch(74).ru).toBe('ре второй октавы');
});

test('All 160 white-key stacks keep diatonic spelling and the arpeggio plays precisely the simultaneous pitches', () => {
  let count = 0;
  const natural = [0, 2, 4, 5, 7, 9, 11];
  for (const bass of [48, 50])
    for (const a of sizes)
      for (const b of sizes)
        for (const c of [0, ...sizes]) {
          const intervals = c ? [a, b, c] : [a, b];
          const { notes } = stack(bass, intervals);
          expect(notes[0]).toBe(bass);
          for (const [i, n] of intervals.entries()) {
            const p = natural.indexOf(notes[i] % 12),
              q = natural.indexOf(notes[i + 1] % 12);
            expect(((q - p + 7) % 7) + 1).toBe(n);
          }
          const simultaneous = planListenStep(stackStep(notes, false));
          const split = planListenStep(stackStep(notes, true));
          expect(simultaneous.spacing).toBe(0);
          expect(split.spacing).toBeGreaterThan(split.duration);
          expect(split.frequencies).toEqual(simultaneous.frequencies);
          expect(split.total).toBeLessThan(3);
          count++;
        }
  expect(count).toBe(160);
});

test('The reading of C/E changes with the key. C7 can need a flat in the figures even though it keeps its sounding pitches', () => {
  const expected = [
    ['C/E', 'I⁶', 'T₃', '6'],
    ['C/E', 'IV⁶', 'S₃', '6'],
    ['C/E', 'V⁶', 'D₃', '6'],
    ['C7', 'V⁷/IV', '(D⁷)', '♭7'],
    ['C7', 'V⁷', 'D⁷', '7'],
  ];
  for (const [i, row] of expected.entries()) {
    const a = harmony(i, false),
      b = harmony(i, true);
    expect(codes.map((k) => a[k])).toEqual(row);
    expect(codes.map((k) => b[k])).toEqual(row);
    expect(a.tones).toEqual(i < 3 ? [52, 55, 60, 64] : [48, 55, 58, 64]);
    expect(b.tones).toEqual(i < 3 ? [52, 60, 64, 67] : [48, 58, 64, 67]);
    expect(a.bass).toEqual(b.bass);
    expect(a.rowNotes.filter((_, k) => k !== a.focus)).toEqual(
      b.rowNotes.filter((_, k) => k !== b.focus),
    );
    const plan = planListenStep(contextStep(i, true, languages.role));
    expect(plan.voicesPerChord).toBe(4);
    expect(plan.frequencies).toHaveLength(a.row.length * 4);
    expect(plan.total).toBeLessThan(4.2);
  }
  expect(reasonFor(0, 'lead').en).toContain('C/E');
  expect(reasonFor(4, 'lead').ru).toContain('си-бемоль');
  expect(reasonFor(2, 'figures').en).toContain('third');
  expect(reasonFor(3, 'figures').en).toContain('explicit flat');
  expect(reasonFor(4, 'figures').en).toContain('signature');
  expect(settings[3].row.join(' → ')).toBe('C7 → F → G7 → C');
});

test('The listening contrasts change the bass or context while preserving a controlled comparison', () => {
  const [fourths, fifths, c, g] = chordSymbolsListening.map(planListenStep);
  expect(fourths.frequencies[0]).toBeCloseTo(146.832, 3);
  expect(fifths.frequencies[0]).toBeCloseTo(130.813, 3);
  expect(fourths.frequencies[1]).toBe(fifths.frequencies[1]);
  expect(c.frequencies.slice(4, 8)).toEqual(g.frequencies.slice(4, 8));
  expect(c.frequencies[12]).toBeCloseTo(130.813, 3);
  expect(g.frequencies[12]).toBeCloseTo(97.999, 3);
  expect(c.total).toBeCloseTo(4.1);
});

test('Each cycle covers structure, four notation tasks per setting and four distinct transfer problems', () => {
  const cycle = Array.from({ length: 30 }, (_, i) => chordSymbolsQuestion(i));
  for (const lang of ['en', 'ru', 'de']) {
    expect(new Set(cycle.map((q) => q.prompt[lang])).size).toBe(30);
    for (const q of cycle) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      for (const option of q.options)
        expect(option.feedback[lang].length).toBeGreaterThan(14);
    }
  }
  const answers = cycle.map((q) => q.options[q.answer].label.en);
  expect(answers.slice(0, 6)).toEqual([
    'Fourths',
    'C/E',
    'I⁶',
    'T₃',
    '6',
    'C/E',
  ]);
  expect(answers.slice(6, 11)).toEqual(['Fifths', 'C/E', 'IV⁶', 'S₃', '6']);
  expect(answers[11]).toContain('does not sound');
  expect(answers[17]).toContain('octave to a seventh');
  expect(answers.slice(18, 23)).toEqual([
    'Mixed spacing',
    'C7',
    'V⁷/IV',
    '(D⁷)',
    '♭7',
  ]);
  expect(answers[23]).toContain('fifth stack');
  expect(answers.slice(24)).toEqual([
    'Fourths',
    'C7',
    'V⁷',
    'D⁷',
    '7',
    'Thirds',
  ]);
  expect(chordSymbolsQuestion(30)).toEqual(cycle[0]);
});

test('Malformed intervals, unsupported pitches and non-integral settings cannot produce audio', () => {
  for (const args of [
    [49, [4, 4]],
    [50, [3]],
    [48, [1, 4]],
    [48, [2, 3, 4, 5]],
  ])
    expect(() => stack(...args)).toThrow(RangeError);
  for (const n of [40, 75, 61, 62.5, NaN])
    expect(() => chordPitch(n)).toThrow(RangeError);
  for (const values of [
    [50, 55],
    [47, 51, 55],
    [50, 60, 75],
    [50, 55, 55],
    [50, 55.2, 60],
  ])
    expect(() => stackStep(values, true)).toThrow(RangeError);
  for (const i of [5, -1, 1.5, Infinity])
    expect(() => harmony(i, true)).toThrow(RangeError);
  for (const i of [NaN, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])
    expect(() => chordSymbolsQuestion(i)).toThrow(RangeError);
});
