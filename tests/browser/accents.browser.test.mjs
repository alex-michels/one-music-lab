import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { AccentsLab } from '../../components/accents-lab.tsx';
import { glyphs } from '../../lib/glyphs.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(AccentsLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const all = (s) => [...container.querySelectorAll(s)];
const select = (i, value) =>
  act(async () =>
    page.elementLocator(all('select')[i]).selectOptions(String(value)),
  );
const click = (selector) =>
  act(async () => page.elementLocator(find(selector)).click());
const score = () => all('figure').at(-1);
const cap = () => score().querySelector('figcaption').textContent;
const beams = () => score().querySelectorAll('rect');
const ties = () =>
  [...score().querySelectorAll('path')].filter((p) =>
    p.getAttribute('d').includes(' Q'),
  );
const glyphsOf = (outline) =>
  [...score().querySelectorAll('path')].filter(
    (p) => p.getAttribute('d') === outline,
  );
const marked = () =>
  [...score().querySelectorAll('g')]
    .map((g, i) => (g.querySelector('path[stroke-width="2.4"]') ? i + 1 : null))
    .filter(Boolean);
const result = () => find('fieldset > output').textContent;
const feedback = () => find('fieldset > output:last-of-type').textContent;
const check = '.workshop-actions button';

test('Six eighths keep their positions. Accent marks and beams are independent, with a meter context in words at 320px.', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(find('.lesson-listen')).toBeNull();
  expect(marked()).toEqual([1, 4]);
  expect(glyphsOf(glyphs.noteheadBlack)).toHaveLength(6);
  expect(beams()).toHaveLength(2);
  expect(cap()).toContain('1–2–3 / 4–5–6');
  const width = beams()[0].width.baseVal.value;
  const before = all('svg g').map((g) => g.getAttribute('transform'));
  await select(2, 'pairs');
  expect(marked()).toEqual([1, 3, 5]);
  expect(result()).toContain('гемиола');
  expect(beams()).toHaveLength(2);
  await select(1, '3/4');
  expect(result()).toContain('смена размера');
  expect(container.textContent).toContain('6/8 → 3/4 → 3/4');
  expect(marked()).toEqual([1, 3, 5]);
  expect(beams()).toHaveLength(3);
  expect(beams()[0].width.baseVal.value).toBeLessThan(width);
  expect(all('svg g').map((g) => g.getAttribute('transform'))).toEqual(before);
  await select(2, 'even');
  expect(marked()).toEqual([]);
  expect(result()).toContain('равны по уровню');
  await render('de');
  expect(cap()).toContain('1 und 2 und 3 und');
  expect(result()).toContain('Taktangabe');
  await click('.secondary-button');
  expect(marked()).toEqual([1, 4]);
  expect(all('select')[1].value).toBe('6/8');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Write a held offbeat, correct a misplaced tie, catch a rest conflict and reset with keyboard access to the hint', async () => {
  await page.viewport(320, 840);
  await render('en');
  await select(0, 'write');
  expect(glyphsOf(glyphs.noteheadBlack)).toHaveLength(4);
  expect(beams()).toHaveLength(2);
  expect(result()).toContain('Attacks · 4');
  const target = all('figure')[0];
  expect(target.querySelectorAll('circle')).toHaveLength(3);
  const lengths = Array.from(
    target.querySelectorAll('rect'),
    (rect) => rect.width.baseVal.value,
  );
  expect(lengths[1]).toBeGreaterThan(lengths[0]);
  expect(lengths[2]).toBe(lengths[0]);
  find('summary').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(find('details').open).toBe(true);
  expect(find('details p').textContent).toContain('Hold the second eighth');
  await click(check);
  expect(feedback()).toContain('long sound starts again');
  await select(6, 1);
  expect(feedback()).toContain('position 2');
  await select(6, 2);
  expect(feedback()).toContain('Rhythm matched.');
  expect(cap()).toContain('2 → 3');
  expect(result()).toContain('Attacks · 3');
  expect(ties()).toHaveLength(1);
  const curve = ties()[0].getBBox();
  expect(curve.y).toBeGreaterThan(65);
  expect(curve.width).toBeGreaterThan(30);
  expect(curve.height).toBeGreaterThan(6);
  await select(3, 'rest');
  expect(result()).toContain('rest cannot carry');
  expect(feedback()).toBe('');
  expect(ties()).toHaveLength(0);
  expect(glyphsOf(glyphs.flag8thUp)).toHaveLength(1);
  expect(glyphsOf(glyphs.rest8th)).toHaveLength(1);
  await select(5, 'rest');
  expect(cap()).toContain('Beam groups · None');
  expect(beams()).toHaveLength(0);
  await select(5, 'note');
  await select(3, 'note');
  expect(feedback()).toContain('Rhythm matched.');
  await click('.secondary-button');
  expect(feedback()).toBe('');
  expect(ties()).toHaveLength(0);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Moving to beat 3 and then a pickup changes the notation and geometry. The last tie crosses the barline.', async () => {
  await render('de');
  await select(0, 'write');
  await select(1, 1);
  expect(cap()).toContain('1 und 2 und 3 und');
  await click(check);
  expect(feedback()).toContain('Position 2');
  await select(3, 'rest');
  await select(7, 'rest');
  await select(8, 4);
  expect(feedback()).toContain('Rhythmus stimmt');
  expect(beams()).toHaveLength(1);
  expect(glyphsOf(glyphs.flag8thUp)).toHaveLength(2);
  expect(glyphsOf(glyphs.rest8th)).toHaveLength(2);
  await select(1, 2);
  expect(feedback()).toBe('');
  expect(cap()).toContain('und | 1 und 2 und');
  await select(4, 'rest');
  await select(7, 1);
  await click(check);
  expect(feedback()).toContain('Auftakt');
  expect(result()).toContain('Einsätze · 3');
  const box = ties()[0].getBBox();
  const bar = score().querySelector('path[d^="M77"]').getBBox().x;
  expect(box.x).toBeLessThan(bar);
  expect(box.x + box.width).toBeGreaterThan(bar);
  await render('ru');
  expect(feedback()).toContain('такта приходится одна атака');
  expect(cap()).toContain('и | 1 и 2 и');
  expect(cap()).toContain('1 → 2');
  await click(check);
  expect(feedback()).toBe('');
});

test('A notation edit cancels the last sound. A broken tie offers only the target until repaired.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  expect(props.listen).not.toHaveBeenCalled();
  await click('.listen-button');
  expect(props.listen.mock.calls[0][0].total).toBe(1.2);
  await select(2, 'pairs');
  expect(props.stopSound).toHaveBeenCalledTimes(1);
  expect(find('.listen-button[aria-pressed="true"]')).toBeNull();
  await select(0, 'write');
  expect(all('.listen-button')).toHaveLength(2);
  await click('.lesson-listen li:last-child button');
  expect(props.listen.mock.calls[1][0].total).toBe(0.8);
  await select(6, 2);
  expect(props.stopSound).toHaveBeenCalledTimes(2);
  await select(3, 'rest');
  expect(all('.listen-button')).toHaveLength(1);
  expect(find('.listen-button').textContent).toContain('Target');
  await click('.listen-button');
  const target = props.listen.mock.calls[2][0].sample.pcm;
  await select(3, 'note');
  expect(all('.listen-button')).toHaveLength(2);
  await click('.lesson-listen li:last-child button');
  const mine = props.listen.mock.calls[3][0].sample.pcm;
  expect(mine.every((v, i) => v === target[i])).toBe(true);
});
