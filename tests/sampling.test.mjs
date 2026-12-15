import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/sampling.ts';
import sources from '../lib/content/sampling-sources.ts';
import {
  conceptSchema,
  exerciseSchema,
  experimentSchema,
  lessonSchema,
  sourceSchema,
  topicSchema,
} from '../lib/content/schema.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import {
  depths,
  foldedHz,
  frameLengths,
  inspectTone,
  previewDepth,
  previewTone,
  probeTones,
  quantization,
  quantize,
  rates,
  samplingGrid,
  samplingListening,
  samplingQuestion,
  sourceTones,
  spectrogram,
  spectrum,
  strengths,
  switchTone,
} from '../lib/sampling.ts';

test('Sampling links both numeric and interpretive skills to primary records in each language', () => {
  const { topic, lesson, concepts, experiment, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'digital-audio',
    prerequisites: ['timbre'],
    module: 'T09',
    roadmapIds: ['107', '108', '109'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual(['timbre']);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-sampling');
  const refs = new Set(sources.map((s) => sourceSchema.parse(s).id)),
    used = new Set();
  expect(new Set(exercises[0].sourceIds)).toEqual(refs);
  for (const entry of concepts) {
    const c = conceptSchema.parse(entry);
    expect(topic.conceptIds).toContain(c.id);
    for (const id of [c.sourceId, ...c.furtherSourceIds]) used.add(id);
    for (const lang of ['en', 'ru', 'de'])
      expect(c.body[lang].length).toBeGreaterThan(60);
  }
  expect(used).toEqual(refs);
  expect(concepts.find((c) => c.title.en === 'Dither').sourceId).toBe(
    'source-395',
  );
  expect(concepts.find((c) => c.title.en === 'Spectrogram').sourceId).toBe(
    'source-399',
  );
});

test('Cosines agree at every marked sample, even after folding more than once', () => {
  for (const fs of rates)
    for (const f of sourceTones) {
      const { alias, samples, curves } = samplingGrid(f, fs);
      expect(samples.length).toBe(fs / 100 + 1);
      expect(alias).toBeLessThan(fs / 2);
      expect(samples[0]).toBe(1);
      for (let i = 0; i < samples.length; i++)
        expect(samples[i]).toBeCloseTo(
          Math.cos((2 * Math.PI * alias * i) / fs),
          11,
        );
      const difference = Math.max(
        ...curves.map(({ source, fold }) => Math.abs(source - fold)),
      );
      if (f > fs / 2) expect(difference).toBeGreaterThan(0.1);
      else expect(difference).toBe(0);
    }
  expect(foldedHz(0, 1200)).toBe(0);
  expect(foldedHz(600, 1200)).toBe(600);
  expect(foldedHz(900, 1200)).toBe(300);
  expect(foldedHz(1200, 1200)).toBe(0);
  expect(foldedHz(1700, 1200)).toBe(500);
  expect(foldedHz(5700, 1200)).toBe(300);
  expect(foldedHz(96000, 192000)).toBe(96000);
  expect(foldedHz(900, 2400)).toBe(900);
});

test('Integer depth controls spacing, saturation, half steps and whether quiet signals vanish', () => {
  for (const bits of depths) {
    const q = 2 / 2 ** bits;
    expect(quantize(-10, bits)).toBe(-1);
    expect(quantize(1, bits)).toBe(1 - q);
    expect(quantize(-q / 2, bits)).toBe(0);
    expect(quantize(q / 2, bits)).toBe(q);
    expect(quantize(-q, bits)).toBe(-q);
  }
  expect(quantize(0.14, 4)).toBe(0.125);
  const quiet = quantization(3, 0.05, false);
  expect(quiet.rounded.every((v) => v === 0)).toBe(true);
  expect(quiet.used).toBe(1);
  expect(quiet.rms).toBeCloseTo(0.05 / Math.sqrt(2), 10);
  expect(quantization(4, 0.14, false)).toMatchObject({
    levels: 16,
    step: 0.125,
    used: 3,
  });
  expect(quantization(16, 0.05, false).rms).toBeLessThan(quiet.rms / 1000);
});

test('Dither can undo code lock at a cost. Repeated examples use the same noise before rounding', () => {
  const wet = quantization(3, 0.05, true);
  const dry = quantization(3, 0.05, false);
  expect(wet.used).toBe(3);
  expect(wet.original).toEqual(dry.original);
  expect(wet.rms).toBeGreaterThan(dry.rms);
  expect(wet.rms).toBeCloseTo(0.125, 2);
  expect(wet.rounded).toEqual(quantization(3, 0.05, true).rounded);
  // Independent per-sample variation across the same phase of the 300 Hz input.
  const peaks = Array.from({ length: 180 }, (_, i) => wet.rounded[10 + i * 40]);
  expect(new Set(peaks).size).toBeGreaterThan(1);
  expect(peaks.reduce((a, b) => a + b, 0) / peaks.length).toBeCloseTo(0.05, 1);
});

function direct(signal, bin, hann) {
  let a = 0,
    b = 0,
    sum = 0;
  for (let i = 0; i < signal.length; i++) {
    const angle = (2 * Math.PI * i) / signal.length;
    const w = hann ? 0.5 * (1 - Math.cos(angle)) : 1;
    a += w * signal[i] * Math.cos(angle * bin);
    b -= w * signal[i] * Math.sin(angle * bin);
    sum += w;
  }
  return (
    (Math.hypot(a, b) / sum) * (bin === 0 || bin === signal.length / 2 ? 1 : 2)
  );
}

test('Radix-2 FFT agrees with a separate direct DFT, with singly counted DC and Nyquist', () => {
  for (const n of frameLengths) {
    const signal = Float64Array.from(
      { length: n },
      (_, i) =>
        0.15 +
        0.12 * (-1) ** i +
        0.22 * Math.sin((2 * Math.PI * 5.25 * i) / n) +
        0.4 * Math.cos((2 * Math.PI * 10 * i) / n),
    );
    const copy = signal.slice();
    for (const shape of ['hann', 'rectangular']) {
      const bins = spectrum(signal, shape);
      expect(bins.length).toBe(n / 2 + 1);
      for (let i = 0; i < bins.length; i++)
        expect(bins[i]).toBeCloseTo(direct(signal, i, shape === 'hann'), 11);
    }
    expect(signal).toEqual(copy);
  }
  const edges = spectrum(
    Float64Array.from({ length: 64 }, (_, i) => 0.45 + 0.35 * (-1) ** i),
    'rectangular',
  );
  expect(edges[0]).toBeCloseTo(0.45);
  expect(edges[32]).toBeCloseTo(0.35);
});

test('A Hann window narrows distant leakage but broadens the near peak. A 528 Hz source fits 33 cycles in 256 samples', () => {
  const between = inspectTone(528, 128, 'rectangular');
  expect(between.grid).toBe(32);
  expect(between.cycles).toBe(16.5);
  expect(between.remote).toBeGreaterThan(0.04);
  expect(inspectTone(528, 128, 'hann').remote).toBeLessThan(
    between.remote / 10,
  );
  const aligned = inspectTone(528, 256, 'rectangular');
  expect(aligned.strongest).toBe(33);
  expect(aligned.bins[33]).toBeCloseTo(1);
  expect(aligned.bins[32]).toBeCloseTo(0);
  const wider = inspectTone(528, 256, 'hann');
  expect(wider.bins[32]).toBeCloseTo(0.5);
  expect(wider.bins[33]).toBeCloseTo(1);
  expect(wider.bins[34]).toBeCloseTo(0.5);
  for (const f of probeTones)
    expect(inspectTone(f, 256, 'rectangular').remote).toBeLessThan(1e-10);
});

test('The spectrogram distinguishes successive pitches even when a frame across the change shows both', () => {
  const crossing = [];
  for (const n of frameLengths) {
    const frames = spectrogram(n, 'hann');
    const first = frames[0],
      last = frames.at(-1),
      middle = frames[(frames.length - 1) / 2];
    expect(first.from).toBe(0);
    expect(last.to).toBe(250);
    expect(frames[1].from).toBe(7.8125);
    expect(first.lower).toBeCloseTo(1);
    expect(first.upper).toBeCloseTo(0);
    expect(last.upper).toBeCloseTo(1);
    expect(last.lower).toBeCloseTo(0);
    expect(middle.lower).toBeGreaterThan(0.4);
    expect(middle.upper).toBeGreaterThan(0.4);
    crossing.push(frames.filter((s) => s.from < 125 && s.to > 125).length);
  }
  expect(crossing).toEqual([1, 3, 7]);
});

test('All audible reconstructions fit the mono preview contract and use short, silent edges', () => {
  const check = ({ pcm, sampleRate }) => {
    expect(sampleRate).toBe(12000);
    expect(pcm.length).toBeGreaterThanOrEqual(120);
    expect(pcm.length).toBeLessThanOrEqual(16800);
    expect(Math.abs(pcm[0])).toBe(0);
    expect(Math.abs(pcm.at(-1))).toBe(0);
    expect(pcm.every((x) => Number.isFinite(x) && Math.abs(x) <= 0.7)).toBe(
      true,
    );
  };
  for (const fs of rates)
    for (const f of sourceTones) check(previewTone(foldedHz(f, fs)));
  for (const b of depths)
    for (const a of strengths)
      for (const d of [true, false]) check(previewDepth(b, a, d));
  const pair = switchTone();
  check(pair);
  expect(pair.pcm.length).toBe(3000);
  expect(pair.pcm[750]).toBeCloseTo(0);
  expect(pair.pcm[1500]).toBeCloseTo(0);
  expect(pair.pcm[1511]).toBeCloseTo(
    0.2 * Math.sin((2 * Math.PI * 768 * 11) / 12000),
    6,
  );
  const plans = samplingListening.map(planListenStep);
  for (const item of plans) {
    check(item.sample);
    expect(item.total).toBe(0.6);
    expect(item.gain).toBe(0.4);
  }
  const [high, low, plain, noise] = plans.map((p) => p.sample.pcm);
  for (let i = 0; i < high.length; i += 10)
    expect(high[i]).toBeCloseTo(low[i], 6);
  expect(high[121]).not.toBeCloseTo(low[121], 4);
  expect(plain[130]).toBe(0.125);
  expect(noise.slice(120, 400)).not.toEqual(plain.slice(120, 400));
});

test('Sixteen exercises use varied scenarios, two hints and a rationale for every option in all languages', () => {
  const questions = Array.from({ length: 16 }, (_, i) => samplingQuestion(i));
  for (const lang of ['en', 'ru', 'de']) {
    expect(new Set(questions.map((q) => q.prompt[lang])).size).toBe(16);
    for (const q of questions) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      for (const option of q.options)
        expect(option.feedback[lang].length).toBeGreaterThan(14);
    }
  }
  expect(questions.map((q) => q.options[q.answer].label.en)).toEqual([
    '450',
    '8',
    '64',
    'Leakage from a tone between bins.',
    '700',
    '16',
    '16',
    'Add triangular dither before rounding.',
    '700',
    '256',
    '40',
    'Frequency of that trace.',
    '100',
    '4096',
    '40',
    'Shorter frames and coarser frequency spacing.',
  ]);
  expect(samplingQuestion(16)).toEqual(questions[0]);
});

test('Nonfinite values, invalid depths, shapes, sample rates and unbounded allocations fail explicitly', () => {
  for (const args of [
    [NaN, 1200],
    [-1, 1200],
    [96001, 1200],
    [12, NaN],
    [50, 0],
    [1, 192001],
  ])
    expect(() => foldedHz(...args)).toThrow(RangeError);
  for (const args of [
    [400, 1200],
    [900, 0],
  ])
    expect(() => samplingGrid(...args)).toThrow(RangeError);
  for (const args of [
    [NaN, 4],
    [1, 0],
  ])
    expect(() => quantize(...args)).toThrow(RangeError);
  for (const args of [
    [-1, 0.14, false],
    [4, Infinity, false],
    [4, 0.14, 0],
  ])
    expect(() => quantization(...args)).toThrow(RangeError);
  for (const f of [NaN, 99, 1801])
    expect(() => previewTone(f)).toThrow(RangeError);
  for (const size of [0, 32, 63, 512, Infinity]) {
    expect(() => spectrogram(size, 'hann')).toThrow(RangeError);
    expect(() => inspectTone(512, size, 'hann')).toThrow(RangeError);
  }
  for (const v of [NaN, -1.1])
    expect(() => spectrum(new Float64Array(64).fill(v), 'hann')).toThrow(
      RangeError,
    );
  expect(() => spectrum(new Float64Array(0), 'hann')).toThrow(RangeError);
  expect(() => spectrum(new Float64Array(64), 'other')).toThrow(RangeError);
  expect(() => inspectTone(999, 64, 'hann')).toThrow(RangeError);
  for (const i of [-1, 1.5, NaN, Number.MAX_SAFE_INTEGER + 1])
    expect(() => samplingQuestion(i)).toThrow(RangeError);
});
