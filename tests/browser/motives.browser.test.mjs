import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, afterEach, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { MotiveLab } from '../../components/motive-lab.tsx';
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
      createElement(MotiveLab, {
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

const click = async (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const fields = () => Array.from(container.querySelectorAll('fieldset'));
const caption = (i) => fields()[i].querySelector('figcaption')?.textContent;
const controls = () => Array.from(container.querySelectorAll('select'));
const feedback = () =>
  container.querySelector('section > output:last-child').textContent;
const controlsIn = (i) => Array.from(fields()[i].querySelectorAll('select'));
async function select(input, value) {
  await act(async () => {
    input.value = String(value);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
async function answer(notes) {
  for (const [i, n] of notes.entries()) await select(controlsIn(2)[i], n);
}

test('Two independently editable two-bar lines preserve degree pairs through transposition, transformation and reset', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(caption(0)).toContain('1 2 | 3 2');
  expect(caption(1)).toContain('1 2 | 3 1');
  expect(container.textContent).toContain('First change at bar 2, beat 2');
  expect(container.querySelectorAll('ol li')).toHaveLength(3);
  await select(controls()[0], 'D');
  expect(caption(0)).toContain('D – E | F♯ – E');
  expect(container.textContent).toContain('C major +2');
  await click('Repeat exactly');
  expect(container.textContent).toContain('Every beat matches');
  await select(controlsIn(0)[0], 8);
  expect(caption(0)).toContain('8 2 | 3 2');
  expect(caption(1)).toContain('1 2 | 3 2');
  await click('Contrast the opening');
  expect(caption(1)).toContain('1 2 | 3 5');
  await click('Read backwards');
  expect(caption(1)).toContain('2 3 | 2 8');
  expect(container.textContent).toContain('reaches a tonic');
  await select(controlsIn(0)[3], 1);
  await click('Change last note');
  expect(caption(1)).toContain('8 2 | 3 2');
  await select(controlsIn(1)[1], 8);
  expect(caption(1)).toContain('same, down, down');
  expect(caption(0)).toContain('8 2 | 3 1');
  await click('Reset both lines');
  expect(controls()[0].value).toBe('C');
  expect(caption(0)).toContain('C – D | E – D');
  expect(caption(1)).toContain('C – D | E – C');
});

test('Silent recall hides the reference completely, pinpoints one error and keeps the attempt editable', async () => {
  await mount();
  expect(container.querySelectorAll('figure')).toHaveLength(2);
  expect(container.textContent).not.toContain('1 3 | 2 1');
  expect(controlsIn(2).every((el) => el.value === '0')).toBe(true);
  await click('Read the melody');
  expect(fields()).toHaveLength(2);
  expect(container.textContent).toContain('1 3 | 2 1');
  await click('Hide and recall');
  expect(container.textContent).not.toContain('1 3 | 2 1');
  await click('Check from memory');
  expect(feedback()).toContain('Bar 1, beat 1');
  await click('Hint · 0/2');
  expect(container.textContent).toContain('Directions · up, down, down');
  await click('Hint · 1/2');
  expect(container.textContent).toContain('First beat of each bar · 1 | 2');
  expect(container.querySelector('button[disabled]')?.textContent).toContain(
    'Hint',
  );
  await answer([1, 3, 4, 1]);
  expect(feedback()).toBe('');
  expect(caption(2)).toContain('1 3 | 4 1');
  await click('Check from memory');
  expect(feedback()).toContain(
    'Bar 2, beat 1. You entered 4. The model has 2.',
  );
  await select(controlsIn(2)[2], 2);
  expect(feedback()).toBe('');
  await click('Check from memory');
  expect(feedback()).toContain('All 2 bars match');
  await click('Retry this melody');
  expect(feedback()).toBe('');
  expect(controlsIn(2).every((el) => el.value === '0')).toBe(true);
  expect(container.textContent).not.toContain('Directions ·');
  await click('Read the melody');
  expect(container.textContent).toContain('1 3 | 2 1');
  await click('New melody');
  expect(container.textContent).not.toContain('1 3 | 2 1');
  expect(controlsIn(2)).toHaveLength(4);
  await click('Read the melody');
  expect(container.textContent).toContain('1 2 | 4 3');
});

test('The keyboard and written mode work in Russian and German at a narrow width, including 3 and 4 bars', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  await select(controls()[0], 'D');
  expect(
    fields()[0].querySelector('figcaption').querySelectorAll('i')[2]
      .textContent,
  ).toBe('фа-диез');
  expect(controlsIn(0)[0].labels[0].textContent).toContain('Такт 1, доля 1');
  await select(controls()[9], 3);
  expect(controlsIn(2)).toHaveLength(6);
  const button = container.querySelector('button[aria-expanded]');
  button.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(button.getAttribute('aria-expanded')).toBe('true');
  expect(container.textContent).toContain('1 2 | 4 3 | 4 5');
  await click('Скрыть и вспомнить');
  await answer([1, 2, 4, 3, 4, 5]);
  await click('Проверить по памяти');
  expect(feedback()).toContain('Все такты совпали');
  await mount('de');
  expect(caption(2)).toContain('C – D | F – E | F – G');
  expect(feedback()).toContain('Alle 3 Takte stimmen');
  await select(controls()[9], 4);
  expect(controlsIn(2)).toHaveLength(8);
  expect(controlsIn(2)[7].labels[0].textContent).toContain('Takt 4, Schlag 2');
  expect(feedback()).toBe('');
  await click('Melodie lesen');
  expect(container.textContent).toContain('1 3 | 5 3 | 2 3 | 2 1');
  expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(3);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await click('Ausblenden und erinnern');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Opt-in playback follows both edited lines, distinguishes target and draft, and stops stale examples', async () => {
  await mount('en', true);
  expect(listen).not.toHaveBeenCalled();
  await select(controls()[0], 'D');
  await select(controlsIn(1)[3], 8);
  expect(listen).not.toHaveBeenCalled();
  await click('Motive and reply');
  const full = listen.mock.calls[0][0];
  expect(full.frequencies.map(Math.round)).toEqual([
    294, 330, 370, 330, 294, 330, 370, 587,
  ]);
  expect(full.total).toBeCloseTo(5.15);
  expect(full.spacing).toBeCloseTo(0.65);
  await select(controlsIn(0)[1], 3);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await click('Memory melody');
  expect(listen.mock.calls[1][0].frequencies.map(Math.round)).toEqual([
    262, 330, 294, 262,
  ]);
  await click('New melody');
  expect(stopSound).toHaveBeenCalledTimes(2);
  await answer([1, 2, 4, 2]);
  await click('Your reconstruction');
  expect(listen.mock.calls[2][0].frequencies.map(Math.round)).toEqual([
    262, 294, 349, 294,
  ]);
  await click('Retry this melody');
  expect(stopSound).toHaveBeenCalledTimes(3);
  await click('Memory melody');
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(4);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
