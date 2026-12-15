import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { MidiLab } from '../../components/midi-lab.tsx';
import { pureThird } from '../../lib/midi.ts';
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
      createElement(MidiLab, { lang, ...(sound ? { listen, stopSound } : {}) }),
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
const bytes = (i) => group(2).querySelectorAll('code')[i].textContent;
const select = async (i, v) =>
  act(() => {
    const el = controls()[i];
    el.value = String(v);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const press = async (i = 0) =>
  act(() => group(3).querySelectorAll('button')[i].click());

test('The silent monitor tracks time and velocity independently of channel or per-note pitch addressing', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(
    group(0).querySelectorAll('svg[aria-hidden="true"] rect'),
  ).toHaveLength(2);
  expect(feedback(0)).toContain('Tick 48–144 · 250–750 ms');
  expect(feedback(1)).toContain('Bend code 10240 → 50.006 cents');
  expect(bytes(2)).toBe('E1 00 50');
  expect(bytes(3)).toBe('91 49 60');
  await select(0, 100);
  await select(1, 96);
  await select(2, 48);
  await select(3, 48);
  expect(feedback(0)).toContain('96–144 · 600–900 ms');
  expect(bytes(3)).toBe('91 49 30');
  expect(group(2).querySelectorAll('ol li')[3].textContent).toContain(
    'Tick 96 · Channel 2 · Note On 73 · 48',
  );
  await select(4, 'mpe');
  expect(feedback(1)).toContain('Manager 1');
  expect(feedback(1)).toContain('69 → Channel 2 · 440 Hz');
  expect(bytes(2)).toBe('E2 55 40');
  expect(bytes(3)).toBe('92 49 30');
  await select(5, 3);
  expect(bytes(1)).toBe('92 45 60');
  expect(bytes(3)).toBe('91 49 30');
  await select(4, 'ump');
  expect(bytes(2)).toBe('40624900 A0000000');
  expect(group(2).textContent).toContain('Per-Note Pitch Bend 73');
  expect(group(2).textContent).toContain('600 ms · 440 Hz');
  expect(feedback(1)).toContain('69 → Channel 3 · 440 Hz');
  expect(feedback(1)).toContain('73 → Channel 3');
  expect(listen).not.toHaveBeenCalled();
});

test('The transfer challenge diagnoses each independent cause before accepting either valid solution', async () => {
  await mount();
  await press();
  expect(feedback(3)).toContain('bass would move');
  await select(4, 'mpe');
  expect(feedback(3)).toBe('');
  await select(7, 2);
  await select(8, 12);
  expect(feedback(1)).toContain('300.037 cents');
  expect(feedback(1)).toContain('Range mismatch');
  await press();
  expect(feedback(3)).toContain('Match the sender');
  await select(8, 2);
  await press();
  expect(feedback(3)).toContain('13.69 cents');
  await select(6, pureThird);
  await press();
  expect(feedback(3)).toContain('Beat two starts');
  await select(1, 96);
  await press();
  expect(feedback(3)).toContain('One eighth');
  await select(2, 48);
  await press();
  expect(feedback(3)).toContain('Ready.');
  await select(4, 'ump');
  await press();
  expect(feedback(3)).toContain('within one cent');
  expect(feedback(1)).toContain('550 Hz');
  await press(1);
  expect(feedback(3)).toBe('');
  expect(Array.from(controls(), (el) => el.value)).toEqual([
    '120',
    '48',
    '96',
    '96',
    'channel',
    '2',
    '50',
    '2',
    '2',
  ]);
});

test('Russian pitch names, decimal marks, hints and keyboard challenges fit a narrow reading column', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  expect(
    Array.from(group(0).querySelectorAll('i'), (el) => el.textContent),
  ).toEqual(['ля', 'до-диез']);
  expect(feedback(1)).toContain('50,006');
  const hint = group(1).querySelector('summary');
  hint.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(group(1).querySelector('details').open).toBe(true);
  const check = group(3).querySelector('button');
  check.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(feedback(3)).toContain('Бас сдвинется');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await select(4, 'ump');
  await mount('de');
  expect(group(0).textContent).toContain('cis″');
  expect(group(0).textContent).toContain('554,37 Hz');
  expect(group(1).textContent).toContain('2147483648');
  expect(group(2).textContent).toContain('40614900 A0000000');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Only a deliberate play command triggers bounded local PCM, with cancellation on drift, reset or mute', async () => {
  await mount('en', true);
  await select(0, 100);
  await select(4, 'ump');
  expect(listen).not.toHaveBeenCalled();
  const play = async () =>
    act(async () => group(2).querySelector('.lesson-listen button').click());
  await play();
  expect(listen.mock.calls[0][0]).toMatchObject({
    total: 1.2,
    gain: 0.4,
    frequencies: [],
  });
  expect(listen.mock.calls[0][0].sample.pcm).toHaveLength(14400);
  await select(6, pureThird);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await play();
  await press(1);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await play();
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(3);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
