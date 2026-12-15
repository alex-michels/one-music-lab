import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { CollectionsLab } from '../../components/collections-lab.tsx';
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
      createElement(CollectionsLab, {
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
const controls = (g) => group(g).querySelectorAll('select');
const keys = () => group(0).querySelectorAll('button[aria-pressed]');
const rows = () => container.querySelectorAll('ol li');
const select = async (g, i, value) =>
  act(() => {
    const input = controls(g)[i];
    input.value = String(value);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
const action = async (g, i = 0) =>
  act(() => group(g).querySelectorAll('.workshop-actions button')[i].click());
const toggle = async (i) => act(() => keys()[i].click());
const play = async (i = 0) =>
  act(async () =>
    container.querySelectorAll('.lesson-listen button')[i].click(),
  );

test('A silent builder identifies missing and extra degrees, changing tonic preserves the steps, and the full chromatic includes the closing semitone', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(keys()).toHaveLength(12);
  expect(keys()[0].disabled).toBe(true);
  expect(rows()[0].textContent).toContain('C4 · D4 · E4 · G4 · A4 · C5');
  await action(0, 1);
  expect(keys()[4].getAttribute('aria-pressed')).toBe('false');
  await action(0);
  expect(feedback(0)).toContain('Add position 2');
  await toggle(1);
  await action(0);
  expect(feedback(0)).toContain('Remove position 1');
  await toggle(1);
  expect(feedback(0)).toBe('');
  for (const n of [7, 9, 2, 4]) await toggle(n);
  await action(0);
  expect(feedback(0)).toContain('Every step matches');
  await select(0, 0, 62);
  expect(feedback(0)).toBe('');
  expect(rows()[0].textContent).toContain('D4 · E4 · F♯4 · A4 · B4 · D5');
  await select(0, 2, 3);
  expect(group(0).querySelectorAll('[aria-pressed="true"]')).toHaveLength(1);
  await action(0, 2);
  expect(group(0).querySelectorAll('[aria-pressed="true"]')).toHaveLength(12);
  expect(rows()[0].textContent.split(' · ')).toHaveLength(14);
  expect(feedback(1)).toContain('sets coincide');
  expect(listen).not.toHaveBeenCalled();
});

test('The clock reports mirror symmetry even when the phrase changes. Two short cycles wrap before an octave', async () => {
  await mount();
  expect(feedback(1)).toContain('Removed · 0 · 7');
  expect(feedback(1)).toContain('Added · 6 · 11');
  expect(
    group(1).querySelectorAll('svg[aria-hidden="true"] rect'),
  ).toHaveLength(5);
  expect(group(1).querySelector('details').textContent).toContain(
    'excluding 0 · none',
  );
  await select(1, 0, 'mirror');
  await select(1, 1, 4);
  expect(group(1).querySelectorAll('svg line')).toHaveLength(1);
  expect(feedback(1)).toContain('sets coincide');
  await select(2, 1, 4);
  await select(2, 2, 7);
  await select(2, 3, 2);
  expect(rows()[2].textContent).toContain('C4 · E4 · G4 · D4 · C4');
  expect(rows()[3].textContent).toContain('E4 · C4 · A4 · D4 · E4');
  await select(0, 1, 6);
  expect(keys()).toHaveLength(6);
  expect(controls(2)[2].value).toBe('0');
  await action(0, 2);
  expect(rows()[0].textContent).toContain('C4 · C♯4 · E♭4 · E4 · F♯4');
  await select(1, 1, 3);
  expect(feedback(1)).toContain('sets coincide');
  await select(0, 1, 8);
  await action(0, 2);
  expect(rows()[0].textContent).toContain('C4 · C♯4 · E4 · F4 · A♭4');
  await select(1, 1, 4);
  expect(feedback(1)).toContain('sets coincide');
  await action(2, 1);
  expect(controls(0)[1].value).toBe('12');
  expect(controls(1)[0].value).toBe('shift');
  expect(controls(1)[1].value).toBe('2');
});

test('The phrase exercise checks membership, variety, the requested move and the ending independently', async () => {
  await mount();
  await action(2);
  expect(feedback(2)).toContain('three different positions');
  await select(2, 2, 5);
  expect(feedback(2)).toBe('');
  await action(2);
  expect(feedback(2)).toContain('Note 3 uses position 5');
  await select(2, 1, 2);
  await select(2, 2, 4);
  await select(2, 4, 2);
  await action(2);
  expect(feedback(2)).toContain('fifth attack');
  await select(2, 4, 0);
  await action(2);
  expect(feedback(2)).toContain('3 semitones');
  await select(2, 3, 7);
  await action(2);
  expect(feedback(2)).toContain('Notes 3 and 4');
  expect(group(2).textContent).toContain('2 · 2 · 3 · -7');
  await toggle(9);
  expect(feedback(2)).toBe('');
  await action(2);
  expect(feedback(2)).toContain('Add position 9');
  await select(0, 2, 2);
  await action(0, 2);
  await select(2, 1, 6);
  await select(2, 2, 8);
  await action(2);
  expect(feedback(2)).toContain('phrase fits');
});

test('Native keyboard controls, readable equivalents and local pitch names work at 320 pixels', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  expect(keys()[10].querySelector('i').textContent).toBe('си-бемоль');
  expect(rows()[0].querySelector('i').textContent).toBe('до');
  const hint = group(1).querySelector('summary');
  hint.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(group(1).querySelector('details').open).toBe(true);
  expect(group(1).textContent).toContain('отражений · 4');
  const note = keys()[4];
  note.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(note.getAttribute('aria-pressed')).toBe('false');
  await select(0, 2, 3);
  await action(0, 2);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await mount('de');
  expect(keys()[11].textContent).toContain('h′');
  expect(keys()[10].textContent).toContain('b′');
  expect(group(1).textContent).toContain('Mengen stimmen überein');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('A gesture plays the selected cycle or phrase and edits, reset and mute cancel the previous playback', async () => {
  await mount('en', true);
  await select(0, 0, 69);
  expect(listen).not.toHaveBeenCalled();
  await play();
  const first = listen.mock.calls[0][0];
  expect(first.frequencies[0]).toBe(440);
  expect(first.frequencies.at(-1)).toBe(880);
  expect(first.total).toBeCloseTo(2.21, 9);
  await select(1, 0, 'mirror');
  expect(stopSound).toHaveBeenCalledTimes(1);
  await select(1, 1, 4);
  await play(3);
  expect(listen.mock.calls[1][0].frequencies[0]).toBeCloseTo(554.365, 2);
  await select(2, 0, 4);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await play(2);
  expect(listen.mock.calls[2][0].frequencies.at(-1)).toBe(440);
  await toggle(1);
  expect(stopSound).toHaveBeenCalledTimes(3);
  await play(1);
  await action(2, 1);
  expect(stopSound).toHaveBeenCalledTimes(4);
  await play(0);
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(5);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
