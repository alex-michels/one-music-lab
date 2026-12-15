import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/acoustic-modes.ts';
import sources from '../lib/content/mode-sources.ts';
import base from '../lib/content/timbre-sources.ts';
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
  axialMode,
  axialPressure,
  decayAmplitude,
  displacement,
  modesListening,
  modesQuestion,
  reflectionDelays,
  renderAcoustic,
  reverberationTimes,
  roomImpulse,
  squareMode,
} from '../lib/modes.ts';

const locales = ['en', 'ru', 'de'];
const sample = { wet: true, hz: 400, rt60: 0.6, delayMs: 45 };

test('T06 uses separate sources for the support model, the museum experiment, room modes and response filtering', () => {
  const { topic, lesson, experiment, concepts, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    id: 'acoustic-modes',
    module: 'T06',
    scopeId: 'acoustics',
    roadmapIds: ['098', '099'],
    prerequisites: ['timbre', 'beats'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'timbre',
    'strings',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-acoustic-modes');
  const pool = [...sources, ...base.filter((s) => s.id === 'source-211')];
  const ids = pool.map((s) => sourceSchema.parse(s).id);
  expect(new Set(exercises[0].sourceIds)).toEqual(new Set(ids));
  const used = new Set();
  for (const entry of concepts) {
    const c = conceptSchema.parse(entry);
    expect(topic.conceptIds).toContain(c.id);
    for (const id of [c.sourceId, ...c.furtherSourceIds]) {
      expect(ids).toContain(id);
      used.add(id);
    }
    for (const lang of locales) expect(c.body[lang].length).toBeGreaterThan(55);
  }
  expect(used).toEqual(new Set(ids));
  const sourceFor = (name) =>
    concepts.find((c) => c.title.en === name).sourceId;
  expect(sourceFor('Plate bending mode')).toBe('source-332');
  expect(sourceFor('Chladni figure')).toBe('source-333');
  expect(sourceFor('Axial room mode')).toBe('source-334');
  expect(sourceFor('Convolution reverb')).toBe('source-337');
  expect(sourceFor('Circular membrane')).toBe('source-338');
  expect(lesson.guide.example[0].en).toContain('(2, 1)');
  for (const step of lesson.guide.example) expect(step.en).not.toMatch(/\d,\d/);
});

test('The same nodal grid can have two frequencies, and a single frequency two rotated grids', () => {
  for (const surface of ['membrane', 'plate']) {
    expect(squareMode(surface, 1, 1)).toMatchObject({
      hz: 160,
      harmonic: true,
      regions: 1,
    });
    const across = squareMode(surface, 2, 1);
    expect(across).toMatchObject({
      vertical: 1,
      horizontal: 0,
      harmonic: false,
    });
    expect(squareMode(surface, 1, 2)).toMatchObject({
      hz: across.hz,
      vertical: 0,
      horizontal: 1,
    });
    expect(squareMode(surface, 3, 2)).toMatchObject({
      vertical: 2,
      horizontal: 1,
      regions: 6,
    });
  }
  expect(squareMode('membrane', 2, 1).hz).toBeCloseTo(252.98221, 5);
  expect(squareMode('plate', 2, 1).hz).toBe(400);
  expect(squareMode('membrane', 2, 2)).toMatchObject({
    hz: 320,
    harmonic: true,
  });
  expect(squareMode('plate', 2, 2)).toMatchObject({ hz: 640, harmonic: true });
  expect(squareMode('plate', 3, 3).hz).toBe(1440);
  for (const x of [0, 1 / 3, 2 / 3, 1])
    expect(displacement(3, 2, x, 0.25)).toBe(0);
  for (const y of [0, 0.5, 1]) expect(displacement(3, 2, 0.5, y)).toBe(0);
  expect(displacement(3, 2, 1 / 6, 0.25)).toBeCloseTo(1);
  expect(displacement(3, 2, 1 / 6, 0.75)).toBeCloseTo(-1);
  expect(displacement(3, 2, 0.5, 0.75)).toBeCloseTo(1);
});

test('One pressure node can become a maximum at the next axial resonance, or shift if the walls move', () => {
  expect(axialMode(3.4, 1)).toEqual({ hz: 50, nodes: [1.7] });
  expect(axialMode(6.8, 1)).toEqual({ hz: 25, nodes: [3.4] });
  expect(axialMode(5, 2)).toEqual({ hz: 68, nodes: [1.25, 3.75] });
  expect(axialMode(12, 3)).toEqual({ hz: 42.5, nodes: [2, 6, 10] });
  expect(axialMode(3, 3).hz).toBe(170);
  expect(axialPressure(1, 0.5)).toBe(0);
  expect(axialPressure(2, 0.5)).toBe(-1);
  for (const k of [1, 2, 3]) {
    expect(axialPressure(k, 0)).toBe(1);
    expect(Math.abs(axialPressure(k, 1))).toBe(1);
    for (const node of axialMode(8.5, k).nodes)
      expect(axialPressure(k, node / 8.5)).toBe(0);
  }
});

test('The level change of the envelope uses amplitude decibels and starts after the first reflection', () => {
  for (const rt60 of reverberationTimes) {
    expect(decayAmplitude(0, rt60)).toBe(1);
    expect(20 * Math.log10(decayAmplitude(rt60 / 2, rt60))).toBeCloseTo(-30);
    expect(20 * Math.log10(decayAmplitude(rt60, rt60))).toBeCloseTo(-60);
    for (const delayMs of reflectionDelays) {
      const h = roomImpulse({ ...sample, rt60, delayMs });
      const first = delayMs * 12;
      const start = first + 144;
      expect(h[0]).toBe(1);
      expect(h.slice(1, first).every((v) => v === 0)).toBe(true);
      expect(h[first]).toBeCloseTo(0.48, 6);
      expect(h.slice(first + 1, start).every((v) => v === 0)).toBe(true);
      expect(h.length).toBe(start + 12000 * rt60 + 1);
      expect(Math.abs(h[start])).toBeCloseTo(0.16, 6);
      expect(Math.abs(h.at(-1) / h[start])).toBeCloseTo(0.001, 8);
    }
  }
  const shortDelay = roomImpulse({ ...sample, delayMs: 20 });
  const longDelay = roomImpulse({ ...sample, delayMs: 75 });
  expect(shortDelay.slice(240)).toEqual(longDelay.slice(900));
});

test('The dry preview is the original strike and the wet signal is linear convolution, including the late tail', () => {
  expect(roomImpulse({ ...sample, wet: false })).toEqual(Float32Array.of(1));
  const dry = renderAcoustic({ ...sample, wet: false }).pcm;
  const h = roomImpulse(sample);
  const { pcm, sampleRate } = renderAcoustic(sample);
  expect(sampleRate).toBe(12000);
  expect(dry.length).toBe(864);
  expect(dry[0]).toBe(0);
  expect(dry.at(-1)).toBe(0);
  expect(dry[60]).toBeCloseTo(0, 7);
  expect(dry[68]).toBeCloseTo(
    0.2 *
      Math.exp((-42 * 68) / 12000) *
      Math.sin((2 * Math.PI * 400 * 68) / 12000),
    7,
  );
  expect(pcm.length).toBe(8748);
  expect(pcm.slice(0, 540)).toEqual(dry.slice(0, 540));
  expect(pcm[608]).toBeCloseTo(dry[608] + 0.48 * dry[68], 7);
  // Independent output-centred dot product, including times when the strike has stopped.
  for (const i of [
    0, 539, 540, 555, 683, 684, 685, 773, 866, 1200, 2591, 3900, 6003, 8200,
    8739, 8747,
  ]) {
    let reference = 0;
    for (let j = 0; j < dry.length; j++) reference += dry[j] * (h[i - j] ?? 0);
    expect(pcm[i]).toBeCloseTo(reference, 7);
  }
  expect(pcm.slice(4700, 6200).some((v) => Math.abs(v) > 1e-5)).toBe(true);
  expect(renderAcoustic(sample).pcm).toEqual(pcm);
});

test('All preview settings give bounded finite audio with silent endpoints and a bounded duration', () => {
  let maxLength = 0,
    peak = 0;
  const frequencies = new Set([100, 1800]);
  for (const surface of ['membrane', 'plate'])
    for (const m of [1, 2, 3])
      for (const n of [1, 2, 3]) frequencies.add(squareMode(surface, m, n).hz);
  for (const hz of frequencies)
    for (const rt60 of reverberationTimes)
      for (const delayMs of reflectionDelays) {
        const { pcm } = renderAcoustic({ wet: true, hz, rt60, delayMs });
        expect(pcm[0]).toBe(0);
        expect(Math.abs(pcm.at(-1))).toBe(0);
        maxLength = Math.max(maxLength, pcm.length);
        for (const x of pcm) peak = Math.max(peak, Math.abs(x));
      }
  expect(peak).toBeGreaterThan(0.1);
  expect(peak).toBeLessThan(0.7);
  expect(maxLength).toBe(16308);
});

test('Listening first changes source frequency, then room decay alone with the first source restored', () => {
  const [a, b, c, d] = modesListening.map(planListenStep);
  for (const step of [a, b, c, d]) {
    expect(step.frequencies).toEqual([]);
    expect(step.total).toBe(step.sample.pcm.length / 12000);
    expect(step.gain).toBe(0.4);
  }
  expect(a.total).toBe(0.072);
  expect(a.sample.pcm).not.toEqual(b.sample.pcm);
  expect(c.sample.pcm.slice(0, 540)).toEqual(a.sample.pcm.slice(0, 540));
  expect(d.sample.pcm.slice(0, 540)).toEqual(a.sample.pcm.slice(0, 540));
  expect(d.total - c.total).toBeCloseTo(0.9);
  expect(
    d.sample.pcm.slice(c.sample.pcm.length).some((x) => Math.abs(x) > 0.0001),
  ).toBe(true);
});

test('Study practice checks actual calculations, interpretation and scope, and supplies useful feedback in each language', () => {
  const questions = Array.from({ length: 12 }, (_, i) => modesQuestion(i));
  for (const lang of locales) {
    expect(new Set(questions.map((q) => q.prompt[lang])).size).toBe(12);
    for (const q of questions) {
      expect(new Set(q.options.map(({ label }) => label[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      for (const { feedback } of q.options)
        expect(feedback[lang].length).toBeGreaterThan(14);
    }
  }
  const answers = questions.map((q) => q.options[q.answer].label);
  expect(answers.map((a) => a.en)).toEqual([
    '252.98',
    '50',
    'One mode coincides with a harmonic.',
    '640',
    '34',
    'Supports, geometry and possible mixtures of modes.',
    '357.77',
    '25',
    'The first reflection arrives 55 ms later.',
    '1040',
    '20',
    'No. Reflection times and other bands may differ.',
  ]);
  expect(answers[0].ru).toBe('252,98');
  expect(answers[6].de).toBe('357,77');
  expect(modesQuestion(12)).toEqual(questions[0]);
});

test('Out of range models, nonfinite parameters and invalid practice indices fail before allocation', () => {
  for (const patch of [
    { hz: 99 },
    { hz: 1800.1 },
    { hz: NaN },
    { delayMs: 50 },
    { rt60: 0 },
    { rt60: Infinity },
    { wet: 1 },
  ])
    expect(() => renderAcoustic({ ...sample, ...patch })).toThrow(RangeError);
  for (const [a, b] of [
    [NaN, 1],
    [-1, 1],
    [0, Infinity],
    [1, 0],
  ])
    expect(() => decayAmplitude(a, b)).toThrow(RangeError);
  for (const args of [
    ['other', 1, 1],
    ['membrane', 0, 1],
    ['plate', 1, 4],
  ])
    expect(() => squareMode(...args)).toThrow(RangeError);
  for (const args of [
    [1.5, 2, 0, 0],
    [1, 0, 0, 0],
    [1, 1, -1, 0],
    [1, 1, 0, NaN],
  ])
    expect(() => displacement(...args)).toThrow(RangeError);
  for (const args of [
    [Infinity, 1],
    [2, 1],
    [15, 1],
    [5, 4],
  ])
    expect(() => axialMode(...args)).toThrow(RangeError);
  for (const args of [
    [0, 0],
    [1, NaN],
    [1, -0.01],
    [1, 1.1],
  ])
    expect(() => axialPressure(...args)).toThrow(RangeError);
  for (const i of [-1, 0.5, Infinity, Number.MAX_SAFE_INTEGER + 1])
    expect(() => modesQuestion(i)).toThrow(RangeError);
});
