import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { SpatialLab } from '../../components/spatial-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(SpatialLab, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  root = host = null;
  vi.unstubAllGlobals();
});
const choose = (name, option) =>
  act(async () =>
    page.getByRole('combobox', { name, exact: true }).selectOptions(option),
  );
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());

test('A silent learner can reveal the octave structure without rating their hearing and inspect the timing at phone width', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    const reveal = host.querySelector('button[aria-expanded]');
    reveal.focus();
    await act(async () => userEvent.keyboard('{Enter}'));
    expect(reveal.getAttribute('aria-expanded')).toBe('true');
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    for (const control of host.querySelectorAll('select,button')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
    await act(async () => userEvent.keyboard('{Enter}'));
  }
  await choose('Comparison', 'Channel delay');
  expect(host.querySelector('figure').textContent).toContain('Left · 0.5 ms');
  await choose('Pattern', 'Tritone pair');
  await choose('First pitch class', '11');
  await click('Show or hide construction');
  expect(host.textContent).toContain('11 → 5');
  expect(host.textContent).toContain('The two paths are equal.');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'Rendered stereo keeps the requested time shift and mono removes it. Pan moves channel energy without a timing offset',
  async () => {
    const rate = 24000;
    let context, engine;
    class SpatialContext extends OfflineContext {
      constructor() {
        super(2, rate * 2, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', SpatialContext);
    await mount({
      lang: 'en',
      listen: (plan) => {
        engine = new AudioEngine();
        return engine.previewSample(plan.sample, plan.gain * 0.25);
      },
      stopSound: () => engine.stopAll(),
    });
    const play = async (name) => {
      await click(name);
      const signal = await context.startRendering();
      return [signal.getChannelData(0), signal.getChannelData(1)];
    };
    const energy = (pcm) => pcm.reduce((sum, x) => sum + x * x, 0);
    const firstPeak = (pcm) =>
      pcm.indexOf(pcm.slice(0, rate / 4).reduce((p, x) => Math.max(p, x), 0));
    expect(context).toBeUndefined();
    const [panLeft, panRight] = await play('Stereo example');
    expect(energy(panLeft)).toBeGreaterThan(5 * energy(panRight));
    expect(firstPeak(panLeft)).toBe(firstPeak(panRight));
    await choose('Comparison', 'Channel delay');
    const [left, right] = await play('Stereo example');
    expect(firstPeak(left) - firstPeak(right)).toBe(12);
    expect(energy(left) / energy(right)).toBeCloseTo(1, 3);
    const [sum, duplicate] = await play('Mono mix');
    expect(energy(sum)).toBeGreaterThan(0);
    expect(sum.every((x, i) => x === duplicate[i])).toBe(true);
    await choose('Comparison', 'HRTF filter');
    const [dryA, dryB] = await play('Dry mono');
    expect(energy(dryA)).toBeGreaterThan(0);
    expect(energy(dryB)).toBeCloseTo(energy(dryA), 5);
  },
);
