import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { KeyboardFoundations } from '../../components/keyboard-foundations.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(props) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(KeyboardFoundations, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.unstubAllGlobals();
});

test('At phone width both keyboard layouts remain readable and can be answered from the computer keyboard', async () => {
  await page.viewport(320, 720);
  const keys = () => [...container.querySelectorAll('.kf-key button')];
  for (const lang of ['en', 'de', 'ru']) {
    await mount({ lang });
    expect(container.scrollWidth).toBeLessThanOrEqual(
      container.clientWidth + 1,
    );
    expect(keys()).toHaveLength(7);
    for (const key of keys()) {
      expect(key.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
      expect(key.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  }
  keys()[0].focus();
  for (let i = 0; i < 3; i++) await act(async () => userEvent.tab());
  expect(document.activeElement).toBe(keys()[3]);
  await act(async () => userEvent.keyboard('{Enter}'));
  expect(keys()[3].textContent).toBe('фа');
  for (const key of keys())
    expect(key.scrollWidth).toBeLessThanOrEqual(key.clientWidth + 1);
  await act(async () =>
    page.getByRole('button', { name: 'Другая клавиша' }).click(),
  );
  expect(document.activeElement).toBe(container.querySelector('h2'));
  await act(async () => userEvent.tab());
  expect(document.activeElement).toBe(keys()[0]);
  await act(async () =>
    page.getByRole('button', { name: 'Слева от пары', exact: true }).click(),
  );
  expect(keys()[4].textContent).toBe('до');
  const blocks = [...container.querySelectorAll('.kf-trace li span')].map(
    (node) => node.getBoundingClientRect(),
  );
  expect(blocks[0].top).toBe(blocks[1].top);
  expect(blocks[2].top).toBeLessThan(blocks[1].top);
  expect(blocks[2].top).toBe(blocks[3].top);
  expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth + 1);
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'The actual first question has four separate attacks D4 D4 G4 G4, then silence',
  async () => {
    const rate = 48000;
    let context;
    class LessonContext extends OfflineContext {
      constructor() {
        super(1, rate * 3, rate);
        context = this;
      }
      // Offline contexts start only when explicitly rendered.
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', LessonContext);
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
    expect(context).toBeUndefined();
    await act(async () =>
      page.getByRole('button', { name: 'Play the pattern' }).click(),
    );
    const samples = (await context.startRendering()).getChannelData(0);
    const amplitude = (start, end) => {
      let peak = 0;
      for (let i = Math.round(start * rate); i < Math.round(end * rate); i++)
        peak = Math.max(peak, Math.abs(samples[i]));
      return peak;
    };
    for (const [i, hz] of [294, 294, 392, 392].entries()) {
      const start = 0.65 * i;
      // Silence immediately before each attack distinguishes repeats from a hold.
      expect(amplitude(start, start + 0.009)).toBeLessThan(0.001);
      expect(amplitude(start + 0.1, start + 0.4)).toBeGreaterThan(0.01);
      let cycles = 0;
      for (
        let n = Math.round((start + 0.1) * rate);
        n < Math.round((start + 0.4) * rate);
        n++
      )
        if (samples[n - 1] <= 0 && samples[n] > 0) cycles++;
      expect(Math.abs(cycles / 0.3 - hz)).toBeLessThan(4);
    }
    expect(amplitude(2.65, 3)).toBeLessThan(0.001);
  },
);
