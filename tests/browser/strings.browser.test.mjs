import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { StringLab } from '../../components/string-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(StringLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const all = (s) => [...container.querySelectorAll(s)];
const click = (selector) =>
  act(async () => page.elementLocator(find(selector)).click());
const select = (i, value) =>
  act(async () =>
    page.elementLocator(all('select')[i]).selectOptions(String(value)),
  );
const key = (ch) => act(async () => userEvent.keyboard(ch));
const stringReadout = () => find('fieldset:first-of-type output').textContent;
const curve = () =>
  all('fieldset:last-child tbody tr').map((row) =>
    [...row.cells].map((cell) => cell.textContent),
  );
const tuning = () => find('fieldset:nth-of-type(2) output').textContent;
const feedback = () =>
  find('fieldset:nth-of-type(2) output:nth-of-type(2)').textContent;
const align = '.workshop-actions button:nth-child(2)';
const restore = '.workshop-actions button:nth-child(3)';

test('A silent learner sees string length, stationary nodes, units and spectra respond to one change at a time', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(find('.lesson-listen')).toBeNull();
  expect(stringReadout()).toContain('0,001 кг/м');
  expect(stringReadout()).toContain('200,000 Гц');
  expect(stringReadout()).toContain('400,799 Гц');
  expect(find('fieldset:last-child figcaption i').textContent).toBe('ля');
  const nodes = () => all('fieldset:first-of-type svg circle');
  const width = () =>
    nodes().at(-1).cx.baseVal.value - nodes()[0].cx.baseVal.value;
  const original = width();
  expect(nodes()).toHaveLength(3);
  await select(0, 0.5);
  expect(width()).toBe(original / 2);
  expect(stringReadout()).toContain('400,000 Гц');
  await select(4, 4);
  expect(nodes()).toHaveLength(5);
  expect(nodes().every((node) => node.cy.baseVal.value === 32)).toBe(true);
  await select(3, 0);
  expect(stringReadout()).toContain('1600,000 Гц');
  expect(tuning()).toContain('|f₂ − u| ≈ 0,000 Гц');
  expect(curve().every((row) => row[1] === '0,000')).toBe(true);
  await click('fieldset:first-of-type button');
  expect(width()).toBe(original);
  expect(nodes()).toHaveLength(3);
  await select(1, 640);
  expect(stringReadout()).toContain('400,000 Гц');
  await select(2, 4);
  expect(stringReadout()).toContain('200,000 Гц');
  for (const lang of ['ru', 'de', 'en']) {
    await render(lang);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(321);
  }
});

test('Keyboard adjustment, exact matching and feedback distinguish excess over 2:1 from an actual frequency difference', async () => {
  await render();
  expect(tuning()).toContain('0.599 Hz');
  await click('.primary-button');
  expect(feedback()).toContain('Raise it');
  const slider = find('input[type="range"]');
  slider.focus();
  await key('{End}');
  expect(slider.valueAsNumber).toBe(8);
  expect(feedback()).toBe('');
  await click('.primary-button');
  expect(feedback()).toContain('Lower it');
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    ).set.call(slider, '2.59');
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await click('.primary-button');
  expect(feedback()).toContain('0.01-cent');
  await click(align);
  expect(feedback()).toContain('exactly');
  expect(tuning()).toContain('1200 + 2.590');
  expect(tuning()).toContain('u ≈ 400.799 Hz');
  await click(restore);
  expect(tuning()).toContain('0.599 Hz');
  await click(align);
  await select(3, 0.003);
  expect(feedback()).toBe('');
  expect(slider.valueAsNumber).toBe(0);
});

test('Changing the synthetic profile changes the ends while keeping the reference pitch and the local string independent', async () => {
  await render();
  const original = curve();
  expect(original).toHaveLength(8);
  expect(original[4]).toEqual(['0', '0.000', '440.000']);
  expect(Number(original[0][1])).toBeLessThan(0);
  expect(Number(original[7][1])).toBeGreaterThan(0);
  await select(5, 'constant');
  const flat = curve();
  expect(flat[4]).toEqual(original[4]);
  expect(Number(flat[0][1])).toBeGreaterThan(Number(original[0][1]));
  expect(Number(flat[7][1])).toBeLessThan(Number(original[7][1]));
  expect(tuning()).toContain('0.599 Hz');
  await select(0, 0.5);
  expect(curve()).toEqual(flat);
  await select(5, 'variable');
  expect(curve()).toEqual(original);
});

test('Only gestures request the diagnostic sine pairs. Retuning stops the previous comparison and exact alignment schedules identical frequencies', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  expect(props.listen).not.toHaveBeenCalled();
  await click('.lesson-listen li:first-child button');
  expect(props.listen.mock.calls[0][0].frequencies).toEqual([200, 400]);
  const last = '.lesson-listen li:last-child button';
  await click(last);
  const [partial, upper] = props.listen.mock.calls[1][0].frequencies;
  expect(partial - upper).toBeCloseTo(0.59925, 5);
  const before = props.stopSound.mock.calls.length;
  await click(align);
  expect(props.stopSound).toHaveBeenCalledTimes(before + 1);
  expect(props.listen).toHaveBeenCalledTimes(2);
  await click(last);
  expect(props.listen.mock.calls[2][0]).toMatchObject({
    frequencies: [partial, partial],
    duration: 4,
    spacing: 0,
    wave: 'sine',
  });
  await click(last);
  expect(find('.listen-button[aria-pressed="true"]')).toBeNull();
});
