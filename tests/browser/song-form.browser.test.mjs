import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, test, expect, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { SongLab } from '../../components/song-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(SongLab, props)));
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
const keys = (sequence) => act(async () => userEvent.keyboard(sequence));

test('A silent learner can read, answer from a keyboard, set a text to two bars and copy a draft at phone width', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    for (const element of host.querySelectorAll(
      'button,select,input,textarea',
    )) {
      expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
    for (const staff of host.querySelectorAll('svg.staff')) {
      expect(staff.getBoundingClientRect().width).toBeGreaterThan(110);
      expect(staff.querySelectorAll('[data-barline]')).toHaveLength(2);
      expect(staff.querySelector('title').textContent.length).toBeGreaterThan(
        8,
      );
    }
  }
  const task = host.querySelector('fieldset');
  await choose('Line map', 'A B');
  task.querySelectorAll('select')[1].focus();
  await keys('a');
  await keys('{Tab}');
  expect(document.activeElement.textContent).toBe('Check map');
  await keys('{Enter}');
  expect(task.querySelector('output').textContent).toContain('Correct');
  await choose('Song plan', 'A · B · A');
  const text = host.querySelectorAll('input')[2];
  await act(async () => userEvent.fill(text, 'Blue sky'));
  expect(text.getAttribute('aria-invalid')).toBe('true');
  await act(async () => userEvent.fill(text, 'Blue sky at dusk'));
  expect(text.getAttribute('aria-invalid')).toBe('false');
  expect(
    [...host.querySelectorAll('bdi')].slice(-4).map((n) => n.textContent),
  ).toEqual(['Blue', 'sky', 'at', 'dusk']);
  const draft = host.querySelector('textarea[readonly]');
  draft.focus();
  await keys('{Control>}a{/Control}');
  expect(draft.selectionEnd - draft.selectionStart).toBe(draft.value.length);
  expect(draft.value).toContain('Blue sky at dusk');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'A gesture plays the draft in ABA order. The slower harmonic comparison places the authored tune over V then I',
  async () => {
    const rate = 24000;
    let context, engine;
    class LineContext extends OfflineContext {
      constructor() {
        super(1, rate * 8, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', LineContext);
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
    await choose('Song plan', 'A · B · A');
    expect(context).toBeUndefined();
    await click('Whole tune');
    const melody = (await context.startRendering()).getChannelData(0);
    const frequencies = [
      261.63, 329.63, 349.23, 392, 392, 440, 293.66, 261.63, 261.63, 329.63,
      349.23, 392,
    ];
    for (const [i, hz] of frequencies.entries()) {
      const start = Math.round((i * 0.65 + 0.12) * rate);
      let cycles = 0;
      for (let n = start; n < start + rate * 0.4; n++)
        if (melody[n - 1] <= 0 && melody[n] > 0) cycles++;
      expect(Math.abs(cycles - hz * 0.4)).toBeLessThanOrEqual(1);
    }
    await click('Last two chords B');
    const harmony = (await context.startRendering()).getChannelData(0);
    function strength(hz, from) {
      let sine = 0,
        cosine = 0;
      for (let i = 0; i < rate * 0.65; i++) {
        const sample = harmony[i + Math.round(from * rate)];
        const angle = (2 * Math.PI * hz * i) / rate;
        sine += sample * Math.sin(angle);
        cosine += sample * Math.cos(angle);
      }
      return (2 * Math.hypot(sine, cosine)) / (rate * 0.65);
    }
    for (const hz of [98, 293.66])
      expect(strength(hz, 0.12)).toBeGreaterThan(0.004);
    for (const hz of [130.81, 261.63])
      expect(strength(hz, 1.17)).toBeGreaterThan(0.004);
    expect(strength(98, 1.17)).toBeLessThan(0.001);
    expect(strength(130.81, 0.12)).toBeLessThan(0.001);
    expect(
      harmony.subarray(rate * 2.2).every((value) => Math.abs(value) < 0.0001),
    ).toBe(true);
  },
);
