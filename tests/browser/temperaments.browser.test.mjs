import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { TemperamentLab } from '../../components/temperament-lab.tsx';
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
      createElement(TemperamentLab, {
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
const feedback = (i) => group(i).querySelector('output').textContent;
const click = async (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const select = async (i, n) =>
  act(async () => {
    const el = container.querySelectorAll('select')[i];
    el.value = String(n);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const press = async (i, j) =>
  act(() => group(i).querySelectorAll('button')[j].click());

test('The silent lattice compares two E pitches, locates two different wolves and resets all four sections', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(feedback(0)).toContain('E · 256 × 81/64 = 324 Hz');
  await press(0, 0);
  expect(feedback(0)).toContain('E · 256 × 5/4 = 320 Hz');
  await press(0, 14);
  expect(feedback(0)).toContain('C · 256 × 81/80 = 259.2 Hz');
  expect(feedback(1)).toContain('Seven octaves reached');
  expect(feedback(1)).toContain('8423.46');
  await select(2, 0);
  expect(feedback(1)).toContain('8400');
  await select(2, 11);
  expect(feedback(1)).toContain('678.49');
  expect(feedback(2)).toContain('C – E');
  expect(feedback(2)).toContain('407.82');
  expect(feedback(2)).toContain('324 / 320 Hz');
  await click('Closing link');
  expect(feedback(2)).toContain('G♯ – E♭');
  expect(feedback(2)).toContain('678.49');
  expect(feedback(2)).toContain('-23.46');
  await select(1, 1);
  expect(feedback(1)).toContain('737.64');
  expect(feedback(2)).toContain('737.64');
  expect(feedback(2)).toContain('+35.68');
  await select(4, 'third');
  expect(feedback(2)).toContain('diminished fourth');
  expect(feedback(2)).toContain('427.37');
  await select(3, 3);
  expect(feedback(2)).toContain('320 / 320 Hz');
  expect(feedback(2)).toContain('386.31');
  await select(1, 2);
  expect(feedback(2)).toContain('390.22');
  await select(3, 7);
  expect(feedback(2)).toContain('401.96');
  await select(1, 3);
  expect(feedback(2)).toContain('cents 400');
  await select(5, 1);
  await press(3, 1);
  expect(feedback(3)).toContain('Yes.');
  await click('Reset tuning');
  expect(feedback(3)).toBe('');
  expect(feedback(0)).toContain('324 Hz');
  expect(feedback(2)).toContain('407.82');
  expect(
    Array.from(container.querySelectorAll('select'), (e) => e.value),
  ).toEqual(['256', '0', '12', '3', 'third', '0']);
});

test('Keyboard and translated text preserve the distinction between tuning and shared chord tones at 320 pixels', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  const button = group(0).querySelector('button');
  button.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(button.getAttribute('aria-pressed')).toBe('true');
  expect(button.querySelector('i').textContent).toBe('ми');
  expect(feedback(0)).toContain('386,31');
  await select(1, 2);
  expect(group(1).textContent).toContain('си – фа-диез');
  expect(group(1).querySelectorAll('i').length).toBeGreaterThanOrEqual(13);
  await select(3, 8);
  await select(4, 'fifth');
  expect(feedback(2)).toContain('си – фа-диез');
  expect(feedback(2)).toContain('696,09');
  await press(3, 0);
  expect(feedback(3)).toContain('Найдите ми');
  await press(3, 2);
  expect(feedback(3)).toContain('ми и соль');
  await select(5, 1);
  expect(feedback(3)).toBe('');
  await press(3, 1);
  expect(feedback(3)).toContain('Только ми');
  expect(container.textContent).not.toContain('[[');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await mount('de');
  expect(feedback(2)).toContain('H – Fis');
  expect(feedback(3)).toContain('Nur E');
  expect(group(3).textContent).toContain('E–Gis–H');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('With audio enabled the chosen root and comparison are respected and stale tones stop on edits', async () => {
  await mount('en', true);
  expect(listen).not.toHaveBeenCalled();
  await click('The two E pitches');
  expect(listen.mock.calls[0][0]).toMatchObject({
    frequencies: [320, 324],
    wave: 'sine',
    total: 4,
  });
  await select(0, 192);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await click('Root and selected pitch');
  expect(listen.mock.calls[1][0].frequencies).toEqual([192, 243]);
  await press(0, 0);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await click('Compare upper notes');
  const [upper, pure] = listen.mock.calls[2][0].frequencies;
  expect(upper - pure).toBeCloseTo(3);
  await select(1, 1);
  expect(stopSound).toHaveBeenCalledTimes(3);
  await click('Chosen interval');
  expect(listen.mock.calls[3][0].frequencies).toEqual([192, 240]);
  await click('Closing link');
  expect(stopSound).toHaveBeenCalledTimes(4);
  await click('Pure reference');
  expect(listen.mock.calls[4][0].frequencies).toEqual([192, 288]);
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(5);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
