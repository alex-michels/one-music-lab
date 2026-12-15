import { LESSON_REFERENCE, type ListenPlan } from './lesson-listening';

/** Trial offsets and adjustments are exact multiples of half a hertz. */
export const BEAT_STEP = 0.5;
export const BEAT_LIMIT = 3;
const starts = [-3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3];

/** Pick on a user gesture, never during server rendering or hydration. */
export function nextBeatOffset(previous: number, draw: number): number {
  if (!(draw >= 0 && draw < 1)) throw new RangeError('Invalid random draw');
  const choices = starts.filter((hz) => hz !== previous);
  return choices[Math.floor(draw * choices.length)];
}

/**
 * The adjustment limit is relative to the starting point. The buttons give
 * no clue to the sign of the hidden offset, yet every trial can reach zero.
 * The plan bypasses MIDI conversion to keep half-hertz steps intact.
 */
export function beatPair(start: number, adjustment: number) {
  if (!starts.includes(start)) throw new RangeError('Invalid initial offset');
  if (
    !Number.isInteger(adjustment / BEAT_STEP) ||
    Math.abs(adjustment) > BEAT_LIMIT
  )
    throw new RangeError('Invalid tuning adjustment');
  const difference = start + adjustment;
  const second = LESSON_REFERENCE + difference;
  const plan: ListenPlan = {
    frequencies: [LESSON_REFERENCE, second],
    wave: 'sine',
    duration: 4,
    total: 4,
    spacing: 0,
    gain: 0.6,
  };
  return {
    plan,
    second,
    rate: Math.abs(difference),
    cents: 1200 * Math.log2(second / LESSON_REFERENCE),
  };
}

/** Normalized envelope for two in-phase sinusoids of equal amplitude.
 * Sample two seconds including both endpoints. No attack or release here. */
export function beatEnvelope(rate: number) {
  if (!(rate >= 0 && rate <= 2 * BEAT_LIMIT))
    throw new RangeError('Invalid beat rate');
  return Array.from({ length: 481 }, (_, i) =>
    Math.abs(Math.cos(Math.PI * rate * (i / 240))),
  );
}
