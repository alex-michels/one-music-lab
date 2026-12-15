import { test, expect } from 'vitest';
import {
  assessPatch,
  challenges,
  filterSteps,
  filtersListening,
  filtersQuestion,
  initialPatch,
  kinds,
  renderPatch,
  response,
  spectrum,
} from '../lib/filters.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';
import content from '../lib/content/topics/filters.ts';
import sources from '../lib/content/filters-sources.ts';

test('T10 connects prior sampling and timbre with filtering and both synthesis methods', () => {
  expect(content.topic.roadmapIds).toEqual(['110', '111', '112']);
  expect(content.topic.prerequisites).toEqual(['timbre']);
  expect(content.lesson.prerequisites).toEqual(['sampling']);
  for (const entry of sources) {
    const checked = sourceSchema.parse(entry);
    expect(checked.verification).toBe('checked');
    expect(checked.evidence).toContain('docs/filters.md');
    expect(content.exercises[0].sourceIds).toContain(entry.id);
  }
  expect(content.concepts.map((c) => c.title.ru)).toEqual(
    expect.arrayContaining([
      'Аддитивный синтез',
      'Субтрактивный синтез',
      'Фазочастотная характеристика',
      'Амплитудно-частотная характеристика',
    ]),
  );
  for (const lang of ['en', 'ru', 'de']) {
    const walkthrough = content.lesson.guide.example
      .map((p) => p[lang])
      .join(' ');
    expect(walkthrough).toMatch(/3000.*0[.,]707.*2[.,]12/);
    expect(walkthrough).toContain('−135°');
  }
});

test('Two-sample sum and difference share the half-power point but differ by 90 degrees. Nulls have no phase.', () => {
  const low = response('low', 0, 3000),
    high = response('high', 0, 3000);
  expect(low.gain ** 2).toBeCloseTo(0.5, 12);
  expect(high.gain ** 2).toBeCloseTo(0.5, 12);
  expect([low.phase, high.phase]).toEqual([-45, 45]);
  for (const [kind, hz] of [
    ['low', 6000],
    ['high', 0],
    ['band', 0],
    ['band', 6000],
  ])
    expect(response(kind, 2, hz)).toEqual({ gain: 0, phase: null });
  expect(response('flat', 0, 0)).toEqual({ gain: 1, phase: 0 });
  expect(response('high', 0, 6000)).toEqual({ gain: 1, phase: 0 });
  expect(response('low', 0, 0)).toEqual({ gain: 1, phase: 0 });
  expect(response('low', 2, 5999).phase).toBeLessThan(-449);
  expect(response('flat', 2, 6000)).toEqual({ gain: 1, phase: -360 });
  expect(response('high', 0, 1e-12).gain).toBeGreaterThan(0);
  for (const hz of [250, 500, 1300, 3750, 4700]) {
    const a = response('low', 0, hz),
      b = response('high', 0, hz);
    expect(a.gain ** 2 + b.gain ** 2).toBeCloseTo(1, 12);
    expect(response('band', 0, hz).gain).toBeCloseTo(2 * a.gain * b.gain, 12);
    for (const kind of kinds) {
      const delayed = response(kind, 2, hz);
      expect(delayed.gain).toBe(response(kind, 0, hz).gain);
      expect(delayed.phase - response(kind, 0, hz).phase).toBeCloseTo(
        (-720 * hz) / 12000,
        10,
      );
    }
  }
});

test('The band-pass preserves only the centre exactly. A missing input line stays missing regardless of gain.', () => {
  const grid = spectrum({
    base: 750,
    kind: 'band',
    delay: 0,
    weights: [0, 3, 0, 3, 0, 3],
  });
  expect(grid.map((b) => b.hz)).toEqual([750, 1500, 2250, 3000, 3750, 4500]);
  expect(grid.map((b) => Number(b.output.toFixed(2)))).toEqual([
    0, 2.12, 0, 3, 0, 2.12,
  ]);
  expect(grid.map((b) => b.phase)).toEqual([67.5, 45, 22.5, 0, -22.5, -45]);
  const empty = spectrum({
    ...initialPatch,
    kind: 'band',
    weights: [1, 0, 0, 0, 0, 0],
  });
  expect(empty.at(-1)).toMatchObject({ hz: 3000, gain: 1, output: 0 });
});

// Fourier coefficients on a 500 ms interval far from either edge. A sine
// with positive phase has a positive cosine projection.
function project(pcm, hz) {
  let s = 0,
    c = 0;
  for (let n = 3000; n < 9000; n++) {
    const angle = (2 * Math.PI * hz * n) / 12000;
    s += pcm[n] * Math.sin(angle);
    c += pcm[n] * Math.cos(angle);
  }
  return [s / 3000, c / 3000];
}
test('Direct sample-domain filtering agrees with both plotted magnitude and phase, including delayed spectra', () => {
  for (const kind of kinds)
    for (const delay of [0, 1, 2]) {
      const patch = { kind, delay, base: 750, weights: [4, 0, 2, 4, 0, 1] };
      const { pcm, sampleRate } = renderPatch(patch);
      expect(sampleRate).toBe(12000);
      expect(pcm).toHaveLength(14400);
      expect(Math.abs(pcm[0]) + Math.abs(pcm.at(-1))).toBe(0);
      expect(Math.abs(pcm[1]) + Math.abs(pcm.at(-2))).toBeLessThan(0.00004);
      for (const row of spectrum(patch)) {
        const [s, c] = project(pcm, row.hz);
        const phase = (row.phase * Math.PI) / 180;
        expect(s).toBeCloseTo(0.025 * row.output * Math.cos(phase), 7);
        expect(c).toBeCloseTo(0.025 * row.output * Math.sin(phase), 7);
      }
      const full = renderPatch({ ...patch, weights: Array(6).fill(4) });
      expect(
        full.pcm.every((x) => Number.isFinite(x) && Math.abs(x) <= 0.600001),
      ).toBe(true);
    }
});

test('Lesson previews and edit snapshots keep absolute units. A silent bank schedules nothing.', () => {
  const plans = filtersListening.map(planListenStep);
  for (const p of plans)
    expect(p).toMatchObject({
      duration: 1.2,
      total: 1.2,
      sample: { sampleRate: 12000 },
    });
  const magnitudes = plans.map((p) =>
    Math.hypot(...project(p.sample.pcm, 500)),
  );
  expect(magnitudes[0]).toBeCloseTo(0.075, 7);
  expect(magnitudes[1]).toBeGreaterThan(magnitudes[2]);
  const weights = [4, 0, 0, 0, 0, 0];
  expect(filterSteps({ ...initialPatch, weights })).toHaveLength(1);
  const steps = filterSteps({ ...initialPatch, weights, delay: 1 });
  weights[0] = 0;
  expect(filterSteps({ ...initialPatch, weights })).toHaveLength(0);
  expect(steps).toHaveLength(2);
  for (const step of steps)
    expect(Math.hypot(...project(step.synth().pcm, 500))).toBeCloseTo(0.1, 7);
  expect(project(steps[1].synth().pcm, 500)[1]).toBeLessThan(-0.02);
});

test('Four briefs require the source, transfer curve, phase and explanation together. Feedback names the first repair.', () => {
  const solutions = [
    [500, [4, 3, 2, 1, 0, 0], 'low', 0],
    [750, [4, 0, 3, 0, 2, 0], 'high', 0],
    [750, [0, 3, 0, 3, 0, 3], 'band', 0],
    [500, [0, 4, 0, 0, 0, 2], 'flat', 1],
  ];
  for (const [i, [base, weights, kind, delay]] of solutions.entries()) {
    const patch = { base, weights, kind, delay };
    const goal = challenges[i];
    for (const text of [goal.goal, goal.hint, goal.explanation])
      localTextSchema.parse(text);
    expect(assessPatch(goal, patch, kind)).toEqual({
      correct: true,
      feedback: goal.explanation,
    });
    for (const k of kinds.filter((value) => value !== kind)) {
      expect(
        assessPatch(goal, { ...patch, kind: k }, kind).feedback.de,
      ).toContain(goal.hint.de);
      expect(assessPatch(goal, patch, k).correct).toBe(false);
    }
    expect(
      assessPatch(goal, { ...patch, base: 250 }, kind).feedback.en,
    ).toContain(base + ' Hz');
    expect(
      assessPatch(goal, { ...patch, delay: 2 }, kind).feedback.ru,
    ).toContain('−90°');
    expect(assessPatch(goal, patch, '').feedback.ru).toContain('Обоснуйте');
  }
  expect(assessPatch(challenges[0], initialPatch, '').feedback.ru).toContain(
    '500 Гц',
  );
  expect(
    assessPatch(challenges[2], { ...initialPatch, base: 750 }, '').feedback.en,
  ).toContain('level 0');
});

test('Impossible filter, delay, frequency, bank shape and study indices are rejected before rendering', () => {
  for (const [kind, d, hz] of [
    ['comb', 0, 500],
    ['low', 3, 500],
    ['flat', 1, Infinity],
    ['band', 1, -1],
    ['high', 1, 6001],
  ])
    expect(() => response(kind, d, hz)).toThrow(RangeError);
  for (const edit of [
    { base: 1000 },
    { kind: 'other' },
    { delay: -1 },
    { weights: [1] },
    { weights: Array(6) },
    { weights: [1, 2, 3, 4, NaN, 0] },
    { weights: [1, 2, 3, 4, 5, 0] },
  ])
    expect(() => renderPatch({ ...initialPatch, ...edit })).toThrow(RangeError);
  for (const index of [-1, 0.2, Number.MAX_SAFE_INTEGER + 1])
    expect(() => filtersQuestion(index)).toThrow(RangeError);
});

test('Practice changes the harmonic number, gain and phase examples and explains wrong choices in all languages', () => {
  for (let i = 0; i < 32; i++) {
    const q = filtersQuestion(i);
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
    const q = filtersQuestion(i);
    return q.options[q.answer].label;
  };
  expect(answer(0).ru).toBe('750 Гц');
  expect(answer(8).de).toBe('2000 Hz');
  expect(answer(9).en).toBe('2');
  expect(answer(2).de).toBe('Tiefpass');
  expect(answer(3).ru).toBe('Полосовой');
  expect(answer(4).en).toBe('−90°');
  expect(answer(12).en).toBe('−180°');
  expect(answer(5).ru).toContain('Пробел сохранится');
  expect(answer(6).en).toContain('Filtering');
  expect(answer(7).de).toContain('Nur die Phase');
});
