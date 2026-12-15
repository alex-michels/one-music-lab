import { test, expect } from 'vitest';
import {
  initialPair,
  pairModel,
  offsets,
  levels,
  registers,
  beatsQuestion,
  beatsListening,
} from '../lib/beats.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import topic from '../lib/content/topics/beats.ts';
import sources from '../lib/content/beats-sources.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';

test('T01 connects the tuning and timbre prerequisites to its checked sources and separate acoustic and counterpoint definitions', () => {
  expect(topic.topic.roadmapIds).toEqual(['084', '085', '086']);
  expect(topic.lesson.prerequisites).toEqual(['tuning', 'timbre']);
  expect(topic.lesson.experimentId).toBe(topic.experiment.id);
  const ids = topic.exercises[0].sourceIds;
  expect(new Set(ids)).toEqual(
    new Set([
      'source-073',
      'source-074',
      ...sources.map((s) => sourceSchema.parse(s).id),
    ]),
  );
  expect(sources.every((s) => s.verification === 'checked')).toBe(true);
  expect(topic.concepts.map((c) => c.id)).toEqual(topic.topic.conceptIds);
  for (const item of topic.concepts) {
    expect(ids).toContain(item.sourceId);
    for (const s of [item.body, item.aliases, item.title])
      localTextSchema.parse(s);
  }
  expect(
    topic.lesson.paragraphs.find((p) => p.en.includes('perfect fourth'))
      .ruMarkup,
  ).toContain('[[фа]]');
});

test('Two sine waves reinforce every 0.5 s, including the shared endpoint. Extinction falls halfway between peaks and the sign of detuning only changes the second pitch', () => {
  const first = pairModel(initialPair);
  const reverse = pairModel({ ...initialPair, offset: -2 });
  expect(first.step.sineHertz).toEqual([440, 442]);
  expect(reverse.step.sineHertz).toEqual([440, 438]);
  expect(first.windowMs).toBe(2000);
  const fundamental = first.tracks[0];
  expect(fundamental.periodMs).toBe(500);
  expect(fundamental.cycles).toBe(4);
  expect(fundamental.outline).toEqual(reverse.tracks[0].outline);
  const line = fundamental.outline;
  const at = (ms) => line[((line.length - 1) * ms) / 2000];
  for (const ms of [0, 500, 1000, 1500, 2000]) expect(at(ms)).toBeCloseTo(1);
  for (const ms of [250, 750, 1250, 1750]) expect(at(ms)).toBeCloseTo(0);
  expect(at(125)).toBeCloseTo(Math.SQRT1_2);
  const same = pairModel({ ...initialPair, offset: 0, partials: 2 });
  expect(same.step.sineHertz).toEqual([440, 440, 880, 880]);
  for (const row of same.tracks) {
    expect(row.periodMs).toBeNull();
    expect(row.cycles).toBe(0);
    expect(new Set(row.outline)).toEqual(new Set([1]));
  }
});

test('The three listening examples preserve exact frequency, waveform, simultaneity and total duration with no MIDI rounding', () => {
  const sounds = beatsListening.map(planListenStep);
  expect(sounds.map((s) => s.frequencies)).toEqual([
    [440, 442],
    [440, 472],
    [440, 442, 880, 884],
  ]);
  for (const sound of sounds)
    expect(sound).toMatchObject({
      gain: 0.4,
      wave: 'sine',
      duration: 4,
      total: 4,
      spacing: 0,
    });
  const changed = pairModel({
    ...initialPair,
    offset: 32,
    base: 880,
    partials: 2,
  });
  expect(changed.step.sineHertz).toEqual([880, 912, 1760, 1824]);
  expect(changed.windowMs).toBe(250);
  expect(
    changed.tracks.map(({ cycles, periodMs }) => [cycles, periodMs]),
  ).toEqual([
    [8, 31.25],
    [16, 15.625],
  ]);
});

test('Across registers and all available settings, the displayed partials and per-component scaling agree with the sound plan', () => {
  for (const base of registers)
    for (const level of levels)
      for (const partials of [1, 2])
        for (const offset of offsets) {
          const model = pairModel({ base, offset, level, partials });
          const plan = planListenStep(model.step);
          expect(plan.frequencies.every((hz) => hz >= 100 && hz <= 2050)).toBe(
            true,
          );
          expect(plan.gain / plan.frequencies.length).toBeCloseTo(
            model.levelPerComponent,
          );
          for (const [i, row] of model.tracks.entries()) {
            const [left, right] = plan.frequencies.slice(i * 2, i * 2 + 2);
            expect(row.difference).toBe(Math.abs(right - left));
            expect(row.cycles).toBeLessThanOrEqual(16);
            expect(row.outline.filter((v) => v < 1e-10)).toHaveLength(
              row.cycles,
            );
          }
        }
  for (const bad of [
    { base: 0 },
    { base: NaN },
    { level: 0.9 },
    { offset: 128.1 },
    { offset: Infinity },
    { partials: 3 },
    { partials: 0 },
  ]) {
    expect(() => pairModel({ ...initialPair, ...bad })).toThrow(RangeError);
  }
});

test('Questions vary sign, count complete intervals, distinguish a rough buzz from individual beats and keep strict harmony separate from taste', () => {
  const correct = (i) => {
    const item = beatsQuestion(i);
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
  expect(correct(0).ru).toBe('2 Гц');
  expect(beatsQuestion(8).prompt.en).toContain('440 + 436');
  expect(correct(8).en).toBe('4 Hz');
  expect(correct(16).en).toBe('1 Hz');
  expect(correct(1).en).toBe('2 Hz');
  expect(correct(2).de).toBe('4 Hz');
  expect(correct(3).ru).toBe('Шероховатость');
  expect(correct(11).en).toMatch(/countable/);
  expect(correct(4).de).toBe('Frequenzabstand');
  expect(correct(5).ru).toBe('Диссонанс');
  expect(correct(13).ru).toBe('Консонанс');
  expect(beatsQuestion(13).prompt.ruMarkup).toContain('[[соль]]');
  expect(correct(6).en).toMatch(/open/);
  expect(correct(7).ru).toContain('постоянной');
  for (const n of [-1, 0.5, NaN, Number.MAX_SAFE_INTEGER + 1])
    expect(() => beatsQuestion(n)).toThrow(RangeError);
});
