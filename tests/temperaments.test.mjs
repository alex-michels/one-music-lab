import { expect, test } from 'vitest';
import bundle from '../lib/content/topics/temperaments.ts';
import sources from '../lib/content/temperament-sources.ts';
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
  commonToneQuestion,
  discrepancies,
  fifthWalk,
  inCents,
  keyboard,
  keyNames,
  lattice,
  temperamentListening,
  temperamentQuestion,
  toneComparison,
} from '../lib/temperaments.ts';

test('The independent T02 records cover the four named tasks and preserve the schisma source correction', () => {
  const { topic, lesson, experiment, concepts, exercises } = bundle;
  expect(topicSchema.parse(topic)).toMatchObject({
    scopeId: 'historical-tuning',
    module: 'T02',
    roadmapIds: ['087', '088', '089', '090'],
    prerequisites: ['tuning', 'timbre'],
  });
  expect(lessonSchema.parse(lesson).prerequisites).toEqual([
    'beats',
    'intervals',
  ]);
  expect(experimentSchema.parse(experiment).id).toBe(lesson.experimentId);
  expect(exerciseSchema.parse(exercises[0]).id).toBe('study-temperaments');
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  expect(new Set(exercises[0].sourceIds)).toEqual(new Set(ids));
  for (const c of concepts) {
    expect(topic.conceptIds).toContain(conceptSchema.parse(c).id);
    expect(ids).toContain(c.sourceId);
    expect(c.title.en).not.toBe(c.id);
    for (const id of c.furtherSourceIds) expect(ids).toContain(id);
  }
  const schisma = concepts.find((c) => c.id === 'concept-324');
  expect(schisma.sourceId).toBe('source-253');
  for (const lang of ['en', 'ru', 'de']) {
    expect(schisma.body[lang]).toContain('32805/32768');
    expect(lesson.guide.example[3][lang]).toContain('324/320 = 81/80');
  }
});

test('The schisma comes from dividing two commas. The lesser diesis fills the gap from three pure thirds to an octave', () => {
  const [p, s, x, d] = discrepancies.map((item) => item.ratio);
  expect(p).toBe(1.5 ** 12 / 2 ** 7);
  expect(s).toBe(1.5 ** 4 / 4 / 1.25);
  expect(x).toBeCloseTo(p / s, 14);
  expect(x).toBe(32805 / 32768);
  expect(d).toBe(2 / 1.25 ** 3);
  expect([p, s, x, d].map((n) => Number(inCents(n).toFixed(3)))).toEqual([
    23.46, 21.506, 1.954, 41.059,
  ]);
  expect(inCents(2)).toBe(1200);
  expect(inCents(1 / 2)).toBe(-1200);
});

test('All nodes lie in one octave and spell the two different versions of C and E correctly', () => {
  const rows = [
    ['8/5', '6/5', '9/5', '27/20', '81/80'],
    ['1/1', '3/2', '9/8', '27/16', '81/64'],
    ['5/4', '15/8', '45/32', '135/128', '405/256'],
  ];
  for (let y = -1; y <= 1; y++)
    for (let x = 0; x <= 4; x++) {
      const point = lattice(x, y);
      expect(point.fraction).toBe(rows[y + 1][x]);
      expect(point.ratio).toBeGreaterThanOrEqual(1);
      expect(point.ratio).toBeLessThan(2);
    }
  expect(lattice(0, 0).note.en).toBe('C');
  expect(lattice(4, -1).note.en).toBe('C');
  expect(lattice(4, 0).note.ruMarkup).toBe('[[ми]]');
  expect(lattice(0, 1).note.ruMarkup).toBe('[[ми]]');
  expect(lattice(4, 0).ratio / lattice(0, 1).ratio).toBe(81 / 80);
  expect(lattice(1, 1).note.de).toBe('H');
  expect(lattice(2, -1).note.de).toBe('B');
  expect(lattice(2, 1).note.ru).toBe('фа-диез');
  expect(lattice(0, -1).note.de).toBe('As');
});

test('A 12-key chain closes precisely at seven octaves even when twelve pure fifths would overshoot', () => {
  const targets = [678.49499, 737.637287, 701.955001, 700];
  for (let i = 0; i < 4; i++) {
    const start = fifthWalk(i, 0),
      last = fifthWalk(i, 11),
      closed = fifthWalk(i, 12);
    expect(start.sum).toBe(0);
    expect(start.name.en).toBe('E♭');
    expect(last.name.en).toBe('G♯');
    expect(last.shortOfSeven).toBeCloseTo(targets[i], 5);
    expect(closed.name).toEqual(start.name);
    expect(closed.sum).toBeCloseTo(8400, 9);
    expect(closed.pure - closed.sum).toBeCloseTo(23.46001, 5);
    expect(keyboard(i)[11].fifthName.ru).toBe('ми-бемоль');
  }
  expect(
    keyboard(0).filter((k) => Math.abs(k.fifth - inCents(1.5)) < 1e-8),
  ).toHaveLength(11);
  const meantone = keyboard(1);
  expect(
    meantone.filter((k) => Math.abs(k.third - inCents(1.25)) < 1e-8),
  ).toHaveLength(8);
  expect(meantone[8].third).toBeCloseTo(427.372572, 5);
  expect(meantone[8].lower.en).toBe('B');
  expect(meantone[8].thirdName.en).toBe('E♭');
  expect(keyboard(3).every((k) => k.third === 400 && k.fifth === 700)).toBe(
    true,
  );
});

test('Werckmeister III tempers exactly the four fifths of Norrback figure 7 using the Pythagorean comma', () => {
  const w = keyboard(2);
  const narrow = w.filter((i) => i.fifth < 700);
  expect(narrow.map((i) => i.lower.en + '–' + i.fifthName.en)).toEqual([
    'C–G',
    'G–D',
    'D–A',
    'B–F♯',
  ]);
  for (const piece of narrow) expect(piece.fifth).toBeCloseTo(696.089998, 5);
  expect(w[3].third).toBeCloseTo(390.225, 3);
  expect(w[7].third).toBeCloseTo(401.955, 3);
  expect(w[9].third).toBeCloseTo(407.82, 3);
  expect(keyNames[8].de).toBe('H');
  expect(keyNames[1].de).toBe('B');
});

test('The lesson isolates the four-beat upper pair. Changing the root scales the beat rate without changing the interval', () => {
  const steps = temperamentListening.map(planListenStep);
  expect(steps.slice(0, 3).map((s) => s.frequencies)).toEqual([
    [256, 320],
    [256, 324],
    [320, 324],
  ]);
  expect(steps[3].frequencies[1]).toBeCloseTo(322.54, 2);
  for (const step of steps)
    expect(step).toMatchObject({
      spacing: 0,
      wave: 'sine',
      total: 4,
      gain: 0.4,
    });
  expect(toneComparison(0, 3, true, 192).beats).toBeCloseTo(3);
  expect(toneComparison(0, 3, true, 320).beats).toBeCloseTo(5);
  expect(toneComparison(1, 3, true, 256).beats).toBe(0);
  expect(toneComparison(1, 11, false, 256).error).toBeGreaterThan(35);
  expect(toneComparison(0, 11, false, 256).error).toBeLessThan(-23);
  for (let system = 0; system < 4; system++)
    for (let k = 0; k < 12; k++)
      for (const third of [false, true])
        for (const base of [192, 256, 320]) {
          const pair = toneComparison(system, k, third, base);
          const plans = pair.steps.map(planListenStep);
          expect(plans[2].frequencies).toEqual([
            plans[0].frequencies[1],
            plans[1].frequencies[1],
          ]);
          expect(pair.seam).toBe(third ? k >= 8 : k === 11);
          expect(pair.pure).toBe(base * (third ? 1.25 : 1.5));
          expect(inCents(pair.upper / base)).toBeCloseTo(pair.size, 9);
        }
});

test('Practice pairs distinct localized explanations with the intended comma, compromise, beat count and common tones', () => {
  const solution = (i, lang = 'en') => {
    const q = temperamentQuestion(i);
    return q.options[q.answer].label[lang];
  };
  expect([0, 4, 8, 12].map((i) => solution(i, 'ru'))).toEqual([
    'Пифагорова комма',
    'Синтоническая комма',
    'Схизма',
    'Малый диезис',
  ]);
  expect([1, 5, 9, 13].map((i) => solution(i))).toEqual([
    'Pythagorean keyboard',
    'Quarter-comma meantone',
    'Werckmeister III',
    '12 equal steps',
  ]);
  expect([2, 6, 10, 14].map((i) => solution(i, 'ru'))).toEqual([
    '3',
    '4',
    '5',
    '4,5',
  ]);
  expect([3, 7, 11, 15].map((i) => solution(i))).toEqual(['2', '1', '2', '1']);
  expect(commonToneQuestion(1).prompt.de).toContain('E–Gis–H');
  expect(commonToneQuestion(3).prompt.ruMarkup).toContain('[[до-диез]]');
  for (const lang of ['en', 'ru', 'de']) {
    const prompts = new Set();
    for (let i = 0; i < 16; i++) {
      const item = temperamentQuestion(i);
      prompts.add(item.prompt[lang]);
      expect(item).toEqual(temperamentQuestion(i + 16));
      expect(item.hints).toHaveLength(2);
      expect(new Set(item.options.map((o) => o.label[lang])).size).toBe(
        item.options.length,
      );
      expect(new Set(item.options.map((o) => o.feedback[lang])).size).toBe(
        item.options.length,
      );
      for (const field of [
        ...item.hints,
        item.prompt,
        ...item.options.map((o) => o.feedback),
      ])
        expect(field[lang]).not.toMatch(/undefined|\[\[/);
    }
    expect(prompts.size).toBe(16);
  }
});

test('Reject unsupported keyboard positions, pitch ratios and steps before planning sound', () => {
  for (const bad of [NaN, -1, Infinity, Number.MAX_SAFE_INTEGER + 1, 0.5]) {
    expect(() => lattice(bad, 0)).toThrow(RangeError);
    expect(() => fifthWalk(0, bad)).toThrow(RangeError);
    expect(() => keyboard(bad)).toThrow(RangeError);
    expect(() => toneComparison(0, bad, true, 256)).toThrow(RangeError);
    expect(() => commonToneQuestion(bad)).toThrow(RangeError);
    expect(() => temperamentQuestion(bad)).toThrow(RangeError);
  }
  for (const bad of [NaN, Infinity, -1, 0])
    expect(() => inCents(bad)).toThrow(RangeError);
  for (const bad of [-2, 2, 0.5])
    expect(() => lattice(0, bad)).toThrow(RangeError);
  expect(() => lattice(5, 0)).toThrow(RangeError);
  expect(() => fifthWalk(1, 13)).toThrow(RangeError);
  expect(() => keyboard(4)).toThrow(RangeError);
  expect(() => toneComparison(2, 12, false, 256)).toThrow(RangeError);
  expect(() => toneComparison(2, 3, false, 255)).toThrow(RangeError);
});
