/** @vitest-environment jsdom */
import { act, createElement, Fragment } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { BeatTuning } from '../components/beat-tuning.tsx';
import { LessonListen, START_ALLOWANCE } from '../components/lesson-listen.tsx';
import { beatEnvelope, beatPair, nextBeatOffset } from '../lib/beat-tuning.ts';
import { MAX_LISTEN_SECONDS } from '../lib/lesson-listening.ts';

test('Every detuned start is reachable and correctable in half-hertz steps without quantizing either sine', () => {
  const starts = new Set();
  for (let i = 0; i < 12; i++) starts.add(nextBeatOffset(0, i / 12));
  expect(starts.size).toBe(12);
  expect(starts.has(0)).toBe(false);
  expect(nextBeatOffset(-3, 0)).toBe(-2.5);
  expect(nextBeatOffset(3, 0.99999)).toBe(2.5);
  for (const initial of starts) {
    const solved = beatPair(initial, 0 - initial);
    expect(solved.plan.frequencies).toEqual([440, 440]);
    expect(solved.cents).toBe(0);
    expect(solved.rate).toBe(0);
    for (let shift = -3; shift <= 3; shift += 0.5) {
      const { plan, rate, cents } = beatPair(initial, shift);
      expect(plan.frequencies).toEqual([440, 440 + initial + shift]);
      expect(rate).toBe(Math.abs(initial + shift));
      expect(440 * 2 ** (cents / 1200)).toBeCloseTo(plan.frequencies[1], 9);
      expect(plan.wave).toBe('sine');
      expect(plan.spacing).toBe(0);
      expect(plan.total).toBe(plan.duration);
      expect(plan.total).toBeGreaterThanOrEqual(4);
      expect(plan.total).toBeLessThanOrEqual(MAX_LISTEN_SECONDS);
      expect(plan.gain).toBeGreaterThan(0);
      expect(plan.gain).toBeLessThanOrEqual(1);
    }
  }
});

test('Opposite errors give the same beat rate, unequal signed cents and equally spaced envelope peaks', () => {
  const high = beatPair(2, 0);
  const low = beatPair(-2, 0);
  expect(high.cents).toBeCloseTo(7.851415, 5);
  expect(low.cents).toBeLessThan(-7.851415);
  expect(high.rate).toBe(low.rate);
  const curve = beatEnvelope(high.rate);
  for (let i = 0; i <= 8; i++)
    expect(curve[((curve.length - 1) * i) / 8]).toBeCloseTo(i % 2 ? 0 : 1, 10);
  expect(beatEnvelope(0).every((a) => a === 1)).toBe(true);
  const slow = beatEnvelope(0.5);
  expect(slow[0]).toBe(1);
  expect(slow[(slow.length - 1) / 2]).toBeCloseTo(0, 10);
  expect(slow.at(-1)).toBe(1);
  const fast = beatEnvelope(6);
  expect(fast.every((a) => a >= 0 && a <= 1)).toBe(true);
  expect(fast.filter((a) => a < 1e-10)).toHaveLength(12);
});

test('Invalid inputs cannot produce an impossible trial or an unsafe audio plan', () => {
  for (const draw of [NaN, -0.01, 1, Infinity])
    expect(() => nextBeatOffset(2, draw)).toThrow(RangeError);
  for (const start of [NaN, 0, -3.5, 0.1, 4])
    expect(() => beatPair(start, 0)).toThrow(RangeError);
  for (const adjustment of [NaN, 0.25, Infinity, -3.5, 3.5])
    expect(() => beatPair(1, adjustment)).toThrow(RangeError);
  for (const rate of [NaN, -1, 6.5, Infinity])
    expect(() => beatEnvelope(rate)).toThrow(RangeError);
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(lang = 'en', listen, stopSound) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(
        Fragment,
        null,
        listen &&
          stopSound &&
          createElement(LessonListen, {
            topic: 'tuning',
            lang,
            play: listen,
            stop: stopSound,
          }),
        createElement(BeatTuning, { lang, listen, stopSound }),
      ),
    ),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.useRealTimers();
  vi.restoreAllMocks();
});
const find = (selector) => container.querySelector('.beat-tuning ' + selector);
const values = () =>
  [...container.querySelectorAll('.beat-tuning dd')].map(
    (node) => node.textContent,
  );
const feedback = () => find('> output').textContent;
const button = (label) =>
  [...container.querySelectorAll('.beat-tuning button')].find(
    (item) => item.textContent === label,
  );
const pick = (label) => act(async () => button(label).click());
const play = () => pick('Play both tones');
const pressed = () =>
  find('.listen-button').getAttribute('aria-pressed') === 'true';
const failure = () => find('.beat-error').textContent;

test('A silent learner can tune, overshoot, correct and try again. Language changes keep the current pair', async () => {
  await mount();
  expect(find('.listen-button')).toBeNull();
  expect(values()).toEqual(['0 Hz', '442 Hz', '2 Hz', '+7.85']);
  await pick('Check tuning');
  expect(feedback()).toContain('too high');
  const initial = find('polyline').getAttribute('points');
  await mount('ru');
  expect(feedback()).toContain('выше эталона');
  for (let i = 0; i < 5; i++) await pick('Понизить на 0,5 Гц');
  expect(feedback()).toBe('');
  expect(values()).toEqual(['-2,5 Гц', '439,5 Гц', '0,5 Гц', '-1,97']);
  expect(find('polyline').getAttribute('points')).not.toBe(initial);
  await pick('Проверить настройку');
  expect(feedback()).toContain('ниже эталона');
  await mount('de');
  expect(feedback()).toContain('zu tief');
  await pick('Um 0,5 Hz erhöhen');
  expect(values()).toEqual(['-2 Hz', '440 Hz', '0 Hz', '0']);
  await pick('Stimmung prüfen');
  expect(feedback()).toContain('Einklang!');
  const levels = find('polyline')
    .getAttribute('points')
    .split(' ')
    .map((point) => point.split(',')[1]);
  expect(new Set(levels).size).toBe(1);
  await pick('Neuer Versuch');
  expect(document.activeElement).toBe(find('h2'));
  expect(values()[0]).toBe('0 Hz');
  expect(values()[1]).not.toBe('442 Hz');
  expect(values()[1]).not.toBe('440 Hz');
  expect(feedback()).toBe('');
});

test('Ear practice hides direction on both sides, requires the current pair and withholds the answer again on a fresh trial', async () => {
  const listen = vi.fn(async () => {});
  const stop = vi.fn();
  const draw = vi.spyOn(Math, 'random').mockReturnValue(0);
  await mount('en', listen, stop);
  await pick('Practise by ear');
  expect(listen).not.toHaveBeenCalled();
  expect(values()).toEqual(['0 Hz']);
  expect(find('figure')).toBeNull();
  await pick('Check tuning');
  expect(feedback()).toBe('');
  await play();
  expect(listen.mock.lastCall[0].frequencies).toEqual([440, 437]);
  const hidden = container.querySelector('.beat-tuning').textContent;
  expect(hidden).not.toMatch(/437|too low|too high|Beat rate|cents/);
  await pick('Raise by 0.5 Hz');
  expect(stop).toHaveBeenCalledTimes(1);
  expect(values()).toEqual(['+0.5 Hz']);
  await pick('Check tuning');
  expect(feedback()).toBe('');
  await play();
  await pick('Check tuning');
  expect(stop).toHaveBeenCalledTimes(2);
  expect(feedback()).toContain('too low');
  expect(values()[1]).toBe('437.5 Hz');
  for (let i = 0; i < 6; i++) await pick('Raise by 0.5 Hz');
  expect(button('Raise by 0.5 Hz').getAttribute('aria-disabled')).toBe('true');
  expect(values()).toEqual(['+3 Hz']);
  await play();
  await pick('Check tuning');
  expect(feedback()).toContain('Unison!');
  draw.mockReturnValue(0.999);
  await pick('New attempt');
  await play();
  expect(listen.mock.lastCall[0].frequencies).toEqual([440, 443]);
  expect(container.querySelector('.beat-tuning').textContent).toBe(hidden);
  for (let i = 0; i < 7; i++) await pick('Lower by 0.5 Hz');
  expect(button('Lower by 0.5 Hz').getAttribute('aria-disabled')).toBe('true');
  expect(values()).toEqual(['-3 Hz']);
  await play();
  await pick('Check tuning');
  expect(feedback()).toContain('Unison!');
});

test('A rejected, stalled or cancelled resume cannot enable checking or overwrite another trial', async () => {
  vi.useFakeTimers();
  const pending = [];
  const listen = vi.fn(
    () => new Promise((resolve, reject) => pending.push({ resolve, reject })),
  );
  const stop = vi.fn();
  await mount('en', listen, stop);
  await pick('Practise by ear');
  await play();
  await act(async () => pending[0].reject(new Error('blocked')));
  expect(failure()).toContain('could not start');
  expect(pressed()).toBe(false);
  await play();
  expect(failure()).toBe('');
  await act(async () => vi.advanceTimersByTimeAsync(START_ALLOWANCE * 1000));
  expect(failure()).toContain('could not start');
  expect(stop).toHaveBeenCalledTimes(1);
  await play();
  await pick('New attempt');
  expect(stop).toHaveBeenCalledTimes(2);
  await play();
  await act(async () => {
    pending[1].resolve();
    pending[2].reject(new Error('late'));
  });
  expect(failure()).toBe('');
  expect(pressed()).toBe(true);
  await play();
  expect(pressed()).toBe(false);
  expect(stop).toHaveBeenCalledTimes(3);
  await act(async () => pending[3].resolve());
  await pick('Check tuning');
  expect(feedback()).toBe('');
  await pick('Practise with the graph');
  expect(find('figure')).not.toBeNull();
  expect(values()).toHaveLength(4);
});

test('Shared lesson playback yields ownership, follows page cancellation and stops on unmount', async () => {
  vi.useFakeTimers();
  const listen = vi.fn(async () => {});
  const stop = vi.fn();
  await mount('en', listen, stop);
  const lesson = container.querySelector('.lesson-listen button');
  await act(async () => lesson.click());
  await play();
  expect(lesson.getAttribute('aria-pressed')).toBe('false');
  expect(pressed()).toBe(true);
  await act(async () => lesson.click());
  expect(pressed()).toBe(false);
  await pick('New attempt');
  expect(stop).not.toHaveBeenCalled();
  await play();
  await act(async () => vi.advanceTimersByTimeAsync(4000));
  expect(pressed()).toBe(false);
  await play();
  const key = (name) =>
    act(async () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: name }));
    });
  await key('Tab');
  expect(pressed()).toBe(true);
  await key('Escape');
  expect(pressed()).toBe(false);
  await play();
  const hidden = vi.spyOn(document, 'hidden', 'get');
  for (const value of [false, true]) {
    hidden.mockReturnValue(value);
    await act(async () => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(pressed()).toBe(!value);
  }
  await play();
  await act(async () => {
    window.dispatchEvent(new Event('pagehide'));
  });
  expect(pressed()).toBe(false);
  await play();
  await mount('en');
  expect(stop).toHaveBeenCalledTimes(1);
  expect(find('.listen-button')).toBeNull();
});
