/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { Encyclopedia } from '../components/learning.tsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang, subject = null, anchor = null) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(Encyclopedia, {
        lang,
        subject,
        anchor,
        openLesson: vi.fn(),
      }),
    ),
  );
}
afterEach(async () => {
  await act(() => root.unmount());
  container.remove();
  root = container = null;
  vi.unstubAllGlobals();
});
const heading = () => container.querySelector('.term-entry h2')?.textContent;
const link = () => container.querySelector('.term-entry a').hash;
const entries = () => [...container.querySelectorAll('.term-name')];
async function typeQuery(value) {
  const field = container.querySelector('.search-field input');
  await act(async () => {
    Reflect.set(HTMLInputElement.prototype, 'value', value, field);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

test('A lookup opens the exact translated article, preserves its address and lets the reader select the other meaning', async () => {
  vi.stubGlobal('requestAnimationFrame', (callback) => callback());
  await render('ru', null, 'Octave%20register');
  expect(heading()).toBe('Октава (часть звукоряда)');
  await typeQuery('octave');
  expect(heading()).toBe('Октава');
  expect(link()).toBe('#/ru/t/intervals/define~Octave');
  await typeQuery('Haltebogen');
  expect(heading()).toBe('Связующая лига');
  expect(link()).toBe('#/ru/t/accidental-scope/define~Tie');
  await typeQuery('skripichnyy klyuch');
  expect(heading()).toBe('Скрипичный ключ');
  await typeQuery('Pause');
  expect(entries().map((name) => name.textContent)).toEqual(
    expect.arrayContaining(['Пауза', 'Фермата']),
  );
  expect(heading()).toBe('Пауза');
  await render('en');
  expect(heading()).toBe('Fermata');
  const rest = entries().find((entry) => entry.textContent === 'Rest');
  await act(() => rest.closest('button').click());
  expect(heading()).toBe('Rest');
  expect(link()).toBe('#/en/t/durations/define~Rest');
  await typeQuery('PAUSE');
  expect(heading()).toBe('Fermata');
  await render('de');
  expect(heading()).toBe('Pause');
  expect(link()).toBe('#/de/t/durations/define~Rest');
});

test('Topic filters stay active when searching another language until explicitly cleared', async () => {
  await render('en', 'note-names');
  await typeQuery('Триоль');
  expect(heading()).toBeUndefined();
  expect(container.querySelector('.term-row.empty').textContent).toBe(
    'No term matches',
  );
  const clear = [...container.querySelectorAll('.index-actions button')].find(
    (button) => button.textContent === 'Clear the filters',
  );
  await act(() => clear.click());
  expect(heading()).toBe('Triplet');
  expect(link()).toBe('#/en/t/beat-division/define~Triplet');
  expect(container.querySelector('.search-field input').value).toBe('Триоль');
});
