import { act, createElement, Fragment } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { RhythmDiagram, RhythmScore } from '../../components/rhythm-score.tsx';
import { glyphs } from '../../lib/glyphs.ts';
import '../../app/globals.css';
import '../../components/rhythm-dictation.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container, score, diagram;
async function mount(first, second, tie = false, lang = 'en') {
  container ??= document.body.appendChild(document.createElement('main'));
  container.className = 'rhythm-dictation';
  root ??= createRoot(container);
  const props = { bar: { first, second, tie }, lang };
  await act(() =>
    root.render(
      createElement(
        Fragment,
        null,
        createElement(RhythmScore, props),
        createElement(RhythmDiagram, props),
      ),
    ),
  );
  score = container.querySelector('.rhythm-score');
  diagram = container.querySelector('.rhythm-diagram');
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = score = diagram = null;
});

const box = (node) => node.getBoundingClientRect();
const centre = (bounds) => bounds.left + bounds.width / 2;
const glyph = (name) =>
  [...score.querySelectorAll('path')].filter(
    (path) => path.getAttribute('d') === glyphs[name],
  );
const heads = () => glyph('noteheadBlack').map(box);
const stems = () => [...score.querySelectorAll('g path[stroke]')].map(box);
const beams = () => [...score.querySelectorAll('rect')].map(box);
const ties = () => [...score.querySelectorAll('svg > path:not([stroke])')];
const beatText = () =>
  [...diagram.querySelectorAll('figcaption span')].map(
    (span) => span.textContent,
  );

test('A quarter has a stem but no flag. The quarter rest occupies the other beat without a stem.', async () => {
  await mount('quarter', 'rest');
  expect(heads()).toHaveLength(1);
  expect(stems()).toHaveLength(1);
  expect(glyph('restQuarter')).toHaveLength(1);
  const [head] = heads();
  const [stem] = stems();
  const rest = box(glyph('restQuarter')[0]);
  const centreLine = box(score.querySelector('path[stroke-dasharray]'));
  expect(head.width).toBeGreaterThan(0);
  expect(stem.height).toBeGreaterThan(2 * head.height);
  expect(stem.bottom).toBeGreaterThan(head.top);
  expect(stem.bottom).toBeLessThanOrEqual(head.bottom);
  expect(centre(stem)).toBeGreaterThan(centre(head));
  expect(centre(stem)).toBeLessThanOrEqual(head.right + 1);
  expect(head.right).toBeLessThan(centreLine.left);
  expect(rest.left).toBeGreaterThan(centreLine.right);
  expect(rest.height).toBeGreaterThan(head.height);
  expect(glyph('flag8thUp')).toHaveLength(0);
  expect(beams()).toHaveLength(0);
  expect(ties()).toHaveLength(0);
});

test('Isolated eighths have flags at the stem tips and eighth rests in the written order', async () => {
  await mount('early', 'late');
  const rests = glyph('rest8th').map(box);
  const flags = glyph('flag8thUp').map(box);
  const [first, last] = heads();
  expect(rests).toHaveLength(2);
  expect(stems()).toHaveLength(2);
  expect(flags).toHaveLength(2);
  expect(first.right).toBeLessThan(rests[0].left);
  expect(rests[0].right).toBeLessThan(rests[1].left);
  expect(rests[1].right).toBeLessThan(last.left);
  for (const [i, flag] of flags.entries()) {
    const stem = stems()[i];
    expect(flag.width).toBeGreaterThan(0);
    expect(Math.abs(flag.top - stem.top)).toBeLessThan(2);
    expect(flag.left).toBeLessThanOrEqual(stem.right + 1);
    expect(flag.right).toBeGreaterThan(stem.right);
    expect(flag.bottom).toBeLessThan(stem.bottom);
  }
  expect(beams()).toHaveLength(0);
  expect(beatText()).toEqual([
    '1 · start 6 + silence 6',
    '2 · silence 6 + start 6',
  ]);
});

test('Two ordinary eighths and three triplet eighths have separate beams. The 3 sits above the triplet.', async () => {
  await mount('pair', 'triplet');
  expect(heads()).toHaveLength(5);
  expect(beams()).toHaveLength(2);
  expect(glyph('flag8thUp')).toHaveLength(0);
  const [left, right] = beams();
  const divider = box(score.querySelector('path[stroke-dasharray]'));
  expect(left.right).toBeLessThan(divider.left);
  expect(right.left).toBeGreaterThan(divider.right);
  for (const [i, stem] of stems().entries()) {
    const beam = i < 2 ? left : right;
    expect(centre(stem)).toBeGreaterThanOrEqual(beam.left - 1);
    expect(centre(stem)).toBeLessThanOrEqual(beam.right + 1);
    expect(Math.abs(beam.top - stem.top)).toBeLessThan(2);
  }
  const numeral = score.querySelector('text');
  expect(numeral.textContent).toBe('3');
  expect(box(numeral).bottom).toBeLessThanOrEqual(right.top + 1);
  expect(Math.abs(centre(box(numeral)) - centre(right))).toBeLessThan(2);
  expect(beatText()).toEqual([
    '1 · start 6 + start 6',
    '2 · start 4 + start 4 + start 4',
  ]);
});

test('Reversing the dotted figure moves the dot to the long note and turns the short note’s partial beam inward', async () => {
  await mount('dotted', 'reverse');
  const dots = [...score.querySelectorAll('circle')].map(box);
  expect(dots).toHaveLength(2);
  const [long, short, otherShort, otherLong] = heads();
  expect(dots[0].left).toBeGreaterThan(long.right);
  expect(dots[0].right).toBeLessThan(short.left);
  expect(dots[1].left).toBeGreaterThan(otherLong.right);
  const [hook1, hook2, full1, full2] = beams().sort(
    (a, b) => a.width - b.width,
  );
  expect(hook1.width).toBeLessThan(full1.width / 2);
  expect(hook2.width).toBeLessThan(full2.width / 2);
  expect(hook1.top).toBeGreaterThan(full1.bottom);
  expect(hook2.top).toBeGreaterThan(full2.bottom);
  expect(Math.abs(hook1.right - centre(stems()[1]))).toBeLessThan(2);
  expect(Math.abs(hook2.left - centre(stems()[2]))).toBeLessThan(2);
  expect(hook1.left).toBeGreaterThan(long.right);
  expect(hook2.right).toBeLessThan(otherLong.left);
  expect(hook2.left).toBeLessThan(otherShort.right + 1);
  expect(beatText()).toEqual([
    '1 · start 9 + start 3',
    '2 · start 3 + start 9',
  ]);
});

test('The curved tie joins the last head of beat one to the first head of beat two and removes exactly one attack', async () => {
  await mount('dotted', 'triplet', true);
  const [, from, to] = heads();
  expect(ties()).toHaveLength(1);
  const curve = ties()[0];
  const arch = box(curve);
  expect(arch.left).toBeGreaterThan(from.left);
  expect(arch.left).toBeLessThan(from.right);
  expect(arch.right).toBeGreaterThan(to.left);
  expect(arch.right).toBeLessThan(to.right);
  expect(arch.top).toBeGreaterThan(from.bottom);
  expect(arch.bottom).toBeLessThan(box(score.querySelector('svg')).bottom);
  const tip = curve.getPointAtLength(0);
  const middle = curve.getPointAtLength(curve.getTotalLength() / 4);
  expect(middle.y).toBeGreaterThan(tip.y);
  expect(beatText()).toEqual([
    '1 · start 9 + start 3',
    '2 · hold 4 + start 4 + start 4',
  ]);
  expect(diagram.querySelectorAll('circle')).toHaveLength(4);
  await mount('dotted', 'triplet');
  expect(ties()).toHaveLength(0);
  expect(diagram.querySelectorAll('circle')).toHaveLength(5);
  expect(beatText()[1]).toBe('2 · start 4 + start 4 + start 4');
});

// Coordinates are measured against the visible grid. Ranges give the
// expected onset and release in twelfths of a quarter, excluding silence.
test.each([
  [
    'quarter',
    'quarter',
    false,
    [
      [0, 12],
      [12, 24],
    ],
  ],
  ['quarter', 'quarter', true, [[0, 24]]],
  ['rest', 'rest', false, []],
  [
    'early',
    'late',
    false,
    [
      [0, 6],
      [18, 24],
    ],
  ],
  ['late', 'early', true, [[6, 18]]],
  [
    'rest',
    'pair',
    false,
    [
      [12, 18],
      [18, 24],
    ],
  ],
  [
    'reverse',
    'dotted',
    false,
    [
      [0, 3],
      [3, 12],
      [12, 21],
      [21, 24],
    ],
  ],
  [
    'dotted',
    'triplet',
    true,
    [
      [0, 9],
      [9, 16],
      [16, 20],
      [20, 24],
    ],
  ],
])(
  'The timeline places attacks and holds for %s / %s, tie %s',
  async (first, second, tie, expected) => {
    await mount(first, second, tie);
    const grid = [...diagram.querySelectorAll('path')];
    expect(grid).toHaveLength(25);
    expect(
      grid.filter((line) => getComputedStyle(line).opacity === '1'),
    ).toEqual([grid[0], grid[12], grid[24]]);
    const origin = centre(box(grid[0]));
    const step = (centre(box(grid[24])) - origin) / 24;
    expect(step).toBeGreaterThan(0);
    const tick = (x) => (x - origin) / step;
    for (const [index, line] of grid.entries())
      expect(tick(centre(box(line)))).toBeCloseTo(index, 1);
    expect(
      [...diagram.querySelectorAll('text')].map((t) => t.textContent),
    ).toEqual(['1', '2']);
    const dots = [...diagram.querySelectorAll('circle')].map(box);
    const holds = [...diagram.querySelectorAll('rect')].map(box);
    expect(dots).toHaveLength(expected.length);
    expect(holds).toHaveLength(expected.length);
    for (const [i, [start, end]] of expected.entries()) {
      expect(tick(centre(dots[i]))).toBeCloseTo(start, 1);
      expect(tick(holds[i].left)).toBeCloseTo(start, 1);
      // The small visual gap separates the release from a possible next dot.
      expect(tick(holds[i].right)).toBeGreaterThan(end - 0.5);
      expect(tick(holds[i].right)).toBeLessThanOrEqual(end);
      expect(holds[i].top).toBeGreaterThan(dots[i].top);
      expect(holds[i].bottom).toBeLessThan(dots[i].bottom);
    }
  },
);

test.each([
  [
    'en',
    'Eighth rest + eighth note',
    'Eighth note + eighth rest',
    'tied across the beat',
    'silence',
    'start',
    'hold',
  ],
  [
    'ru',
    'Восьмая пауза + восьмая',
    'Восьмая + восьмая пауза',
    'связующая лига между долями',
    'пауза',
    'начало',
    'продолжение',
  ],
  [
    'de',
    'Achtelpause + Achtelnote',
    'Achtelnote + Achtelpause',
    'Haltebogen über die Zählzeitgrenze',
    'Pause',
    'Einsatz',
    'halten',
  ],
])(
  'At 320px the %s captions distinguish the written answer from the nonvisual timing clue',
  async (lang, first, second, tie, rest, start, hold) => {
    await page.viewport(320, 800);
    await mount('late', 'early', true, lang);
    const caption = score.querySelector('figcaption').textContent;
    expect(caption).toContain(`1 · ${first} / 2 · ${second}`);
    expect(caption).toContain(tie);
    expect(beatText()).toEqual([
      `1 · ${rest} 6 + ${start} 6`,
      `2 · ${hold} 6 + ${rest} 6`,
    ]);
    const clue = diagram.querySelector('figcaption').textContent;
    expect(clue).toContain('12');
    expect(clue).not.toContain(first);
    expect(clue).not.toContain(second);
    for (const figure of [score, diagram]) {
      expect(figure.querySelector('svg').getAttribute('aria-hidden')).toBe(
        'true',
      );
      expect(box(figure.querySelector('figcaption')).height).toBeGreaterThan(0);
    }
    for (const pair of [
      ['dotted', 'reverse'],
      ['triplet', 'triplet'],
    ]) {
      await mount(...pair, true, lang);
      expect(container.scrollWidth).toBeLessThanOrEqual(
        container.clientWidth + 1,
      );
      for (const figure of [score, diagram]) {
        const svg = box(figure.querySelector('svg'));
        expect(svg.width).toBeGreaterThan(180);
        expect(svg.left).toBeGreaterThanOrEqual(0);
        expect(svg.right).toBeLessThanOrEqual(321);
        expect(figure.scrollWidth).toBeLessThanOrEqual(figure.clientWidth + 1);
      }
    }
  },
);
