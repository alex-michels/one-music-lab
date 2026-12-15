import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { PracticeLab } from '../../components/practice-lab.tsx';
import {
  diaryKey,
  decodeDiary,
  encodeDiary,
  maxEntries,
} from '../../lib/practice-plan.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(PracticeLab, { lang, ...props })));
}
async function leave() {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
}
afterEach(async () => {
  vi.restoreAllMocks();
  await leave();
  localStorage.removeItem(diaryKey);
});
const find = (s) => container.querySelector(s);
const button = (text) =>
  [...container.querySelectorAll('button')].find((el) =>
    el.textContent.includes(text),
  );
const press = async (el) => act(() => page.elementLocator(el).click());
const click = (text) => press(button(text));
const main = () => press(find('.primary-button'));
const input = async (i, text) =>
  act(() =>
    page.elementLocator(container.querySelectorAll('textarea')[i]).fill(text),
  );
const choose = async (option) =>
  act(() => page.elementLocator(find('select')).selectOptions(option));
const record = {
  finished: 1700000000000,
  goal: 'Focus on notes 2–3',
  cue: 'After breakfast',
  order: 'blocked',
  answers: ['↑↑↓', '↑↑↓', '↑↓↓', '↑↓↓'],
  followUp: null,
};

async function plan() {
  expect(find('.primary-button').disabled).toBe(true);
  await input(0, 'Check the middle pair');
  await input(1, '   ');
  expect(find('.primary-button').disabled).toBe(true);
  await input(1, 'After breakfast');
  await main();
  expect(document.activeElement).toBe(find('legend span'));
}
async function draw(s) {
  for (const d of s) await click(d);
  expect(button('↑').disabled).toBe(true);
  await main();
}
async function round(ids) {
  for (const id of ids) {
    expect(find('figcaption').textContent.startsWith(id)).toBe(true);
    await main();
    expect(find('svg')).toBeNull();
    await draw(id === 'A' ? '↑↑↓' : '↑↓↓');
    expect(find('output').textContent).toContain('3 / 3');
    await main();
  }
}

test('A silent round requires a plan. The learner can revise before grading, compare orders and choose storage independently of export', async () => {
  await page.viewport(320, 800);
  await render();
  expect(find('.lesson-listen')).toBeNull();
  await click('Open saved diary');
  expect(find('output').textContent).toContain('No saved diary');
  await plan();
  expect(find('svg circle:nth-child(4)').getAttribute('cy')).toBe('14');
  expect(find('figcaption').textContent).toContain('Up · Up · Down');
  expect(find('figcaption').textContent).toContain('C4 – D4 – E4 – D4');
  find('.primary-button').focus();
  await act(() => userEvent.keyboard('{Enter}'));
  expect(find('.primary-button').disabled).toBe(true);
  await click('↓');
  await click('Undo');
  expect(find('[aria-live]').textContent).toContain('0 / 3');
  await draw('↑↓↓');
  expect(find('output').textContent).toContain('2 / 3');
  expect(find('output').textContent).toContain('2–3 · Up');
  await main();
  await round('ABB');
  expect(document.activeElement).toBe(find('h2'));
  expect(find('article h3').textContent).toContain('Blocked · 3/4');
  expect(localStorage.getItem(diaryKey)).toBeNull();
  await choose('interleaved');
  await main();
  await round('ABAB');
  expect(container.textContent).toContain('Interleaved · 4/4');
  const link = find('a[download]');
  expect(link.download).toBe('practice-plan.json');
  const copy = decodeURIComponent(link.href.split(',')[1]);
  expect(decodeDiary(copy).map((r) => r.answers)).toEqual([
    ['↑↓↓', '↑↑↓', '↑↓↓', '↑↓↓'],
    ['↑↑↓', '↑↓↓', '↑↑↓', '↑↓↓'],
  ]);
  expect(localStorage.getItem(diaryKey)).toBeNull();
  const before = localStorage.getItem('oml-profile');
  await click('Save on this device');
  expect(localStorage.getItem(diaryKey)).toBe(copy);
  await leave();
  await render();
  expect(find('article')).toBeNull();
  await click('Open saved diary');
  expect(container.querySelectorAll('article')).toHaveLength(2);
  await click('Check after the break');
  expect(find('figcaption')).toBeNull();
  expect(find('details')).toBeNull();
  await draw('↑↑↓');
  await main();
  expect(find('figcaption').textContent).toContain('X · E4 – D4 – C4 – D4');
  await main();
  await draw('↓↓↓');
  await main();
  expect(document.activeElement).toBe(find('legend span'));
  expect(container.textContent).toContain(
    'Recall A · 3/3 · Transfer to X · 2/3',
  );
  expect(find('.primary-button').disabled).toBe(true);
  await input(0, 'Review the last pair on a fresh line.');
  await main();
  expect(localStorage.getItem(diaryKey)).toBe(copy);
  await click('Save on this device');
  const [first, second] = decodeDiary(localStorage.getItem(diaryKey));
  expect(first.followUp).toMatchObject({
    recall: '↑↑↓',
    transfer: '↓↓↓',
    reflection: 'Review the last pair on a fresh line.',
  });
  expect(second.followUp).toBeNull();
  for (const lang of ['ru', 'de', 'en']) {
    await render(lang);
    expect(find('article').textContent).toContain('Review the last pair');
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(321);
  }
  await click('Clear diary');
  await click('Cancel');
  expect(localStorage.getItem(diaryKey)).not.toBeNull();
  await click('Clear diary');
  await click('Delete all');
  expect(localStorage.getItem(diaryKey)).toBeNull();
  expect(localStorage.getItem('oml-profile')).toBe(before);
  expect(find('article')).toBeNull();
});

test('Model is only played on a gesture, hiding it stops the player. Interrupted work never becomes a recorded attempt', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('ru', props);
  await plan();
  expect(find('figcaption i').textContent).toBe('до');
  expect(props.listen).not.toHaveBeenCalled();
  await press(find('.listen-button'));
  expect(props.listen.mock.calls[0][0].frequencies[1]).toBeCloseTo(293.665, 2);
  await main();
  expect(props.stopSound).toHaveBeenCalledOnce();
  expect(find('.listen-button')).toBeNull();
  await click('Вверх');
  await render('de', props);
  expect(find('[aria-live]').textContent).toContain('Aufwärts');
  await click('verwerfen');
  expect(find('article')).toBeNull();
  expect(find('textarea').value).toBe('Check the middle pair');
});

test('A saved copy, even an unsupported one, survives failed opens and conflicting writes', async () => {
  localStorage.setItem(diaryKey, '{"version":99}');
  await render();
  await click('Open saved diary');
  expect(find('output').textContent).toContain('unreadable');
  expect(localStorage.getItem(diaryKey)).toBe('{"version":99}');
  localStorage.setItem(diaryKey, encodeDiary([record]));
  await click('Open saved diary');
  const newer = encodeDiary([record, record]);
  localStorage.setItem(diaryKey, newer);
  await click('Save on this device');
  expect(find('output').textContent).toContain('Nothing was overwritten');
  expect(localStorage.getItem(diaryKey)).toBe(newer);
  await leave();
  const full = encodeDiary(Array(maxEntries).fill(record));
  localStorage.setItem(diaryKey, full);
  await render();
  await click('Open saved diary');
  expect(container.textContent).toContain('Diary full');
  expect(button('Start round')).toBeUndefined();
  expect(find('a[download]')).not.toBeNull();
});

test('Denied writes or erasure keep the diary available for local export and explicitly signal failure', async () => {
  const original = encodeDiary([record]);
  localStorage.setItem(diaryKey, original);
  await render();
  await click('Open saved diary');
  const blocked = () => {
    throw new DOMException('Denied', 'SecurityError');
  };
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(blocked);
  await click('Save on this device');
  expect(find('output').textContent).toContain('Storage unavailable');
  await click('Clear diary');
  await click('Delete all');
  expect(find('output').textContent).toContain('No device data changed');
  expect(localStorage.getItem(diaryKey)).toBe(original);
  expect(find('a[download]')).not.toBeNull();
});
