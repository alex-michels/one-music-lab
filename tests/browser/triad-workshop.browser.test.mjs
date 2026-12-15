import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { userEvent, page } from 'vitest/browser';
import { TriadWorkshop } from '../../components/triad-workshop.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(TriadWorkshop, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  root = host = null;
  vi.unstubAllGlobals();
});
const tab = () => act(async () => userEvent.tab());
const press = (key) => act(async () => userEvent.keyboard(key));
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());

test('A silent lesson fits a narrow screen. Keyboard navigation reaches all four answers and starts a fresh task', async () => {
  await page.viewport(320, 720);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    for (const control of host.querySelectorAll('select,button'))
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    for (const svg of host.querySelectorAll('.staff')) {
      expect(svg.getBoundingClientRect().width).toBeGreaterThan(115);
      expect(svg.querySelector('title').textContent.length).toBeGreaterThan(6);
    }
  }
  const heading = host.querySelector('h3');
  heading.focus();
  await tab();
  const exercise = host.querySelectorAll('fieldset')[1];
  const fields = exercise.querySelectorAll('select');
  expect(document.activeElement).toBe(fields[0]);
  // The first G in chromatic order is G♭. Cycle to G natural.
  for (const [i, key] of ['gg', 'ma', 't', 'r'].entries()) {
    await tab();
    expect(document.activeElement).toBe(fields[i + 1]);
    await press(key);
  }
  await tab();
  await press('{Enter}');
  expect(exercise.querySelector('output').textContent).toContain('Correct');
  expect(exercise.textContent).toContain('G/B');
  for (let i = 0; i < 3; i++) await tab();
  await press(' ');
  expect(document.activeElement).toBe(heading);
  expect(exercise.querySelector('title').textContent).toBe('A4, F5, D6');
  expect(exercise.querySelector('output').textContent).toBe('');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'User gestures render E4–C5–G5 as three attacks or one spread C/E chord with no residual sound',
  async () => {
    const rate = 48000;
    let context;
    class ChordContext extends OfflineContext {
      constructor() {
        super(1, rate * 2.2, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', ChordContext);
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
    const group = page.getByRole('group', { name: 'Compare voicings' });
    const choose = (name, option) =>
      act(async () =>
        group.getByRole('combobox', { name }).selectOptions(option),
      );
    await choose('Member in the bass', 'Third');
    await choose('Spacing', 'Lift the middle voice one octave');
    expect(context).toBeUndefined();
    expect(host.querySelector('title').textContent).toBe('E4, C5, G5');
    const pitches = [329.628, 523.251, 783.991];
    for (const block of [false, true]) {
      await click(block ? 'All three together' : 'Low to high');
      const samples = (await context.startRendering()).getChannelData(0);
      // Measure Fourier components in the steady part of each attack.
      function magnitude(hz, from) {
        let sine = 0,
          cosine = 0;
        const start = Math.round(from * rate),
          length = rate * 0.4;
        for (let i = 0; i < length; i++) {
          const phase = (2 * Math.PI * hz * i) / rate;
          const sample = samples[start + i];
          sine += sample * Math.sin(phase);
          cosine += sample * Math.cos(phase);
        }
        return (2 * Math.hypot(sine, cosine)) / length;
      }
      for (const [i, hz] of pitches.entries()) {
        const from = block ? 0.12 : 0.12 + i * 0.65;
        const strength = magnitude(hz, from);
        expect(strength).toBeGreaterThan(0.004);
        expect(magnitude(392, from)).toBeLessThan(strength / 20);
        if (!block)
          expect(magnitude(pitches[(i + 1) % 3], from)).toBeLessThan(
            strength / 20,
          );
      }
      expect(
        samples.subarray(rate * 2).every((sample) => Math.abs(sample) < 0.0001),
      ).toBe(true);
    }
  },
);
