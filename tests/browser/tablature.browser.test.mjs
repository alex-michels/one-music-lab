import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { TablatureLab } from '../../components/tablature-lab.tsx';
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
      createElement(TablatureLab, {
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
const caption = () => group(0).querySelector('figcaption').textContent;
const result = () => group(1).querySelector('output').textContent;
const controls = (g) => group(g).querySelectorAll('select');
const select = async (g, i, value) =>
  act(() => {
    const input = controls(g)[i];
    input.value = String(value);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
const check = async (i = 0) =>
  act(() => group(1).querySelectorAll('.workshop-actions button')[i].click());
async function enter(notes, fact) {
  for (const [index, n] of notes.entries()) await select(1, index, n);
  await select(1, 4, fact);
}
const play = async (i = 0) =>
  act(async () =>
    group(1).querySelectorAll('.lesson-listen button')[i].click(),
  );

test('A silent player receives a beat-specific correction and can distinguish frets from pitch letters', async () => {
  await mount();
  expect(container.querySelector('.lesson-listen')).toBeNull();
  expect(
    group(0).querySelectorAll('svg[aria-hidden="true"] line'),
  ).toHaveLength(6);
  expect(caption()).toContain('3 · 5 · 7 · 5');
  await check();
  expect(result()).toContain('Beat 1 · Choose');
  await enter([67, 71, 71, 69], 'fret');
  await check();
  expect(result()).toContain('Beat 2 · Read');
  expect(result()).toContain('One fret adds');
  await select(1, 1, 69);
  expect(result()).toBe('');
  await select(1, 4, 'technique');
  await check();
  expect(result()).toContain('four notes match');
  await select(1, 4, 'fret');
  await check();
  expect(result()).toContain('Both parts match');
  expect(result()).toContain('G4 – A4 – B4 – A4');
  await select(0, 0, 'lute');
  expect(caption()).toContain('a · c · e · c');
  expect(result()).toBe('');
  expect(controls(1)[1].value).toBe('0');
  await select(0, 1, 2);
  expect(caption()).toContain('c · e · a · c');
  await select(0, 0, 'organ');
  expect(group(0).querySelectorAll('line')).toHaveLength(4);
  expect(group(0).textContent).toContain('horizontal stroke');
  expect(caption()).toContain('a · h · g · a');
  await enter([69, 71, 67, 69], 'pitch');
  await check();
  expect(result()).toContain('Both parts match');
  expect(listen).not.toHaveBeenCalled();
});

test('Changing the jianpu key changes the notes, keeps symbols, clears a solved reading and updates accessible hints', async () => {
  await mount('ru');
  await select(0, 0, 'jianpu');
  expect(caption()).toContain('1 · 2 · 3 · 2');
  await enter([67, 69, 71, 69], 'degree');
  await check();
  expect(result()).toContain('Обе части верны');
  expect(
    Array.from(group(1).querySelectorAll('output i'), (n) => n.textContent),
  ).toEqual(['соль', 'ля', 'си', 'ля']);
  const old = caption();
  await select(0, 2, 'C');
  expect(caption()).toBe(old);
  expect(result()).toBe('');
  expect(group(1).querySelector('details').textContent).toContain('При 1 = C');
  expect(controls(1)[0].options[1].text).toBe('до первой октавы');
  await enter([60, 62, 64, 62], 'degree');
  await check();
  expect(result()).toContain('до первой октавы');
  await mount('de');
  expect(result()).toContain('c′ – d′ – e′ – d′');
  await check(1);
  expect(caption()).toContain('Gitarren-TAB');
  await select(0, 0, 'jianpu');
  expect(controls(0)[2].value).toBe('G');
});

test('A graphic bar is editable by keyboard at a narrow width, with two visual interpretations and a handover rubric', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  await select(0, 0, 'drawing');
  const dots = () =>
    Array.from(group(0).querySelectorAll('circle'), (dot) =>
      dot.getAttribute('cy'),
    );
  expect(dots()).toEqual(['92', '56', '20', '56']);
  await enter([67, 69, 71, 69], 'height');
  await check();
  expect(result()).toContain('Обе части верны');
  await select(0, 2, 2);
  expect(result()).toBe('');
  expect(dots()).toEqual(['20', '56', '20', '56']);
  expect(caption()).toContain('Высоко · Середина · Высоко · Середина');
  const details = group(1).querySelectorAll('details')[1];
  details.querySelector('summary').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(details.open).toBe(true);
  expect(details.querySelectorAll('p')[0].textContent).toContain(
    'си первой октавы',
  );
  expect(details.querySelectorAll('p')[1].textContent).toContain(
    'ре второй октавы',
  );
  const rubric = group(2).querySelector('summary');
  rubric.focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(group(2).querySelectorAll('ol li')).toHaveLength(3);
  expect(group(2).textContent).toContain('7 3 7 3');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await select(0, 0, 'guitar');
  expect(caption()).toContain('7 · 5 · 7 · 5');
  await select(0, 0, 'jianpu');
  expect(caption()).toContain('3 · 2 · 3 · 2');
  await act(() => group(0).querySelector('button').click());
  expect(caption()).toContain('1 · 2 · 3 · 2');
  await select(0, 0, 'drawing');
  expect(dots()).toEqual(['92', '56', '20', '56']);
  await mount('de');
  expect(caption()).toContain('Tief · Mitte · Hoch · Mitte');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Only explicit gestures play a reading, an attempted sequence or another interpretation. Edits stop stale audio', async () => {
  await mount('en', true);
  await select(0, 0, 'drawing');
  await enter([69, 69, 69, 69], 'height');
  expect(listen).not.toHaveBeenCalled();
  await play();
  const first = listen.mock.calls[0][0];
  expect(first.total).toBeCloseTo(2.96, 9);
  expect(first.frequencies[0]).toBeCloseTo(392, 2);
  await select(1, 0, 71);
  expect(stopSound).toHaveBeenCalledTimes(1);
  await play(1);
  expect(listen.mock.calls[1][0].frequencies[0]).toBeCloseTo(493.88, 2);
  await select(0, 2, 2);
  expect(stopSound).toHaveBeenCalledTimes(2);
  await play(1);
  expect(listen.mock.calls[2][0].frequencies[0]).toBeCloseTo(587.33, 2);
  await check(1);
  expect(stopSound).toHaveBeenCalledTimes(3);
  await play();
  await mount('en', false);
  expect(stopSound).toHaveBeenCalledTimes(4);
  expect(container.querySelector('.lesson-listen')).toBeNull();
});
