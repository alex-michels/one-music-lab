import { test, expect } from 'vitest';
import content from '../lib/content/topics/figured-bass.ts';
import {
  bassStudies,
  readPitch,
  expandBass,
  upperChoices,
  checkBass,
  realizations,
  lineStep,
  sightChoices,
  figuredBassQuestion,
  figuredBassListening,
} from '../lib/figured-bass.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import { pitchName } from '../lib/notation.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';
import sources from '../lib/content/figured-bass-sources.ts';
const expand = (i) =>
  expandBass(bassStudies[i].events[0], bassStudies[i].signature);
const names = (i) => expand(i).map((n) => pitchName(n.pitch, 'en'));
test('Separate key signature, standalone signs, numbered signs and Kittel’s full right hand', () => {
  expect(names(0)).toEqual(['E', 'G', 'C']);
  expect(names(1)).toEqual(['G', 'C', 'E']);
  expect(names(2)).toEqual(['B♭', 'D', 'G']);
  expect(names(3)).toEqual(['F', 'A', 'D']);
  expect(names(4)).toEqual(['C', 'F♯', 'A']);
  expect(names(5)).toEqual(['G♯', 'B', 'E']);
  expect(names(6)).toEqual(['D', 'F', 'G']);
  expect(names(10)).toEqual(['B', 'D', 'F']);
  expect(names(11)).toEqual(['A', 'C', 'D']);
  expect(expandBass({ bass: 'D3', figure: '' }, 'G')[0].pitch.midi).toBe(54);
  expect(expandBass({ bass: 'D3', figure: '♯' }).map((n) => n.n)).toEqual([
    3, 5, 8,
  ]);
  expect(readPitch('G#3').midi).toBe(readPitch('Ab3').midi);
  for (const value of ['C', 'B##4', 'H3', 'C6', 'D1'])
    expect(() => readPitch(value)).toThrow(RangeError);
  expect(() => expandBass({ bass: 'C3', figure: '9' })).toThrow(RangeError);
});
test('Every historical study has at least two playable voicings. The three top notes of a basic triad are all available.', () => {
  for (const study of bassStudies) {
    const solutions = realizations(study);
    expect(solutions.length, study.label.en).toBeGreaterThanOrEqual(2);
    for (const line of solutions) {
      expect(line).toHaveLength(study.events.length);
      expect(checkBass(study, line).correct).toBe(true);
      for (const chord of line)
        for (const note of chord.slice(1))
          expect(upperChoices(study)).toContain(note);
    }
  }
  const tops = new Set(
    realizations(bassStudies[0]).map((line) => line[0][3][0]),
  );
  expect([...tops].sort()).toEqual(['C', 'E', 'G']);
  expect(() => realizations({})).toThrow(RangeError);
});
test('Distinguish bass, spelling, missing notes, hand span and crossings from correct alternative realizations', () => {
  const testGrip = (n, grip) => checkBass(bassStudies[n], [grip]).reason;
  expect(testGrip(0, ['C3', 'E3', 'G3', 'C4'])).toBe('ok');
  expect(testGrip(0, ['C3', 'C4', 'E4', 'G4'])).toBe('ok');
  expect(testGrip(0, ['C3', '', 'G3', 'C4'])).toBe('incomplete');
  expect(testGrip(0, ['C3', 'G3', 'C4'])).toBe('incomplete');
  expect(testGrip(0, ['C4', 'E3', 'G3', 'C4'])).toBe('bass');
  expect(testGrip(0, ['C3', 'G3', 'E3', 'C4'])).toBe('order');
  expect(testGrip(0, ['C3', 'E3', 'G3', 'C5'])).toBe('spacing');
  expect(testGrip(0, ['C3', 'F3', 'G3', 'C4'])).toBe('tones');
  expect(testGrip(2, ['G2', 'A#3', 'D4', 'G4'])).toBe('spelling');
  expect(testGrip(2, ['G2', 'Bb3', 'D4', 'G4'])).toBe('ok');
  expect(testGrip(3, ['D3', 'F#3', 'A3', 'D4'])).toBe('spelling');
  expect(() => checkBass(bassStudies[0], [])).toThrow(RangeError);
  expect(() => checkBass(bassStudies[0], [[], []])).toThrow(RangeError);
});
test('Voice continuity is checked on the actual pair. Require preparation and resolution in the same part.', () => {
  const tryLine = (n, ...line) => checkBass(bassStudies[n], line);
  expect(
    tryLine(9, ['C3', 'E3', 'G3', 'C4'], ['D3', 'F3', 'A3', 'D4']),
  ).toMatchObject({ reason: 'parallel', voices: [1, 3], index: 1 });
  expect(
    tryLine(9, ['C3', 'G3', 'C4', 'E4'], ['D3', 'F3', 'A3', 'D4']).correct,
  ).toBe(true);
  expect(
    tryLine(5, ['E3', 'G#3', 'B3', 'E4'], ['A2', 'E3', 'A3', 'C4']).reason,
  ).toBe('resolution');
  expect(
    tryLine(6, ['B2', 'G3', 'D4', 'F4'], ['C3', 'G3', 'C4', 'E4']).correct,
  ).toBe(true);
  expect(
    tryLine(6, ['B2', 'G3', 'D4', 'F4'], ['C3', 'C4', 'E4', 'G4']).reason,
  ).toBe('resolution');
  expect(
    tryLine(7, ['G2', 'G3', 'C4', 'E4'], ['G2', 'D3', 'G3', 'B3']).reason,
  ).toBe('resolution');
  expect(
    tryLine(8, ['C3', 'G3', 'C4', 'E4'], ['G2', 'C4', 'D4', 'G4']).reason,
  ).toBe('resolution');
  expect(
    tryLine(
      8,
      ['C3', 'G3', 'C4', 'E4'],
      ['G2', 'G3', 'C4', 'D4'],
      ['G2', 'D3', 'G3', 'B3'],
    ).reason,
  ).toBe('resolution');
});
test('The sight-reading choices contain exactly one playable continuation at each step. An incorrect register or wrong chord member is not counted.', () => {
  for (const study of bassStudies) {
    const line = [];
    for (let i = 0; i < study.events.length; i++) {
      const choices = sightChoices(study, i);
      const valid = choices.filter(
        (g) => checkBass(study, [...line, g]).correct,
      );
      expect(valid).toHaveLength(1);
      line.push(valid[0]);
    }
  }
  expect(() => sightChoices(bassStudies[0], 1)).toThrow(RangeError);
  expect(() => sightChoices(bassStudies[0], 0.5)).toThrow(RangeError);
});
test('Fixed listening examples use four simultaneous notes per event. Duration is bounded.', () => {
  expect(figuredBassListening).toHaveLength(4);
  const plans = figuredBassListening.map(planListenStep);
  expect(plans.map((p) => p.frequencies.length)).toEqual([8, 8, 8, 12]);
  for (const plan of plans) {
    expect(plan.voicesPerChord).toBe(4);
    expect(plan.total).toBeLessThan(5);
  }
  for (const bad of [[], [[]], Array(5).fill(['C3', 'E3', 'G3', 'C4'])])
    expect(() => lineStep(bad, {})).toThrow(RangeError);
});
test('The practice set explains blocked and horizontal figures and separates historical conventions from local constraints', () => {
  for (const source of sources)
    expect(sourceSchema.parse(source).verification).toBe('checked');
  const q = Array.from({ length: 10 }, (_, i) => figuredBassQuestion(i));
  expect(q.map((task) => task.options[task.answer].label.ru)).toEqual([
    'Терция',
    'фа-диез',
    'фа',
    'Терция',
    'Последовательно',
    '5/3',
    'Нет',
    'Параллельные квинты',
    'Вести бас и пульс',
    '3 + 8',
  ]);
  for (const task of q) {
    for (const value of [
      task.prompt,
      ...task.hints,
      ...task.options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(value);
    for (const lang of ['en', 'ru', 'de']) {
      expect(task.hints[0][lang]).not.toBe(task.hints[1][lang]);
      expect(new Set(task.options.map((o) => o.label[lang])).size).toBe(2);
      expect(new Set(task.options.map((o) => o.feedback[lang])).size).toBe(2);
    }
  }
  for (const value of [-1, 0.5, Infinity])
    expect(() => figuredBassQuestion(value)).toThrow(RangeError);
});
test('A historical model, local constraints and a reading task link to the four H04 requirements', () => {
  expect(content.topic.kind).toBe('sign');
  expect(content.topic.roadmapIds).toEqual(['170', '171', '172', '173']);
  expect(content.topic.prerequisites).toEqual(['sevenths', 'cadences']);
  expect(content.lesson.prerequisites).toEqual(['sevenths', 'articulation']);
  expect(
    content.lesson.paragraphs.some((p) =>
      p.ruMarkup?.includes('[[си]] большой октавы'),
    ),
  ).toBe(true);
  for (const entry of sources)
    expect(content.exercises[0].sourceIds).toContain(entry.id);
  expect(content.concepts.map((c) => c.title.ru)).toEqual(
    expect.arrayContaining([
      'Генерал-бас',
      'Знак альтерации в цифровке',
      'Игра генерал-баса с листа',
    ]),
  );
});
test('A valid chord in the wrong register for the connecting voices is a local leap fault', () => {
  expect(
    checkBass(bassStudies[9], [
      ['C3', 'E3', 'G3', 'C4'],
      ['D3', 'D4', 'F4', 'A4'],
    ]),
  ).toMatchObject({ reason: 'leap', voices: [2], index: 1 });
});
