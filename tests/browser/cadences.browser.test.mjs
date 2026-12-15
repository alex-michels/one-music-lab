import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { CadenceLab } from '../../components/cadence-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const renderLab = async (lang, props = {}) => {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(CadenceLab, { lang, ...props })));
};
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const click = (selector) =>
  act(async () => page.elementLocator(find(selector)).click());
const select = async (i, value) =>
  act(async () => {
    const el = container.querySelectorAll('select')[i];
    el.value = value;
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const key = (i) => click('.cadence-keys button:nth-child(' + (i + 1) + ')');
const enter = () => act(async () => userEvent.keyboard('{Enter}'));

test('A learner can play each outer voice, compare endings, change key signature and reset without an unsolicited sound', async () => {
  await page.viewport(360, 780);
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await renderLab('ru', props);
  expect(find('.workshop-score').textContent).toContain('до – фа – соль – до');
  expect(find('.workshop-score i').textContent).toBe('до');
  expect(props.listen).not.toHaveBeenCalled();
  await click('.listen-button');
  expect(props.listen.mock.calls[0][0].voicesPerChord).toBe(4);
  await select(2, '2');
  expect(props.stopSound).toHaveBeenCalledOnce();
  expect(find('.workshop-score').textContent).toContain('до – фа – соль – ля');
  await click('.lesson-listen li:nth-child(2) button');
  expect(props.listen.mock.calls[1][0].frequencies.at(-1)).toBeCloseTo(220);
  await click('.lesson-listen li:nth-child(3) button');
  expect(props.listen.mock.calls[2][0].frequencies.at(-1)).toBeCloseTo(
    523.251,
    2,
  );
  await select(0, 'minor');
  expect(find('.workshop-score').textContent).toContain('ми – соль-диез – си');
  await select(1, '14');
  await click('details summary');
  expect(container.querySelectorAll('details li')).toHaveLength(7);
  for (const lang of ['ru', 'de', 'en']) {
    await renderLab(lang, props);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(361);
    expect(container.querySelectorAll('select')[1].value).toBe('14');
  }
  await click('.workshop-controls button');
  expect(find('.workshop-score').textContent).toContain('C – F – G – C');
  expect(props.listen).toHaveBeenCalledTimes(3);
});

test('The keyboard checks one bass key per chord, announces the first mismatch and permits retry in silence', async () => {
  await page.viewport(320, 800);
  await renderLab('en');
  expect(find('.lesson-listen')).toBeNull();
  const begin = '.cadence-lab > .primary-button';
  find(begin).focus();
  expect(document.activeElement).toBe(find(begin));
  await enter();
  await expect.poll(() => find('fieldset > p')).not.toBeNull();
  expect(document.activeElement).toBe(find('fieldset > p'));
  expect(find('.workshop-score')).toBeNull();
  expect(find('fieldset .primary-button').disabled).toBe(true);
  for (const pc of [0, 5, 7, 9]) await key(pc);
  const extra = find('.cadence-keys button:nth-child(11)');
  expect(extra.getAttribute('aria-disabled')).toBe('true');
  // ARIA-disabled buttons remain keyboard focusable. A further activation
  // must not append an extra answer.
  extra.focus();
  await enter();
  expect(find('[aria-live="polite"]').textContent).toBe(
    '4 / 4 · C · F · G · A',
  );
  await click('fieldset .secondary-button');
  expect(find('fieldset .primary-button').disabled).toBe(true);
  await key(9);
  await click('.workshop-actions .text-button');
  expect(find('fieldset').textContent).toContain('1 · 4 · 5 · 1');
  await click('fieldset .primary-button');
  expect(document.activeElement).toBe(find('fieldset output'));
  expect(find('fieldset output').textContent).toContain(
    'First difference at chord 4. Root I — C',
  );
  await click('fieldset .secondary-button');
  expect(find('fieldset').textContent).not.toContain('1 · 4 · 5 · 1');
  for (const pc of [0, 5, 7, 0]) await key(pc);
  await renderLab('ru');
  expect(find('[aria-live="polite"]').textContent).toContain(
    'до · фа · соль · до',
  );
  await click('fieldset .primary-button');
  expect(find('fieldset output').textContent).toContain(
    'Все ноты баса совпали',
  );
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(321);
  await click('fieldset > .text-button');
  expect(document.activeElement).toBe(find(begin));
  await click(begin);
  await key(0);
  await select(2, '3');
  expect(find('fieldset')).toBeNull();
  expect(container.querySelectorAll('.cadence-chords li')).toHaveLength(3);
});
