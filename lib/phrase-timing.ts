/** A single melodic line of eighth and quarter notes at a fixed quarter = 80.
 * Schedule the entire phrase on the Web Audio clock with a small release gap.
 * The player and its caption must agree even if the last note is a quarter. */
export function phraseTiming(pulses: readonly (1 | 2)[], count: number) {
  if (
    !count ||
    count !== pulses.length ||
    pulses.some((n) => n !== 1 && n !== 2)
  )
    throw new RangeError('Give each note one or two eighth-note pulses');
  const spacing = 0.375;
  const duration = spacing - 0.04;
  let time = 0;
  const events = pulses.map((p) => {
    const start = time;
    time += p * spacing;
    return { start, duration: duration + (p - 1) * spacing };
  });
  if (time > 8 * 2 * spacing) throw new RangeError('At most four bars in 2/4');
  return { events, duration, spacing, total: time - 0.04 };
}
