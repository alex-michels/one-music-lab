import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { TimbreWorkshop } from '../../components/timbre-workshop.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(TimbreWorkshop, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  host = root = null;
  vi.unstubAllGlobals();
});
const choose = (name, option) =>
  act(async () =>
    page.getByRole('combobox', { name, exact: true }).selectOptions(option),
  );
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const keys = (sequence) => act(async () => userEvent.keyboard(sequence));

test('A silent comparison at phone width shows three graphs with readable numeric alternatives, answerable by keyboard', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    for (const element of host.querySelectorAll('button,select')) {
      expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
    expect(host.querySelectorAll('figure')).toHaveLength(3);
    for (const figure of host.querySelectorAll('figure')) {
      expect(figure.textContent).toContain('1300');
      expect(figure.querySelectorAll('li')).toHaveLength(5);
      expect(
        figure.querySelector('svg').getBoundingClientRect().width,
      ).toBeGreaterThan(150);
      expect(figure.querySelectorAll('circle')).toHaveLength(5);
    }
  }
  const [mix, models, pair] = host.querySelectorAll('fieldset');
  await choose('k = 3 · 660 Hz', '0');
  expect(mix.querySelector('li').textContent).toContain('100 %');
  await choose('Environment', 'Reflecting room');
  expect(models.querySelectorAll('output')[1].textContent).toContain(
    'does not apply',
  );
  pair.querySelector('select').focus();
  await keys('s');
  await keys('{Tab}');
  expect(document.activeElement.textContent).toBe('Check');
  await keys('{Enter}');
  expect(pair.querySelector('output').textContent).toContain('Correct.');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'The offline Web Audio signal contains the selected harmonics in proportion and follows attack, sustain and release',
  async () => {
    const rate = 24000;
    let context, engine;
    class TimbreContext extends OfflineContext {
      constructor() {
        super(1, rate * 3, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', TimbreContext);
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
          plan.voicesPerChord,
          plan.pulses,
          plan.envelope,
        );
      },
      stopSound: () => engine.stopAll(),
    });
    await choose('A · Attack', '600 ms');
    await choose('R · Release', '800 ms');
    expect(context).toBeUndefined();
    await click('My sound');
    const samples = (await context.startRendering()).getChannelData(0);
    // 100 ms spans a whole number of cycles at each harmonic, including 220 Hz.
    function amplitude(hz, start) {
      let sine = 0,
        cosine = 0;
      for (let i = 0; i < rate / 10; i++) {
        const sample = samples[Math.round(start * rate) + i];
        const angle = (2 * Math.PI * hz * i) / rate;
        sine += sample * Math.sin(angle);
        cosine += sample * Math.cos(angle);
      }
      return (20 * Math.hypot(sine, cosine)) / rate;
    }
    const held = amplitude(220, 1);
    expect(held).toBeGreaterThan(0.001);
    expect(amplitude(660, 1) / held).toBeCloseTo(0.5, 2);
    for (const absent of [440, 880, 1100])
      expect(amplitude(absent, 1)).toBeLessThan(held * 0.01);
    expect(amplitude(220, 0.11) / held).toBeCloseTo(0.5, 1);
    expect(amplitude(220, 0.41) / held).toBeCloseTo(1.5, 1);
    expect(amplitude(220, 0.66) / held).toBeCloseTo(1.5, 1);
    expect(amplitude(220, 1.76) / held).toBeCloseTo(0.5, 1);
    expect(
      samples
        .subarray(Math.round(2.3 * rate))
        .every((x) => Math.abs(x) < 0.0001),
    ).toBe(true);
  },
);
