import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, afterEach, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { ContextLab } from '../../components/context-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const listen = vi.fn(async () => {});
const stopSound = vi.fn();

async function mount(lang = 'en', sound = false) {
  container ??= document.body.appendChild(document.createElement('main'));
  container.className = 'lesson-article';
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(ContextLab, {
        lang,
        ...(sound ? { listen, stopSound } : {}),
      }),
    ),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.clearAllMocks();
});

const group = (i) => container.querySelectorAll('fieldset')[i];
const feedback = (i) => group(i).querySelector('output:last-child').textContent;
const answer = async (g, i) =>
  act(() => group(g).querySelectorAll('button')[i].click());
const select = async (i, n) =>
  act(async () => {
    const el = container.querySelectorAll('select')[i];
    el.value = String(n);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const choice = async (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());

test('The text alternative times A and B correctly, and changing the projection clears a stale conclusion', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  const log = container.querySelector('details');
  expect(log.open).toBe(false);
  log.querySelector('summary').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(log.open).toBe(true);
  expect(log.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
  expect(log.textContent).toContain(
    'Starts in seconds · 0 · 0.375 · 1.125 · 1.5',
  );
  expect(log.textContent).toContain(
    'Starts in seconds · 0 · 0.75 · 1.125 · 1.5',
  );
  expect(group(0).textContent).toContain('up · down · same');
  await answer(0, 0);
  expect(feedback(0)).toContain('Compare again');
  expect(feedback(0)).toContain('duration change is at sound 1');
  await answer(0, 1);
  expect(feedback(0)).toContain('Correct');
  await answer(0, 2);
  expect(group(0).textContent).toContain('Ignore the A');
  await answer(0, 2);
  expect(group(0).textContent).not.toContain('Ignore the A');
  await select(2, 1);
  expect(feedback(0)).toBe('');
  expect(log.open).toBe(true);
  expect(group(0).textContent).toContain('2 · 1 · 1 · 2');
  await answer(0, 0);
  expect(feedback(0)).toContain('Correct. The rows differ');
  await select(1, 2);
  expect(feedback(0)).toBe('');
  await answer(0, 1);
  expect(feedback(0)).toContain('Pitch changes at sound 2');
  await select(2, 2);
  expect(group(0).textContent).toContain('F × 2');
  await select(0, 1);
  expect(group(0).textContent).toContain('G × 2');
  await answer(0, 0);
  expect(feedback(0)).toContain('Pitch changes at sound 3');
  await select(1, 3);
  await answer(0, 1);
  expect(feedback(0)).toContain('triangle to sine');
  await select(2, 3);
  expect(group(0).textContent).toContain('sine wave');
  await answer(0, 0);
  expect(feedback(0)).toContain('Correct');
  await choice('Reset the lab');
  expect(container.querySelector('details').open).toBe(false);
  expect(feedback(0)).toBe('');
  expect(
    Array.from(container.querySelectorAll('select'), (e) => e.value),
  ).toEqual(['0', '1', '0', '0']);
});

test('Two individual accounts are attributed in place and the demonstration is never credited to the players', async () => {
  await mount();
  const article = () => container.querySelector('article');
  expect(article().textContent).toContain('Josephine Reed, 21 August 2014');
  expect(article().querySelector('a').href).toMatch(
    /arts.gov\/honors\/heritage\/manuel-cowboy-donley$/,
  );
  await answer(1, 2);
  expect(feedback(1)).toContain('Neither musician is performing');
  await answer(1, 0);
  expect(feedback(1)).toContain('Supported');
  await select(3, 1);
  expect(feedback(1)).toBe('');
  expect(article().textContent).toContain('Ann Meier Baker, 23 April 2020');
  expect(article().querySelector('a').href).toMatch(
    /jazz-musician-matthew-whitaker$/,
  );
  await answer(1, 0);
  expect(feedback(1)).toContain('does not support');
  await answer(1, 3);
  expect(group(1).textContent).toContain('Name the speaker');
  await answer(1, 3);
  expect(group(1).textContent).toContain('What did this person read');
  expect(group(1).querySelectorAll('button')[3].disabled).toBe(true);
  await answer(1, 1);
  expect(feedback(1)).toContain('Supported. Whitaker');
  await choice('Reset the lab');
  expect(feedback(1)).toBe('');
  expect(article().textContent).toContain('Donley');
});

test('The comparison stays readable by keyboard at a narrow width, preserving Russian note names and choices across languages', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  await select(1, 2);
  await select(2, 2);
  await select(3, 1);
  await act(() => container.querySelector('summary').click());
  expect(group(0).querySelectorAll('i')).toHaveLength(8);
  expect(group(0).textContent).toContain('фа × 2');
  expect(container.querySelector('details').textContent).toContain('0,375');
  expect(container.textContent).not.toContain('[[');
  expect(container.textContent).toContain('Уитакер');
  const yes = group(0).querySelector('button');
  yes.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(yes.getAttribute('aria-pressed')).toBe('true');
  expect(feedback(0)).toContain('Верно');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await mount('de');
  expect(feedback(0)).toContain('Richtig');
  expect(group(0).textContent).toContain('F × 2');
  expect(container.querySelector('article').textContent).toContain(
    'Braillenoten',
  );
  await answer(1, 1);
  expect(feedback(1)).toContain('Belegt');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Sound is opt-in. Projection changes preserve the pair and changing sounds or resetting stops old playback', async () => {
  await mount('en', true);
  expect(listen).not.toHaveBeenCalled();
  await choice('A · model');
  expect(listen.mock.calls[0][0].pulses).toEqual([1, 2, 1, 2]);
  expect(listen.mock.calls[0][0].total).toBeCloseTo(2.21);
  await select(2, 1);
  expect(stopSound).not.toHaveBeenCalled();
  await select(1, 3);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await choice('D · comparison');
  expect(listen.mock.calls[1][0].wave).toBe('sine');
  await choice('Reset the lab');
  expect(stopSound).toHaveBeenCalledTimes(2);
  await choice('B · comparison');
  expect(listen.mock.calls[2][0].pulses).toEqual([2, 1, 1, 2]);
  await select(0, 2);
  expect(stopSound).toHaveBeenCalledTimes(3);
  await choice('A · model');
  expect(listen.mock.calls[3][0].frequencies.map(Math.round)).toEqual([
    349, 330, 349, 392,
  ]);
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(4);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
