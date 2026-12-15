import { expect, test } from 'vitest';
import {
  readScl,
  readKbm,
  equalScale,
  linearKeys,
  centsAt,
  tuneKey,
  TuningFileError,
} from '../lib/scala.ts';

const triad = readScl('Pure triad\n3\n5/4\n3/2\n2/1');
const sparse = readKbm('! bar\n4\n0\n127\n60\n62\n550.0\n0\n0\nx\n1\n2');
test('A pitch without a dot is a ratio, a pitch with a dot is cents, 1/1 is implicit', () => {
  const scale = readScl(
    '\uFEFF! sample\r\n\r\n 6\r\n! section\r\n2. C#\r\n-5.0\r\n0.5\r\n2147483647/2147483647 unison\r\n10/20\r\n2\r\n',
  );
  expect(scale.description).toBe('');
  expect(scale.cents).toEqual([2, -5, 0.5, 0, -1200, 1200]);
  expect(centsAt(scale, 0)).toBe(0);
  expect(centsAt(scale, -1)).toBe(-2400);
  expect(readScl('!a\rad lib\r1\r408. cents')).toEqual({
    description: 'ad lib',
    cents: [408],
  });
});
test.each([1, 12, 19, 24, 31, 53, 256])(
  'One key per degree with %i divisions of a chosen period',
  (steps) => {
    for (const ratio of [2, 3]) {
      const scale = equalScale(steps, ratio);
      expect(centsAt(scale, -steps)).toBeCloseTo(-1200 * Math.log2(ratio), 8);
      expect(tuneKey(scale, linearKeys, 60)).toEqual({
        degree: 0,
        cents: 0,
        hz: 220,
      });
      expect(tuneKey(scale, linearKeys, 61).hz).toBeCloseTo(
        220 * ratio ** (1 / steps),
        9,
      );
      expect(tuneKey(scale, linearKeys, 59).hz).toBeCloseTo(
        220 / ratio ** (1 / steps),
        9,
      );
    }
  },
);
test('A sparse layout with a nonzero reference degree repeats in both directions and follows the chosen scale', () => {
  expect(tuneKey(triad, sparse, 61)).toBeNull();
  for (const [key, hz] of [
    [56, 220],
    [59, 330],
    [60, 440],
    [62, 550],
    [63, 660],
    [64, 880],
    [66, 1100],
  ])
    expect(tuneKey(triad, sparse, key).hz).toBeCloseTo(hz, 9);
  expect(tuneKey(equalScale(5, 3), sparse, 66).hz).toBeCloseTo(1650, 9);
  expect(() => tuneKey(triad, { ...sparse, reference: 61 }, 60)).toThrow(
    'reference',
  );
});
test('Keyboard range, duplicate notes, negative degrees, a negative period step and implicit trailing x work independently', () => {
  const map = readKbm(' 5\n55\n90\n60\n60\n400\n-3\n0\n0\n-1\nX');
  expect(tuneKey(triad, map, 61).hz).toBe(400);
  expect(tuneKey(triad, map, 62).hz).toBeCloseTo(300);
  expect(tuneKey(triad, map, 65).hz).toBe(200);
  expect(tuneKey(triad, map, 55).hz).toBe(800);
  for (const key of [50, 54, 60.5, 63, 64, 91])
    expect(tuneKey(triad, map, key)).toBeNull();
  const linear = readKbm('0\n60\n72\n60\n69\n440\n0');
  expect(tuneKey(equalScale(12, 2), linear, 69).hz).toBe(440);
  expect(tuneKey(equalScale(12, 2), linear, 60).hz).toBeCloseTo(261.625565, 6);
  const extreme = readScl('huge\n1\n120000.');
  for (const key of [0, 127])
    expect(tuneKey(extreme, linearKeys, key).hz).toBeNull();
});
test('Pitch validation retains original file line numbers and rejects data outside the teaching limits', () => {
  for (const data of [
    '\0',
    'a'.repeat(65537),
    '',
    'test\n257',
    'test\n0',
    'test\n-1',
    's\n1\n2\n3',
    's\n1\n',
    's\n1\n0.0',
    's\n1\n-5.0',
  ])
    expect(() => readScl(data)).toThrow(TuningFileError);
  for (const value of [
    '2//1',
    '-3/2',
    '1/0',
    '0/2',
    '1/2147483648',
    '2147483648/2',
    'Infinity',
    '200000.',
    '1/2/3',
    '.5',
    'NaN',
  ]) {
    expect(() => readScl('!note\nname\n2\n! test\n' + value + '\n2')).toThrow(
      expect.objectContaining({ reason: 'pitch', line: 5 }),
    );
  }
  for (const bad of [0, 257, 2.1])
    expect(() => equalScale(bad, 2)).toThrow('count');
  expect(() => equalScale(12, 1)).toThrow('count');
});
test('Malformed header, out-of-range mapping and a silent reference fail without remapping a neighbour', () => {
  const header = '2\n10\n127\n60\n60\n440.0\n3\n0\nx';
  for (const [i, t] of [
    [0, '129'],
    [0, '1'],
    [1, '-1'],
    [2, '9'],
    [3, '128'],
    [4, '61'],
    [4, '1.2'],
    [5, '0'],
    [5, '20001'],
    [5, '1e4'],
    [6, '32768'],
    [7, '-32769'],
    [7, 'x'],
    [8, 'y'],
  ]) {
    const lines = header.split('\n');
    lines[i] = t;
    expect(() => readKbm(lines.join('\n'))).toThrow(TuningFileError);
  }
  for (const short of ['', '1\n0\n127\n60\n60', '1\n0\n127\n60\n60\n440\n1'])
    expect(() => readKbm(short)).toThrow(TuningFileError);
});
