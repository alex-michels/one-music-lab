import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { AlteredLab } from '../../components/altered-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(AlteredLab, props)));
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
const enter = async (name) => {
  page.getByRole('button', { name, exact: true }).element().focus();
  await act(async () => userEvent.keyboard('{Enter}'));
};

test('The small-screen silent route supports a complete keyboard answer and a fresh transposition', async () => {
  await page.viewport(320, 800);
  await mount({ lang: 'en' });
  await choose('Comparison', '7 · German sixth via cadential 6/4');
  await choose('Transposition', 'Up a major second');
  await choose('Voice', 'Bass');
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    expect(host.querySelectorAll('figure svg')).toHaveLength(2);
    for (const control of host.querySelectorAll('button,select')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
  }
  expect(host.querySelector('figure svg title').textContent).toContain('B♭2');
  await choose('Movement in semitones · Soprano', '+1');
  await enter('Neighbor within the tonic');
  await enter('Check reasoning');
  const feedback = () =>
    host.querySelectorAll('fieldset')[1].querySelector('output').textContent;
  expect(feedback()).toContain('motion is right');
  await enter('Augmented dominant');
  await enter('Check reasoning');
  expect(feedback()).toContain('The fifth of V');
  await enter('Next case');
  expect(feedback()).toBe('');
  expect(document.activeElement).toBe(host.querySelector('h3'));
  expect(host.querySelector('[aria-pressed=true]')).toBeNull();
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'Identical E-flat augmented chords sit between different bass goals in generated audio',
  async () => {
    const rate = 24000;
    let context, engine;
    class TestContext extends OfflineContext {
      constructor() {
        super(1, 4 * rate, rate);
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
        return engine.preview(
          plan.frequencies,
          plan.wave,
          plan.gain * 0.25,
          plan.duration,
          plan.spacing,
          plan.voicesPerChord,
        );
      },
      stopSound: () => engine.stopAll(),
    });
    const render = async (name) => {
      await click(name);
      return (await context.startRendering()).getChannelData(0);
    };
    const lastBass = async () => {
      const pcm = await render('Bass');
      let rises = 0;
      for (let i = 1.4 * rate; i < 1.8 * rate; i++)
        if (pcm[i] <= 0 && pcm[i + 1] > 0) rises++;
      return rises / 0.4;
    };
    await choose('Voice', 'Bass');
    expect(context).toBeUndefined();
    const a = await render('Marked chord only');
    expect(a.some((x) => Math.abs(x) > 0.001)).toBe(true);
    expect(Math.abs((await lastBass()) - 103.83)).toBeLessThan(3);
    await choose('Comparison', '2 · Neighbor within the tonic');
    const b = await render('Marked chord only');
    expect(b.every((x, i) => Math.abs(a[i] - x) < 0.00001)).toBe(true);
    expect(Math.abs((await lastBass()) - 155.56)).toBeLessThan(3);
  },
);
