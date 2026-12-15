import type { Wave } from './music';
import { phraseTiming } from './phrase-timing';
import { envelopeDuration, type PreviewEnvelope } from './preview-envelope';
export type { PreviewEnvelope };
export type AcousticSample = {
  pcm: Float32Array<ArrayBuffer>;
  sampleRate: number;
  /** Two passes of sixteen pulses at 300 ms, mono only. */
  cycle?: true;
  spatial?: true;
  stereo?: Float32Array<ArrayBuffer>;
  azimuth?: number;
};

/** How long a preview voice takes to rise from silence. */
const ATTACK_SECONDS = 0.02;
/** Time constant of the release of an interrupted voice. */
const RELEASE_CONSTANT = 0.012;
/** How long after the release begins the oscillator is stopped: well past it. */
const RELEASE_SECONDS = 0.08;

type RhythmEvent = { start: number; ticks: number };

export class AudioEngine {
  context: AudioContext;
  private master: GainNode;
  private analyser: AnalyserNode;
  private oscillator: OscillatorNode | null = null;
  private gain: GainNode | null = null;
  // Each preview voice with its own gain and the time it starts, so an
  // interrupted voice can be ended according to where it is in its envelope.
  private voices = new Map<
    AudioScheduledSourceNode,
    { gain: GainNode; start: number; fade?: number }
  >();
  private data = new Uint8Array(2048);
  private generation = 0;
  constructor() {
    this.context = new AudioContext();
    this.master = this.context.createGain();
    this.master.gain.value = 0.063;
    this.analyser = this.context.createAnalyser();
    this.analyser.fftSize = 2048;
    this.master.connect(this.analyser);
    this.analyser.connect(this.context.destination);
  }
  async start(frequency: number, wave: Wave, volume: number) {
    const generation = ++this.generation;
    await this.context.resume();
    if (generation !== this.generation) return false;
    this.stop();
    this.stopVoices();
    const now = this.context.currentTime;
    this.master.gain.setTargetAtTime(volume * 0.35, now, 0.02);
    this.oscillator = this.context.createOscillator();
    this.gain = this.context.createGain();
    this.oscillator.type = wave;
    this.oscillator.frequency.value = Math.min(
      frequency,
      this.context.sampleRate / 2 - 1,
    );
    this.gain.gain.setValueAtTime(0, now);
    this.gain.gain.linearRampToValueAtTime(1, now + 0.025);
    this.oscillator.connect(this.gain);
    this.gain.connect(this.master);
    const oscillator = this.oscillator,
      gain = this.gain;
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
    oscillator.start();
    return true;
  }
  update(frequency: number, wave: Wave, volume: number) {
    const now = this.context.currentTime;
    this.master.gain.setTargetAtTime(volume * 0.35, now, 0.025);
    if (this.oscillator) {
      this.oscillator.frequency.setTargetAtTime(
        Math.min(frequency, this.context.sampleRate / 2 - 1),
        now,
        0.012,
      );
      this.oscillator.type = wave;
    }
  }
  stop() {
    if (!this.oscillator || !this.gain) return;
    const now = this.context.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setTargetAtTime(0, now, 0.012);
    this.oscillator.stop(now + 0.08);
    this.oscillator = null;
    this.gain = null;
  }
  /** One synthesized sound. Only a spatial comparison may use two channels. */
  async previewSample(
    { pcm, sampleRate, cycle, spatial, stereo, azimuth }: AcousticSample,
    volume: number,
  ) {
    const invalid = (x: number) => !Number.isFinite(x) || Math.abs(x) > 0.7;
    if (
      sampleRate !== 12000 ||
      pcm.length < 120 ||
      (cycle && spatial) ||
      pcm.length > (cycle ? 115200 : spatial ? 60000 : 16800) ||
      (stereo &&
        (!spatial || stereo.length !== pcm.length || stereo.some(invalid))) ||
      (azimuth !== undefined &&
        (!spatial ||
          stereo ||
          !Number.isFinite(azimuth) ||
          Math.abs(azimuth) > 90)) ||
      !Number.isFinite(volume) ||
      volume < 0 ||
      volume > 1 ||
      pcm.some(invalid)
    )
      throw new RangeError(
        'Expected a bounded 12 kHz example in one playback mode',
      );
    const generation = ++this.generation;
    // Take a private snapshot before resume can yield to another gesture.
    const data = this.context.createBuffer(
      stereo ? 2 : 1,
      pcm.length,
      sampleRate,
    );
    data.copyToChannel(pcm, 0);
    if (stereo) data.copyToChannel(stereo, 1);
    await this.context.resume();
    if (generation !== this.generation) return;
    this.stopVoices();
    if (volume === 0) return;
    let panner: PannerNode | undefined;
    if (azimuth !== undefined) {
      panner = this.context.createPanner();
      panner.panningModel = 'HRTF';
      const radians = (azimuth * Math.PI) / 180;
      panner.positionX.value = Math.sin(radians);
      panner.positionZ.value = -Math.cos(radians);
    }
    const start = this.context.currentTime + 0.01;
    this.master.gain.setTargetAtTime(volume * 0.35, start - 0.01, 0.005);
    const source = this.context.createBufferSource();
    source.buffer = data;
    const gain = this.context.createGain();
    const end = start + data.duration;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(1, start + 0.002);
    gain.gain.setValueAtTime(1, end - 0.003);
    gain.gain.linearRampToValueAtTime(0, end);
    this.playVoice(source, gain, start, end, end - 0.003, panner);
  }
  async preview(
    frequencies: number[],
    wave: Wave,
    volume: number,
    duration = 0.65,
    spacing = 0,
    voicesPerChord?: 4,
    pulses?: readonly (1 | 2)[],
    envelope?: PreviewEnvelope,
  ) {
    if (
      envelope &&
      (wave !== 'sine' ||
        spacing !== 0 ||
        voicesPerChord ||
        pulses ||
        frequencies.length !== 5 ||
        frequencies.some(
          (hz, i) =>
            !Number.isFinite(hz) ||
            hz < 20 ||
            hz >= this.context.sampleRate / 2 ||
            hz !== frequencies[0] * (i + 1),
        ) ||
        duration !== envelopeDuration(envelope))
    )
      throw new RangeError(
        'Expected five synchronous harmonics and one bounded envelope',
      );
    const rhythm = pulses && phraseTiming(pulses, frequencies.length);
    if (
      rhythm &&
      (voicesPerChord ||
        spacing !== rhythm.spacing ||
        duration !== rhythm.duration)
    )
      throw new RangeError(
        'Variable note values require the single-line timing plan',
      );
    if (
      voicesPerChord !== undefined &&
      (voicesPerChord !== 4 ||
        !frequencies.length ||
        frequencies.length % 4 ||
        frequencies.length > 16 ||
        !Number.isFinite(spacing) ||
        !Number.isFinite(duration) ||
        duration < 0.1 ||
        spacing < duration ||
        spacing * (frequencies.length / 4 - 1) + duration > 10)
    )
      throw new RangeError(
        'Expected one to four complete, non-overlapping four-voice chords',
      );
    const generation = ++this.generation;
    await this.context.resume();
    if (generation !== this.generation) return;
    this.stopVoices();
    // Sample the clock once. It may advance between two createOscillator calls,
    // shifting the relative phase of a unison or the timing of a sequence.
    const now = this.context.currentTime;
    this.master.gain.setTargetAtTime(volume * 0.35, now, 0.02);
    // The master approaches zero gradually. Even a muted first note could
    // otherwise sound during that fade or when the volume is raised later.
    if (volume === 0) return;
    try {
      frequencies.forEach((frequency, i) => {
        if (frequency < 20 || frequency >= this.context.sampleRate / 2) return;
        const osc = this.context.createOscillator(),
          gain = this.context.createGain(),
          start =
            now +
            0.01 +
            (rhythm?.events[i].start ??
              Math.floor(i / (voicesPerChord ?? 1)) * spacing);
        const length = rhythm?.events[i].duration ?? duration;
        osc.type = wave;
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        if (envelope) {
          const peak = envelope.amplitudes[i];
          const sustain = peak * envelope.sustain;
          const attackEnd = start + envelope.attack;
          const decayEnd = attackEnd + envelope.decay;
          gain.gain.linearRampToValueAtTime(peak, attackEnd);
          gain.gain.linearRampToValueAtTime(sustain, decayEnd);
          gain.gain.setValueAtTime(sustain, decayEnd + envelope.hold);
          gain.gain.linearRampToValueAtTime(0, start + length);
        } else {
          const level =
            1 / (voicesPerChord ?? (spacing ? 1 : frequencies.length));
          gain.gain.linearRampToValueAtTime(level, start + ATTACK_SECONDS);
          gain.gain.setTargetAtTime(0, start + length - 0.09, 0.025);
        }
        this.playVoice(osc, gain, start, start + length + 0.05);
      });
    } catch (error) {
      // Earlier notes may already be scheduled even if a later one failed.
      this.stopVoices();
      throw error;
    }
  }
  /**
   * One 2/4 bar after a two-beat count-in (№022–026). A quarter has 12 ticks.
   * The nominal end, including trailing rests, is 0.05 + 4 * 60 / bpm seconds
   * after scheduling. The caller initiates playback from a user gesture.
   */
  async rhythm(
    events: readonly RhythmEvent[],
    bpm: number,
    volume: number,
  ): Promise<boolean> {
    if (
      !Array.isArray(events) ||
      events.length > 8 ||
      !Number.isFinite(bpm) ||
      bpm < 48 ||
      bpm > 100 ||
      !Number.isFinite(volume) ||
      volume < 0 ||
      volume > 1
    )
      throw new RangeError('Invalid rhythm settings');
    // Take a snapshot before awaiting resume. A pending browser gesture must
    // not let later edits change the bounds or the rhythm being heard.
    const bar: RhythmEvent[] = [];
    let end = 0;
    for (const event of events) {
      const start = event?.start;
      const ticks = event?.ticks;
      if (
        !Number.isInteger(start) ||
        start < end ||
        !Number.isInteger(ticks) ||
        ticks < 3 ||
        start + ticks > 24
      )
        throw new RangeError('Invalid or overlapping rhythm event');
      bar.push({ start, ticks });
      end = start + ticks;
    }

    const generation = ++this.generation;
    try {
      await this.context.resume();
    } catch (error) {
      // Disposing the engine while permission is pending can reject resume.
      if (generation !== this.generation) return false;
      throw error;
    }
    if (generation !== this.generation) return false;
    this.stop();
    this.stopVoices();
    const now = this.context.currentTime;
    const origin = now + 0.05;
    const beat = 60 / bpm;
    const tick = beat / 12;
    this.master.gain.setTargetAtTime(volume * 0.35, now, 0.005);
    // Muting must be exact even while the shared master is still fading.
    const level = volume === 0 ? 0 : 0.6;
    const sound = (hz: number, start: number, until: number) => {
      const osc = this.context.createOscillator();
      const gain = this.context.createGain();
      osc.type = 'sine';
      osc.frequency.value = hz;
      const fade = until - 0.025;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(level, start + ATTACK_SECONDS);
      gain.gain.setValueAtTime(level, fade);
      gain.gain.linearRampToValueAtTime(0, until);
      this.playVoice(osc, gain, start, until, fade);
    };
    try {
      sound(880, origin, origin + 0.07);
      sound(880, origin + beat, origin + beat + 0.07);
      const downbeat = origin + 2 * beat;
      for (const { start, ticks } of bar) {
        // A short gap separates repeated attacks. A tie is one long event.
        sound(
          440,
          downbeat + start * tick,
          downbeat + (start + ticks) * tick - 0.025,
        );
      }
    } catch (error) {
      this.stopVoices();
      throw error;
    }
    return true;
  }
  private playVoice(
    oscillator: AudioScheduledSourceNode,
    gain: GainNode,
    start: number,
    stop: number,
    fade?: number,
    processor?: AudioNode,
  ) {
    const disconnect = () => {
      this.voices.delete(oscillator);
      oscillator.disconnect();
      processor?.disconnect();
      gain.disconnect();
    };
    oscillator.onended = disconnect;
    this.voices.set(oscillator, { gain, start, fade });
    try {
      oscillator.connect(processor ?? gain);
      processor?.connect(gain);
      gain.connect(this.master);
      oscillator.start(start);
      oscillator.stop(stop);
    } catch (error) {
      oscillator.onended = null;
      disconnect();
      // A refused scheduled stop may have left an oscillator running.
      try {
        oscillator.stop();
      } catch {
        // A node that failed to start cannot be stopped.
      }
      throw error;
    }
  }
  samples() {
    this.analyser.getByteTimeDomainData(this.data);
    return this.data;
  }
  /**
   * Ends every preview voice without a click and without a late blip.
   *
   * Stopping an oscillator in the middle of a cycle is a step in the signal,
   * and a step is heard as a click: every key pressed while the last note was
   * still sounding, every Escape and every change of page produced one. What a
   * voice needs depends on where it is in its own envelope:
   *
   * - **Not started yet** (a later note of a sequence): stopped at once, so it
   *   never sounds. Its envelope is left alone. Cancelling it would drop the
   *   scheduled "start from silence" and leave the gain at its default of 1,
   *   and a note due within the release time would then be heard at that level.
   * - **In its attack**: the rise is allowed to finish and the release starts
   *   from its end. Cancelling a ramp that is under way snaps the level back
   *   to where the ramp began, which is the very step this is here to avoid.
   * - **Sounding**: the scheduled decay is dropped and the level released over
   *   a few milliseconds, the same way the sustained tone ends.
   *
   * One engine refusing a call must not leave the other voices sounding.
   */
  private stopVoices() {
    const now = this.context.currentTime;
    this.voices.forEach(({ gain, start, fade }, voice) => {
      try {
        if (start >= now) {
          voice.stop(now);
          return;
        }
        // Cancelling a linear fade in progress would snap back up to full
        // level. It already reaches silence within the next 25 ms.
        if (fade !== undefined && now >= fade) return;
        const from = Math.max(now, start + ATTACK_SECONDS + 0.001);
        gain.gain.cancelScheduledValues(from);
        gain.gain.setTargetAtTime(0, from, RELEASE_CONSTANT);
        voice.stop(from + RELEASE_SECONDS);
      } catch {
        // A browser refusing a second stop must not play future notes.
        voice.disconnect();
        gain.disconnect();
      }
    });
    this.voices.clear();
  }
  stopAll() {
    this.generation++;
    this.stop();
    this.stopVoices();
  }
  dispose() {
    this.stopAll();
    void this.context.close();
  }
}
