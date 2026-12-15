import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { NeumesLab } from '../../components/neumes-lab.tsx';
import '../../app/globals.css';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(lang, props = {}) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(NeumesLab, { lang, ...props })));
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
const note = (i) => all('output')[i].textContent;
test('The original leaf loads locally and the focus frame connects its marks with the two acceptable modern readings', async () => {
  await page.viewport(320, 840);
  await mount('ru');
  expect(all('.listen-button')).toHaveLength(0);
  expect(note(0)).toContain('третью снизу');
  await click('summary');
  const img = host.querySelector('img');
  await img.decode();
  expect(new URL(img.src).origin).toBe(location.origin);
  expect([img.naturalWidth, img.naturalHeight]).toEqual([896, 1200]);
  expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
  await select(0, 2);
  expect(note(0)).toContain('Прочитайте до и ля');
  expect(host.querySelector('svg rect').getAttribute('x')).toBe('260');
  await select(0, 4);
  expect(note(0)).toContain('ре и ми');
  await click('button');
  expect(note(1)).toContain('число темпа');
  await select(2, 1);
  expect(note(1)).toBe('');
  await click('button');
  expect(note(1)).toContain('Довод соответствует');
  await select(1, 1);
  expect(
    host.querySelectorAll('figcaption')[1].textContent.match(/× 2/g),
  ).toHaveLength(2);
  await click('button');
  expect(note(1)).toContain('крайних');
  await select(2, 2);
  await click('button');
  expect(note(1)).toContain('Довод соответствует');
  await click('section > button');
  expect(host.querySelector('details').open).toBe(false);
  expect(note(1)).toBe('');
  expect(all('select').map((el) => el.value)).toEqual([
    '0',
    '0',
    '0',
    '3',
    '2',
    '0',
    '0',
  ]);
});

test('Two mensurations with six minims use different groups. A soft hexachord spells German B correctly and a separate cadence can change one voice', async () => {
  await mount('de');
  expect(note(2)).toContain('3 × 2 = 6');
  await select(3, 2);
  expect(note(2)).toContain('2 × 2 = 4');
  await select(4, 3);
  expect(note(2)).toContain('2 × 3 = 6');
  expect(
    host.querySelectorAll('fieldset:nth-child(2) svg circle'),
  ).toHaveLength(1);
  await select(5, 2);
  expect(all('ol li')[3].textContent).toBe('fab');
  expect(note(3)).toContain('Ganzton');
  await select(6, 1);
  expect(note(3)).toContain('cis′');
  expect(note(3)).toContain('Halbton');
  await mount('en');
  expect(all('ol li')[3].textContent).toContain('B♭3');
  expect(note(3)).toContain('C♯4');
  expect(note(0)).toContain('third red line');
});

test('Editing stops the previous reading. Changing a syllable row plays only on request, and the final chord is an octave', async () => {
  const p = { listen: vi.fn(async () => {}), stopSound: vi.fn() };
  await mount('en', p);
  expect(p.listen).not.toHaveBeenCalled();
  await click('.listen-button');
  await select(1, 1);
  expect(p.stopSound).toHaveBeenCalledOnce();
  await click('.listen-button');
  await select(5, 1);
  expect(p.listen).toHaveBeenCalledTimes(2);
  await click('.listen-button', 1);
  await click('.listen-button', 2);
  await select(6, 1);
  await click('.listen-button', 2);
  await click('.listen-button', 3);
  const [a, b, h, small, large, end] = p.listen.mock.calls.map(
    ([plan]) => plan,
  );
  expect(b.total - a.total).toBeCloseTo(0.75);
  expect(h.frequencies).toHaveLength(6);
  expect(large.frequencies[0]).toBe(small.frequencies[0]);
  expect(large.frequencies[1] / small.frequencies[1]).toBeCloseTo(
    2 ** (1 / 12),
    8,
  );
  expect(end.frequencies[1] / end.frequencies[0]).toBeCloseTo(2, 9);
});
