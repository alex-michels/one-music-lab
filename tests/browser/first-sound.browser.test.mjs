import { afterEach, expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { FirstSound } from '../../components/first-sound.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
afterEach(async () => {
  await act(() => root.unmount());
  container.remove();
});

test('Keyboard controls can be used silently at phone width, with a readable result in each language', async () => {
  await page.viewport(320, 800);
  container = document.body.appendChild(document.createElement('article'));
  container.className = 'lens-read lesson-article';
  root = createRoot(container);
  const render = (lang) =>
    act(async () => root.render(createElement(FirstSound, { lang })));
  await render('ru');
  const [frequency, amplitude] = container.querySelectorAll('input');
  const readout = () => container.querySelector('output').textContent;
  frequency.focus();
  await act(async () => userEvent.keyboard('{ArrowRight}{ArrowRight}'));
  expect(frequency.valueAsNumber).toBe(440);
  expect(readout()).toContain('2,27 мс');
  await act(async () => userEvent.keyboard('{Tab}{End}'));
  expect(document.activeElement).toBe(amplitude);
  expect(amplitude.valueAsNumber).toBe(1);
  expect(readout()).toContain('2,27 мс');
  await act(async () => userEvent.keyboard('{Tab}{Enter}'));
  expect(frequency.valueAsNumber).toBe(220);
  expect(amplitude.valueAsNumber).toBe(0.5);
  await act(async () => userEvent.keyboard('{Tab}{Enter}'));
  expect(container.querySelector('details').open).toBe(true);
  for (const lang of ['en', 'de', 'ru']) {
    await render(lang);
    expect(
      container.querySelector('svg').getBoundingClientRect().width,
    ).toBeGreaterThan(200);
    expect(container.scrollWidth).toBeLessThanOrEqual(
      container.clientWidth + 1,
    );
    expect(container.getBoundingClientRect().right).toBeLessThanOrEqual(321);
  }
});
