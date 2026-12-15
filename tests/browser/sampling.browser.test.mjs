import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { SamplingLab } from '../../components/sampling-lab.tsx';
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
      createElement(SamplingLab, {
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
const controls = () => container.querySelectorAll('select');
const select = async (i, v) =>
  act(() => {
    const el = controls()[i];
    el.value = String(v);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const reset = async () =>
  act(() =>
    container
      .querySelector('.pitch-workshop > .workshop-actions button')
      .click(),
  );

test('Sample markers, quantizer output, analysis window and selected spectrogram column can be read silently', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(
    container.querySelectorAll('figure svg[aria-hidden="true"]'),
  ).toHaveLength(4);
  expect(feedback(0)).toContain('900 → 300 Hz');
  expect(feedback(0)).toContain('1 · 0 · -1 · 0 · 1');
  expect(group(0).querySelectorAll('circle')).toHaveLength(13);
  await select(1, 2400);
  expect(group(0).querySelectorAll('circle')).toHaveLength(25);
  expect(feedback(0)).toContain('900 → 900 Hz');
  expect(feedback(0)).toContain('curves coincide');
  await select(0, 1700);
  expect(feedback(0)).toContain('1700 → 700 Hz');
  expect(feedback(1)).toContain('3 / 16. Step 0.125');
  await select(2, 3);
  await select(3, 0.05);
  expect(feedback(1)).toContain('output is silent');
  expect(group(1).querySelectorAll('svg rect')).toHaveLength(81);
  await select(4, 1);
  expect(feedback(1)).toContain('3 / 8');
  expect(feedback(1)).toContain('repeatable noise');
  expect(feedback(2)).toContain('16.5');
  expect(feedback(2)).toContain('leakage');
  await select(7, 'hann');
  expect(feedback(2)).toContain('broaden the peak');
  await select(6, 256);
  expect(feedback(2)).toContain('4096 ÷ 256 = 16 Hz');
  expect(feedback(2)).toContain('Cycles · 33');
  expect(feedback(3)).toContain('93.75–156.25 ms');
  expect(feedback(3)).toContain('One frame spans');
  expect(controls()[8].options).toHaveLength(25);
  await select(8, 0);
  expect(feedback(3)).toContain('512 Hz · 1. 768 Hz · 0.');
  expect(feedback(3)).toContain('Before the change');
  await select(8, 24);
  expect(feedback(3)).toContain('512 Hz · 0. 768 Hz · 1.');
  expect(feedback(3)).toContain('After the change');
  await select(5, 512);
  await select(7, 'rectangular');
  expect(feedback(2)).toContain('Whole cycles fit');
  await select(6, 64);
  expect(feedback(3)).toContain('One frame spans');
  expect(controls()[8].options).toHaveLength(31);
  await reset();
  expect(Array.from(controls(), (el) => el.value)).toEqual([
    '900',
    '1200',
    '4',
    '0.14',
    '0',
    '528',
    '128',
    'rectangular',
    '14',
  ]);
  expect(listen).not.toHaveBeenCalled();
});

test('Keyboard and localised decimals survive changing language at 320 pixels', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  expect(feedback(0)).toContain('Граница Найквиста 600 Гц');
  expect(feedback(1)).toContain('Шаг 0,125');
  expect(feedback(2)).toContain('16,5');
  const hint = group(3).querySelector('summary');
  hint.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(group(3).querySelector('details').open).toBe(true);
  expect(group(3).textContent).toContain('15,625');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await select(8, 0);
  await mount('de');
  expect(feedback(1)).toContain('Stufe 0,125');
  expect(feedback(2)).toContain('Perioden · 16,5');
  expect(feedback(3)).toContain('Vor dem Wechsel');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Playback reconstructs the chosen frequency, omits silent quantizations and stops stale examples', async () => {
  await mount('en', true);
  expect(listen).not.toHaveBeenCalled();
  const play = async (i, j = 0) =>
    act(async () =>
      group(i).querySelectorAll('.lesson-listen button')[j].click(),
    );
  await play(0);
  await play(0, 1);
  const [high, low] = listen.mock.calls.map(([p]) => p.sample.pcm);
  expect(high[120]).toBeCloseTo(low[120], 6);
  expect(high[121]).not.toBeCloseTo(low[121], 4);
  await select(1, 2400);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await play(0, 1);
  expect(listen.mock.calls.at(-1)[0].sample.pcm).toEqual(high);
  await select(3, 0.05);
  expect(group(1).querySelector('.lesson-listen')).toBeNull();
  await select(4, 1);
  await play(1);
  expect(
    listen.mock.calls.at(-1)[0].sample.pcm.some((v) => Math.abs(v) === 0.125),
  ).toBe(true);
  await select(4, 0);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await play(2);
  expect(listen.mock.calls.at(-1)[0].sample.pcm[150]).toBeCloseTo(
    0.2 * Math.cos((2 * Math.PI * 528 * 150) / 12000),
    6,
  );
  await select(5, 640);
  expect(stopSound).toHaveBeenCalledTimes(3);
  await play(3);
  expect(listen.mock.calls.at(-1)[0].total).toBe(0.25);
  await reset();
  expect(stopSound).toHaveBeenCalledTimes(4);
  await mount('en', false);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
