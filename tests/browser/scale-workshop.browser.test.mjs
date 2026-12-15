import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { ScaleWorkshop } from '../../components/scale-workshop.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const listen = vi.fn(async () => {});
const stopSound = vi.fn();
const mount = async (lang = 'en', audio = false) => {
  container ??= document.body.appendChild(document.createElement('main'));
  container.className = 'lesson-article';
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(ScaleWorkshop, {
        lang,
        ...(audio ? { listen, stopSound } : {}),
      }),
    ),
  );
};
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.clearAllMocks();
});
const fields = () => Array.from(container.querySelectorAll('fieldset'));
const chart = () => fields()[0].querySelector('output').textContent;
const circle = () => fields()[1].querySelector('output').textContent;
const question = () => fields()[2].querySelector('p[tabindex]');
const answer = () => fields()[2].querySelectorAll('p[tabindex]')[1];
const choose = async (field, i) => {
  await act(() =>
    fields()[field].querySelectorAll('.workshop-actions button')[i].click(),
  );
};
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const select = async (i, value) => {
  await act(async () => {
    const input = container.querySelectorAll('select')[i];
    input.value = String(value);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
};

test('The fifth controls keep the signature for relative keys and preserve the tonic when the mode changes', async () => {
  await mount();
  expect(circle()).toContain('C major · A minor');
  await choose(1, 1);
  expect(circle()).toContain('G major · E minor · 1 · F♯');
  await choose(1, 0);
  await choose(1, 2);
  expect(chart()).toContain('A · B · C · D · E · F · G · A');
  await select(1, 'harmonic');
  expect(chart()).toContain('A · B · C · D · E · F · G♯ · A');
  expect(chart()).toContain('7 · G♯');
  await select(1, 'melodic');
  expect(chart()).toContain('6, 7 · F♯ · G♯');
  await select(2, 'down');
  expect(chart()).toContain('A · G · F · E · D · C · B · A');
  expect(chart()).toContain('Natural minor pitches');
  expect(fields()[0].querySelector('figcaption').textContent).toContain(
    '2 – 2 – 1 – 2 – 2 – 1 – 2',
  );
  await choose(1, 2);
  expect(chart()).toContain('C major');
  await select(0, -7);
  expect(chart()).toContain('C♭ major');
  await select(1, 'natural');
  expect(chart()).toContain('B minor');
  await click('Reset scale');
  expect(chart()).toContain('C major');
  expect(container.querySelectorAll('select')[2].value).toBe('up');
});

test('Keyboard selection and the silent written path fit narrow screens in all three languages', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(fields()[2].querySelector('details').open).toBe(true);
  await select(1, 'harmonic');
  await select(0, 7);
  const target = fields()[0].querySelectorAll('.workshop-actions button')[6];
  target.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(target.getAttribute('aria-pressed')).toBe('true');
  expect(target.querySelector('i').textContent).toBe('соль-дубль-диез');
  const degree = fields()[0].querySelectorAll('output')[1];
  expect(degree.textContent).toContain('11 · ля-диез · соль-дубль-диез');
  await select(3, 'degree');
  await choose(2, 1);
  expect(answer().textContent).toContain('Ваш выбор');
  expect(answer().textContent).toContain('Ответ');
  expect(answer().querySelector('i')).toBeTruthy();
  for (const lang of ['ru', 'de', 'en']) {
    await mount(lang);
    expect(container.textContent).not.toMatch(/undefined|NaN|\[\[/);
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(
      2,
    );
    expect(container.scrollWidth).toBeLessThanOrEqual(
      container.clientWidth + 1,
    );
  }
  await mount('de');
  expect(chart()).toContain('ais-Moll');
  expect(chart()).toContain('Gisis');
  expect(answer().textContent).toContain('Lösung');
});

test('A mistaken signature gets two hints and a specific correction. Each task can be retried without stale feedback', async () => {
  await mount();
  expect(question().textContent).toContain('D major');
  await click('Hint · 0/2');
  await click('Hint · 1/2');
  expect(fields()[2].querySelector('output').textContent).toContain(
    '2 – 2 – 1 – 2 – 2 – 2 – 1',
  );
  await choose(2, 1);
  expect(document.activeElement).toBe(answer());
  expect(answer().textContent).toContain('A major');
  expect(answer().textContent).toContain('Answer · F♯ · C♯');
  await act(async () => userEvent.tab());
  expect(document.activeElement.textContent).toContain('Next example');
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(document.activeElement).toBe(question());
  expect(question().textContent).toContain('G minor');
  expect(fields()[2].querySelector('output').textContent).toBe('');
  expect(answer().textContent).toBe('');
  await choose(2, 1);
  expect(answer().textContent).toContain('Correct.');
  await select(3, 'fifth');
  expect(question().textContent).toContain('perfect fifth');
  await choose(2, 0);
  expect(answer().textContent).toContain('Answer · A major');
  await select(3, 'degree');
  expect(question().textContent).toContain('Ascending');
  await click('Next example');
  await click('Next example');
  expect(question().textContent).toContain('Descending');
  await click('Hint · 0/2');
  await click('Hint · 1/2');
  expect(fields()[2].querySelector('output').textContent).toContain(
    'semitones 2',
  );
  await select(3, 'form');
  expect(question().textContent).toContain('5–8');
  await choose(2, 2);
  expect(answer().textContent).toContain('Melodic minor');
  expect(answer().textContent).toContain('Natural minor');
});

test('Changing the example cancels the previous gesture, the singer supplies the tonic, and failed audio leaves a written route', async () => {
  await mount('en', true);
  expect(listen).not.toHaveBeenCalled();
  await click('Scale');
  expect(listen.mock.calls[0][0].frequencies).toHaveLength(8);
  expect(listen.mock.calls[0][0].frequencies[5]).toBeCloseTo(440);
  await select(0, 1);
  expect(stopSound).toHaveBeenCalledOnce();
  await choose(0, 4);
  await click('Tonic and selected degree');
  const pair = listen.mock.calls.at(-1)[0].frequencies;
  expect(12 * Math.log2(pair[1] / pair[0])).toBeCloseTo(7);
  await click('Sing the last note yourself');
  expect(listen.mock.calls.at(-1)[0].frequencies).toHaveLength(5);
  await click('Check the ending');
  const full = listen.mock.calls.at(-1)[0].frequencies;
  expect(full[0]).toBe(full[5]);
  await select(3, 'tonic');
  expect(fields()[2].querySelector('details').open).toBe(false);
  await click('Hear the cue');
  const missing = listen.mock.calls.at(-1)[0].frequencies;
  expect(missing).toHaveLength(6);
  await choose(2, 0);
  expect(answer().textContent).toContain('Correct.');
  await click('Check by ear');
  const complete = listen.mock.calls.at(-1)[0].frequencies;
  expect(complete.slice(0, -1)).toEqual(missing);
  expect(12 * Math.log2(complete.at(-1) / complete.at(-2))).toBeCloseTo(1);
  await click('Next example');
  expect(fields()[2].querySelector('button[aria-pressed="true"]')).toBeNull();
  listen.mockRejectedValueOnce(new Error('Audio unavailable'));
  await click('Hear the cue');
  expect(fields()[2].textContent).toContain('could not start');
  await act(() => fields()[2].querySelector('summary').click());
  expect(fields()[2].querySelector('details').open).toBe(true);
  expect(fields()[2].querySelector('details').textContent).toContain(
    'B♭ · D · C · B♭ · A · F♯',
  );
});
