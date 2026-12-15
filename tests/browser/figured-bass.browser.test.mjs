import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { FiguredBassLab } from '../../components/figured-bass-lab.tsx';
import { glyphs } from '../../lib/glyphs.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() =>
    root.render(createElement(FiguredBassLab, { lang, ...props })),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const all = (s) => [...container.querySelectorAll(s)];
const select = (el, value) =>
  act(async () => {
    el.value = String(value);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
const study = (n) => select(all('select')[0], n);
const mode = (v) => select(all('select')[1], v);
const voice = (i, v) => select(all('fieldset select')[i], v);
const button = (label) => all('button').find((b) => b.textContent === label);
const click = (el) =>
  act(async () => {
    el.click();
  });
const status = () => find('output').textContent;
const cap = () => find('figcaption').textContent;
const symbols = () => all('figure text').map((n) => n.textContent);
const count = (g) =>
  all('figure path').filter((p) => p.getAttribute('d') === g).length;

test('Build a full grip by hand without sound, then compare different top voices. Keep Russian note names and German octave notation on a narrow phone.', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(find('.listen-button')).toBeNull();
  expect(count(glyphs.fClef)).toBe(1);
  expect(symbols()).toEqual(['5', '3']);
  expect(all('figure text').map((n) => n.getAttribute('x'))).toEqual([
    '0',
    '0',
  ]);
  expect(cap()).toContain('до, малая октава');
  expect(find('figcaption i').textContent).toBe('до');
  await click(button('Проверить голоса'));
  expect(status()).toContain('Укажите бас');
  await click(button('Перенести бас'));
  expect(all('fieldset select')[0].value).toBe('C3');
  expect(status()).toBe('');
  await click(button('Раскрыть цифровку'));
  expect(container.textContent).toContain('3 → ми');
  await voice(1, 'E3');
  await voice(2, 'G3');
  await voice(3, 'C4');
  await click(button('Проверить голоса'));
  expect(status()).toContain('расположение и заданные движения совпали');
  expect(container.textContent).toContain('Движение голосов');
  await click(find('summary'));
  await select(find('details select'), 1);
  expect(find('details ol').textContent).toContain('ми, первая октава');
  await click(button('Взять за образец'));
  expect(all('fieldset select').map((n) => n.value)).toEqual([
    'C3',
    'G3',
    'C4',
    'E4',
  ]);
  await render('de');
  await click(button('Stimmen prüfen'));
  expect(status()).toContain('stimmen');
  expect(find('details ol').textContent).toContain('e′');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await click(button('Neu beginnen'));
  expect(all('fieldset select').every((el) => el.value === '')).toBe(true);
});
test('Distinguish a natural from the signature, a sharp beside 6 from a sharp alone, and horizontal motion from a vertical stack.', async () => {
  await render();
  await study(2);
  expect(symbols()).toEqual(['♭']);
  await study(3);
  expect(symbols()).toEqual(['♮']);
  expect(count(glyphs.accidentalSharp)).toBe(1);
  await click(button('Copy the bass'));
  for (const [i, n] of ['F#3', 'A3', 'D4'].entries()) await voice(i + 1, n);
  await click(button('Check all voices'));
  expect(status()).toContain('sign and letter');
  await voice(1, 'F3');
  await click(button('Check all voices'));
  expect(status()).toContain('match');
  await study(4);
  expect(symbols()).toEqual(['♯6']);
  expect(count(glyphs.accidentalSharp)).toBe(0);
  await click(button('Expand figures'));
  expect(container.textContent).toContain('6 → F♯');
  await study(5);
  expect(symbols().filter(Boolean)).toEqual(['♯']);
  expect(cap()).toContain('No figures');
  await study(8);
  expect(count(glyphs.noteheadBlack)).toBe(3);
  expect(symbols().filter(Boolean)).toEqual(['4', '3']);
  expect(find('figure path[d="M12 105H66"]')).not.toBeNull();
  await click(find('summary'));
  await click(button('Use this model'));
  await click(button('Check all voices'));
  expect(status()).toContain('match');
  await study(11);
  await render('ru');
  expect(cap()).toContain('фа-диез, большая октава');
  expect(symbols().filter(Boolean)).toEqual(['6', '5']);
});
test('A learner can diagnose the same moving pair and correct the upper parts before auditioning two complete four-part chords.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  await study(9);
  expect(all('.listen-button')).toHaveLength(2);
  await click(button('Copy the bass'));
  for (const [i, n] of [
    [1, 'E3'],
    [2, 'G3'],
    [3, 'C4'],
    [5, 'F3'],
    [6, 'A3'],
    [7, 'D4'],
  ])
    await voice(i, n);
  await click(button('Check all voices'));
  expect(status()).toContain('Chord 2 (1, 3)');
  expect(status()).toContain('perfect fifths');
  expect(props.listen).not.toHaveBeenCalled();
  await click(all('.listen-button')[2]);
  expect(props.listen.mock.calls[0][0].voicesPerChord).toBe(4);
  await voice(1, 'G3');
  expect(props.stopSound).toHaveBeenCalled();
  await voice(2, 'C4');
  await voice(3, 'E4');
  await click(button('Check all voices'));
  expect(status()).toContain('match');
  await click(all('.listen-button')[2]);
  expect(props.listen.mock.calls[1][0].frequencies).toHaveLength(8);
  expect(props.listen.mock.calls[1][0].total).toBe(2);
});
test('Read the Rule 3 bass at sight. A wrong bass keeps the cursor on the same event. A matching progression is playable and repeatable.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  await study(6);
  await mode('read');
  expect(find('legend').textContent).toContain('1 / 2');
  expect(find('figure rect').parentNode.getAttribute('transform')).toBe(
    'translate(88 0)',
  );
  await click(
    all('fieldset button').find((b) => b.textContent.startsWith('C3')),
  );
  expect(status()).toContain('Read the written bass');
  expect(find('legend').textContent).toContain('1 / 2');
  expect(props.listen.mock.calls[0][0].frequencies).toHaveLength(4);
  await click(button('Stop'));
  expect(props.stopSound).toHaveBeenCalled();
  await click(button('B2 · F3 · G3 · D4'));
  expect(find('legend').textContent).toContain('2 / 2');
  expect(find('figure rect').parentNode.getAttribute('transform')).toBe(
    'translate(166 0)',
  );
  await click(button('C3 · E3 · G3 · C4'));
  expect(status()).toContain('match');
  expect(find('figure rect')).toBeNull();
  await click(button('Play the line'));
  expect(props.listen.mock.lastCall[0].frequencies).toHaveLength(8);
  await click(button('Start again'));
  expect(status()).toBe('');
  await click(button('Fresh bass'));
  expect(symbols()).toEqual(['6', '4', '5', '3']);
});
test('The sight-reading controls also work with disabled or failed sound.', async () => {
  await render();
  await mode('read');
  await click(button('C3 · E3 · G3 · C4'));
  expect(status()).toContain('match');
  expect(button('Play the line')).toBeUndefined();
  await click(button('Start again'));
  await render('en', {
    listen: vi.fn().mockRejectedValue(new Error('Unavailable')),
    stopSound: vi.fn(),
  });
  await click(button('C3 · E3 · G3 · C4'));
  expect(container.textContent).toContain('Sound could not start');
  expect(status()).toContain('match');
});
