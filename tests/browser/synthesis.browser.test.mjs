import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { SynthesisLab } from '../../components/synthesis-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(SynthesisLab, props)));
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

test('Patch tasks support silent keyboard use and readable comparisons on a narrow device', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    host.querySelector('button').focus();
    await act(async () => userEvent.keyboard('{Enter}'));
    expect(host.querySelector('output').textContent.length).toBeGreaterThan(15);
    for (const control of host.querySelectorAll('select,button')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
  }
  await choose('Synthesis method', 'Grains');
  await choose('Window', 'Hann');
  await choose('Starts per second', '50');
  await click('Check B');
  expect(host.querySelector('output').textContent).toContain('49 complete');
  expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
  await choose('Synthesis method', 'Plucked string');
  expect(host.textContent).toContain('436.3636 Hz');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'Rendered FM adds sidebands on either side while the reference keeps its carrier',
  async () => {
    const rate = 24000;
    let context, engine;
    class TestContext extends OfflineContext {
      constructor() {
        super(1, 2 * rate, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', TestContext);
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
      return (await context.startRendering()).getChannelData(0);
    };
    const amplitude = (pcm, f) => {
      let re = 0,
        im = 0;
      for (let i = rate / 4; i < (rate * 3) / 4; i++) {
        const phase = (2 * Math.PI * f * i) / rate;
        re += pcm[i] * Math.cos(phase);
        im += pcm[i] * Math.sin(phase);
      }
      return (4 * Math.hypot(re, im)) / rate;
    };
    await choose('FM index', '1');
    expect(context).toBeUndefined();
    const a = await play('Reference A');
    const b = await play('Patch B');
    const carrier = amplitude(a, 440);
    expect(carrier).toBeGreaterThan(0.0001);
    for (const f of [330, 550]) {
      expect(amplitude(a, f)).toBeLessThan(0.01 * carrier);
      expect(amplitude(b, f)).toBeGreaterThan(0.35 * carrier);
    }
  },
);
