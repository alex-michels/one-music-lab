/** A small, read-only subset of the Scala interchange formats. See docs/scala.md. */
export const SCALE_BYTES = 65536;
export type KeyboardMap = {
  first: number;
  last: number;
  middle: number;
  reference: number;
  hz: number;
  repeat: number;
  keys: readonly (number | null)[];
};
export type TuningScale = { description: string; cents: readonly number[] };
export class TuningFileError extends Error {
  constructor(
    public readonly reason:
      | 'size'
      | 'count'
      | 'pitch'
      | 'period'
      | 'mapping'
      | 'reference',
    public readonly line = 0,
  ) {
    super(reason);
  }
}
type Row = { value: string; line: number };
function readRows(data: string) {
  if (data.length > SCALE_BYTES || data.includes('\0'))
    throw new TuningFileError('size');
  return data
    .replace(/^\uFEFF/, '')
    .split(/\r\n?|\n/)
    .map((text, index) => ({ value: text.trim(), line: index + 1 }))
    .filter((row) => !row.value.startsWith('!'));
}
function integer(
  row: Row | undefined,
  low: number,
  high: number,
  reason: 'count' | 'mapping' | 'reference' = 'mapping',
) {
  if (
    !row ||
    !/^[-+]?\d+$/.test(row.value) ||
    Number(row.value) < low ||
    Number(row.value) > high
  )
    throw new TuningFileError(reason, row?.line);
  return Number(row.value);
}
// A decimal point distinguishes cents from ratios. Keep the order, including
// repeated and descending degrees. A note name after the value is commentary.
function pitch({ value, line }: Row) {
  const token = value.split(/\s/, 1)[0];
  if (/^[+-]?\d+\.\d*$/.test(token) && Math.abs(Number(token)) <= 120000)
    return Number(token);
  const fraction = /^(\d+)(?:\/(\d+))?$/.exec(token);
  if (fraction) {
    const top = Number(fraction[1]),
      bottom = Number(fraction[2] ?? 1);
    if (top > 0 && bottom > 0 && top <= 2147483647 && bottom <= 2147483647)
      return 1200 * Math.log2(top / bottom);
  }
  throw new TuningFileError('pitch', line);
}
export function readScl(input: string): TuningScale {
  const [title, header, ...rows] = readRows(input);
  const count = integer(header, 1, 256, 'count');
  const tones = rows.filter((row) => row.value !== '');
  if (tones.length !== count) throw new TuningFileError('count', header.line);
  const cents = tones.map(pitch);
  if (cents[count - 1] <= 0)
    throw new TuningFileError('period', tones[count - 1].line);
  return { description: title.value, cents };
}
export function equalScale(steps: number, ratio: 2 | 3): TuningScale {
  if (
    !Number.isInteger(steps) ||
    steps < 1 ||
    steps > 256 ||
    ![2, 3].includes(ratio)
  )
    throw new TuningFileError('count');
  return {
    description: steps + ' × ' + ratio + ':1',
    cents: Array.from(
      { length: steps },
      (_, index) => (1200 * Math.log2(ratio) * (index + 1)) / steps,
    ),
  };
}
export const linearKeys: KeyboardMap = {
  first: 0,
  last: 127,
  middle: 60,
  reference: 60,
  hz: 220,
  repeat: 0,
  keys: [],
};

function mappedDegree(map: KeyboardMap, key: number, period: number) {
  const distance = key - map.middle;
  const length = map.keys.length;
  if (!length) return distance;
  const copies = Math.floor(distance / length);
  const entry = map.keys[distance - copies * length];
  return entry === null ? null : entry + copies * (map.repeat || period);
}

export function readKbm(input: string): KeyboardMap {
  const [size, lo, hi, base, ref, freq, step, ...rows] = readRows(input).filter(
    (row) => row.value !== '',
  );
  const length = integer(size, 0, 128);
  const first = integer(lo, 0, 127),
    last = integer(hi, first, 127),
    middle = integer(base, 0, 127);
  const reference = integer(ref, 0, 127, 'reference');
  if (
    !freq ||
    !/^(?:\d+\.?\d*|\.\d+)$/.test(freq.value) ||
    Number(freq.value) < 1 ||
    Number(freq.value) > 20000
  )
    throw new TuningFileError('reference', freq?.line);
  const repeat = integer(step, -32768, 32767);
  if (rows.length > length)
    throw new TuningFileError('mapping', rows[length].line);
  const keys = Array.from({ length }, (_, i) =>
    !rows[i] || /^x$/i.test(rows[i].value)
      ? null
      : integer(rows[i], -32768, 32767),
  );
  const map = {
    first,
    last,
    middle,
    reference,
    hz: Number(freq.value),
    repeat,
    keys,
  };
  // The actual formal octave depends on the scale. Only the slot matters here.
  if (mappedDegree(map, reference, 0) === null)
    throw new TuningFileError('reference', ref.line);
  return map;
}

export function centsAt({ cents }: TuningScale, degree: number) {
  const periods = Math.floor(degree / cents.length);
  const rest = degree - periods * cents.length;
  return periods * cents[cents.length - 1] + (rest === 0 ? 0 : cents[rest - 1]);
}
export function tuneKey(scale: TuningScale, map: KeyboardMap, key: number) {
  if (!Number.isInteger(key) || key < map.first || key > map.last) return null;
  const ref = mappedDegree(map, map.reference, scale.cents.length);
  if (ref === null) throw new TuningFileError('reference');
  const degree = mappedDegree(map, key, scale.cents.length);
  if (degree === null) return null;
  // Taking the difference in cents avoids dividing two overflowing ratios.
  const cents = centsAt(scale, degree) - centsAt(scale, ref);
  const result = map.hz * 2 ** (cents / 1200);
  const hz =
    Number.isFinite(result) && result >= 0.001 && result <= 1e9 ? result : null;
  return { degree, cents, hz };
}
