import { expect, test } from 'vitest';
import { AudioEngine } from '../../lib/audio.ts';
import { encodeWav } from '../../lib/wav.ts';
import { renderAcoustic } from '../../lib/modes.ts';

// These run in Chromium, Firefox and WebKit against the browser's own Web
// Audio implementation. A mocked AudioContext can only show that calls were
// made; rendering the graph offline shows what would actually be heard.

const RATE = 48000;

// Playwright ships a WebKit build without Web Audio, so these cannot run
// there; that engine is covered by the DOM tests, and real Safari stays an
// open device item in ROADMAP P00. Skipping is reported, never silent.
const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;

// Firefox does not implement OfflineAudioContext.suspend, so a stop cannot be
// made to happen part way through a render there. The portable half of that
// behaviour is checked for every engine below.
const canStopMidRender =
  typeof OfflineContext?.prototype?.suspend === 'function';
const midRenderTest = canStopMidRender ? audioTest : test.skip;

function doubleCycle() {
  const pcm = new Float32Array(115200);
  for (let beat = 0; beat < 32; beat++) {
    for (let i = 0; i < 600; i++)
      pcm[beat * 3600 + i] =
        0.25 * Math.sin((i * Math.PI) / 12) * Math.sin((i * Math.PI) / 600);
  }
  return { pcm, cycle: true, sampleRate: 12000 };
}

audioTest(
  'Two rounds of sixteen pulses retain the last onset and the following silence',
  async () => {
    const engine = offlineEngine(9.75);
    await engine.previewSample(doubleCycle(), 0.25);
    const data = (await engine.context.render()).getChannelData(0);
    for (let beat = 0; beat < 32; beat++) {
      const time = beat * 0.3;
      expect(peak(data, seconds(time), seconds(time + 0.08))).toBeGreaterThan(
        0.01,
      );
      expect(
        peak(data, seconds(time + 0.1), seconds(time + 0.29)),
      ).toBeLessThan(0.00001);
    }
    expect(peak(data, seconds(9.61))).toBeLessThan(0.00001);
  },
);

midRenderTest(
  'Stopping before the repeat prevents the entire second round',
  async () => {
    const engine = offlineEngine(9.75);
    await engine.previewSample(doubleCycle(), 0.25);
    const suspended = engine.context.suspend(4.65);
    const rendering = engine.context.render();
    await suspended;
    engine.stopAll();
    void engine.context.resume();
    const channel = (await rendering).getChannelData(0);
    expect(peak(channel, seconds(4.5), seconds(4.6))).toBeGreaterThan(0.01);
    expect(peak(channel, seconds(4.8))).toBeLessThan(0.00001);
  },
);

audioTest(
  'A synthetic room returns a delayed reflection of the same strike and the tail ends on its own',
  async () => {
    const play = async (wet) => {
      const engine = offlineEngine(1.6);
      await engine.previewSample(
        renderAcoustic({ hz: 440, rt60: 1.2, delayMs: 75, wet }),
        0.4,
      );
      return (await engine.context.render()).getChannelData(0);
    };
    const dry = await play(false),
      room = await play(true);
    expect(peak(dry, seconds(0.015), seconds(0.06))).toBeGreaterThan(0.01);
    expect(peak(dry, seconds(0.09))).toBeLessThan(1e-5);
    expect(peak(room, seconds(0.09), seconds(0.12))).toBeGreaterThan(0.002);
    expect(peak(room, seconds(0.3), seconds(0.5))).toBeGreaterThan(0.0001);
    expect(peak(room, seconds(1.41))).toBeLessThan(1e-5);
    expect(peak(room)).toBeLessThan(0.1);
  },
);

midRenderTest(
  'Escape during a sampled room tail releases it and suppresses future reflections',
  async () => {
    const engine = offlineEngine(0.8);
    await engine.previewSample(
      renderAcoustic({ hz: 440, rt60: 1.2, delayMs: 75, wet: true }),
      0.4,
    );
    const suspended = engine.context.suspend(0.05);
    const rendering = engine.context.render();
    await suspended;
    engine.stopAll();
    void engine.context.resume();
    const channel = (await rendering).getChannelData(0);
    expect(peak(channel, 0, seconds(0.045))).toBeGreaterThan(0.01);
    expect(peak(channel, seconds(0.16))).toBeLessThan(0.00001);
  },
);

/**
 * Builds the engine on an OfflineAudioContext of the given length. Rendering
 * is deterministic and needs no audio device, so the same assertions hold on
 * every engine and in CI.
 */
function offlineEngine(seconds, sampleRate = RATE, channels = 1) {
  class RenderContext extends OfflineContext {
    started = false;
    constructor() {
      super(channels, Math.round(sampleRate * seconds), sampleRate);
    }
    // The engine resumes before it schedules. Offline rendering may only be
    // resumed once it is running, so before that this is a no-op.
    resume() {
      return this.started ? super.resume() : Promise.resolve();
    }
    render() {
      this.started = true;
      return this.startRendering();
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

audioTest(
  'A spatial preview retains the order, delay and level of the two channels',
  async () => {
    const pcm = Float32Array.from({ length: 2400 }, (_, i) =>
      i >= 240 && i < 600 ? 0.25 * Math.sin((i * Math.PI) / 12) : 0,
    );
    const stereo = Float32Array.from(pcm, (_, i) =>
      i >= 1200 ? 0.5 * pcm[i - 1200] : 0,
    );
    const engine = offlineEngine(0.3, RATE, 2);
    await engine.previewSample(
      { pcm, stereo, spatial: true, sampleRate: 12000 },
      0.4,
    );
    const data = await engine.context.render();
    const left = data.getChannelData(0),
      right = data.getChannelData(1);
    expect(peak(left, seconds(0.032), seconds(0.058))).toBeGreaterThan(0.03);
    expect(peak(right, 0, seconds(0.12))).toBeLessThan(0.0001);
    expect(peak(right, seconds(0.13), seconds(0.16))).toBeGreaterThan(0.015);
    expect(peak(left, seconds(0.08))).toBeLessThan(0.0001);
    expect(peak(right)).toBeLessThan(0.02);
  },
);

/** Peak amplitude of a window, in samples. */
function peak(channel, from = 0, to = channel.length) {
  let max = 0;
  for (let i = from; i < to; i++) max = Math.max(max, Math.abs(channel[i]));
  return max;
}

/** Root mean square of a window: how loud that stretch actually is. */
function rms(channel, from = 0, to = channel.length) {
  let sum = 0;
  for (let i = from; i < to; i++) sum += channel[i] * channel[i];
  return Math.sqrt(sum / Math.max(1, to - from));
}

/**
 * Frequency from counting rising zero crossings. For the steady part of a
 * single tone this is accurate to well under a hertz and needs no FFT.
 */
function frequency(channel, sampleRate, from, to) {
  let first = -1;
  let last = -1;
  let crossings = 0;
  for (let i = from + 1; i < to; i++) {
    if (channel[i - 1] <= 0 && channel[i] > 0) {
      if (first < 0) first = i;
      last = i;
      crossings++;
    }
  }
  if (crossings < 2) return 0;
  return ((crossings - 1) * sampleRate) / (last - first);
}

const seconds = (t) => Math.round(t * RATE);

audioTest(
  'ADSR renders the chosen additive spectrum at the expected attack, decay, hold and release levels',
  async () => {
    const engine = offlineEngine(2.1);
    const harmonics = [200, 400, 600, 800, 1000];
    const env = {
      attack: 0.4,
      decay: 0.4,
      sustain: 0.5,
      hold: 0.6,
      release: 0.4,
      amplitudes: [0.75, 0.25, 0, 0, 0],
    };
    const length = env.attack + env.decay + env.hold + env.release;
    for (const [frequencies, wave, duration, spacing, voices, pulses] of [
      [harmonics, 'square', length, 0],
      [harmonics, 'sine', length, 1],
      [harmonics, 'sine', length, 0, 4],
      [harmonics, 'sine', length, 0, undefined, [1, 1, 1, 1, 1]],
      [[200], 'sine', length, 0],
      [[NaN, 400, 600, 800, 1000], 'sine', length, 0],
      [[10, 20, 30, 40, 50], 'sine', length, 0],
      [[6000, 12000, 18000, 24000, 30000], 'sine', length, 0],
      [[200, 400, 600, 800, 990], 'sine', length, 0],
      [harmonics, 'sine', 2, 0],
    ])
      await expect(
        engine.preview(
          frequencies,
          wave,
          1,
          duration,
          spacing,
          voices,
          pulses,
          env,
        ),
      ).rejects.toThrow(RangeError);
    await engine.preview(
      harmonics,
      'sine',
      1,
      length,
      0,
      undefined,
      undefined,
      env,
    );
    const data = (await engine.context.render()).getChannelData(0);
    const sample = (offset) =>
      rms(data, seconds(offset), seconds(offset + 0.02));
    // Whole cycles of both partials. The centre of each window is measured
    // from the common attack at 10 ms. Silent harmonics contribute no energy.
    const peakLevel = 0.35 * Math.sqrt((0.75 ** 2 + 0.25 ** 2) / 2);
    for (const [offset, multiplier] of [
      [0.2, 0.5],
      [0.39, 0.975],
      [0.6, 0.75],
      [0.9, 0.5],
      [1.3, 0.5],
      [1.6, 0.25],
    ]) {
      expect(sample(offset) / peakLevel).toBeCloseTo(multiplier, 2);
    }
    expect(peak(data, seconds(1.9))).toBe(0);
  },
);

audioTest(
  'A held quarter lasts through the second eighth and the next attack stays on the third grid line',
  async () => {
    const engine = offlineEngine(1.7);
    const line = [440, 330, 220],
      pulses = [2, 1, 1];
    const unit = 0.375,
      duration = unit - 0.04;
    for (const [d, s, voices] of [
      [duration, unit, 4],
      [duration, 0.5, undefined],
      [0.2, unit, undefined],
    ])
      await expect(
        engine.preview(line, 'sine', 1, d, s, voices, pulses),
      ).rejects.toThrow(RangeError);
    await engine.preview(line, 'sine', 1, duration, unit, undefined, pulses);
    const data = (await engine.context.render()).getChannelData(0);
    for (const [from, to, hz] of [
      [0.08, 0.63, 440],
      [0.82, 0.97, 330],
      [1.2, 1.35, 220],
    ]) {
      expect(frequency(data, RATE, seconds(from), seconds(to))).toBeCloseTo(
        hz,
        0,
      );
    }
    expect(peak(data, seconds(1.55))).toBe(0);
  },
);

audioTest(
  'A four-voice phrase schedules blocks together at a shared gain, then releases the final chord',
  async () => {
    const engine = offlineEngine(2.4);
    const tones = [220, 330, 440, 550, 240, 360, 480, 600];
    await engine.preview(tones, 'sine', 1, 0.95, 1.05, 4);
    const data = (await engine.context.render()).getChannelData(0);
    // Integrate over whole periods away from both ramps. A missing, delayed
    // or unnormalised voice measurably changes the corresponding coefficient.
    function amplitude(hz, start) {
      let real = 0,
        imaginary = 0;
      for (let i = seconds(start); i < seconds(start) + RATE / 2; i++) {
        real += data[i] * Math.cos((2 * Math.PI * hz * i) / RATE);
        imaginary += data[i] * Math.sin((2 * Math.PI * hz * i) / RATE);
      }
      return (Math.hypot(real, imaginary) * 4) / RATE;
    }
    for (const [i, hz] of tones.entries()) {
      expect(amplitude(hz, 0.2)).toBeCloseTo(i < 4 ? 0.35 / 4 : 0, 3);
      expect(amplitude(hz, 1.25)).toBeCloseTo(i >= 4 ? 0.35 / 4 : 0, 3);
    }
    expect(peak(data, seconds(2.15))).toBe(0);
  },
);

audioTest(
  'A malformed chord block cannot start sound or cancel the current example',
  async () => {
    const engine = offlineEngine(0.7);
    await engine.preview([440], 'sine', 1, 0.5);
    for (const [count, duration, spacing, size] of [
      [4, 0.5, 1, 3],
      [0, 0.5, 1, 4],
      [5, 0.5, 1, 4],
      [20, 0.5, 1, 4],
      [4, 0.5, Infinity, 4],
      [4, NaN, 1, 4],
      [4, 0.09, 1, 4],
      [8, 0.9, 0.89, 4],
      [16, 1, 3.01, 4],
    ])
      await expect(
        engine.preview(
          Array(count).fill(220),
          'sine',
          1,
          duration,
          spacing,
          size,
        ),
      ).rejects.toThrow(RangeError);
    const data = (await engine.context.render()).getChannelData(0);
    expect(frequency(data, RATE, seconds(0.1), seconds(0.4))).toBeCloseTo(
      440,
      0,
    );
  },
);

audioTest('A started tone is audible at the requested frequency', async () => {
  const engine = offlineEngine(0.5);
  expect(await engine.start(440, 'sine', 1)).toBe(true);
  const rendered = await engine.context.render();
  const channel = rendered.getChannelData(0);

  expect(peak(channel)).toBeGreaterThan(0.01);
  expect(frequency(channel, RATE, seconds(0.1), seconds(0.4))).toBeCloseTo(
    440,
    0,
  );
});

audioTest('The attack ramps in instead of starting with a click', async () => {
  const engine = offlineEngine(0.5);
  await engine.start(440, 'sine', 1);
  const channel = (await engine.context.render()).getChannelData(0);

  expect(Math.abs(channel[0])).toBeLessThan(0.001);
  const early = rms(channel, 0, seconds(0.005));
  const settled = rms(channel, seconds(0.1), seconds(0.2));
  expect(early).toBeLessThan(settled / 2);
  expect(settled).toBeGreaterThan(0.01);

  // No sample-to-sample jump large enough to be heard as a click.
  let jump = 0;
  for (let i = 1; i < channel.length; i++)
    jump = Math.max(jump, Math.abs(channel[i] - channel[i - 1]));
  expect(jump).toBeLessThan(0.2);
});

audioTest(
  'Starting and stopping at once decays quickly instead of sounding a note',
  async () => {
    // Toggling twice in quick succession is a real race: the cancelled attack
    // leaves the gain at its resting value, so a short quiet decay is heard.
    // It must stay well below a played note and end promptly.
    const engine = offlineEngine(0.4);
    await engine.start(440, 'sine', 1);
    engine.stop();
    const channel = (await engine.context.render()).getChannelData(0);

    const reference = offlineEngine(0.4);
    await reference.start(440, 'sine', 1);
    const sustained = peak(
      (await reference.context.render()).getChannelData(0),
      seconds(0.1),
      seconds(0.3),
    );

    expect(peak(channel)).toBeLessThan(sustained / 2);
    expect(peak(channel, seconds(0.05), seconds(0.1))).toBeLessThan(
      peak(channel, 0, seconds(0.05)) / 2,
    );
    expect(peak(channel, seconds(0.15))).toBeLessThan(0.001);
  },
);

midRenderTest('Stopping fades the tone out and leaves silence', async () => {
  const engine = offlineEngine(0.6);
  await engine.start(440, 'sine', 1);
  // The suspension is scheduled before rendering starts. Asking for it
  // afterwards is a race the renderer usually wins on a quiet machine and
  // loses on a busy one: once it has passed 0.2 s of audio time, WebKit
  // rejects the frame as already behind it.
  const suspended = engine.context.suspend(0.2);
  const rendering = engine.context.render();
  await suspended;
  engine.stop();
  void engine.context.resume();
  const channel = (await rendering).getChannelData(0);

  expect(rms(channel, seconds(0.1), seconds(0.19))).toBeGreaterThan(0.01);
  expect(rms(channel, seconds(0.4), seconds(0.6))).toBeLessThan(0.0005);
});

midRenderTest(
  'An interrupted preview note is released without a click and then stays silent',
  async () => {
    // A low square wave is the worst case: its level sits at full scale all
    // the time, so cutting it anywhere is a full-height step in the signal.
    const engine = offlineEngine(0.6);
    await engine.preview([110], 'square', 1, 0.5);
    const suspended = engine.context.suspend(0.2);
    const rendering = engine.context.render();
    await suspended;
    engine.stopAll();
    void engine.context.resume();
    const channel = (await rendering).getChannelData(0);

    const sounding = rms(channel, seconds(0.1), seconds(0.19));
    expect(sounding).toBeGreaterThan(0.01);
    // The envelope falls steadily after the stop: each 10 ms is quieter than
    // the one before, instead of the level dropping to zero in one sample.
    const window = (from) => rms(channel, seconds(from), seconds(from + 0.01));
    expect(window(0.2)).toBeGreaterThan(window(0.21));
    expect(window(0.21)).toBeGreaterThan(window(0.23));
    // A cut would leave nothing 5 ms later; a release is still audible there
    // and well below the note.
    const tail = rms(channel, seconds(0.203), seconds(0.208));
    expect(tail).toBeGreaterThan(sounding * 0.2);
    expect(tail).toBeLessThan(sounding);
    // And it is over quickly: silence long before the note's own end at 0.5 s.
    expect(rms(channel, seconds(0.3), seconds(0.6))).toBeLessThan(0.0005);
  },
);

midRenderTest(
  'A sequence stopped just before its next note stays silent: the note that was due is never heard',
  async () => {
    // Two notes half a second apart. The second is due at 0.51 s; the stop
    // comes at 0.5 s, ten milliseconds before it. Released like a sounding
    // voice, it would lose its "start from silence" and be heard as a blip.
    const engine = offlineEngine(0.9);
    await engine.preview([110, 110], 'square', 1, 0.3, 0.5);
    const suspended = engine.context.suspend(0.5);
    const rendering = engine.context.render();
    await suspended;
    engine.stopAll();
    void engine.context.resume();
    const channel = (await rendering).getChannelData(0);

    // The first note sounded, and had ended by itself before the stop.
    expect(rms(channel, seconds(0.1), seconds(0.25))).toBeGreaterThan(0.01);
    // Nothing at all from the stop onwards, where the second note would be.
    expect(peak(channel, seconds(0.5), seconds(0.9))).toBeLessThan(0.0005);
  },
);

midRenderTest(
  'A note stopped while it is still rising ends smoothly, without a step in the signal',
  async () => {
    // The stop comes 10 ms into the 20 ms rise. Cancelling the rise would
    // snap the level back to zero in one sample.
    const engine = offlineEngine(0.3);
    await engine.preview([440], 'sine', 1, 0.25);
    const suspended = engine.context.suspend(0.02);
    const rendering = engine.context.render();
    await suspended;
    engine.stopAll();
    void engine.context.resume();
    const channel = (await rendering).getChannelData(0);

    const loudest = peak(channel);
    expect(loudest).toBeGreaterThan(0.01);
    // A 440 Hz sine moves at most 2π·440/48000 ≈ 5.8% of its height per
    // sample. A cut is a jump of most of the height at once.
    let jump = 0;
    for (let i = 1; i < channel.length; i++)
      jump = Math.max(jump, Math.abs(channel[i] - channel[i - 1]));
    expect(jump).toBeLessThan(loudest * 0.12);
    // It is over promptly: silence well before the note's own end at 0.26 s.
    expect(peak(channel, seconds(0.16), seconds(0.3))).toBeLessThan(0.0005);
  },
);

audioTest(
  'A frequency above the Nyquist limit is clamped, not aliased',
  async () => {
    const engine = offlineEngine(0.4, 44100);
    await engine.start(30000, 'sine', 1);
    const channel = (await engine.context.render()).getChannelData(0);

    // Playing 30 kHz at 44.1 kHz without clamping folds the tone down to about
    // 14 kHz, which is plainly audible and wrong. Counting zero crossings cannot
    // resolve more finely than Nyquist itself, so the test that matters is that
    // nothing folded downwards.
    const measured = frequency(channel, 44100, seconds(0.1), seconds(0.3));
    expect(measured).toBeLessThanOrEqual(44100 / 2);
    expect(measured).toBeGreaterThan(20000);
    for (const sample of channel) expect(Number.isFinite(sample)).toBe(true);
  },
);

audioTest(
  'A sequence sounds one note at a time with silence between them',
  async () => {
    const engine = offlineEngine(1.4);
    await engine.preview([440, 660], 'sine', 1, 0.3, 0.5);
    const channel = (await engine.context.render()).getChannelData(0);

    expect(frequency(channel, RATE, seconds(0.1), seconds(0.25))).toBeCloseTo(
      440,
      0,
    );
    expect(frequency(channel, RATE, seconds(0.6), seconds(0.75))).toBeCloseTo(
      660,
      0,
    );
    expect(rms(channel, seconds(0.4), seconds(0.48))).toBeLessThan(
      rms(channel, seconds(0.1), seconds(0.25)) / 10,
    );
  },
);

audioTest(
  'A muted preview is sample-silent from the first frame and stays muted after a volume change',
  async () => {
    for (const restoreVolume of [false, true]) {
      const engine = offlineEngine(1.2);
      await engine.preview([330, 440], 'sine', 0, 0.3, 0.5);
      if (restoreVolume) engine.update(220, 'triangle', 0.8);
      const samples = (await engine.context.render()).getChannelData(0);
      expect(peak(samples)).toBe(0);
    }
  },
);

audioTest(
  'Failing to create or start the third voice leaves no fragment of the preview audible',
  async () => {
    for (const stage of ['create', 'start']) {
      const engine = offlineEngine(1.5);
      const context = engine.context;
      const create = context.createOscillator.bind(context);
      const failure = new Error(stage);
      let count = 0;
      // Both earlier notes use the browser's real nodes and envelopes.
      context.createOscillator = () => {
        count++;
        if (count < 3) return create();
        if (stage === 'create') throw failure;
        const voice = create();
        voice.start = () => {
          throw failure;
        };
        return voice;
      };
      await expect(
        engine.preview([330, 440, 550], 'sine', 1, 0.3, 0.5),
      ).rejects.toBe(failure);
      const samples = (await context.render()).getChannelData(0);
      expect(peak(samples)).toBe(0);
    }
  },
);

audioTest('A chord shares the level between its voices', async () => {
  const chord = offlineEngine(0.8);
  await chord.preview([440, 550, 660], 'sine', 1, 0.6, 0);
  const chordPeak = peak(
    (await chord.context.render()).getChannelData(0),
    seconds(0.1),
    seconds(0.4),
  );

  const single = offlineEngine(0.8);
  await single.preview([440], 'sine', 1, 0.6, 0);
  const singlePeak = peak(
    (await single.context.render()).getChannelData(0),
    seconds(0.1),
    seconds(0.4),
  );

  expect(chordPeak).toBeGreaterThan(0.01);
  // Three voices at a third of the level each cannot be louder than one full
  // voice, so a chord never clips where a single note does not.
  expect(chordPeak).toBeLessThanOrEqual(singlePeak * 1.05);
});

audioTest(
  'A note the browser cannot render is skipped, not silently mistuned',
  async () => {
    const engine = offlineEngine(0.8);
    await engine.preview([10, 30000, 440], 'sine', 1, 0.6, 0);
    const channel = (await engine.context.render()).getChannelData(0);

    expect(peak(channel, seconds(0.1), seconds(0.4))).toBeGreaterThan(0.01);
    expect(frequency(channel, RATE, seconds(0.1), seconds(0.4))).toBeCloseTo(
      440,
      0,
    );
  },
);

audioTest(
  'Exported audio decodes back to the samples that were written',
  async () => {
    const samples = new Float32Array(RATE * 0.25);
    for (let i = 0; i < samples.length; i++)
      samples[i] = Math.sin((2 * Math.PI * 440 * i) / RATE) * 0.5;

    const wav = encodeWav(samples, RATE);
    const context = new OfflineContext(1, RATE, RATE);
    const decoded = await context.decodeAudioData(wav);

    expect(decoded.sampleRate).toBe(RATE);
    expect(decoded.numberOfChannels).toBe(1);
    expect(decoded.length).toBe(samples.length);

    const channel = decoded.getChannelData(0);
    let worst = 0;
    for (let i = 0; i < samples.length; i++)
      worst = Math.max(worst, Math.abs(channel[i] - samples[i]));
    // 16-bit quantisation is the only difference the file format allows.
    expect(worst).toBeLessThan(1 / 32767 + 1e-6);
    expect(frequency(channel, RATE, 0, channel.length)).toBeCloseTo(440, 0);
  },
);

audioTest(
  'Exported audio keeps its rate at the edges of the supported range',
  async () => {
    for (const rate of [8000, 96000]) {
      const samples = new Float32Array(rate * 0.1);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.sin((2 * Math.PI * 200 * i) / rate);

      const decoded = await new OfflineContext(1, rate, rate).decodeAudioData(
        encodeWav(samples, rate),
      );
      expect(decoded.sampleRate).toBe(rate);
      expect(decoded.length).toBe(samples.length);
      expect(decoded.duration).toBeCloseTo(0.1, 3);
    }
  },
);

audioTest(
  'Samples outside the representable range are clipped, never wrapped',
  async () => {
    const samples = new Float32Array([0, 0.5, -0.5, 2, -2]);
    const decoded = await new OfflineContext(1, 5, RATE).decodeAudioData(
      encodeWav(samples, RATE),
    );
    const channel = decoded.getChannelData(0);

    expect(channel[0]).toBeCloseTo(0, 4);
    expect(channel[1]).toBeCloseTo(0.5, 3);
    expect(channel[2]).toBeCloseTo(-0.5, 3);
    expect(channel[3]).toBeCloseTo(1, 3);
    expect(channel[4]).toBeCloseTo(-1, 3);
  },
);
