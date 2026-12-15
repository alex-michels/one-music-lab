import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/midi.ts';
import sources from '../lib/content/midi-sources.ts';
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
  bendCents,
  bendCode,
  durations,
  initialClip,
  midiListening,
  midiQuestion,
  pureThird,
  ranges,
  renderMidi,
  routes,
  sequence,
  shifts,
  starts,
  tempos,
  ticksToMs,
} from '../lib/midi.ts';

test('T13 separates protocol, MPE, tuning transfer and sequence timing sources', () => {
  const { topic, lesson, concepts, experiment, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'digital-audio',
    prerequisites: ['timbre'],
    module: 'T13',
    roadmapIds: ['117', '118'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'sampling',
    'scala',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-midi');
  const refs = new Set(sources.map((s) => sourceSchema.parse(s).id)),
    used = new Set();
  expect(new Set(exercises[0].sourceIds)).toEqual(refs);
  for (const entry of concepts) {
    const c = conceptSchema.parse(entry);
    expect(topic.conceptIds).toContain(c.id);
    for (const id of [c.sourceId, ...c.furtherSourceIds]) used.add(id);
    for (const lang of ['en', 'ru', 'de'])
      expect(c.body[lang].length).toBeGreaterThan(55);
  }
  expect(used).toEqual(refs);
  expect(concepts.find((c) => c.title.en === 'MPE zone').sourceId).toBe(
    'source-474',
  );
  expect(
    concepts.find((c) => c.title.en === 'Per-note pitch bend').sourceId,
  ).toBe('source-476');
  expect(
    concepts.find((c) => c.title.en === 'MIDI Tuning Standard').sourceId,
  ).toBe('source-477');
  expect(lesson.paragraphs[1].ruMarkup).toContain('[[до-диез]]');
});

test('The MPE appendix example, neutral position and unequal endpoint distances are reproduced', () => {
  expect(bendCode(0, 2, false)).toBe(8192);
  expect(bendCode(-200, 2, false)).toBe(0);
  expect(bendCode(200, 2, false)).toBe(16383);
  expect(bendCents(8192, 2, false)).toBe(0);
  expect(bendCents(16383, 2, false)).toBe(200);
  expect(bendCents(0, 2, false)).toBeCloseTo(-200.0244, 4);
  expect(bendCode(700, 48, false)).toBe(9387);
  expect(bendCents(9387, 48, false)).toBeCloseTo(700.28, 1);
  expect(bendCode(50, 2, false)).toBe(10240);
  expect(bendCents(10240, 2, false)).toBeCloseTo(50.0061, 4);
  expect(bendCents(10240, 12, false)).toBeCloseTo(300.0366, 4);
});

test('The unsigned MIDI 2.0 data word has its own centre and range without 32-bit signed overflow', () => {
  expect(bendCode(-200, 2, true)).toBe(0);
  expect(bendCode(0, 2, true)).toBe(0x80000000);
  expect(bendCode(200, 2, true)).toBe(0xffffffff);
  expect(bendCode(50, 2, true)).toBe(0xa0000000);
  expect(bendCents(0xa0000000, 2, true)).toBe(50);
  expect(bendCents(0x80000000, 48, true)).toBe(0);
  for (const range of ranges)
    for (const cents of shifts)
      expect(bendCents(bendCode(cents, range, true), range, true)).toBeCloseTo(
        cents,
        4,
      );
});

test('Channel pitch bend uses two low-first seven-bit fields and changes a held lower note only during overlap', () => {
  const plan = sequence(initialClip);
  expect(plan.events.map((e) => e.hex)).toEqual([
    'E1 00 40',
    '91 45 60',
    'E1 00 50',
    '91 49 60',
    '81 49 40',
    'E1 00 40',
    '81 45 40',
  ]);
  expect(plan.events.map((e) => e.tick)).toEqual([0, 0, 48, 48, 144, 144, 192]);
  expect(plan.rows.map((r) => r.ms)).toEqual([0, 250, 500, 750]);
  expect(plan.rows[0]).toMatchObject({ bass: 440, top: 0 });
  expect(plan.rows[3]).toMatchObject({ bass: 440, top: 0 });
  expect(plan.rows[1].bass).toBeGreaterThan(452);
  expect(plan.rows[1].top / plan.rows[1].bass).toBeCloseTo(2 ** (4 / 12), 10);
});

test('MPE routes the bend to a separate member, while a MIDI 2.0 per-note packet preserves both channel and note number', () => {
  const mpe = sequence({
    ...initialClip,
    route: 'mpe',
    transmit: 48,
    receive: 48,
  });
  expect(mpe.events[2]).toMatchObject({
    channel: 3,
    value: 8277,
    hex: 'E2 55 40',
  });
  expect(mpe.events[3].hex).toBe('92 49 60');
  expect(mpe.rows.every((r) => r.bass === 440)).toBe(true);
  expect(mpe.upperHz).toBeCloseTo(570.5, 0);
  const swapped = sequence({ ...initialClip, route: 'mpe', lowerChannel: 3 });
  expect(swapped.events[1].hex).toBe('92 45 60');
  expect(swapped.events[2].hex).toBe('E1 00 50');
  const ump = sequence({ ...initialClip, route: 'ump' });
  expect(ump.events.map((e) => e.hex)).toEqual([
    '40614500 80000000',
    '40914500 C0000000',
    '40614900 A0000000',
    '40914900 C0000000',
    '40814900 80000000',
    '40614900 80000000',
    '40814500 80000000',
  ]);
  expect(ump.rows.every((r) => r.bass === 440)).toBe(true);
  expect(ump.rows[1].top).toBeCloseTo(440 * 2 ** (4.5 / 12), 8);
});

test('A 5/4 target can be matched on either independent route but a mismatched receiver or shared channel fails it', () => {
  expect(pureThird).toBeCloseTo(-13.686286, 5);
  for (const route of routes)
    for (const transmit of ranges) {
      const p = sequence({
        ...initialClip,
        route,
        transmit,
        receive: transmit,
        cents: pureThird,
      });
      const cents = 1200 * Math.log2(p.upperHz / p.lowerHz / (5 / 4));
      if (route === 'channel') expect(cents).toBeCloseTo(13.686286, 5);
      else expect(Math.abs(cents)).toBeLessThan(1);
    }
  const mismatch = sequence({
    ...initialClip,
    route: 'mpe',
    receive: 12,
    cents: pureThird,
  });
  expect(mismatch.applied).toBeLessThan(-80);
  expect(mismatch.upperHz).toBeLessThan(540);
});

test('A local two-beat clip pairs every release and preserves absolute tick order at the first and last possible onsets', () => {
  for (const route of routes)
    for (const start of starts)
      for (const length of durations) {
        const { events, rows } = sequence({
          ...initialClip,
          route,
          start,
          length,
        });
        expect(events.map((e) => e.tick)).toEqual([
          0,
          0,
          start,
          start,
          start + length,
          start + length,
          192,
        ]);
        const active = new Set();
        for (const event of events) {
          const key = [event.channel, event.note].join('/');
          if (event.kind === 'on') active.add(key);
          if (event.kind === 'off') expect(active.delete(key)).toBe(true);
        }
        expect(active.size).toBe(0);
        expect(rows.filter((r) => r.top > 0)).toHaveLength(length / 48);
      }
  expect(ticksToMs(0, 120)).toBe(0);
  expect(ticksToMs(144, 100)).toBe(900);
  expect(ticksToMs(192, 150)).toBe(800);
});

test('Synthesis follows the grid at each tempo. Only the upper attack responds to velocity', () => {
  for (const bpm of tempos)
    for (const route of routes) {
      const clip = { ...initialClip, route, bpm };
      const { pcm, sampleRate } = renderMidi(clip);
      const weak = renderMidi({ ...clip, velocity: 48 }).pcm;
      expect(sampleRate).toBe(12000);
      expect(pcm.length).toBe((120 * 12000) / bpm);
      expect(pcm.every((x) => Number.isFinite(x) && Math.abs(x) < 0.3)).toBe(
        true,
      );
      expect(pcm[0]).toBe(0);
      expect(Math.abs(pcm.at(-1))).toBe(0);
      const attack = pcm.length / 4;
      expect(weak.slice(0, attack)).toEqual(pcm.slice(0, attack));
      expect(weak.slice(attack, 3 * attack)).not.toEqual(
        pcm.slice(attack, 3 * attack),
      );
      expect(weak.slice(3 * attack)).toEqual(pcm.slice(3 * attack));
    }
  const { pcm } = renderMidi({
    ...initialClip,
    route: 'ump',
    cents: pureThird,
  });
  // The attack starts on a zero crossing of the bass. At 10 ms into the
  // overlap a 550 Hz sine has completed 5.5 periods and is zero again.
  expect(pcm[3120]).toBeCloseTo(0.12 * Math.sin(2 * Math.PI * 440 * 0.01), 6);
});

test('Four gestures demonstrate the initial shared error, two independent routes and near-pure tuning', () => {
  const plans = midiListening.map(planListenStep);
  for (const plan of plans) {
    expect(plan.total).toBe(1);
    expect(plan.gain).toBe(0.4);
    expect(plan.sample.pcm).toHaveLength(12000);
  }
  const [a, b, c, d] = plans.map((p) => p.sample.pcm);
  expect(a.slice(0, 3000)).toEqual(b.slice(0, 3000));
  expect(a[6001]).not.toBeCloseTo(b[6001], 2);
  expect(b[3200]).toBeCloseTo(c[3200], 4);
  expect(c[3120]).not.toBeCloseTo(d[3120], 2);
});

test('Study answers distinguish zero velocity, note addressing, bend direction and time units in three languages', () => {
  const prompts = Array.from({ length: 12 }, (_, i) => midiQuestion(i));
  for (const lang of ['en', 'ru', 'de']) {
    expect(new Set(prompts.map((q) => q.prompt[lang])).size).toBe(12);
    for (const q of prompts) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
      for (const { feedback } of q.options)
        expect(feedback[lang].length).toBeGreaterThan(12);
    }
  }
  expect(prompts.map((q) => q.options[q.answer].label.en)).toEqual([
    '250',
    '50',
    'Both pitches.',
    '600',
    '-50',
    'Release 73 on channel 3.',
    '600',
    '150',
    'MIDI 2.0 Per-Note Pitch Bend.',
    '1000',
    '300',
    'MIDI Tuning Standard bulk dump.',
  ]);
  expect(midiQuestion(12)).toEqual(prompts[0]);
});

test('Invalid fields cannot create out-of-scope messages, timing or audio', () => {
  for (const patch of [
    { route: 'other' },
    { lowerChannel: 1 },
    { transmit: 0 },
    { receive: 97 },
    { cents: NaN },
    { start: 144 },
    { length: -48 },
    { velocity: 128 },
    { bpm: Infinity },
  ])
    expect(() => renderMidi({ ...initialClip, ...patch })).toThrow(RangeError);
  for (const args of [
    [0.5, 120],
    [-1, 120],
    [193, 120],
    [48, 0],
  ])
    expect(() => ticksToMs(...args)).toThrow(RangeError);
  for (const args of [
    [0, 0, true],
    [NaN, 2, true],
    [201, 2, false],
  ])
    expect(() => bendCode(...args)).toThrow(RangeError);
  for (const args of [
    [1, 0, false],
    [0.5, 2, true],
    [-1, 2, true],
    [16384, 2, false],
    [2 ** 32, 48, true],
  ])
    expect(() => bendCents(...args)).toThrow(RangeError);
  for (const i of [NaN, -1, 1.25, Number.MAX_SAFE_INTEGER + 1])
    expect(() => midiQuestion(i)).toThrow(RangeError);
});
