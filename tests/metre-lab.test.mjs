/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { MetreLab } from '../components/metre-lab.tsx';
import { metreTasks, checkMetre } from '../lib/metre-lab.ts';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(lang = 'en') {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(MetreLab, { lang })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
const all = (selector) => [...container.querySelectorAll(selector)];
const click = (node) => act(async () => node.click());
const pick = (label) =>
  click(all('button').find((node) => node.textContent === label));
const active = () =>
  container.querySelector('.metre-slot[data-current="true"]')?.textContent;
const tap = () =>
  all('.metre-slot[data-beat="true"]').map((node) => node.textContent);
const advance = () =>
  act(async () => {
    vi.advanceTimersByTime(400);
  });
const feedback = () =>
  container.querySelector('.metre-practice output').textContent;
const mark = (position) => click(all('.metre-choice button')[position - 1]);

test('The same six eighths support three pairs or two triples. Reset restores the first meter and keeps the selected language.', async () => {
  await mount('ru');
  expect(all('.metre-slot')).toHaveLength(6);
  expect(tap()).toEqual(['1', '3', '5']);
  await pick('6/8');
  expect(tap()).toEqual(['1', '4']);
  expect(container.querySelector('.metre-key').textContent).toContain('3 + 3');
  expect(container.querySelector('[aria-live]').textContent).toContain(
    'относительно сильная',
  );
  await mount('de');
  expect(
    container.querySelector('.metre-controls [aria-pressed=true]').textContent,
  ).toBe('6/8');
  expect(container.querySelector('[aria-live]').textContent).toContain(
    'punktierte Viertel',
  );
  await pick('Grafik zurücksetzen');
  expect(tap()).toEqual(['1', '3', '5']);
  expect(container.querySelector('.metre-key').textContent).toContain(
    '2 + 2 + 2',
  );
});

test('Two bars at a fixed eighth duration end without sound, including the downbeat after the barline', async () => {
  vi.useFakeTimers();
  const audio = vi.fn();
  vi.stubGlobal('AudioContext', audio);
  await mount();
  for (const [meter, beats] of [
    ['3/4', [0, 2, 4, 6, 8, 10]],
    ['6/8', [0, 3, 6, 9]],
  ]) {
    await pick(meter);
    await pick('Show two bars silently');
    const pulse = [];
    const eighths = [];
    for (let i = 0; i < 12; i++) {
      eighths.push(active());
      if (tap().includes(active())) pulse.push(i);
      await advance();
    }
    expect(pulse).toEqual(beats);
    expect(eighths.join('')).toBe('123456123456');
    expect(active()).toBeUndefined();
  }
  expect(audio).not.toHaveBeenCalled();
});

test('Stop, Escape, meter changes, reset and hiding the page all cancel the moving marker', async () => {
  vi.useFakeTimers();
  await mount();
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  const visibility = () =>
    act(async () => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
  const press = (key) =>
    act(async () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key }));
    });
  for (const stop of [
    () => pick('Stop diagram'),
    () => press('Escape'),
    () => pick('6/8'),
    () => pick('Reset diagram'),
    async () => {
      hidden.mockReturnValue(true);
      await visibility();
    },
  ]) {
    await pick('Show two bars silently');
    await press('Enter');
    await visibility();
    await advance();
    expect(active()).toBe('2');
    await stop();
    expect(active()).toBeUndefined();
    hidden.mockReturnValue(false);
    await visibility();
    await advance();
    expect(active()).toBeUndefined();
  }
});

const answers = [[1, 4], [1, 3], [1], [1, 3, 5], [4], [1]];
test('All 64 possible subsets distinguish sounded entrances, silent beats and the downbeat', () => {
  for (const [i, task] of metreTasks.entries()) {
    for (let mask = 0; mask < 64; mask++) {
      const selected = [1, 2, 3, 4, 5, 6].filter(
        (n) => (mask & (1 << (n - 1))) !== 0,
      );
      const verdict = checkMetre(task, selected);
      if (selected.join() === answers[i].join()) {
        expect(verdict.correct).toBe(true);
        expect(verdict.expected).toEqual(answers[i]);
      } else {
        expect(verdict.correct).toBe(false);
        expect(answers[i].includes(verdict.position)).not.toBe(
          selected.includes(verdict.position),
        );
        for (const lang of ['en', 'ru', 'de'])
          expect(verdict.feedback[lang].length).toBeGreaterThan(35);
      }
    }
  }
});

test('Hints and corrections respond to the specific misconception and clear when the learner edits an answer', async () => {
  await mount();
  await pick('Show a hint');
  expect(container.querySelector('.metre-hint').textContent).toContain(
    'two equal groups',
  );
  await pick('Hide hint');
  expect(container.querySelector('.metre-hint')).toBeNull();
  await pick('Check positions');
  expect(feedback()).toContain('Position 1');
  await mark(1);
  expect(feedback()).toBe('');
  await pick('Check positions');
  expect(feedback()).toContain('silent beat');
  await mark(2);
  await pick('Check positions');
  expect(feedback()).toContain('inside a group');
  await mark(2);
  await mark(4);
  await pick('Check positions');
  expect(feedback()).toContain('Correct');
  await pick('Next measure');
  await mark(1);
  await mark(3);
  await mark(5);
  await pick('Check positions');
  expect(feedback()).toContain('no note begins');
  await mount('ru');
  expect(feedback()).toContain('Позиция 5');
  expect(all('.metre-choice button')[4].getAttribute('aria-label')).toContain(
    'Пауза',
  );
  await mark(5);
  await pick('Проверить позиции');
  expect(feedback()).toContain('Верно');
});

test('Each new task has focus, starts unmarked, offers a hint and can be repeated after the final downbeat', async () => {
  await mount();
  for (const [i, positions] of answers.entries()) {
    expect(all('.metre-choice [aria-pressed=true]')).toHaveLength(0);
    expect(container.querySelector('.metre-hint')).toBeNull();
    expect(feedback()).toBe('');
    await pick('Show a hint');
    expect(
      container.querySelector('.metre-hint').textContent.length,
    ).toBeGreaterThan(30);
    for (const n of positions) await mark(n);
    await pick('Check positions');
    expect(feedback()).toContain('Correct');
    await pick(i === answers.length - 1 ? 'Repeat the set' : 'Next measure');
    expect(document.activeElement).toBe(
      container.querySelector('.metre-practice p'),
    );
  }
  expect(
    container.querySelector('.metre-practice legend').textContent,
  ).toContain('1/6');
});
