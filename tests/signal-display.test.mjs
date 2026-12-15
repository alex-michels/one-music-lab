import { expect, test } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PlayLens } from '../components/play-lens.tsx';
import { translator } from '../lib/i18n.ts';
import { bytePeak, harmonicSpectrum, idealSample } from '../lib/signal-display';

test('A prerendered generator describes the selected pitch and four-cycle preview before device access', () => {
  const markup = renderToStaticMarkup(
    createElement(PlayLens, {
      lang: 'en',
      t: translator('en'),
      labTab: 'tone',
      frequency: 440,
      note: { midi: 69, name: 'A4', cents: 0 },
      displayNote: () => 'A4',
      wave: 'sine',
      waveNames: ['Sine', 'Triangle', 'Square', 'Sawtooth'],
      volume: 18,
      signal: null,
      reference: 440,
      referenceLabel: 'A4',
      tuning: 'equal',
      tuningNames: { equal: 'Equal temperament' },
      octave: 4,
      whiteKeys: [69],
      exporting: false,
    }),
  );
  expect(markup).toContain('WAVEFORM PREVIEW');
  expect(markup).toContain('9.09 ms');
  expect(markup).toContain('Ready to play');
  expect(markup).not.toContain('LIVE SIGNAL');
});

test('The ideal trace rises through the positive half-cycle and repeats', () => {
  for (const { wave, eighth, quarter } of [
    { wave: 'sine', eighth: Math.SQRT1_2, quarter: 1 },
    { wave: 'triangle', eighth: 0.5, quarter: 1 },
    { wave: 'square', eighth: 1, quarter: 1 },
    { wave: 'sawtooth', eighth: 0.25, quarter: 0.5 },
  ]) {
    expect(idealSample(wave, 0.125)).toBeCloseTo(eighth);
    expect(idealSample(wave, 0.25)).toBeCloseTo(quarter);
    expect(idealSample(wave, 3.75)).toBeCloseTo(-quarter);
    expect(idealSample(wave, 3.875)).toBeCloseTo(-eighth);
  }
});

test('A silent window stays flat and an asymmetric wave retains its relative levels', () => {
  const trace = (...samples) => {
    const peak = bytePeak(Uint8Array.from(samples));
    return samples.map((value) => (value - 128) / peak);
  };
  expect(trace(128, 128, 128)).toEqual([0, 0, 0]);
  expect(trace(64, 128, 160)).toEqual([-1, 0, 0.5]);
  expect(trace(120, 128, 132)).toEqual([-1, 0, 0.5]);
  expect(trace(0, 255)).toEqual([-1, 127 / 128]);
});

test('At 220 Hz the harmonic at 660 Hz distinguishes square and triangle', () => {
  const triangle = harmonicSpectrum('triangle', 220);
  const square = harmonicSpectrum('square', 220);
  expect(triangle[2]).toEqual({
    k: 3,
    hz: 660,
    amplitude: 1 / 9,
    fraction: '1/9',
  });
  expect(square[2]).toEqual({
    k: 3,
    hz: 660,
    amplitude: 1 / 3,
    fraction: '1/3',
  });
  for (const profile of [triangle, square]) {
    expect(
      profile.filter((row) => row.amplitude > 0).map((row) => row.hz),
    ).toEqual([220, 660, 1100, 1540]);
    expect(profile[1]).toEqual({ k: 2, hz: 440, amplitude: 0, fraction: '0' });
  }
});

test('Sine has one line while the sawtooth retains even harmonics and fractional frequencies', () => {
  expect(harmonicSpectrum('sine', 20).map((row) => row.amplitude)).toEqual([
    1, 0, 0, 0, 0, 0, 0, 0,
  ]);
  expect(harmonicSpectrum('sawtooth', 432.25)[1]).toEqual({
    k: 2,
    hz: 864.5,
    amplitude: 0.5,
    fraction: '1/2',
  });
  // The model includes terms beyond a browser's playback bandwidth.
  expect(harmonicSpectrum('sawtooth', 20000)[7]).toEqual({
    k: 8,
    hz: 160000,
    amplitude: 0.125,
    fraction: '1/8',
  });
  for (const invalid of [NaN, Infinity, 19.99, 20000.01])
    expect(() => harmonicSpectrum('sine', invalid)).toThrow(RangeError);
});
