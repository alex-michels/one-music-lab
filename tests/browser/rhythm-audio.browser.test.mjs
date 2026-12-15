import { expect, test } from 'vitest';
import { AudioEngine } from '../../lib/audio.ts';

const Offline =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
// Some Playwright WebKit builds lack Web Audio. Firefox lacks offline suspend.
const audioTest = Offline ? test : test.skip;
const stopTest = Offline?.prototype.suspend ? test : test.skip;
const RATE = 48000;
const sample = (seconds) => Math.round(seconds * RATE);

function engine(seconds) {
  class RenderContext extends Offline {
    constructor() {
      super(1, sample(seconds), RATE);
    }
    rendering = false;
    resume() {
      return this.rendering ? super.resume() : Promise.resolve();
    }
    async render() {
      this.rendering = true;
      return (await this.startRendering()).getChannelData(0);
    }
  }
  const original = globalThis.AudioContext;
  globalThis.AudioContext = RenderContext;
  try {
    return new AudioEngine();
  } finally {
    globalThis.AudioContext = original;
  }
}

function peak(samples, from, to) {
  let max = 0;
  for (let i = sample(from); i < sample(to); i++)
    max = Math.max(max, Math.abs(samples[i]));
  return max;
}

function expectSmooth(samples) {
  // Even the higher 880 Hz cue at peak gain 0.21 changes by at most about
  // 0.025 per sample at 48 kHz. A hard cut near a crest would be much larger.
  let jump = 0;
  for (let i = 1; i < samples.length; i++)
    jump = Math.max(jump, Math.abs(samples[i] - samples[i - 1]));
  expect(jump).toBeLessThan(0.026);
}

function expectAttack(samples, seconds, hz) {
  const start = sample(seconds);
  const signal = samples.subarray(start - 5, start + 10);
  // A sine starting at phase zero first becomes audible one sample later.
  const first = signal.findIndex((v) => Math.abs(v) > 1e-8);
  expect(first, 'onset at ' + seconds).toBeGreaterThanOrEqual(5);
  expect(first).toBeLessThanOrEqual(7);
  expect(peak(samples, seconds, seconds + 0.004)).toBeLessThan(0.05);
  // Count upward zero crossings in a 40 ms window, allowing one partial cycle.
  let cycles = 0;
  for (let i = start + 1; i < start + sample(0.04); i++)
    if (samples[i - 1] <= 0 && samples[i] > 0) cycles++;
  expect(Math.abs(cycles - hz * 0.04)).toBeLessThan(1.1);
}

audioTest(
  'Two higher count-in cues precede a completely silent empty bar',
  async () => {
    const audio = engine(4.2);
    expect(await audio.rhythm([], 60, 1)).toBe(true);
    const samples = await audio.context.render();
    expect(peak(samples, 0, 0.05)).toBe(0);
    for (const onset of [0.05, 1.05]) {
      expectAttack(samples, onset, 880);
      expect(peak(samples, onset + 0.025, onset + 0.04)).toBeGreaterThan(0.2);
      expect(peak(samples, onset + 0.07, onset + 1)).toBe(0);
    }
    expect(peak(samples, 2.05, 4.2)).toBe(0);
    expectSmooth(samples);
  },
);

audioTest(
  'At 100 bpm a pair of sixteenths, an eighth and a triplet keep six precise distinct attacks',
  async () => {
    const audio = engine(2.6);
    await audio.rhythm(
      [
        { start: 0, ticks: 3 },
        { start: 3, ticks: 3 },
        { start: 6, ticks: 6 },
        { start: 12, ticks: 4 },
        { start: 16, ticks: 4 },
        { start: 20, ticks: 4 },
      ],
      100,
      1,
    );
    const samples = await audio.context.render();
    const boundaries = [1.25, 1.4, 1.55, 1.85, 2.05, 2.25, 2.45];
    for (let i = 0; i < boundaries.length - 1; i++) {
      const start = boundaries[i];
      const end = boundaries[i + 1];
      expectAttack(samples, start, 440);
      expect(peak(samples, end - 0.065, end - 0.05)).toBeGreaterThan(0.2);
      expect(peak(samples, end - 0.034, end - 0.025)).toBeLessThan(0.08);
      expect(peak(samples, end - 0.025, end)).toBe(0);
    }
    expect(peak(samples, 0, 2.6)).toBeLessThanOrEqual(0.211);
    expect(peak(samples, 2.45, 2.6)).toBe(0);
    expectSmooth(samples);
  },
);

audioTest(
  'At 48 bpm a held note crosses the beat without a new attack and preserves both rests',
  async () => {
    const audio = engine(5.2);
    await audio.rhythm([{ start: 3, ticks: 18 }], 48, 0.5);
    const samples = await audio.context.render();
    expect(peak(samples, 1.4, 2.8625)).toBe(0);
    expectAttack(samples, 2.8625, 440);
    for (let from = 2.9; from < 4.67; from += 0.01)
      expect(peak(samples, from, from + 0.01)).toBeCloseTo(0.105, 3);
    expect(peak(samples, 4.7125, 5.2)).toBe(0);
    expectSmooth(samples);
  },
);

audioTest(
  'Mute, immediate cancellation and replacement cannot leave stale attacks',
  async () => {
    const wholeBar = [{ start: 0, ticks: 24 }];
    for (const action of ['mute', 'stop', 'replace']) {
      const audio = engine(4.2);
      await audio.rhythm(wholeBar, 60, 1);
      if (action === 'stop') audio.stopAll();
      if (action === 'mute') await audio.rhythm(wholeBar, 60, 0);
      if (action === 'replace') await audio.rhythm([], 100, 1);
      const samples = await audio.context.render();
      if (action === 'replace') {
        expectAttack(samples, 0.65, 880);
        expect(peak(samples, 0.73, 4.2)).toBe(0);
      } else {
        expect(peak(samples, 0, 4.2)).toBe(0);
      }
    }
  },
);

stopTest(
  'Stop during a held note releases smoothly and silences the remaining attacks',
  async () => {
    const audio = engine(2.6);
    await audio.rhythm(
      [
        { start: 0, ticks: 12 },
        { start: 12, ticks: 12 },
      ],
      100,
      1,
    );
    const paused = audio.context.suspend(1.51);
    const rendering = audio.context.render();
    await paused;
    const stop = audio.context.currentTime;
    audio.stopAll();
    await audio.context.resume();
    const samples = await rendering;
    expect(peak(samples, stop - 0.04, stop)).toBeGreaterThan(0.2);
    const tail = peak(samples, stop + 0.01, stop + 0.02);
    expect(tail).toBeGreaterThan(0.06);
    expect(tail).toBeLessThan(0.1);
    expect(peak(samples, stop + 0.09, 2.6)).toBe(0);
    expectSmooth(samples);
  },
);
