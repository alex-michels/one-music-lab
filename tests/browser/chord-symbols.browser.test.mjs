import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { ChordSymbolsLab } from '../../components/chord-symbols-lab.tsx';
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
      createElement(ChordSymbolsLab, {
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
const select = async (g, i, value) =>
  act(() => {
    const input = controls(g)[i];
    input.value = String(value);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
const action = async (g, i = 0) =>
  act(() => group(g).querySelectorAll('.workshop-actions button')[i].click());
const context = () =>
  Array.from(group(1).querySelectorAll('ol li'), (li) => li.textContent);
const play = async (i = 0) =>
  act(async () =>
    container.querySelectorAll('.lesson-listen button')[i].click(),
  );
async function enter(answers) {
  for (const [index, answer] of answers.entries())
    await select(1, index + 2, answer);
  await action(1);
}

test('A silent reader can construct quartal, quintal, mixed and secundal structures and detect octave repetitions', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(feedback(0)).toContain('D3 · G3 · C4');
  expect(feedback(0)).toContain('5 + 5');
  await action(0, 1);
  expect(feedback(0)).toContain('C3 · G3 · D4');
  expect(feedback(0)).toContain('7 + 7');
  await action(0, 2);
  expect(
    group(0).querySelectorAll('svg[aria-hidden="true"] circle'),
  ).toHaveLength(4);
  expect(feedback(0)).toContain('Seconds');
  expect(feedback(0)).toContain('2 + 2 + 1');
  await action(0, 3);
  expect(feedback(0)).toContain('Mixed spacing');
  expect(feedback(0)).toContain('5 + 4 + 1');
  await select(0, 3, 0);
  expect(feedback(0)).toContain('D3 · G3 · B3');
  await select(0, 0, 48);
  await select(0, 2, 4);
  expect(feedback(0)).toContain('augmented fourth');
  await select(0, 2, 5);
  expect(feedback(0)).toContain('repeats in a different octave');
  await select(0, 3, 2);
  expect(feedback(0)).toContain('C3 · F3 · C4 · D4');
  expect(listen).not.toHaveBeenCalled();
});

test('Moving C/E across three keys keeps the bass but changes the degree and function. Wrong or empty readings guide a retry', async () => {
  await mount();
  const target = context()[1];
  expect(target).toContain('E3 · G3 · C4 · E4');
  await action(1);
  expect(feedback(1)).toContain('Find the chord root');
  await enter(['C', 'I⁶', 'T₃', '6']);
  expect(feedback(1)).toContain('E is its lowest member');
  await select(1, 2, 'C/E');
  expect(feedback(1)).toBe('');
  await action(1);
  expect(feedback(1)).toContain('All four readings fit');
  await select(1, 0, 1);
  expect(controls(1)[2].value).toBe('');
  expect(context()[1]).toBe(target);
  await enter(['C/E', 'I⁶', 'T₃', '6']);
  expect(feedback(1)).toContain('Roman numeral');
  expect(feedback(1)).toContain('degree four');
  await select(1, 3, 'IV⁶');
  await action(1);
  expect(feedback(1)).toContain('Functional symbol');
  await select(1, 4, 'S₃');
  await action(1);
  expect(feedback(1)).toContain('All four readings fit');
  await select(1, 0, 2);
  expect(context()[1]).toBe(target);
  await enter(['C/E', 'V⁶', 'D₃', '3']);
  expect(feedback(1)).toContain('octave reduction');
  await select(1, 5, 6);
  await action(1);
  expect(feedback(1)).toContain('All four readings fit');
  await select(1, 1, 'b');
  expect(feedback(1)).toBe('');
  expect(context()[1]).toContain('E3 · C4 · E4 · G4');
  await enter(['C/E', 'V⁶', 'D₃', '6']);
  expect(feedback(1)).toContain('All four readings fit');
});

test('C7 above the same C bass needs a different figure and different brackets in the two given contexts', async () => {
  await mount();
  await select(1, 0, 3);
  expect(context()[0]).toContain('C3 · G3 · B♭3 · E4');
  await enter(['C7', 'V⁷/IV', '(D⁷)', '7']);
  expect(feedback(1)).toContain('explicit flat');
  await select(1, 5, '♭7');
  await action(1);
  expect(feedback(1)).toContain('All four readings fit');
  expect(feedback(1)).toContain('(D⁷) S');
  await select(1, 0, 4);
  expect(context()[1]).toContain('C3 · G3 · B♭3 · E4');
  await enter(['C7', 'V⁷', 'D⁷', '7']);
  expect(feedback(1)).toContain('All four readings fit');
  expect(feedback(1)).toContain('D⁷ T');
  await action(1, 1);
  expect(controls(1)[0].value).toBe('0');
  expect(feedback(1)).toBe('');
});

test('Native keyboard reading rules and silent equivalents fit a narrow column in Russian and German', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  await select(1, 0, 3);
  const details = group(1).querySelectorAll('details')[1];
  details.querySelector('summary').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(details.open).toBe(true);
  expect(
    Array.from(details.querySelectorAll('dd strong'), (el) => el.textContent),
  ).toEqual(['C7', 'V⁷/IV', '(D⁷)', 'до малой октавы · ♭7']);
  expect(group(1).querySelector('ol i').textContent).toBe('до');
  expect(context()[0]).toContain('си-бемоль малой октавы');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await mount('de');
  expect(context()[0]).toContain('c · g · b · e′');
  expect(context()[2]).toContain('G7 · G · f · h · d′');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Sound is opt-in. Keyboard changes cancel a held stack or a four-voice progression, including edits and mute', async () => {
  await mount('en', true);
  await select(1, 0, 1);
  expect(listen).not.toHaveBeenCalled();
  await play();
  expect(listen.mock.calls[0][0].spacing).toBe(0);
  await action(0, 1);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await play(1);
  expect(listen.mock.calls[1][0].spacing).toBeGreaterThan(0);
  await select(0, 2, 4);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await play(2);
  expect(listen.mock.calls[2][0].frequencies).toHaveLength(4);
  await select(1, 1, 'b');
  expect(stopSound).toHaveBeenCalledTimes(3);
  await play(3);
  const plan = listen.mock.calls[3][0];
  expect(plan.voicesPerChord).toBe(4);
  expect(plan.total).toBeCloseTo(4.1);
  expect(plan.frequencies[7]).toBeCloseTo(391.995, 3);
  await action(1, 1);
  expect(stopSound).toHaveBeenCalledTimes(4);
  await play(3);
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(5);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
