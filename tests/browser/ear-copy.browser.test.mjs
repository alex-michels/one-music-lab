import { test, afterEach, expect, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { EarCopyLab } from '../../components/ear-copy-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang, props = {}) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(EarCopyLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
});
const find = (s) => container.querySelector(s);
const click = (s) => act(async () => page.elementLocator(find(s)).click());
const key = (i) => click('.copy-input button:nth-child(' + i + ')');
const length = (i) =>
  click('fieldset .workshop-actions:first-of-type button:nth-child(' + i + ')');
const undo = () =>
  click('fieldset .workshop-actions:last-of-type .secondary-button');
const compare = () =>
  click('fieldset .workshop-actions:last-of-type .primary-button');
const btn = (i) => click('.lesson-listen li:nth-child(' + i + ') button');

test('An ear exercise hides the sketch until requested and distinguishes a correct contour from a wrong leap', async () => {
  await page.viewport(360, 780);
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('ru', props);
  expect(find('.copy-grid')).toBeNull();
  expect(props.listen).not.toHaveBeenCalled();
  await btn(1);
  expect(props.listen.mock.calls[0][0].frequencies).toHaveLength(1);
  await btn(2);
  expect(props.listen.mock.calls[1][0].pulses).toEqual([1, 1, 2]);
  await key(1);
  expect(props.stopSound).toHaveBeenCalled();
  await key(3);
  await length(2);
  await key(1);
  await btn(3);
  expect(props.listen.mock.calls[2][0].frequencies[1]).toBeCloseTo(329.628, 2);
  await compare();
  expect(find('fieldset output').textContent).toContain('Направление верное');
  expect(find('fieldset output').textContent).toContain('2');
  await undo();
  await undo();
  expect(find('fieldset output').textContent).toBe('');
  await length(1);
  await key(2);
  await length(2);
  await key(1);
  await render('de', props);
  await compare();
  expect(find('fieldset output').textContent).toContain(
    'Tonhöhen und Dauern stimmen',
  );
  expect(container.textContent).toContain('inneren Klangeindruck');
  await click('.ear-copy > .workshop-actions .secondary-button');
  expect(container.textContent).toContain('↑ Höher · ↓ Tiefer');
  expect(container.textContent).toContain('Hinweis');
  await click('.ear-copy > .workshop-actions .text-button');
  expect(container.querySelectorAll('.copy-grid')).toHaveLength(2);
  await click('.workshop-controls .secondary-button');
  expect(find('.copy-grid')).toBeNull();
  expect(container.textContent).not.toContain('↑ Höher · ↓ Tiefer');
  await click('.workshop-controls .primary-button');
  await btn(2);
  expect(props.listen.mock.calls.at(-1)[0].pulses).toEqual([2, 1, 1]);
});

test('A silent pupil sees both rhythm and pitches, can undo a note and cannot overfill the last cell', async () => {
  await page.viewport(320, 800);
  await render('en');
  expect(find('.lesson-listen')).toBeNull();
  const bars = () => [...container.querySelectorAll('.copy-grid span')];
  expect(bars().map((el) => el.textContent)).toEqual(['1', '2', '1']);
  expect(bars().at(-1).style.gridColumn).toBe('3 / span 2');
  expect(find('.copy-notes').textContent).toContain('Quarter');
  await key(1);
  await length(2);
  await key(2);
  expect(find('.copy-input button').disabled).toBe(true);
  expect(find('[aria-live="polite"]').textContent).toContain(
    'Choose an eighth',
  );
  await length(1);
  await key(1);
  await compare();
  expect(find('fieldset output').textContent).toContain(
    'two eighth-note slots',
  );
  for (const lang of ['en', 'ru', 'de']) {
    await render(lang);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(321);
    expect(bars()).toHaveLength(6);
    expect(find('fieldset output').textContent).toBeTruthy();
  }
  await act(async () => {
    find('select').value = 'F';
    find('select').dispatchEvent(new Event('change', { bubbles: true }));
  });
  expect(find('.copy-input button:nth-child(4)').textContent).toContain('B');
  expect(bars()).toHaveLength(3);
  expect(find('fieldset output').textContent).toBe('');
});

test('A refused audio start leaves a visible path back to a complete exercise', async () => {
  await render('en', {
    listen: vi.fn().mockRejectedValue(new Error('blocked')),
    stopSound: vi.fn(),
  });
  await btn(2);
  expect(find('.listen-status').textContent).toContain('could not start');
  await click('.ear-copy > .workshop-actions .text-button');
  expect(find('.copy-notes').textContent).toContain('D');
});
