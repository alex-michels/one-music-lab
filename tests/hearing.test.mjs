import { test, expect } from 'vitest';
import {
  bases,
  harmonicExamples,
  hearingListening,
  hearingQuestion,
  maskSteps,
  renderMasking,
} from '../lib/hearing.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';
import content from '../lib/content/topics/hearing.ts';
import sources from '../lib/content/hearing-sources.ts';

test('T07 joins four questions about perception with timed, historical and experimental evidence', () => {
  expect(content.topic.roadmapIds).toEqual(['100', '101', '102', '103']);
  expect(content.lesson.prerequisites).toEqual(['timbre', 'beats']);
  expect(content.topic.prerequisites).toEqual(content.lesson.prerequisites);
  const study = content.exercises[0];
  for (const entry of sources) {
    const checked = sourceSchema.parse(entry);
    expect(checked.verification).toBe('checked');
    expect(checked.evidence).toContain('docs/hearing.md');
    expect(study.sourceIds).toContain(checked.id);
  }
  expect(content.concepts.map((c) => c.title.ru)).toEqual(
    expect.arrayContaining([
      'Одновременная маскировка',
      'Отсутствующий основной тон',
      'Кривая равной громкости',
      'Абсолютный слух',
      'Относительный слух',
    ]),
  );
  for (const lang of ['en', 'ru', 'de']) {
    const lesson = content.lesson.paragraphs.map((p) => p[lang]).join(' ');
    expect(lesson).toContain('440, 660, 880');
    expect(lesson).toContain('ISO 226:2023');
    expect(lesson).toMatch(/13[.,]9.*31[.,]7/);
    expect(lesson).toMatch(/160.*95.*20.*100/);
  }
});

test('The missing line and the shortest waveform period are independent. Even ranks halve the period.', () => {
  const plans = hearingListening.map(planListenStep);
  expect(plans.map((p) => p.frequencies)).toEqual([
    [220, 440, 660, 880],
    [440, 660, 880, 1100],
    [440, 880, 1320, 1760],
  ]);
  for (const base of bases) {
    const examples = harmonicExamples(base);
    expect(examples.map((e) => e.rate)).toEqual([base, base, 2 * base]);
    for (const example of examples) {
      const plan = planListenStep(example.step);
      expect(plan).toMatchObject({
        wave: 'sine',
        spacing: 0,
        gain: 0.2,
        duration: 4,
      });
      const cycles = plan.frequencies.map((f) =>
        Math.round((f * example.periodMs) / 1000),
      );
      expect(cycles).toEqual(
        example === examples[1] ? [2, 3, 4, 5] : [1, 2, 3, 4],
      );
      for (const frequency of plan.frequencies)
        expect(
          Math.cos((2 * Math.PI * frequency * example.periodMs) / 1000),
        ).toBeCloseTo(1, 10);
    }
  }
});

// All selected frequencies complete an integer number of cycles inside this
// half second, with both envelopes stationary. Project on sine and cosine.
function component(pcm, hz) {
  let a = 0,
    b = 0;
  for (let i = 4200; i < 10200; i++) {
    const phase = (2 * Math.PI * i * hz) / 12000;
    a += pcm[i] * Math.cos(phase);
    b += pcm[i] * Math.sin(phase);
  }
  return Math.hypot(a, b) / 3000;
}
test('Both masker positions add the identical delayed probe without normalising it away', () => {
  const probe = renderMasking('target').pcm;
  expect(probe.subarray(0, 3601).every((v) => v === 0)).toBe(true);
  expect(probe.subarray(10799).every((v) => v === 0)).toBe(true);
  expect(component(probe, 1000)).toBeCloseTo(0.022, 7);
  expect(Math.abs(probe[3601])).toBeLessThan(0.00001);
  expect(Math.abs(probe[10798])).toBeLessThan(0.00001);
  for (const [distance, shift] of [
    ['near', 0],
    ['far', 700],
  ]) {
    const plans = maskSteps(distance).map(planListenStep);
    for (const plan of plans) {
      expect(plan).toMatchObject({
        total: 1.2,
        duration: 1.2,
        frequencies: [],
        sample: { sampleRate: 12000 },
      });
      const pcm = plan.sample.pcm;
      expect(pcm).toHaveLength(14400);
      expect(pcm.every((v) => Number.isFinite(v) && Math.abs(v) <= 0.327)).toBe(
        true,
      );
      expect(Math.abs(pcm[0]) + Math.abs(pcm.at(-1))).toBe(0);
    }
    const [solo, background, mix] = plans.map((p) => p.sample.pcm);
    expect(solo.every((v, i) => v === probe[i])).toBe(true);
    expect(
      mix.every((v, i) => Math.abs(v - background[i] - probe[i]) < 0.00000005),
    ).toBe(true);
    expect(component(mix, 1000)).toBeCloseTo(0.022, 7);
    expect(component(background, 1000)).toBeCloseTo(0, 7);
    for (const frequency of [940, 956, 972, 988, 1016, 1034, 1046, 1058]) {
      expect(component(background, frequency + shift)).toBeCloseTo(0.038, 7);
      expect(component(mix, frequency + 700 - shift)).toBeCloseTo(0, 7);
    }
  }
});

test('Rejected values cannot silently trigger a different auditory example', () => {
  for (const value of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1])
    expect(() => hearingQuestion(value)).toThrow(RangeError);
  for (const value of [0, 251, Infinity, '220'])
    expect(() => harmonicExamples(value)).toThrow(RangeError);
  for (const value of ['louder', '__proto__', 'near-unbounded', null])
    expect(() => renderMasking(value)).toThrow(RangeError);
});

test('Training distinguishes audibility, periodicity, the reference tone, relative strategies and study transfer', () => {
  for (let i = 0; i < 32; i++) {
    const q = hearingQuestion(i);
    for (const copy of [
      q.prompt,
      ...q.hints,
      ...q.options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(copy);
    for (const lang of ['en', 'ru', 'de']) {
      for (const key of ['label', 'feedback'])
        expect(new Set(q.options.map((o) => o[key][lang])).size).toBe(
          q.options.length,
        );
      expect(q.hints[0][lang]).not.toEqual(q.hints[1][lang]);
    }
  }
  const answer = (i) => {
    const q = hearingQuestion(i);
    return q.options[q.answer].label;
  };
  expect(answer(0).ru).toBe('870 Гц');
  expect(answer(1).en).toContain('inconclusive');
  expect(answer(2).de).toBe('180 Hz');
  expect(answer(3).de).toBe('360 Hz');
  expect(answer(4).ru).toContain('1000 Гц');
  expect(answer(5).en).toContain('steeper');
  expect(answer(6).ru).toContain('относительного слуха');
  expect(answer(7).de).toContain('Messwert');
  expect(answer(19).ru).toBe('440 Гц');
  expect(hearingQuestion(7).options[1].feedback.ru).toContain('12 из 48');
});
