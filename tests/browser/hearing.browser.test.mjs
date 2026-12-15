import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { HearingLab } from '../../components/hearing-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import { planListenStep } from '../../lib/lesson-listening.ts';
import { maskSteps } from '../../lib/hearing.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(HearingLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const all = (s) => [...container.querySelectorAll(s)];
const select = (i, value) =>
  act(async () =>
    page.elementLocator(all('select')[i]).selectOptions(String(value)),
  );
const click = (i) =>
  act(async () => page.elementLocator(all('.listen-button')[i]).click());
const result = () => find('fieldset > output').textContent;
const note = () => find('fieldset > output:last-of-type').textContent;

test('At 320 px a silent reader sees an unchanged delayed probe and moving background, with no score or advice to turn up', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(find('.lesson-listen')).toBeNull();
  expect(container.textContent).toContain('Не прибавляйте громкость');
  expect(find('figcaption').textContent).toContain('300–900 мс');
  expect(result()).toContain('940 · 956');
  expect(note()).toContain('расстояние');
  const probe = find('circle').cx.baseVal.value;
  const lines = () =>
    all('line[stroke-width="2"]:not([stroke-dasharray])').map(
      (l) => l.x1.baseVal.value,
    );
  const close = lines();
  expect(close).toHaveLength(8);
  expect(close[0]).toBeLessThan(probe);
  expect(close.at(-1)).toBeGreaterThan(probe);
  await select(2, 1);
  expect(note()).toContain('оставаться слышимым');
  await select(2, 2);
  expect(note()).toContain('порога обнаружения');
  await select(2, 3);
  expect(note()).toContain('не оценивается');
  await select(1, 1);
  expect(result()).toContain('1640 · 1656');
  expect(find('circle').cx.baseVal.value).toBe(probe);
  expect(lines()[0]).toBeGreaterThan(close.at(-1));
  expect(all('select')[2].value).toBe('0');
  await render('de');
  expect(result()).toContain('1000 Hz');
  expect(result()).toContain('Filtermitte');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('Switch spectra without sound. The first line vanishes, then the period halves for the even series.', async () => {
  await page.viewport(320, 840);
  await render('de');
  await select(0, 1);
  expect(find('figcaption').textContent).toContain('440 · 660 · 880 · 1100 Hz');
  expect(result()).toContain('220 Hz · T ≈ 4,545 ms');
  expect(result()).toContain('erste Linie fehlt');
  const bars = () =>
    all('svg g')
      .map((g, i) => (g.querySelector('rect') ? i + 1 : null))
      .filter(Boolean);
  expect(bars()).toEqual([2, 3, 4, 5]);
  await select(2, 0);
  expect(bars()).toEqual([1, 2, 3, 4]);
  expect(result()).toContain('4,545 ms');
  await select(2, 2);
  expect(bars()).toEqual([2, 4, 6, 8]);
  expect(result()).toContain('440 Hz · T ≈ 2,273 ms');
  await select(1, 250);
  expect(find('figcaption').textContent).toContain(
    '500 · 1000 · 1500 · 2000 Hz',
  );
  expect(result()).toContain('500 Hz · T ≈ 2 ms');
  find('summary').focus();
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(find('details').open).toBe(true);
  expect(find('details').textContent).toContain('verdoppelt');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});

test('The contour and research comparisons remain visual with audio enabled. Change the anchor, then the study outcome.', async () => {
  const props = { listen: vi.fn(), stopSound: vi.fn() };
  await render('en', props);
  await select(0, 2);
  expect(find('.lesson-listen')).toBeNull();
  expect(result()).toContain('40 phon → 1000 Hz · 40 dB SPL');
  const highlighted = () => find('path[stroke-dasharray="none"]');
  const rise = () => {
    const line = highlighted();
    return (
      line.getPointAtLength(line.getTotalLength()).y -
      line.getPointAtLength(0).y
    );
  };
  const lower = rise();
  await select(1, 1);
  expect(result()).toContain('60 phon → 1000 Hz · 60 dB SPL');
  expect(rise()).toBeGreaterThan(0);
  expect(rise()).toBeLessThan(lower);
  await select(0, 3);
  expect(find('.lesson-listen')).toBeNull();
  expect(container.textContent).toContain('48 starters');
  expect(result()).toContain('13.9% → 31.7%');
  expect(result()).toContain('No statistically clear increase');
  await select(1, 1);
  expect(result()).toContain('2.62 → 1.50 semitones');
  expect(result()).toContain('also got smaller');
  await render('ru', props);
  expect(result()).toContain('2,62 → 1,50 полутона');
  await act(async () => page.elementLocator(find('summary')).click());
  expect(find('details').open).toBe(true);
  expect(find('details').textContent).toContain('Оба ответа неточны');
  expect(props.listen).not.toHaveBeenCalled();
});

test('Clicks alone request playback. Moving the band, changing ranks or changing investigation cancels the last comparison.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  expect(props.listen).not.toHaveBeenCalled();
  expect(all('.listen-button')).toHaveLength(3);
  await click(2);
  const plan = props.listen.mock.calls[0][0];
  expect(plan.total).toBe(1.2);
  expect(plan.sample.pcm).toHaveLength(14400);
  expect(find('.listen-status').textContent).toContain(
    'Nearby tones with probe',
  );
  await select(1, 1);
  expect(props.stopSound).toHaveBeenCalledTimes(1);
  expect(find('.listen-button[aria-pressed="true"]')).toBeNull();
  expect(props.listen).toHaveBeenCalledTimes(1);
  await click(1);
  expect(find('.listen-status').textContent).toContain('Distant tones alone');
  await select(0, 1);
  expect(props.stopSound).toHaveBeenCalledTimes(2);
  await click(0);
  expect(props.listen.mock.calls[2][0].frequencies).toEqual([
    440, 660, 880, 1100,
  ]);
  await select(2, 2);
  expect(props.stopSound).toHaveBeenCalledTimes(3);
  await click(0);
  expect(props.listen.mock.calls[3][0].frequencies).toEqual([
    440, 880, 1320, 1760,
  ]);
  await render();
  expect(props.stopSound).toHaveBeenCalledTimes(4);
  expect(find('.listen-button')).toBeNull();
});

// Packaged WebKit may lack Web Audio. All DOM and PCM assertions still run.
const Offline =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = Offline ? test : test.skip;
audioTest(
  'Real Web Audio renders the added probe only in the middle of the background and stops by itself',
  async () => {
    class Context extends Offline {
      constructor() {
        super(1, 67200, 48000);
      }
      resume() {
        return Promise.resolve();
      }
    }
    async function renderSample(step) {
      const original = globalThis.AudioContext;
      let engine;
      globalThis.AudioContext = Context;
      try {
        engine = new AudioEngine();
      } finally {
        globalThis.AudioContext = original;
      }
      const { sample, gain } = planListenStep(step);
      await engine.previewSample(sample, gain);
      return (await engine.context.startRendering()).getChannelData(0);
    }
    const [, alone, withProbe] = maskSteps('near');
    const background = await renderSample(alone);
    const mix = await renderSample(withProbe);
    const delta = mix.map((v, i) => v - background[i]);
    const peak = (data, start, end) =>
      data.slice(start, end).reduce((p, v) => Math.max(p, Math.abs(v)), 0);
    expect(peak(background, 4800, 9600)).toBeGreaterThan(0.001);
    expect(peak(delta, 4800, 9600)).toBeLessThan(0.00001);
    expect(peak(delta, 19200, 38400)).toBeGreaterThan(0.001);
    expect(peak(delta, 48000, 52800)).toBeLessThan(0.00001);
    expect(peak(mix, 60000)).toBeLessThan(0.00001);
  },
);
