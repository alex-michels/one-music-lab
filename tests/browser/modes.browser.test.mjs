import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { ModeLab } from '../../components/mode-lab.tsx';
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
      createElement(ModeLab, { lang, ...(sound ? { listen, stopSound } : {}) }),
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
const select = async (i, v) =>
  act(() => {
    const el = container.querySelectorAll('select')[i];
    el.value = String(v);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const press = async (i, j) =>
  act(() => group(i).querySelectorAll('button')[j].click());
const reset = async () =>
  act(() =>
    container
      .querySelector('.pitch-workshop > .workshop-actions button')
      .click(),
  );

test('One diagram rotates without retuning, a second locates pressure nodes, and the third isolates the decay, all silently', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(
    container.querySelectorAll('figure svg[aria-hidden="true"]'),
  ).toHaveLength(3);
  expect(feedback(0)).toContain('252.98 Hz');
  expect(feedback(0)).toContain('1 vertical, 0 horizontal');
  expect(feedback(0)).toContain('Between harmonics');
  await press(0, 0);
  expect(feedback(0)).toContain('252.98 Hz');
  expect(feedback(0)).toContain('0 vertical, 1 horizontal');
  await select(0, 'plate');
  expect(feedback(0)).toContain('400 Hz');
  expect(feedback(2)).toContain('400 Hz');
  await select(1, 2);
  expect(feedback(0)).toContain('640 Hz');
  expect(feedback(0)).toContain('integer multiple');
  await select(2, 3);
  expect(feedback(0)).toContain('Moving regions · 6');
  expect(group(0).querySelectorAll('svg circle')).toHaveLength(6);
  expect(feedback(1)).toContain('50 Hz');
  expect(feedback(1)).toContain('A node for this mode');
  await select(4, 2);
  expect(feedback(1)).toContain('100 Hz');
  expect(feedback(1)).toContain('receiver -1. Maximum');
  await select(3, 5);
  expect(feedback(1)).toContain('68 Hz');
  expect(feedback(1)).toContain('1.25 · 3.75 m');
  await select(5, 0.25);
  expect(feedback(1)).toContain('receiver 0.');
  await select(4, 1);
  expect(feedback(1)).toContain('receiver 0.71. Between node');
  expect(feedback(2)).toContain('Tail begins at 57 ms');
  expect(feedback(2)).toContain('−30 dB / 0.3 s · −60 dB / 0.6 s');
  await select(6, 75);
  expect(feedback(2)).toContain('Tail begins at 87 ms');
  expect(feedback(2)).toContain('−60 dB / 0.6 s');
  await select(7, 1.2);
  expect(feedback(2)).toContain('−30 dB / 0.6 s · −60 dB / 1.2 s');
  expect(feedback(2)).toContain('Reflection 75 ms');
  await press(3, 2);
  expect(feedback(3)).toContain('only 15 dB');
  await press(3, 1);
  expect(feedback(3)).toContain('only 30 dB');
  await press(3, 0);
  expect(feedback(3)).toContain('Yes.');
  await reset();
  expect(feedback(3)).toBe('');
  expect(
    Array.from(container.querySelectorAll('select'), (e) => e.value),
  ).toEqual(['membrane', '2', '1', '3.4', '1', '0.5', '45', '0.6']);
  expect(listen).not.toHaveBeenCalled();
});

test('Keyboard and translated feedback remain usable in a narrow reading column', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  expect(feedback(0)).toContain('252,98 Гц');
  expect(feedback(1)).toContain('1,7 м');
  expect(feedback(2)).toContain('−30 дБ / 0,3 с');
  const swap = group(0).querySelector('button');
  swap.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(feedback(0)).toContain('Мембрана (1,2)');
  const hint = group(3).querySelector('summary');
  hint.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(group(3).querySelector('details').open).toBe(true);
  await press(3, 2);
  expect(feedback(3)).toContain('лишь 15 дБ');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await mount('de');
  expect(feedback(0)).toContain('Membran (1,2)');
  expect(feedback(0)).toContain('252,98 Hz');
  expect(feedback(2)).toContain('Nachhall ab 57 ms');
  expect(feedback(3)).toContain('nur um 15 dB');
  await press(3, 0);
  expect(feedback(3)).toContain('Richtig.');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Explicit preview plays the selected mode only and cancels pending or active samples after an audible edit or reset', async () => {
  await mount('en', true);
  await select(0, 'plate');
  expect(listen).not.toHaveBeenCalled();
  const play = async (index) =>
    act(async () =>
      container.querySelectorAll('.lesson-listen button')[index].click(),
    );
  await play(0);
  const dry = listen.mock.calls[0][0];
  expect(dry.total).toBe(0.072);
  expect(dry.sample.sampleRate).toBe(12000);
  expect(dry.sample.pcm[60]).toBeCloseTo(0, 7);
  expect(dry.sample.pcm[68]).toBeGreaterThan(0.1);
  await play(1);
  const wet = listen.mock.calls[1][0];
  expect(wet.total).toBeCloseTo(0.729);
  expect(wet.sample.pcm[608]).toBeCloseTo(
    dry.sample.pcm[608] + 0.48 * dry.sample.pcm[68],
    7,
  );
  await select(6, 20);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await play(1);
  expect(listen.mock.calls[2][0].total).toBeCloseTo(0.704);
  await select(1, 3);
  expect(stopSound).toHaveBeenCalledTimes(2);
  let resolve;
  listen.mockImplementationOnce(
    () =>
      new Promise((done) => {
        resolve = done;
      }),
  );
  await play(1);
  await reset();
  expect(stopSound).toHaveBeenCalledTimes(3);
  await act(() => resolve());
  await play(1);
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(4);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
