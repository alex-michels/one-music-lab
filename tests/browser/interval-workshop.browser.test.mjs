import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { IntervalWorkshop } from '../../components/interval-workshop.tsx';
import { glyphs } from '../../lib/glyphs.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(lang = 'en', audio = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() =>
    root.render(createElement(IntervalWorkshop, { lang, ...audio })),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
});

const all = (selector) => [...container.querySelectorAll(selector)];
const captions = () => all('figcaption').map((item) => item.textContent);
const answer = () => all('fieldset output')[0].textContent;
const button = (label) =>
  all('button').find((b) => b.textContent.trim().startsWith(label));
const click = (name) => act(async () => button(name).click());
const select = (value, withinLab = false) =>
  act(async () => {
    const field = all(withinLab ? 'fieldset select' : 'select').find((s) =>
      [...s.options].some((option) => option.value === value),
    );
    field.value = value;
    field.dispatchEvent(new Event('change', { bubbles: true }));
  });
const glyph = (name) =>
  all('.staff path').filter((path) => path.getAttribute('d') === glyphs[name]);
const audio = () => ({ listen: vi.fn(async () => {}), stopSound: vi.fn() });

test('Explore the staff by keyboard, switch spelling on a black key, invert and extend the same third', async () => {
  await mount();
  expect(captions()[0]).toContain('C4 → E4');
  expect(button('Lower first')).toBeUndefined();
  await select('A2');
  expect(captions()[0]).toContain('C4 → D♯4');
  expect(glyph('accidentalSharp')).toHaveLength(1);
  const d = glyph('noteheadBlack')[1].getBoundingClientRect().top;
  await select('m3');
  expect(captions()[0]).toContain('C4 → E♭4');
  expect(glyph('accidentalFlat')).toHaveLength(1);
  expect(glyph('noteheadBlack')[1].getBoundingClientRect().top).toBeLessThan(d);
  await select('invert', true);
  expect(captions()[1]).toContain('E♭4 → C5');
  expect(captions()[1]).toContain('Major sixth');
  expect(container.textContent).toContain('9 − 3 = 6');
  expect(container.textContent).toContain('12 − 3 = 9');
  await select('expand', true);
  expect(captions()[1]).toContain('Minor tenth');
  expect(container.textContent).toContain('3 + 7 = 10');
  expect(container.textContent).toContain('3 + 12 = 15');
  button('F').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(button('F').getAttribute('aria-pressed')).toBe('true');
  expect(captions()[1]).toContain('F4 → A♭5');
  await select('3');
  expect(captions()[0]).toContain('F3 → A♭3');
  expect(glyph('fClef')).toHaveLength(1);
  expect(glyph('gClef')).toHaveLength(1);
});

test('Audio starts on demand, follows edited pitches and stops on changes of operation, timbre, register and activity', async () => {
  const playback = audio();
  await mount('en', playback);
  const last = () => playback.listen.mock.calls.at(-1)[0];
  expect(playback.listen).not.toHaveBeenCalled();
  await click('Lower first');
  expect(last().frequencies[1]).toBeCloseTo(329.628, 2);
  expect(last().spacing).toBeGreaterThan(0);
  await select('invert', true);
  expect(playback.stopSound).toHaveBeenCalledTimes(1);
  await click('Upper first');
  expect(last().frequencies[0]).toBeCloseTo(523.251, 2);
  expect(last().frequencies[1]).toBeCloseTo(329.628, 2);
  await select('sine');
  expect(playback.stopSound).toHaveBeenCalledTimes(2);
  await click('Together');
  expect(last().spacing).toBe(0);
  expect(last().wave).toBe('sine');
  await select('3');
  expect(playback.stopSound).toHaveBeenCalledTimes(3);
  await click('Lower first');
  expect(last().frequencies[0]).toBeCloseTo(164.814, 2);
  await select('ear');
  expect(playback.stopSound).toHaveBeenCalledTimes(4);
});

test('Ear practice starts without a written answer, supports retry and provides a silent route after a failed playback', async () => {
  const sound = audio();
  sound.listen.mockRejectedValueOnce(new Error('Audio unavailable'));
  await mount('en', sound);
  await select('ear');
  expect(captions()).toHaveLength(0);
  expect(all('svg.staff')).toHaveLength(0);
  await click('Lower first');
  expect(all('.listen-status')[0].textContent).toMatch(/could not start/);
  await click('Show notation');
  expect(captions()).toEqual(['C4 → E4']);
  await click('Hint');
  expect(container.textContent).toContain('Semitones 4');
  await click('Minor third');
  expect(answer()).toContain('wider');
  await click('Major third');
  expect(answer()).toContain('Correct');
  expect(button('Minor third').disabled).toBe(true);
  await click('Next interval');
  expect(document.activeElement).toBe(all('h2')[0]);
  expect(answer()).toBe('');
  expect(captions()).toHaveLength(0);
  expect(button('Show solution')).toBeUndefined();
  await click('Together');
  await click('Next interval');
  expect(sound.stopSound).toHaveBeenCalled();
});

test('A solved transformation shows which note moved. Returning to reading starts a fresh task.', async () => {
  await mount();
  await select('read');
  expect(captions()).toEqual(['C4 → E4']);
  await click('Minor third');
  expect(answer()).toContain('quality');
  await click('Show solution');
  expect(answer()).toContain('Major third');
  await select('invert');
  expect(captions()).toEqual(['C4 → E4']);
  await click('Hint');
  expect(container.textContent).toContain('Subtract');
  await click('Minor sixth');
  expect(captions()[1]).toContain('E4 → C5');
  await select('expand');
  await click('Major tenth');
  expect(captions()[1]).toContain('C4 → E5');
  await select('read');
  expect(captions()).toEqual(['C4 → E4']);
  expect(answer()).toBe('');
});

test('In a key, the tonic preparation precedes the requested notes. Only the degree pair in this key is accepted.', async () => {
  const player = audio();
  await mount('en', player);
  await select('key');
  expect(captions()).toHaveLength(0);
  await click('Major key, then the pair');
  const result = player.listen.mock.calls[0][0];
  expect(result.frequencies.map(Math.round)).toEqual([
    262, 330, 392, 523, 262, 262, 330,
  ]);
  await click('4 → 6');
  expect(answer()).toContain('tonic');
  await click('1 → 3');
  expect(answer()).toContain('Correct');
  expect(container.textContent).toContain('1 C · 2 D · 3 E');
  await click('Next interval');
  expect(container.textContent).toContain('G4');
  await click('Show notation');
  expect(captions()).toEqual(['B4 → D5']);
  expect(container.textContent).toContain('7 F♯');
  await click('3 → 5');
  expect(answer()).toContain('Minor third');
});

test('A silent exercise shows its notes immediately. Russian note italics, German H and B and all controls fit at phone width.', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  await select('d7');
  expect(all('figcaption i').map((note) => note.textContent)).toEqual([
    'до',
    'си-дубль-бемоль',
  ]);
  expect(captions()[0]).toContain('первая октава');
  await select('ear');
  expect(captions()).toEqual(['до, первая октава → ми, первая октава']);
  expect(container.textContent).toContain('Вариант без звука');
  await select('key');
  expect(all('.workshop-score i')).toHaveLength(10);
  for (const lang of ['ru', 'de', 'en']) {
    await mount(lang);
    for (const mode of ['read', 'invert', 'expand', 'ear', 'key', 'lab']) {
      await select(mode);
      expect(container.scrollWidth).toBeLessThanOrEqual(
        container.clientWidth + 1,
      );
      for (const input of all('button,select')) {
        expect(input.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
        expect(input.getBoundingClientRect().right).toBeLessThanOrEqual(321);
      }
    }
    if (lang === 'de') {
      await click('F');
      await select('A4');
      expect(captions()[0]).toContain('f′ → h′');
      await click('B');
      expect(captions()[0]).toContain('b′ → e″');
      expect(captions()[0]).toContain('Übermäßige Quarte');
    }
  }
});
