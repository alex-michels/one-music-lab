/** Linear gain envelope and a five-partial spectrum for the timbre exercise.
 * Amplitude weights sum to one, so even coincident peaks are bounded. */
export type PreviewEnvelope = {
  attack: number;
  decay: number;
  sustain: number;
  hold: number;
  release: number;
  amplitudes: readonly number[];
};

export function envelopeDuration({
  attack,
  decay,
  sustain,
  hold,
  release,
  amplitudes,
}: PreviewEnvelope) {
  const between = (n: number, lo: number, hi: number) =>
    Number.isFinite(n) && n >= lo && n <= hi;
  if (
    !between(attack, 0.02, 0.6) ||
    !between(decay, 0.1, 0.4) ||
    !between(sustain, 0.2, 1) ||
    hold !== 0.6 ||
    !between(release, 0.1, 0.8) ||
    amplitudes.length !== 5 ||
    Array.from(amplitudes).some((x) => !between(x, 0, 1)) ||
    Math.abs(amplitudes.reduce((total, x) => total + x, 0) - 1) > 1e-8
  )
    throw new RangeError(
      'Check the ADSR times, sustain and five harmonic weights',
    );
  return attack + decay + hold + release;
}
