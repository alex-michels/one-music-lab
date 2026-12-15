import { expect, test } from 'vitest';
import {
  canTie,
  checkRhythm,
  rhythmCells,
  rhythmEvents,
  rhythmTasks,
} from '../lib/rhythm-dictation.ts';

const bar = (first, second, tie = false) => ({ first, second, tie });
const languages = ['en', 'ru', 'de'];

// An independent transcription of one quarter-note beat. X means an attack,
// a dash a sustained sound and a dot silence.
const scores = {
  quarter: 'X-----------',
  pair: 'X-----X-----',
  late: '......X-----',
  early: 'X-----......',
  dotted: 'X--------X--',
  reverse: 'X--X--------',
  triplet: 'X---X---X---',
  rest: '............',
};

function transcriptions() {
  const result = [];
  for (const [first, left] of Object.entries(scores)) {
    for (const [second, right] of Object.entries(scores)) {
      result.push({ pattern: bar(first, second), score: left + right });
      if (!left.endsWith('.') && right.startsWith('X'))
        result.push({
          pattern: bar(first, second, true),
          score: left + '-' + right.slice(1),
        });
    }
  }
  return result;
}

test('Every cell fills one beat and can be named unambiguously in each language', () => {
  expect(Object.keys(rhythmCells).sort()).toEqual(Object.keys(scores).sort());
  for (const { parts } of Object.values(rhythmCells)) {
    expect(parts.every((part) => Number.isInteger(part) && part !== 0)).toBe(
      true,
    );
    expect(parts.reduce((sum, part) => sum + Math.abs(part), 0)).toBe(12);
  }
  for (const lang of languages) {
    const labels = Object.values(rhythmCells).map(({ label }) =>
      label[lang].trim(),
    );
    expect(labels).not.toContain('');
    expect(new Set(labels).size).toBe(8);
  }
});

test('Silence advances time even when it fills one or both beats', () => {
  expect(rhythmEvents(bar('rest', 'rest'))).toEqual([]);
  expect(rhythmEvents(bar('rest', 'late'))).toEqual([{ start: 18, ticks: 6 }]);
  expect(rhythmEvents(bar('early', 'late'))).toEqual([
    { start: 0, ticks: 6 },
    { start: 18, ticks: 6 },
  ]);
  expect(rhythmEvents(bar('late', 'early', true))).toEqual([
    { start: 6, ticks: 12 },
  ]);
});

test('A tie joins only the two adjacent notes, even between unequal subdivisions', () => {
  expect(rhythmEvents(bar('dotted', 'triplet', true))).toEqual([
    { start: 0, ticks: 9 },
    { start: 9, ticks: 7 },
    { start: 16, ticks: 4 },
    { start: 20, ticks: 4 },
  ]);
  expect(rhythmEvents(bar('quarter', 'quarter', true))).toEqual([
    { start: 0, ticks: 24 },
  ]);
  expect(rhythmEvents(bar('quarter', 'quarter'))).toEqual([
    { start: 0, ticks: 12 },
    { start: 12, ticks: 12 },
  ]);
});

test('The study set starts with binary rhythms and reaches every cell and boundary skill without duplicate performances', () => {
  expect(rhythmTasks.length).toBeGreaterThanOrEqual(8);
  expect(rhythmTasks[0]).toEqual(bar('quarter', 'pair'));
  const used = new Set(
    rhythmTasks.flatMap(({ first, second }) => [first, second]),
  );
  expect(used).toEqual(new Set(Object.keys(scores)));
  const performances = rhythmTasks.map((task) =>
    JSON.stringify(rhythmEvents(task)),
  );
  expect(new Set(performances).size).toBe(rhythmTasks.length);
  const firstTriplet = rhythmTasks.findIndex(
    ({ first, second }) => first === 'triplet' || second === 'triplet',
  );
  expect(firstTriplet).toBeGreaterThan(0);
  expect(rhythmTasks.findIndex(({ tie }) => tie)).toBeGreaterThan(firstTriplet);
  expect(rhythmTasks).toContainEqual(bar('quarter', 'quarter'));
  expect(rhythmTasks).toContainEqual(bar('quarter', 'quarter', true));
});

test('Every possible performance preserves the written order, silence, attacks and releases', () => {
  const bars = transcriptions();
  expect(bars).toHaveLength(100);
  for (const { pattern, score } of bars) {
    const notes = [...score.matchAll(/X-*/g)].map((hit) => ({
      start: hit.index,
      ticks: hit[0].length,
    }));
    expect(rhythmEvents(pattern), score).toEqual(notes);
  }
});

test('Grading identifies the earliest audible difference across all pairs of legal performances', () => {
  const bars = transcriptions();
  const mismatches = [];
  for (const target of bars) {
    for (const attempt of bars) {
      const expectedBeat =
        target.score === attempt.score
          ? null
          : target.score.slice(0, 12) === attempt.score.slice(0, 12)
            ? 2
            : 1;
      const result = checkRhythm(target.pattern, attempt.pattern);
      if (
        result.beat !== expectedBeat ||
        result.correct !== (expectedBeat === null)
      )
        mismatches.push({ target, attempt, expectedBeat, result });
    }
  }
  expect(mismatches).toEqual([]);
});

test('A rest touching either side of the boundary prevents a tie, with safe feedback for a stale selection', () => {
  for (const [first, left] of Object.entries(scores)) {
    for (const [second, right] of Object.entries(scores)) {
      const tied = bar(first, second, true);
      const possible = !left.endsWith('.') && right.startsWith('X');
      expect(canTie(tied)).toBe(possible);
      expect(canTie(bar(first, second))).toBe(possible);
      if (possible) continue;
      expect(() => rhythmEvents(tied)).toThrow(RangeError);
      expect(() => checkRhythm(tied, tied)).toThrow(RangeError);
      const result = checkRhythm(bar(first, second), tied);
      expect(result).toMatchObject({ correct: false, beat: 2 });
      expect(result.feedback.en).toMatch(/rest/i);
      expect(result.feedback.ru).toMatch(/пауз/);
      expect(result.feedback.de).toMatch(/Pause/);
    }
  }
  const stale = bar('early', 'quarter', true);
  expect(checkRhythm(bar('pair', 'quarter'), stale).beat).toBe(1);
  expect(checkRhythm(bar('early', 'pair'), stale).beat).toBe(2);
});

test('Unrecognized names cannot silently shorten a bar or access inherited properties', () => {
  for (const invalid of ['missing', 'constructor', '__proto__']) {
    expect(() => rhythmEvents(bar(invalid, 'quarter'))).toThrow(RangeError);
    expect(() => canTie(bar('rest', invalid))).toThrow(RangeError);
    expect(() =>
      checkRhythm(bar('rest', 'rest'), bar('rest', invalid)),
    ).toThrow(RangeError);
  }
});

test('Feedback distinguishes a fresh attack from continuing across beat two', () => {
  const tied = bar('pair', 'pair', true);
  const separate = bar('pair', 'pair');
  const add = checkRhythm(tied, separate);
  const remove = checkRhythm(separate, tied);
  const gap = checkRhythm(tied, bar('pair', 'late'));
  expect(gap.beat).toBe(2);
  expect(gap.feedback.en).toMatch(/starts with a note.*tie/);
  expect(gap.feedback.ru).toMatch(/паузы.*ноты.*лигой/);
  expect(gap.feedback.de).toMatch(/Pause.*Note.*Haltebogen/);
  expect(add.beat).toBe(2);
  expect(remove.beat).toBe(2);
  expect(add.feedback.en).toMatch(/sustain/i);
  expect(add.feedback.ru).toMatch(/продлите/i);
  expect(add.feedback.de).toMatch(/halte/i);
  expect(remove.feedback.en).toMatch(/remove the tie/i);
  expect(remove.feedback.ru).toMatch(/уберите связующую лигу/i);
  expect(remove.feedback.de).toMatch(/entferne den haltebogen/i);
  for (const lang of languages) {
    const success = checkRhythm(tied, { ...tied });
    expect(success.feedback[lang].trim()).not.toBe('');
    expect(add.feedback[lang]).not.toBe(remove.feedback[lang]);
  }
});

test('The cue addresses order, subdivision or silence in the first wrong beat', () => {
  const longFirst = checkRhythm(bar('dotted', 'pair'), bar('reverse', 'rest'));
  const shortFirst = checkRhythm(bar('reverse', 'pair'), bar('dotted', 'rest'));
  expect(longFirst.feedback.en).toMatch(/longer sound comes first/);
  expect(shortFirst.feedback.en).toMatch(/short sound comes first/);
  const delayed = checkRhythm(bar('pair', 'late'), bar('pair', 'early'));
  expect(delayed.feedback.ru).toMatch(/2-ю долю.*паузу в первой/);
  const triplet = checkRhythm(bar('triplet', 'pair'), bar('pair', 'triplet'));
  expect(triplet.feedback.de).toMatch(/1.*drei gleiche Teile/);
  for (const lang of languages) {
    const advice = Object.keys(scores).map(
      (cell) =>
        checkRhythm(
          bar(cell, 'rest'),
          bar(cell === 'rest' ? 'early' : 'rest', 'rest'),
        ).feedback[lang],
    );
    expect(new Set(advice).size).toBe(advice.length);
  }
});
