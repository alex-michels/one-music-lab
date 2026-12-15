import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { FiltersLab } from '../../components/filters-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(FiltersLab, { lang, ...props })));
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
const readout = () =>
  find('fieldset:nth-of-type(2) output').textContent.replaceAll('−', '-');
const feedback = () => find('fieldset:last-of-type output').textContent;
const check = '.workshop-actions .primary-button';
const next = '.workshop-actions .secondary-button';
const frequencies = () => all('ol li label').map((label) => label.textContent);
const weights = () => all('ol li select').map((s) => Number(s.value));

test('The silent filter editor shows gain and unwrapped phase independently, and makes a phase null explicit at Nyquist', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(find('.lesson-listen')).toBeNull();
  expect(frequencies().at(-1)).toContain('3000 Гц');
  expect(readout()).toContain('G = 1 · φ = 0°');
  const curves = () => all('svg polyline');
  const y = (line, index) => line.points.getItem(index).y;
  await select(2, 'low');
  expect(readout()).toContain('G = 0,707 · φ = -45°');
  expect(all('ol li').at(-1).textContent).toContain('Выход ≈ 2,121');
  const bars = all('ol li:last-child span');
  expect(
    parseFloat(bars[1].style.width) / parseFloat(bars[0].style.width),
  ).toBeCloseTo(Math.SQRT1_2, 4);
  expect(y(curves()[0], 0)).toBeLessThan(y(curves()[0], 120));
  const amplitude = curves()[0].getAttribute('points');
  const phase = curves()[1].getAttribute('points');
  await select(3, 1);
  expect(curves()[0].getAttribute('points')).toBe(amplitude);
  expect(curves()[1].getAttribute('points')).not.toBe(phase);
  expect(readout()).toContain('-135°');
  await select(10, 6000);
  expect(readout()).toContain('не определена');
  expect(all('svg circle')).toHaveLength(1);
  await select(2, 'high');
  expect(all('svg circle')).toHaveLength(2);
  expect(readout()).toContain('-180°');
  await select(1, 750);
  expect(frequencies()[0]).toContain('750 Гц');
  expect(frequencies().at(-1)).toContain('4500 Гц');
  await render('de');
  expect(readout()).toContain('6000 Hz');
  expect(container.textContent).toContain('Hochpass');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Keyboard help and live repair guide source edits, filter choice, delay, justification, a new target and reset', async () => {
  await render();
  find('summary').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(find('details').open).toBe(true);
  expect(find('details p').textContent).toContain('2000 Hz');
  await click(check);
  expect(feedback()).toContain('500 Hz');
  await select(4, 4);
  expect(feedback()).toContain('1500 Hz');
  await select(6, 2);
  await select(7, 1);
  await select(8, 0);
  await select(9, 0);
  expect(feedback()).toContain('source matches');
  await select(2, 'low');
  await select(3, 1);
  expect(feedback()).toContain('extra delay');
  await select(3, 0);
  await select(11, 'high');
  expect(feedback()).toContain('Explain');
  await select(11, 'low');
  expect(feedback()).toContain('Target met.');
  expect(feedback()).toContain('steeper');
  await click(next);
  expect(all('select')[0].value).toBe('1');
  expect(document.activeElement).toBe(all('select')[0]);
  expect(weights()).toEqual([3, 3, 3, 3, 3, 3]);
  expect(find('details').open).toBe(false);
  expect(feedback()).toBe('');
  await click(check);
  expect(feedback()).toContain('750 Hz');
  await select(1, 750);
  expect(feedback()).toContain('Harmonic 1');
  await click(check);
  expect(feedback()).toBe('');
  await click('.workshop-controls button');
  expect(all('select')[0].value).toBe('1');
  expect(all('select')[1].value).toBe('500');
});

test('Frequencies in the brief can be converted to ranks. The band-pass leaves the middle line alone. A pure delay changes no heights.', async () => {
  await render('de');
  await select(0, 2);
  await select(1, 750);
  for (const slot of [4, 6, 8]) await select(slot, 0);
  await select(2, 'band');
  await select(11, 'band');
  await click(check);
  expect(feedback()).toContain('Ziel erreicht.');
  expect(feedback()).toContain('2,12');
  const lines = all('ol li');
  expect(lines[1].textContent).toContain('2,121');
  expect(lines[3].textContent).toContain('Ausgang ≈ 3');
  expect(lines[5].textContent).toContain('2,121');
  await render('ru');
  expect(feedback()).toContain('Цель достигнута');
  await select(0, 3);
  const target = [0, 4, 0, 0, 0, 2];
  for (const [i, value] of target.entries()) await select(i + 4, value);
  await select(11, 'flat');
  await click(check);
  expect(feedback()).toContain('задержку');
  await select(3, 1);
  expect(readout()).toContain('G = 1 · φ = -90°');
  expect(feedback()).toContain('Цель достигнута');
  for (const li of all('ol li')) {
    const [a, b] = li.querySelectorAll('span');
    expect(a.style.width).toBe(b.style.width);
  }
  await click(next);
  expect(all('select')[0].value).toBe('0');
});

test('Only explicit gestures play the current patch. Probing a curve leaves it playing. Zero weights offer silence.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  expect(all('.listen-button')).toHaveLength(1);
  await select(2, 'high');
  expect(all('.listen-button')).toHaveLength(2);
  expect(props.listen).not.toHaveBeenCalled();
  await click('.lesson-listen li:last-child button');
  const wet = props.listen.mock.calls[0][0];
  expect(wet).toMatchObject({ total: 1.2, sample: { sampleRate: 12000 } });
  expect(wet.sample.pcm).toHaveLength(14400);
  expect(find('.listen-status').textContent).toContain('Output');
  await select(10, 0);
  expect(props.stopSound).not.toHaveBeenCalled();
  expect(readout()).toContain('undefined');
  await select(4, 0);
  expect(props.stopSound).toHaveBeenCalledTimes(1);
  expect(find('.listen-button[aria-pressed="true"]')).toBeNull();
  for (let i = 5; i <= 9; i++) await select(i, 0);
  expect(find('.lesson-listen')).toBeNull();
  expect(find('fieldset output').textContent).toContain('Silence');
  expect(props.listen).toHaveBeenCalledTimes(1);
  await select(9, 4);
  await click('.lesson-listen li:first-child button');
  const dry = props.listen.mock.calls[1][0].sample.pcm;
  expect(dry[1201]).toBeCloseTo(0.1, 6);
  await click('.workshop-controls button');
  expect(props.stopSound).toHaveBeenCalledTimes(2);
  expect(all('.listen-button')).toHaveLength(1);
});
