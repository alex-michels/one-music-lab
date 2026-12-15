import { afterEach, expect, test, vi } from 'vitest';
import { AudioEngine } from '../lib/audio.ts';

// These tests exercise request ownership and failure paths. Timing, loudness,
// audible releases and rests are measured in the companion browser suite.
class TestContext {
  currentTime = 10;
  destination = {};
  nodes = [];
  close = vi.fn().mockResolvedValue();
  resume = vi.fn().mockResolvedValue();
  createAnalyser() {
    return { connect() {} };
  }
  createGain() {
    return {
      connect() {},
      disconnect: vi.fn(),
      gain: {
        setValueAtTime() {},
        linearRampToValueAtTime() {},
        cancelScheduledValues: vi.fn(),
        setTargetAtTime: vi.fn(),
      },
    };
  }
  createOscillator() {
    // The device clock can advance while building the audio graph.
    this.currentTime += 128 / 48000;
    const node = {
      frequency: {},
      start: vi.fn(),
      stop: vi.fn(),
      disconnect: vi.fn(),
      connect(gain) {
        this.envelope = gain;
      },
    };
    this.nodes.push(node);
    return node;
  }
}

function engine() {
  vi.stubGlobal('AudioContext', TestContext);
  return new AudioEngine();
}
afterEach(() => vi.unstubAllGlobals());

const note = (start, ticks) => ({ start, ticks });

test('Rejects an invalid bar, tempo or level before resuming the device', async () => {
  const audio = engine();
  const sparse = [];
  sparse[1] = note(0, 3);
  for (const events of [
    null,
    {},
    sparse,
    [null],
    [note(-1, 3)],
    [note(0.5, 3)],
    [note(NaN, 3)],
    [note(0, 0)],
    [note(0, 2)],
    [note(0, 3.5)],
    [note(0, Infinity)],
    [note(0, 25)],
    [note(22, 3)],
    [note(0, 6), note(5, 6)],
    [note(12, 6), note(0, 3)],
    Array.from({ length: 9 }, (_, i) => note(i * 3, 3)),
  ])
    await expect(audio.rhythm(events, 60, 0.5)).rejects.toThrow(RangeError);
  for (const bpm of [47.99, 100.01, '60', Infinity, NaN])
    await expect(audio.rhythm([], bpm, 0.5)).rejects.toThrow(RangeError);
  for (const volume of [-0.01, 1.01, '0', Infinity, NaN])
    await expect(audio.rhythm([], 60, volume)).rejects.toThrow(RangeError);
  expect(audio.context.resume.mock.calls).toHaveLength(0);
  expect(audio.context.nodes).toHaveLength(0);
});

test('Eight adjacent sixteenths stay on a common clock as the device advances', async () => {
  const audio = engine();
  const events = Array.from({ length: 8 }, (_, i) => note(3 * i, 3));
  expect(await audio.rhythm(events, 100, 1)).toBe(true);
  const voices = audio.context.nodes;
  expect(voices).toHaveLength(10);
  const expected = [10.05, 10.65, ...events.map((_, i) => 11.25 + i * 0.15)];
  voices.forEach((voice, i) => {
    expect(voice.start.mock.calls[0][0]).toBeCloseTo(expected[i], 9);
    expect(voice.stop.mock.calls[0][0]).toBeLessThan(expected[i] + 0.15);
    voice.onended();
    expect(voice.disconnect).toHaveBeenCalledOnce();
    expect(voice.envelope.disconnect).toHaveBeenCalledOnce();
  });
  audio.stopAll();
  for (const voice of voices) expect(voice.stop).toHaveBeenCalledOnce();
});

test('Edits during resume cannot change a validated bar or schedule an unbounded note', async () => {
  const audio = engine();
  const events = [note(0, 24)];
  const pending = audio.rhythm(events, 48, 0.5);
  events[0].start = -1;
  events[0].ticks = Infinity;
  events.push(note(1, 3));
  expect(await pending).toBe(true);
  const voices = audio.context.nodes;
  expect(voices).toHaveLength(3);
  expect(voices[2].start).toHaveBeenCalledWith(12.55);
  expect(voices[2].stop.mock.calls[0][0]).toBeCloseTo(15.025, 9);
});

test('Stop, replacement and disposal invalidate a pending gesture even on out-of-order resumes', async () => {
  const audio = engine();
  const { nodes } = audio.context;
  const resolvers = [];
  audio.context.resume.mockImplementation(
    () => new Promise((ok) => resolvers.push(ok)),
  );
  const first = audio.rhythm([note(0, 24)], 60, 1);
  audio.stopAll();
  resolvers[0]();
  expect(await first).toBe(false);
  expect(nodes).toHaveLength(0);
  const old = audio.rhythm([note(0, 24)], 60, 1);
  const newer = audio.rhythm([], 72, 0.5);
  resolvers[2]();
  expect(await newer).toBe(true);
  resolvers[1]();
  expect(await old).toBe(false);
  expect(nodes).toHaveLength(2);
  for (const node of nodes) expect(node.stop).toHaveBeenCalledOnce();
  const final = audio.rhythm([], 90, 0.2);
  audio.dispose();
  resolvers[3]();
  expect(await final).toBe(false);
  expect(nodes).toHaveLength(2);
  expect(audio.context.close.mock.calls).toHaveLength(1);
});

test('Pending previews and rhythms supersede one another on the same engine', async () => {
  const audio = engine();
  const oldPreview = audio.preview([330], 'sine', 0.3);
  expect(await audio.rhythm([], 60, 1)).toBe(true);
  await oldPreview;
  const { nodes } = audio.context;
  expect(nodes).toHaveLength(2);
  const pending = audio.rhythm([note(0, 24)], 100, 0.1);
  await audio.preview([660], 'sine', 0.2);
  expect(await pending).toBe(false);
  expect(nodes).toHaveLength(3);
  expect(nodes[2].frequency.value).toBe(660);
  nodes[0].onended();
  audio.stopAll();
  expect(nodes[2].stop).toHaveBeenCalledTimes(2);
});

test('A natural fade is left intact and a refused stop cannot leak a later attack', async () => {
  const audio = engine();
  await audio.rhythm([note(0, 6)], 100, 1);
  const [fading, refusing, future] = audio.context.nodes;
  refusing.stop.mockImplementationOnce(() => {
    throw new Error('Second stop refused');
  });
  audio.context.currentTime = 10.11;
  audio.stopAll();
  expect(fading.envelope.gain.cancelScheduledValues).not.toHaveBeenCalled();
  expect(fading.stop).toHaveBeenCalledOnce();
  expect(refusing.disconnect).toHaveBeenCalledOnce();
  expect(refusing.envelope.disconnect).toHaveBeenCalledOnce();
  expect(future.stop).toHaveBeenLastCalledWith(10.11);
  audio.stopAll();
  expect(future.stop).toHaveBeenCalledTimes(2);
});

test('Resume and graph errors propagate, silence the partial count-in and permit a retry', async () => {
  const audio = engine();
  const { nodes } = audio.context;
  audio.context.resume.mockRejectedValueOnce(new Error('Blocked'));
  await expect(audio.rhythm([], 60, 0.4)).rejects.toThrow('Blocked');
  expect(nodes).toHaveLength(0);
  const create = audio.context.createOscillator.bind(audio.context);
  vi.spyOn(audio.context, 'createOscillator')
    .mockImplementationOnce(create)
    .mockImplementationOnce(() => {
      const voice = create();
      voice.start.mockImplementationOnce(() => {
        throw new Error('Device unavailable');
      });
      voice.stop.mockImplementationOnce(() => {
        throw new DOMException('Not started', 'InvalidStateError');
      });
      return voice;
    });
  await expect(audio.rhythm([], 60, 0.4)).rejects.toThrow('Device unavailable');
  expect(nodes[0].stop.mock.calls[1][0]).toBeLessThan(10.05);
  expect(nodes[1].disconnect).toHaveBeenCalledOnce();
  expect(nodes[1].envelope.disconnect).toHaveBeenCalledOnce();
  expect(await audio.rhythm([], 60, 0)).toBe(true);
  expect(nodes).toHaveLength(4);
});

test('A pending resume rejected after disposal does not report a playback error for a stale request', async () => {
  const audio = engine();
  audio.context.resume.mockRejectedValueOnce(new Error('Closed'));
  const pending = audio.rhythm([], 72, 0.3);
  audio.dispose();
  expect(await pending).toBe(false);
  expect(audio.context.nodes).toHaveLength(0);
});

test('If scheduling the end fails, an already started source is disconnected and stopped immediately', async () => {
  const audio = engine();
  const create = audio.context.createOscillator.bind(audio.context);
  vi.spyOn(audio.context, 'createOscillator').mockImplementationOnce(() => {
    const voice = create();
    voice.stop.mockImplementationOnce(() => {
      throw new Error('Failed to schedule stop');
    });
    return voice;
  });
  await expect(audio.rhythm([], 60, 1)).rejects.toThrow(
    'Failed to schedule stop',
  );
  const [voice] = audio.context.nodes;
  expect(voice.start).toHaveBeenCalledOnce();
  expect(voice.stop).toHaveBeenLastCalledWith();
  expect(voice.disconnect).toHaveBeenCalledOnce();
  expect(voice.envelope.disconnect).toHaveBeenCalledOnce();
  expect(voice.onended).toBeNull();
});
