import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { CyclesLab } from '../../components/cycles-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(CyclesLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  vi.useRealTimers();
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const all = (s) => [...container.querySelectorAll(s)];
const select = (i, n) =>
  act(async () => {
    const el = all('select')[i];
    el.value = String(n);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const slot = (n) => all('fieldset button[aria-label]')[n - 1];
const action = (row, i) =>
  all('.workshop-actions')[row].querySelectorAll('button')[i];
const click = (el) =>
  act(async () => {
    el.click();
  });
const status = () => find('output').textContent;
const score = () => find('.workshop-score').textContent;
const pressed = () =>
  all('fieldset button[aria-label][aria-pressed="true"]').map((b) =>
    Number.parseInt(b.textContent, 10),
  );
const tick = (ms) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
const clock = () =>
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
test('Keyboard auto-repeat cannot mark successive notes. Stopping a silent round preserves the last manual answer.', async () => {
  await render();
  clock();
  await click(slot(3));
  const hold = action(2, 0);
  for (const repeat of [false, true]) {
    const key = new KeyboardEvent('keydown', {
      key: ' ',
      code: 'Space',
      repeat,
      bubbles: true,
      cancelable: true,
    });
    hold.dispatchEvent(key);
    expect(key.defaultPrevented).toBe(repeat);
  }
  await click(hold);
  await tick(2100);
  await click(hold);
  await click(action(2, 1));
  await tick(4200);
  expect(pressed()).toEqual([3]);
  expect(status()).toBe('');
  expect(hold.textContent).toBe('Hold one layer');
});
test('A rejected audio request after cancellation does not mark the replacement session as failed.', async () => {
  let rejectOld;
  const listen = vi
    .fn()
    .mockImplementationOnce(
      () =>
        new Promise((_, reject) => {
          rejectOld = reject;
        }),
    )
    .mockResolvedValue();
  await render('en', { listen, stopSound: vi.fn() });
  clock();
  await click(action(2, 0));
  await click(action(2, 1));
  await click(action(2, 0));
  await act(async () => {
    rejectOld(new Error('Interrupted'));
  });
  expect(container.textContent).not.toContain('Sound could not start');
  await tick(2100);
  expect(container.textContent).toContain('Now tap your layer');
  await tick(2100);
  expect(status()).toContain('Missing mark');
});
test('Silently build long-last and long-first groupings. Feedback locates the first disagreement, and the hint and answer remain optional.', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(container.textContent).toContain('Тихий режим');
  expect(score()).toContain('Скрыто');
  expect(slot(7).getAttribute('aria-label')).toBe('Позиция 7');
  for (const n of [1, 3, 6]) await click(slot(n));
  await click(action(0, 0));
  expect(status()).toContain('Позиция 5');
  await click(slot(6));
  expect(status()).toBe('');
  await click(slot(5));
  await click(action(0, 0));
  expect(status()).toContain('Все позиции совпали');
  await click(action(0, 1));
  expect(container.textContent).toContain('длину группы');
  await click(action(0, 2));
  expect(score()).toContain('1 · 3 · 5');
  await click(action(0, 3));
  expect(pressed()).toEqual([]);
  expect(score()).toContain('Скрыто');
  await select(0, 1);
  await click(action(0, 2));
  expect(score()).toContain('1 · 4 · 6');
  await select(0, 2);
  await click(action(0, 2));
  expect(score()).toContain('1 · 3 · 6');
  await render('de');
  expect(score()).toContain('Gruppenanfänge');
  expect(slot(5).getAttribute('aria-label')).toBe('Feld 5');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});
test('The guide distinguishes roles, positions and cultural examples in all three languages, including the final coincidence in Udan Mas', async () => {
  await page.viewport(320, 840);
  await render();
  await select(0, 3);
  expect(score()).toContain('Lower clicks · 1 · 4');
  await select(1, 1);
  expect(score()).toContain('Higher clicks · 1 · 3 · 5');
  await select(0, 4);
  expect(score()).toContain('Lower clicks · 1 · 5 · 9');
  await select(0, 5);
  expect(score()).toContain('Wave · 9');
  await click(action(0, 1));
  expect(container.textContent).toContain('khālī');
  await select(1, 1);
  expect(score()).toContain('Clap · 1 · 5 · 13');
  await select(0, 6);
  expect(score()).toContain('Tak · 2 · 4 · 7');
  await select(1, 1);
  expect(score()).toContain('Dum · 1 · 5');
  await select(0, 7);
  expect(container.textContent).toContain('Yogyakarta');
  const cells = all('.workshop-score [aria-hidden=true] > div');
  expect(cells).toHaveLength(16);
  expect(
    parseFloat(getComputedStyle(cells[0]).fontSize),
  ).toBeGreaterThanOrEqual(14);
  expect(cells[7].offsetTop).toBe(cells[0].offsetTop);
  expect(cells[8].offsetTop).toBeGreaterThan(cells[7].offsetTop);
  expect(cells[8].offsetLeft).toBe(cells[0].offsetLeft);
  expect(slot(1).offsetTop).toBe(slot(4).offsetTop);
  expect(slot(5).offsetTop).toBeGreaterThan(slot(4).offsetTop);
  expect(slot(1).offsetWidth).toBeGreaterThanOrEqual(44);
  expect(score()).toContain('Kempul · 6 · 10 · 14');
  expect(score()).toContain('Gong · 16');
  await select(1, 3);
  expect(score()).toContain('Kenong · 4 · 8 · 12 · 16');
  await click(slot(16));
  await click(action(0, 0));
  expect(status()).toContain('All positions match');
  await render('ru');
  expect(status()).toContain('Все позиции совпали');
  await render('de');
  expect(status()).toContain('Alle Positionen stimmen');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await page.viewport(1100, 840);
  const wide = all('.workshop-score [aria-hidden=true] > div');
  expect(wide[15].offsetTop).toBe(wide[0].offsetTop);
  expect(slot(1).offsetTop).toBe(slot(8).offsetTop);
});
test('Hold 3 against 2 with no sound. First pass is a demonstration. Tap each highlighted slot only once on the second pass and check the captured result.', async () => {
  await render();
  await select(0, 3);
  clock();
  const hold = action(2, 0);
  await click(hold);
  expect(hold.textContent).toBe('Tap');
  expect(slot(1).matches(':disabled')).toBe(true);
  expect(score()).toContain('Higher clicks · 1 · 3 · 5');
  await click(hold);
  await tick(1800);
  expect(container.textContent).toContain('Now tap your layer');
  expect(score()).toContain('Hidden');
  await click(hold);
  await click(hold);
  await tick(600);
  await click(hold);
  await tick(600);
  await click(hold);
  await tick(600);
  expect(status()).toContain('All positions match');
  expect(pressed()).toEqual([1, 3, 5]);
  expect(slot(1).disabled).toBe(false);
  await click(hold);
  await tick(3600);
  expect(status()).toContain('Missing mark');
  expect(pressed()).toEqual([]);
});
test('One gesture produces a bounded two-pass sample. Stop, changing layers and changing cycles cancel it without replacing the draft.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  await select(0, 7);
  expect(props.listen).not.toHaveBeenCalled();
  clock();
  await click(slot(1));
  await click(action(1, 0));
  expect(props.listen.mock.calls[0][0].total).toBe(9.6);
  expect(find('fieldset').disabled).toBe(true);
  await click(action(2, 1));
  expect(props.stopSound).toHaveBeenCalledTimes(1);
  await click(action(1, 1));
  await select(1, 2);
  expect(props.stopSound).toHaveBeenCalledTimes(2);
  await click(slot(3));
  await click(action(1, 2));
  expect(score()).toContain('Hidden');
  await tick(600);
  expect(container.textContent).toContain('✓');
  await select(0, 5);
  expect(props.stopSound).toHaveBeenCalledTimes(3);
  await click(slot(4));
  await click(action(2, 0));
  await tick(5100);
  await click(action(2, 0));
  await click(action(2, 1));
  expect(pressed()).toEqual([4]);
  expect(props.stopSound).toHaveBeenCalledTimes(4);
  await tick(9600);
  expect(status()).toBe('');
});
test('A delayed request cannot start a stale clock. Failed audio falls back to counting and the silent comparison works on its own.', async () => {
  let resolve;
  const props = {
    listen: vi
      .fn()
      .mockImplementationOnce(
        () =>
          new Promise((r) => {
            resolve = r;
          }),
      )
      .mockRejectedValue(new Error('Unavailable')),
    stopSound: vi.fn(),
  };
  await render('en', props);
  clock();
  await click(action(2, 0));
  await click(action(2, 1));
  await act(async () => {
    resolve();
  });
  await tick(4200);
  expect(status()).toBe('');
  await click(action(2, 0));
  expect(container.textContent).toContain('Sound could not start');
  await tick(4200);
  expect(status()).toContain('Slot 1');
  await select(0, 1);
  await render();
  expect(action(1, 2).textContent).toContain('Follow my version');
  await click(action(1, 2));
  await tick(4200);
  expect(action(1, 2).disabled).toBe(false);
});
