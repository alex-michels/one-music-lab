import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { SeventhsLab } from '../../components/sevenths-lab.tsx';
import { glyphs } from '../../lib/glyphs.ts';
import '../../app/globals.css';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(lang, props = {}) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(SeventhsLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  root = host = null;
});
const all = (s) => [...host.querySelectorAll(s)];
const select = (i, value) =>
  act(async () =>
    page.elementLocator(all('select')[i]).selectOptions(String(value)),
  );
const click = (s, i = 0) =>
  act(async () => page.elementLocator(all(s)[i]).click());
const output = (i) => all('output')[i].textContent;
const note = 'button[aria-pressed]:not(.listen-button)';
const action = '.workshop-actions button';

test('An inversion changes the bass but preserves the root in three languages. Extended stacks have a fixed bass and a narrow screen has no overflow.', async () => {
  await page.viewport(320, 840);
  await mount('ru');
  expect(all('.listen-button')).toHaveLength(0);
  expect(
    all('figure path').some((p) => p.getAttribute('d') === glyphs.fClef),
  ).toBe(true);
  expect(all('select')[1].offsetWidth).toBeGreaterThan(220);
  expect(host.querySelector('fieldset p strong').textContent).toBe(
    'Малый мажорный септаккорд',
  );
  await select(1, 8);
  expect(
    all('figure path').some((p) => p.getAttribute('d') === glyphs.gClef),
  ).toBe(true);
  await select(1, 0);
  await select(0, 'G');
  await select(2, 3);
  expect(output(0)).toContain('Бас · фа');
  expect(output(0)).toContain('Основной тон · соль');
  expect(host.querySelector('figcaption').textContent).toContain(
    'G7/F · фа – соль – си – ре',
  );
  await mount('de');
  expect(host.querySelector('figcaption').textContent).toContain(
    'F – G – H – D',
  );
  expect(host.querySelector('[data-bass=true] b').textContent).toBe('F');
  await select(1, 8);
  expect(all('select')).toHaveLength(2);
  expect(all('[data-bass]')).toHaveLength(7);
  expect(host.querySelector('figcaption').textContent).toContain(
    'G13 · G – H – D – F – A – C – E',
  );
  await select(1, 4);
  await select(0, 'C');
  await select(2, 3);
  // The sounding B double flat is in the small octave. The chord member
  // label above it has no register, so that one is capitalized.
  expect(output(0)).toContain('Bass · heses.');
  expect(host.querySelector('[data-bass=true] b').textContent).toBe('Heses');
  await mount('ru');
  expect(output(0)).toContain('си-дубль-бемоль');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await click('summary');
  expect(all('details li')).toHaveLength(4);
  expect(all('details li')[1].textContent).toMatch(/фа.+→ ми/);
  await click('section > button');
  expect(all('select').map((el) => el.value)).toEqual(['C', '0', '0']);
  expect(host.querySelector('details').open).toBe(false);
});
test('A silent reduction identifies both surplus and missing members, resets on transfer and accepts a four-voice solution', async () => {
  await mount('en');
  expect(all(note)[0].disabled).toBe(true);
  await click(action);
  expect(output(1)).toContain('B♭');
  await click(note, 1);
  expect(output(1)).toBe('');
  await click(action);
  expect(output(1)).toContain('Restore E');
  await click(note, 1);
  await click(note, 3);
  expect(all(note)[3].getAttribute('aria-pressed')).toBe('false');
  await click(action);
  expect(output(1)).toContain('✓');
  await select(0, 'G');
  expect(output(1)).toBe('');
  expect(all(note)[3].getAttribute('aria-pressed')).toBe('true');
  await click(action, 1);
  await click(note, 5);
  await click(action);
  expect(output(1)).toContain('✓');
  await click(action, 1);
  await click(note, 4);
  await click(note, 2);
  await click(action);
  expect(output(1)).toContain('✓');
  await click(action, 1);
  await click(note, 2);
  await click(action);
  expect(output(1)).toContain('✓');
  await click(action, 1);
  expect(all(note)).toHaveLength(5);
});
test('Playback follows exactly the selected register and omissions, and edits cancel earlier sounds', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await mount('en', props);
  expect(props.listen).not.toHaveBeenCalled();
  await click('.listen-button');
  await select(2, 3);
  expect(props.stopSound).toHaveBeenCalledOnce();
  await click('.listen-button', 1);
  await click(note, 3);
  await click('.listen-button', 2);
  await click('.listen-button', 3);
  await click('.listen-button', 4);
  const [broken, inversion, cut, full, cadence] = props.listen.mock.calls.map(
    ([plan]) => plan,
  );
  expect(broken.spacing).toBeGreaterThan(0);
  expect(inversion.spacing).toBe(0);
  const midi = (plan) =>
    plan.frequencies.map((hz) => Math.round(69 + 12 * Math.log2(hz / 440)));
  expect(midi(inversion)).toEqual([58, 60, 64, 67]);
  expect(midi(cut)).toEqual([48, 52, 55, 62]);
  expect(midi(full)).toEqual([48, 52, 55, 58, 62]);
  expect(cadence.voicesPerChord).toBe(4);
  expect(midi(cadence)).toEqual([43, 53, 59, 62, 48, 52, 60, 60]);
});
