import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { BeatTuning } from '../../components/beat-tuning.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(props) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(BeatTuning, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.unstubAllGlobals();
});
const press = (keys) => act(async () => userEvent.keyboard(keys));
const tab = () => act(async () => userEvent.tab());
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());

test('The localized silent exercise fits a phone and can be completed from the keyboard', async () => {
  await page.viewport(320, 720);
  for (const lang of ['en', 'de', 'ru']) {
    await mount({ lang });
    expect(container.scrollWidth).toBeLessThanOrEqual(
      container.clientWidth + 1,
    );
    for (const button of container.querySelectorAll('button'))
      expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    const graph = container.querySelector('figure svg');
    expect(graph.getBoundingClientRect().width).toBeGreaterThan(220);
    expect(graph.querySelector('polyline').getBBox().height).toBeGreaterThan(
      95,
    );
  }
  container.querySelector('h2').focus();
  await tab();
  expect(document.activeElement.textContent).toContain('Понизить');
  for (let i = 0; i < 4; i++) await press('{Enter}');
  expect(container.querySelector('polyline').getBBox().height).toBe(0);
  await tab();
  await tab();
  await press(' ');
  expect(container.querySelector('output').textContent).toContain('Унисон!');
  await tab();
  await press('{Enter}');
  expect(document.activeElement).toBe(container.querySelector('h2'));
  expect(container.querySelector('polyline').getBBox().height).toBeGreaterThan(
    95,
  );
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  '440 and 440.5 Hz cancel at one and three seconds. One more step produces a steady 440 Hz tone',
  async () => {
    const rate = 48000;
    let context;
    class PairContext extends OfflineContext {
      constructor() {
        super(1, rate * 4.25, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', PairContext);
    let engine;
    await mount({
      lang: 'en',
      listen: (plan) => {
        engine = new AudioEngine();
        return engine.preview(
          plan.frequencies,
          plan.wave,
          plan.gain * 0.25,
          plan.duration,
          plan.spacing,
        );
      },
      stopSound: () => engine.stopAll(),
    });
    for (let i = 0; i < 3; i++) await click('Lower by 0.5 Hz');
    expect(context).toBeUndefined();
    for (const tuned of [false, true]) {
      if (tuned) await click('Lower by 0.5 Hz');
      await click('Play both tones');
      const samples = (await context.startRendering()).getChannelData(0);
      function peak(from, to) {
        let level = 0;
        for (let i = Math.round(from * rate); i < Math.round(to * rate); i++)
          level = Math.max(level, Math.abs(samples[i]));
        return level;
      }
      expect(peak(0, 0.009)).toBeLessThan(0.001);
      const crest = peak(2, 2.02);
      expect(crest).toBeGreaterThan(0.03);
      expect(crest).toBeLessThan(0.1);
      for (const second of [1, 3]) {
        const trough = peak(second, second + 0.02);
        if (tuned) expect(trough).toBeCloseTo(crest, 3);
        else expect(trough).toBeLessThan(crest / 20);
      }
      if (tuned) {
        let cycles = 0;
        for (let i = rate; i < 3 * rate; i++)
          if (samples[i - 1] <= 0 && samples[i] > 0) cycles++;
        expect(Math.abs(cycles - 880)).toBeLessThanOrEqual(1);
      }
      expect(peak(4.1, 4.25)).toBeLessThan(0.001);
    }
  },
);
