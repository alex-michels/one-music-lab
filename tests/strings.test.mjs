import { test, expect } from 'vitest';
import {
  initialString,
  stringModel,
  stringsListening,
  octaveCurve,
  stringsQuestion,
  lengths,
  tensions,
  densities,
  coefficients,
} from '../lib/strings.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import topic from '../lib/content/topics/strings.ts';
import sources from '../lib/content/string-sources.ts';
import { sourceSchema, localTextSchema } from '../lib/content/schema.ts';

test('T04 teaches both historical items with checked evidence and earlier timbre and beat prerequisites', () => {
  expect(topic.topic.roadmapIds).toEqual(['093', '094']);
  expect(topic.topic.prerequisites).toEqual(['timbre', 'beats']);
  expect(topic.lesson.prerequisites).toEqual(['timbre', 'beats']);
  expect(topic.lesson.experimentId).toBe(topic.experiment.id);
  const ids = topic.exercises[0].sourceIds;
  expect(new Set(ids)).toEqual(
    new Set([
      'source-040',
      'source-074',
      ...sources.map((s) => sourceSchema.parse(s).id),
    ]),
  );
  expect(sources.every((s) => s.verification === 'checked')).toBe(true);
  expect(topic.concepts.map((c) => c.id)).toEqual(topic.topic.conceptIds);
  for (const concept of topic.concepts) {
    expect(ids).toContain(concept.sourceId);
    for (const s of [concept.title, concept.aliases, concept.body])
      localTextSchema.parse(s);
  }
  expect(
    topic.lesson.paragraphs.find((p) => p.en.includes('A4')).ruMarkup,
  ).toContain('[[ля]] первой октавы');
});

test('Mersenne’s laws use mass per metre. Half length and fourfold tension each raise one octave. Fourfold density lowers one octave.', () => {
  const flexible = { ...initialString, b: 0 };
  const first = stringModel(flexible);
  expect(first).toMatchObject({
    density: 0.001,
    speed: 400,
    ideal: 200,
    first: 200,
    second: 400,
    gap: 0,
    target: 0,
  });
  expect(first.partials.map((p) => p.frequency)).toEqual([200, 400, 600, 800]);
  expect(stringModel({ ...flexible, length: 0.5 })).toMatchObject({
    speed: 400,
    first: 400,
  });
  expect(stringModel({ ...flexible, tension: 640 })).toMatchObject({
    speed: 800,
    first: 400,
  });
  expect(stringModel({ ...flexible, grams: 4 })).toMatchObject({
    speed: 200,
    first: 100,
  });
  expect(stringModel({ ...flexible, tension: 640, grams: 4 }).first).toBe(200);
});

test('The actual fundamental differs from the flexible reference. Matching lower partial 2 moves the upper fundamental about 2.59 cents', () => {
  const initial = stringModel(initialString);
  expect(initial.ideal).toBe(200);
  expect(initial.first).toBeCloseTo(200.09997501249, 9);
  expect(initial.second).toBeCloseTo(400.799201596, 9);
  expect(initial.partials[1].harmonic).toBeCloseTo(400.19995002498, 9);
  expect(initial.gap).toBeCloseTo(0.59925157102674, 9);
  expect(initial.target).toBeCloseTo(2.59037706886679, 9);
  const near = stringModel(initialString, 2.59);
  expect(Math.abs(near.error)).toBeLessThan(0.005);
  expect(near.gap).toBeLessThan(0.0001);
  expect(near.gap).toBeGreaterThan(0);
  expect(stringModel(initialString, 8).error).toBeGreaterThan(0);
  const aligned = stringModel(initialString, 'align');
  expect(aligned.gap).toBe(0);
  expect(aligned.upper).toBe(aligned.second);
  expect(aligned.error).toBe(0);
  // A second string with the same B can still disagree at the next overlap (4:2).
  const upperSecond = (aligned.upper * aligned.second) / aligned.first;
  expect(Math.abs(aligned.partials[3].frequency - upperSecond)).toBeGreaterThan(
    1,
  );
});

test('All combinations preserve the supported diagnostic sine pairs, including the lowest note and maximum adjustment', () => {
  const plans = stringsListening.map(planListenStep);
  expect(plans).toHaveLength(4);
  expect(plans[0].frequencies).toEqual([200, 400]);
  expect(plans[1].frequencies[1]).toBeCloseTo(400.7992, 4);
  expect(plans[2].frequencies[1]).toBeCloseTo(400.19995, 4);
  expect(plans[3].frequencies[0]).toBe(plans[3].frequencies[1]);
  for (const length of lengths)
    for (const tension of tensions)
      for (const grams of densities)
        for (const b of coefficients) {
          const model = stringModel({ length, tension, grams, b }, 8);
          expect(model.target).toBeLessThan(8);
          expect(model.first).toBeGreaterThanOrEqual(100);
          expect(model.partials[0].harmonic).toBe(model.first);
          for (const partial of model.partials.slice(1)) {
            if (b) expect(partial.frequency).toBeGreaterThan(partial.harmonic);
            else expect(partial.frequency).toBe(partial.harmonic);
          }
          for (const step of model.steps) {
            const plan = planListenStep(step);
            expect(plan).toMatchObject({
              duration: 4,
              total: 4,
              spacing: 0,
              wave: 'sine',
              gain: 0.4,
            });
            expect(plan.frequencies).toHaveLength(2);
            expect(plan.frequencies.every((n) => n >= 100 && n <= 2050)).toBe(
              true,
            );
          }
        }
});

test('The demonstration curve anchors 440 Hz, accumulates local octave choices in both directions and never invents measured values at B = 0', () => {
  const flexible = octaveCurve(0, true);
  expect(flexible.map((p) => p.frequency)).toEqual([
    27.5, 55, 110, 220, 440, 880, 1760, 3520,
  ]);
  expect(flexible.every((p) => p.cents === 0 && !Object.is(p.cents, -0))).toBe(
    true,
  );
  const uniform = octaveCurve(0.001, false);
  for (const p of uniform) {
    expect(p.cents).toBeCloseTo(p.octaves * 2.59037706886679, 8);
    expect(p.frequency / p.equal).toBeCloseTo(2 ** (p.cents / 1200), 10);
  }
  const variable = octaveCurve(0.001, true);
  expect(variable[4]).toEqual({
    octaves: 0,
    equal: 440,
    cents: 0,
    frequency: 440,
  });
  expect(variable[0].cents).toBeLessThan(uniform[0].cents);
  expect(variable.at(-1).cents).toBeGreaterThan(uniform.at(-1).cents);
  expect(variable[3].frequency).toBeCloseTo(uniform[3].frequency, 9);
  const gains = variable
    .slice(1)
    .map((current, i) => current.frequency / variable[i].frequency);
  expect(gains[0]).toBeCloseTo(2 * Math.sqrt(1.012 / 1.003), 10);
  expect(gains[0]).toBeCloseTo(gains[6], 10);
  expect(gains.every((g) => g > 2)).toBe(true);
});

test('The bounded model rejects invalid inputs before producing any audio or diagram', () => {
  for (const patch of [
    { length: 0 },
    { tension: -5 },
    { grams: 0 },
    { b: -0.001 },
    { b: Infinity },
    { length: NaN },
  ])
    expect(() => stringModel({ ...initialString, ...patch })).toThrow(
      RangeError,
    );
  for (const adjustment of [-0.01, 8.01, NaN, Infinity, 'unknown'])
    expect(() => stringModel(initialString, adjustment)).toThrow(RangeError);
  expect(() => octaveCurve(0.004, true)).toThrow(RangeError);
  for (const index of [0.2, -1, Number.MAX_SAFE_INTEGER + 1])
    expect(() => stringsQuestion(index)).toThrow(RangeError);
});

test('Eight practice cases train square-root scaling, mode numbering, partial matching, signed deviations and limits of an average', () => {
  const answer = (i) => {
    const item = stringsQuestion(i);
    for (const s of [
      item.prompt,
      ...item.hints,
      ...item.options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(s);
    for (const lang of ['en', 'ru', 'de']) {
      expect(new Set(item.options.map((o) => o.label[lang])).size).toBe(
        item.options.length,
      );
      expect(new Set(item.options.map((o) => o.feedback[lang])).size).toBe(
        item.options.length,
      );
    }
    return item.options[item.answer].label;
  };
  expect([0, 1, 2, 3].map((i) => answer(i).en)).toEqual([
    '400 Hz',
    '400 Hz',
    '100 Hz',
    '600 Hz',
  ]);
  expect(answer(11).en).toBe('880 Hz');
  expect(answer(4).de).toContain('B > 0');
  expect(answer(5).ru).toBe('401 Гц');
  expect(answer(6).en).toMatch(/^Above/);
  expect(answer(14).en).toMatch(/^Below/);
  expect(answer(7).ru).toContain('дополнительные сведения');
});
