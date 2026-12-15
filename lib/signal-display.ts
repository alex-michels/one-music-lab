import type { Wave } from './music';

/** The reader reuses the analyser's byte buffer. Keep it out of React state. */
export type ScopeSignal = {
  sampleRate: number;
  count: number;
  read: () => Uint8Array;
};

export const previewCycles = 4;

/** Time in cycles, with the upper value at the square wave's rising edge. */
export function idealSample(wave: Wave, cycles: number) {
  const phase = cycles % 1;
  if (wave === 'sawtooth') return 2 * (phase - Math.round(phase));
  if (wave === 'square') return phase < 0.5 ? 1 : -1;
  const sine = Math.sin(2 * Math.PI * phase);
  return wave === 'triangle' ? (2 / Math.PI) * Math.asin(sine) : sine;
}

/** Digital zero is byte 128. A silent window stays flat at zero. */
export function bytePeak(samples: Uint8Array) {
  let peak = 1;
  for (const sample of samples) peak = Math.max(peak, Math.abs(sample - 128));
  return peak;
}

/** |b[k]| / |b[1]| for the ideal waves in Web Audio §1.28.6.
 * Keep the empty slots so even/odd differences survive a change of waveform.
 */
export function harmonicSpectrum(wave: Wave, frequency: number) {
  if (!Number.isFinite(frequency) || frequency < 20 || frequency > 20000)
    throw new RangeError('Generator frequency must be within 20–20000 Hz');
  return Array.from({ length: 8 }, (_, index) => {
    const k = index + 1;
    const present =
      wave === 'sine' ? k === 1 : wave === 'sawtooth' || k % 2 === 1;
    const denominator = wave === 'triangle' ? k * k : k;
    return {
      k,
      hz: k * frequency,
      amplitude: present ? 1 / denominator : 0,
      fraction: !present ? '0' : k === 1 ? '1' : `1/${denominator}`,
    };
  });
}
