import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { RhythmDictation } from '../../components/rhythm-dictation.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const find = (selector) => container.querySelector(selector);
const playRhythm = vi.fn(async () => true);
const stopSound = vi.fn();
const mount = async (lang = 'en', audio = true) => {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(RhythmDictation, {
        title: '2/4',
        lang,
        ...(audio ? { playRhythm, stopSound } : {}),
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
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const select = (position, value) => {
  const box = container.querySelectorAll('select')[position];
  return act(async () => {
    box.value = value;
    box.dispatchEvent(new Event('change', { bubbles: true }));
  });
};
const toggle = (selector) => act(() => find(selector).click());
const see = 'input[type="checkbox"]';
const tie = 'fieldset input';
const answer = () => find('.rhythm-feedback').textContent;
const next = () => click('Next bar →');

test('An unaided attempt is blind. An incorrect duration can be repaired, checked again and varied from the keyboard', async () => {
  await mount();
  expect(find('.rhythm-diagram')).toBeNull();
  expect(find('.rhythm-score figcaption').textContent).not.toContain(
    'Two eighths',
  );
  expect(playRhythm).not.toHaveBeenCalled();
  await click('Play the example');
  expect(playRhythm).toHaveBeenLastCalledWith(
    [
      { start: 0, ticks: 12 },
      { start: 12, ticks: 6 },
      { start: 18, ticks: 6 },
    ],
    60,
  );
  await click('Check my bar');
  expect(stopSound).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(find('.rhythm-feedback'));
  expect(answer()).toContain('beat 2');
  expect(answer()).toContain('halfway');
  expect(find('button[aria-expanded]').getAttribute('aria-expanded')).toBe(
    'false',
  );
  await select(2, 'pair');
  expect(answer()).toBe('');
  await click('Check my bar');
  expect(answer()).toMatch(/^Correct\. The starts/);
  expect(answer()).not.toContain('visual');
  expect(find('button[aria-expanded]')).toBeNull();
  await act(async () => userEvent.tab());
  expect(document.activeElement.textContent).toContain('Next bar');
  await act(async () => userEvent.keyboard('{Enter}'));
  await expect.poll(() => find('h2').textContent).toContain('2/16');
  expect(document.activeElement).toBe(find('h2'));
  expect(answer()).toBe('');
  await click('Play the example');
  expect(playRhythm).toHaveBeenLastCalledWith(
    [
      { start: 0, ticks: 6 },
      { start: 6, ticks: 6 },
      { start: 12, ticks: 12 },
    ],
    60,
  );
  expect(find('[aria-pressed=true]').textContent).toContain('example');
  await click('Play the example');
  expect(find('[aria-pressed=true]')).toBeNull();
  expect(playRhythm).toHaveBeenCalledTimes(2);
});

test('Two hints, score comparison and a hidden diagram count as help only for the current attempt', async () => {
  await mount();
  await click('Hint 1/2');
  expect(find('.rhythm-hints').textContent).toContain('without a new attack');
  expect(find('.rhythm-hints').textContent).not.toContain('1 + 2');
  await click('Hint 2/2');
  expect(find('.rhythm-hints').textContent).toContain('1 + 2');
  await toggle(see);
  expect(find('.rhythm-diagram span').textContent).toContain('start 12');
  await toggle(see);
  expect(find('.rhythm-diagram')).toBeNull();
  await click('Check my bar');
  await click('Show solution');
  expect(find('.rhythm-row + .rhythm-score figcaption').textContent).toContain(
    'Two eighths',
  );
  await click('Hide solution');
  expect(container.querySelectorAll('.rhythm-score')).toHaveLength(1);
  await select(2, 'pair');
  await click('Check my bar');
  expect(answer()).toContain('visual');
  await next();
  expect(find('.rhythm-hints')).toBeNull();
  await select(1, 'pair');
  await click('Check my bar');
  expect(answer()).toContain('Correct.');
  expect(answer()).not.toContain('visual');
});

test('The learner hears the edited bar at the selected tempo. A boundary rest removes a tie. Reset restores both quarters and tempo.', async () => {
  await mount();
  await select(0, '48');
  await select(1, 'late');
  await toggle(tie);
  await click('Play my bar');
  expect(playRhythm).toHaveBeenLastCalledWith([{ start: 6, ticks: 18 }], 48);
  await select(2, 'late');
  expect(stopSound).toHaveBeenCalledOnce();
  expect(find(tie).checked).toBe(false);
  expect(find(tie).disabled).toBe(true);
  expect(find('output').textContent).toContain('rest');
  await click('Play my bar');
  expect(playRhythm).toHaveBeenLastCalledWith(
    [
      { start: 6, ticks: 6 },
      { start: 18, ticks: 6 },
    ],
    48,
  );
  await select(0, '100');
  expect(find('[aria-pressed=true]')).toBeNull();
  await click('Play my bar');
  expect(playRhythm.mock.lastCall[1]).toBe(100);
  await click('Reset my bar and tempo');
  expect(find(tie).disabled).toBe(false);
  expect(find('output')).toBeNull();
  await click('Play my bar');
  expect(playRhythm).toHaveBeenLastCalledWith(
    [
      { start: 0, ticks: 12 },
      { start: 12, ticks: 12 },
    ],
    60,
  );
});

test('A rejected, superseded or interrupted sound cannot claim playback on the next bar', async () => {
  await mount();
  playRhythm.mockRejectedValueOnce(new Error('device'));
  await click('Play the example');
  expect(find('[role=alert]').textContent).toContain('diagram');
  expect(find('[aria-pressed=true]')).toBeNull();
  playRhythm.mockResolvedValueOnce(false);
  await click('Play the example');
  expect(find('[role=alert]')).toBeNull();
  expect(find('[aria-pressed=true]')).toBeNull();
  const request = Promise.withResolvers();
  playRhythm.mockReturnValueOnce(request.promise);
  await click('Play my bar');
  await next();
  await act(async () => request.resolve(false));
  expect(find('[aria-pressed=true]')).toBeNull();
  expect(find('[role=alert]')).toBeNull();
  expect(stopSound).toHaveBeenCalledOnce();
});

test('The diagram-only exercise works without an audio handler and keeps the chosen bar across languages on a narrow phone', async () => {
  await page.viewport(320, 740);
  await mount('ru', false);
  expect(find('.rhythm-diagram')).toBeTruthy();
  expect(find('[aria-pressed]')).toBeNull();
  await select(1, 'pair');
  await click('Проверить такт');
  expect(answer()).toContain('Верно.');
  expect(answer()).toContain('схему');
  await mount('de', false);
  expect(answer()).toContain('Richtig.');
  expect(find('.rhythm-score figcaption').textContent).toContain('Zwei Achtel');
  await mount('en', false);
  expect(answer()).toContain('Correct.');
  expect(playRhythm).not.toHaveBeenCalled();
  for (const lang of ['en', 'de', 'ru']) {
    await mount(lang);
    await select(2, 'reverse');
    expect(container.scrollWidth).toBeLessThanOrEqual(
      container.clientWidth + 1,
    );
    for (const element of container.querySelectorAll('button,select')) {
      expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  }
});
