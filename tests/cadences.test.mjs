import { test, expect } from 'vitest';
import { cadence, tonalities } from '../lib/cadences.ts';
import { studyQuestion } from '../lib/foundation-study.ts';
import { lessonListening, planListenStep } from '../lib/lesson-listening.ts';
import { pitchName } from '../lib/notation.ts';
import { contentCatalog as catalog } from '../lib/content/catalog.ts';
import { lessonSources } from '../lib/content/adapters.ts';
import { readingOrder } from '../lib/course.ts';

test('The phrase lesson builds on triads and scales, and names the actual source sections beside the exercise', () => {
  const lesson = catalog.lessons.find((record) => record.id === 'cadences');
  expect(lesson.prerequisites).toEqual(['scales', 'chords']);
  for (const id of lesson.prerequisites)
    expect(readingOrder.indexOf(id)).toBeLessThan(
      readingOrder.indexOf(lesson.id),
    );
  const citations = lessonSources.cadences
    .map((source) => source.locator)
    .join(' ');
  for (const name of [
    '§7.1',
    '§7.2',
    '§7.3',
    '§9.4',
    '§7.4',
    '§13.1',
    'Plagal in minor',
  ])
    expect(citations).toContain(name);
});

test('In C the long examples end on the same soprano over different bass notes. The short one stops on the dominant', () => {
  const [half, authentic, deceptive] = lessonListening.cadences;
  expect(half.midis).toEqual([48, 64, 67, 72, 53, 65, 69, 72, 55, 62, 67, 71]);
  expect(authentic.midis).toEqual([...half.midis, 48, 64, 67, 72]);
  expect(deceptive.midis).toEqual([...half.midis, 57, 60, 64, 72]);
  expect(cadence('major', 7, 3).chords.map((c) => c.names.en)).toEqual([
    'C – E – G',
    'F – A – C',
    'C – E – G',
  ]);
  expect(cadence('minor', 7, 0).chords.map((c) => c.names.de)).toEqual([
    'A – C – E',
    'D – F – A',
    'E – Gis – H',
    'A – C – E',
  ]);
  expect(cadence('minor', 14, 1).chords.at(-1).names.ru).toBe(
    'ми-диез – соль-дубль-диез – си-диез',
  );
  expect(cadence('major', 0, 1).chords[0].names.en).toBe('C♭ – E♭ – G♭');
  expect(cadence('major', 5, 0).key.de).toBe('B-Dur');
  expect(cadence('minor', 9, 0).key.de).toBe('h-Moll');
});

test('Each key has seven correctly spelt triads. Each block contains exactly the written members above a root bass', () => {
  const M = [0, 4, 7],
    m = [0, 3, 7],
    d = [0, 3, 6];
  for (const mode of ['major', 'minor']) {
    expect(tonalities[mode]).toHaveLength(15);
    const qualities =
      mode === 'major' ? [M, m, m, M, M, m, d] : [m, d, M, m, M, M, d];
    for (let i = 0; i < 15; i++)
      for (let end = 0; end < 4; end++) {
        const phrase = cadence(mode, i, end);
        const { palette, chords, steps } = phrase;
        expect(
          palette.map((c) => c.notes.map((p) => p.midi - c.notes[0].midi)),
        ).toEqual(qualities);
        for (const { notes, voices } of chords) {
          expect(voices.map((v) => v.midi)).toEqual(
            voices.map((v) => v.midi).sort((a, b) => a - b),
          );
          expect(voices[0]).toEqual(notes[0]);
          expect(new Set(voices.map((v) => pitchName(v, 'en')))).toEqual(
            new Set(notes.map((v) => pitchName(v, 'en'))),
          );
          expect(
            notes.map((n) => (n.letter + 7 - notes[0].letter) % 7),
          ).toEqual([0, 2, 4]);
        }
        const last = chords.at(-1);
        const tonic = palette[0].notes[0].midi;
        expect(last.voices[0].midi - tonic).toBe(
          [0, 7, mode === 'major' ? 9 : 8, 0][end],
        );
        expect(last.voices.at(-1).midi - tonic).toBe(end === 1 ? 23 : 24);
        const [full, bass, top] = steps.map(planListenStep);
        expect(full.voicesPerChord).toBe(4);
        expect(full.total).toBeCloseTo(chords.length === 4 ? 4.1 : 3.05);
        expect(bass.frequencies).toEqual(
          full.frequencies.filter((_, j) => j % 4 === 0),
        );
        expect(top.frequencies).toEqual(
          full.frequencies.filter((_, j) => j % 4 === 3),
        );
      }
  }
});

test('The interleaved questions change key and ending, reject the nearest rival and give a reproducible second hint', () => {
  const labels = ['Perfect authentic', 'Half', 'Deceptive', 'Plagal'];
  const prompts = new Set();
  const positions = new Set();
  expect(
    [0, 1, 2, 4, 5, 6].map(
      (i) => studyQuestion('cadences', i).prompt.en.split('.')[0],
    ),
  ).toEqual(['C major', 'G major', 'F major', 'A minor', 'E minor', 'D minor']);
  for (let i = 0; i < 120; i++) {
    const q = studyQuestion('cadences', i);
    prompts.add(q.prompt.ru);
    positions.add(q.answer);
    expect(q.options[q.answer].label.en).toBe(labels[i % 4]);
    expect(q.prompt.ruMarkup).toContain('[[');
    expect(q.prompt.ru).not.toContain('[');
    expect(new Set(q.options.map((o) => o.feedback.de)).size).toBe(4);
    expect(q.hints[1].en).toContain(i % 8 < 4 ? 'I – IV' : 'i – iv');
  }
  expect(prompts.size).toBe(120);
  expect(positions).toEqual(new Set([0, 1, 2, 3]));
  expect(studyQuestion('cadences', 17)).toEqual(studyQuestion('cadences', 17));
  expect(studyQuestion('cadences', 0).prompt).toEqual(
    studyQuestion('cadences', 120).prompt,
  );
});

test('Out of range keys and invalid four-part sequences fail before scheduling', () => {
  for (const [key, ending] of [
    [-1, 0],
    [15, 0],
    [NaN, 0],
    [1.5, 0],
    [7, 4],
    [7, 0.5],
  ])
    expect(() => cadence('major', key, ending)).toThrow(RangeError);
  const step = lessonListening.cadences[0];
  for (const count of [0, 1, 7, 20])
    expect(() =>
      planListenStep({ ...step, midis: Array(count).fill(60) }),
    ).toThrow(RangeError);
  expect(() => planListenStep({ ...step, together: true })).toThrow(RangeError);
  expect(planListenStep({ ...step, midis: [60, 64, 67, 72] }).total).toBe(0.95);
});
