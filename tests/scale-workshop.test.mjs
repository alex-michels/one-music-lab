import { expect, test } from 'vitest';
import {
  forms,
  keyName,
  moveFifth,
  noteNames,
  sameTonic,
  scalePlan,
  scaleQuestion,
  signatureNames,
  signatures,
  tasks,
} from '../lib/scale-workshop.ts';
import { pitchName } from '../lib/notation.ts';
import { MAX_LISTEN_SECONDS, planListenStep } from '../lib/lesson-listening.ts';
import {
  conceptSchema,
  lessonSchema,
  sourceSchema,
  topicSchema,
} from '../lib/content/schema.ts';
import scales from '../lib/content/topics/scales.ts';
import sources from '../lib/content/scale-sources.ts';

test('Major scales keep the written degree even when a white key has another name', () => {
  const names = (s, lang) =>
    scalePlan(s, 'major', 'up').notes.map((n) => pitchName(n, lang));
  expect(names(2, 'en')).toEqual(['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯', 'D']);
  expect(names(-7, 'de')).toEqual([
    'Ces',
    'Des',
    'Es',
    'Fes',
    'Ges',
    'As',
    'B',
    'Ces',
  ]);
  expect(names(7, 'ru')).toEqual([
    'до-диез',
    'ре-диез',
    'ми-диез',
    'фа-диез',
    'соль-диез',
    'ля-диез',
    'си-диез',
    'до-диез',
  ]);
  expect(keyName(-2, 'major').de).toBe('B-Dur');
  expect(keyName(2, 'natural').de).toBe('h-Moll');
  expect(keyName(7, 'harmonic').ruMarkup).toBe('[[ля-диез]] минор');
  expect(signatureNames(0).ru).toBe('Без знаков');
  expect(signatureNames(7).en).toBe('F♯ · C♯ · G♯ · D♯ · A♯ · E♯ · B♯');
  expect(signatureNames(-7).de).toBe('B · Es · As · Des · Ges · Ces · Fes');
});

test('The three A minor endings and the descending melodic form have distinct intervals and syllables', () => {
  const tune = (f, dir = 'up') => scalePlan(0, f, dir).notes;
  const endings = (f) =>
    tune(f)
      .slice(4)
      .map((n) => [n.midi, n.syllable, n.raised]);
  expect(endings('natural')).toEqual([
    [76, 'sol', false],
    [77, 'le', false],
    [79, 'te', false],
    [81, 'do', false],
  ]);
  expect(endings('harmonic')).toEqual([
    [76, 'sol', false],
    [77, 'le', false],
    [80, 'ti', true],
    [81, 'do', false],
  ]);
  expect(endings('melodic')).toEqual([
    [76, 'sol', false],
    [78, 'la', true],
    [80, 'ti', true],
    [81, 'do', false],
  ]);
  expect(tune('melodic', 'down')).toEqual(tune('natural').reverse());
  expect(tune('harmonic', 'down')).toEqual(tune('harmonic').reverse());
  expect(noteNames(scalePlan(7, 'harmonic', 'up').notes.slice(5)).ru).toBe(
    'фа-диез · соль-дубль-диез · ля-диез',
  );
});

test('Every signature uses its relative pair and an octave of seven different written degrees in either direction', () => {
  expect(signatures).toHaveLength(15);
  for (const s of signatures) {
    const major = scalePlan(s, 'major', 'up').notes;
    const natural = scalePlan(s, 'natural', 'up').notes;
    expect(major[5].midi % 12).toBe(natural[0].midi % 12);
    for (const f of Object.keys(forms)) {
      for (const d of ['up', 'down']) {
        const { notes, gaps } = scalePlan(s, f, d);
        const first = notes[0];
        expect(notes[7].midi - first.midi).toBe(d === 'up' ? 12 : -12);
        expect(notes.map((n) => n.degree)).toEqual(
          d === 'up' ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1],
        );
        expect(new Set(notes.slice(0, 7).map((n) => n.letter)).size).toBe(7);
        expect(gaps.reduce((total, x) => total + x)).toBe(12);
        expect(Math.max(...gaps)).toBe(f === 'harmonic' ? 3 : 2);
        if (f === 'natural' || f === 'major') {
          const altered = notes.slice(0, 7).filter((n) => n.accidental);
          expect(altered).toHaveLength(Math.abs(s));
          for (const n of altered) {
            expect(n.accidental).toBe(Math.sign(s));
            expect(signatureNames(s).en.split(' · ')).toContain(
              pitchName(n, 'en'),
            );
          }
        }
      }
      const other = f === 'major' ? 'natural' : 'major';
      const next = sameTonic(s, f, other);
      expect(scalePlan(next, other, 'up').notes[0].midi).toBe(
        scalePlan(s, f, 'up').notes[0].midi,
      );
    }
  }
});

test('The circle closes after twelve steps in either direction and preserves relative signatures through the seam', () => {
  for (const direction of [1, -1]) {
    let current = 0;
    const visited = new Set();
    for (let i = 0; i < 12; i++) {
      const pitch = scalePlan(current, 'major', 'up').notes[0].midi;
      visited.add(pitch % 12);
      const next = moveFifth(current, direction);
      const moved = scalePlan(next, 'major', 'up').notes[0].midi;
      expect((moved - pitch + 12) % 12).toBe(direction === 1 ? 7 : 5);
      current = next;
    }
    expect(visited.size).toBe(12);
    expect(current).toBe(0);
  }
  expect(moveFifth(7, 1)).toBe(-4);
  expect(moveFifth(-7, -1)).toBe(4);
  expect(sameTonic(6, 'natural', 'melodic')).toBe(6);
  expect(sameTonic(-7, 'major', 'natural')).toBe(2);
});

test('The exercise makes a singer supply a missing tone and distinguishes a minor tonic from the matching major key', () => {
  const tonic = scaleQuestion('tonic', 1);
  expect(tonic.prompt.en).toContain('Minor · B♭ · E♭');
  expect(tonic.cue.en).toBe('B♭ · D · C · B♭ · A · F♯');
  expect(tonic.steps[0].midis).toEqual([70, 74, 72, 70, 69, 66]);
  expect(tonic.steps[1].midis.at(-1)).toBe(67);
  expect(tonic.options[tonic.answer].label.ru).toBe('соль');
  expect(tonic.options.find((o) => o.label.en === 'B♭').feedback.en).toContain(
    'relative key',
  );

  const third = scaleQuestion('degree', 2);
  expect(third.direction).toBe('down');
  expect(third.form).toBe('melodic');
  expect(third.cue.en).toBe('A · G');
  expect(third.options[third.answer].label.en).toBe('F');
  expect(third.hintNumbers).toBe('2');
  const fifth = scaleQuestion('fifth', 0);
  expect(fifth.options[fifth.answer].label.en).toBe('A major');
  expect(fifth.steps[1].midis).toEqual([62, 69]);
  const key = scaleQuestion('signature', 0);
  expect(key.options[key.answer].label.en).toBe('F♯ · C♯');
  expect(key.hintNumbers).toBe('2 – 2 – 1 – 2 – 2 – 2 – 1');
});

test('Five repeatable exercises vary answer position, give distinct choices in each locale and bound both audio cues', () => {
  for (const task of Object.keys(tasks)) {
    const answers = new Set();
    const keys = new Set();
    for (let i = 0; i < 120; i++) {
      const q = scaleQuestion(task, i);
      answers.add(q.answer);
      keys.add(q.signature);
      for (const lang of ['en', 'ru', 'de']) {
        const labels = q.options.map((o) => o.label[lang]);
        expect(new Set(labels).size).toBe(3);
        expect(q.options.map((o) => o.feedback[lang]).join(' ')).not.toMatch(
          /undefined|NaN|\[\[/,
        );
        expect(q.hints.map((h) => h[lang]).every(Boolean)).toBe(true);
        expect(q.prompt[lang]).not.toMatch(/undefined|NaN|\[\[/);
      }
      const answer = q.options[q.answer].label.en;
      if (task === 'form') {
        const [v, vi, vii, viii] = q.steps[0].midis;
        const expected =
          vii - vi === 3
            ? 'Harmonic minor'
            : vi - v === 2
              ? 'Melodic minor'
              : 'Natural minor';
        expect(viii - v).toBe(5);
        expect(answer).toBe(expected);
      }
      if (task === 'tonic' || task === 'degree')
        expect(q.completed.en.split(' · ').at(-1)).toBe(answer);
      if (task === 'fifth')
        expect(Math.abs(q.steps[1].midis[1] - q.steps[1].midis[0])).toBe(7);
      if (task === 'signature')
        expect(answer).toBe(signatureNames(q.signature).en);
      for (const step of q.steps) {
        expect(step.midis.length).toBeGreaterThan(0);
        expect(
          step.midis.every(
            (midi) => Number.isInteger(midi) && midi >= 48 && midi <= 84,
          ),
        ).toBe(true);
        expect(planListenStep(step).total).toBeLessThanOrEqual(
          MAX_LISTEN_SECONDS,
        );
      }
    }
    expect(answers.size).toBe(3);
    expect(keys.size).toBe(15);
  }
});

test('Malformed choices fail explicitly, including inherited object keys', () => {
  for (const invoke of [
    () => scalePlan(8, 'major', 'up'),
    () => scalePlan(0, 'wrong', 'up'),
    () => scalePlan(0, 'major', 'unknown'),
    () => signatureNames(0.5),
    () => moveFifth(8, 1),
    () => moveFifth(0, 0),
    () => scaleQuestion('constructor', 0),
    () => scaleQuestion('degree', NaN),
    () => scaleQuestion('form', -1),
  ])
    expect(invoke).toThrow(RangeError);
});

test('All six roadmap items are linked to localized, sourced definitions with valid note markup', () => {
  expect(topicSchema.parse(scales.topic).roadmapIds).toEqual([
    '033',
    '034',
    '035',
    '036',
    '037',
    '038',
  ]);
  lessonSchema.parse(scales.lesson);
  const known = new Set([
    'source-046',
    ...sources.map((s) => sourceSchema.parse(s).id),
  ]);
  expect(scales.topic.conceptIds).toEqual(scales.concepts.map((c) => c.id));
  for (const c of scales.concepts) {
    expect(known.has(conceptSchema.parse(c).sourceId)).toBe(true);
    for (const source of c.furtherSourceIds ?? [])
      expect(known.has(source)).toBe(true);
  }
  for (const id of known) expect(scales.exercises[0].sourceIds).toContain(id);
});
