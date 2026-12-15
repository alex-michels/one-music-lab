import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BeatsLab } from '../../components/beats-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(BeatsLab, { lang, ...props })));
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
const curves = () => all('section > .workshop-score polyline');
const spectra = () => all('section > .workshop-score figure:first-child svg');
const score = () => find('section > .workshop-score').textContent;
const keep = 'fieldset:last-child .secondary-button';
const check = async () => {
  await click('.primary-button');
  return find('fieldset:last-child output').textContent;
};

test('Silent learner can count four complete gaps, add a harmonic pair on the same axis and change gain without altering relative shapes', async () => {
  await page.viewport(320, 800);
  await render('ru');
  expect(find('.lesson-listen')).toBeNull();
  expect(score()).toContain('500 мс');
  const points = curves()[0].points;
  expect(points[0].y).toBe(points[points.length - 1].y);
  expect(Array.from(points).filter((p) => p.y === 4)).toHaveLength(5);
  expect(Array.from(points).filter((p) => p.y === 66)).toHaveLength(4);
  expect(spectra()).toHaveLength(2);
  expect(spectra()[0].querySelectorAll('line')).toHaveLength(2);
  await select(2, 2);
  expect(score()).toContain('880 Гц');
  expect(score()).toContain('884 Гц');
  expect(curves()).toHaveLength(2);
  expect(Array.from(curves()[1].points).filter((p) => p.y === 4)).toHaveLength(
    9,
  );
  const shape = curves()[1].getAttribute('points');
  const line = spectra()[1].querySelector('line:last-child');
  const height = () =>
    Number(line.getAttribute('y2')) - Number(line.getAttribute('y1'));
  expect(height()).toBe(12);
  await select(3, 0.2);
  expect(height()).toBe(6);
  expect(score()).toContain('5 %');
  expect(curves()[1].getAttribute('points')).toBe(shape);
  await select(1, 0);
  expect(score()).toContain('периода биений нет');
  expect(Array.from(curves()[0].points).every((p) => p.y === 4)).toBe(true);
  await select(1, 128);
  expect(score()).toContain('62,5 мс');
  await select(2, 1);
  expect(curves()).toHaveLength(1);
  await click('fieldset:first-of-type .secondary-button');
  expect(score()).toContain('442 Гц');
  expect(all('select')[3].value).toBe('0.4');
});

test('Compare one variable at a time in silence. Feedback isolates changed settings and never marks subjective impressions wrong', async () => {
  await page.viewport(320, 920);
  await render();
  await select(1, 32);
  await select(4, 3);
  find(keep).focus();
  await act(() => userEvent.keyboard('{Enter}'));
  expect(await check()).toContain('different first frequency');
  await select(1, -32);
  expect(find('fieldset:last-child output').textContent).toBe('');
  expect(await check()).toContain('signed offset');
  await select(1, 32);
  await select(2, 2);
  expect(await check()).toContain('partials');
  await select(2, 1);
  await select(3, 0.6);
  expect(await check()).toContain('levels');
  await select(3, 0.4);
  await select(0, 880);
  expect(all('select')[4].value).toBe('0');
  await select(4, 4);
  expect(await check()).toContain('normalized curves match');
  const comparison = () => find('fieldset:last-child').textContent;
  expect(comparison()).toContain('A · 440 + 472 Hz');
  expect(comparison()).toContain('B · 880 + 912 Hz');
  expect(comparison()).toContain('Rough buzz');
  expect(comparison()).toContain('Two distinct tones');
  await click('summary');
  expect(find('details polyline').getAttribute('points')).toBe(
    curves()[0].getAttribute('points'),
  );
  for (const lang of ['ru', 'de', 'en']) {
    await render(lang);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(321);
    expect(all('select')[4].value).toBe('4');
  }
  await click(keep);
  expect(comparison()).toContain('A · 880 + 912 Hz');
  expect(await check()).toContain('different first frequency');
  await click('fieldset:first-of-type .secondary-button');
  expect(find('details')).toBeNull();
  expect(find('.primary-button')).toBeNull();
});

test('A gesture starts a four-second exact pair. Editing and toggling cancel it. A and B have independent spectra and levels', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  expect(props.listen).not.toHaveBeenCalled();
  await click('.listen-button');
  expect(props.listen.mock.calls[0][0]).toMatchObject({
    frequencies: [440, 442],
    duration: 4,
    spacing: 0,
    wave: 'sine',
  });
  await select(1, -2);
  expect(props.stopSound).toHaveBeenCalledOnce();
  await click(keep);
  await select(2, 2);
  await select(0, 220);
  await select(3, 0.2);
  expect(props.listen).toHaveBeenCalledOnce();
  await click('.lesson-listen li:first-child button');
  expect(props.listen.mock.calls[1][0]).toMatchObject({
    frequencies: [440, 438],
    gain: 0.4,
  });
  await click('.lesson-listen li:last-child button');
  expect(props.listen.mock.calls[2][0]).toMatchObject({
    frequencies: [220, 218, 440, 436],
    gain: 0.2,
  });
  const count = props.stopSound.mock.calls.length;
  await click('.lesson-listen li:last-child button');
  expect(props.stopSound).toHaveBeenCalledTimes(count + 1);
  expect(find('.listen-button[aria-pressed="true"]')).toBeNull();
  await click('.lesson-listen li:last-child button');
  expect(find('.listen-button[aria-pressed="true"]')).not.toBeNull();
  // The host page stops the engine on Escape. The embedded player clears its caption.
  await act(() => userEvent.keyboard('{Escape}'));
  expect(find('.listen-button[aria-pressed="true"]')).toBeNull();
});
