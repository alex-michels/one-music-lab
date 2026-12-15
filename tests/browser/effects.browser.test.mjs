import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { EffectsLab } from '../../components/effects-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import { effectSteps, recipes } from '../../lib/effects.ts';
import { planListenStep } from '../../lib/lesson-listening.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let container, root;
async function mount(lang, props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(EffectsLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
});
const all = (s) => [...container.querySelectorAll(s)];
const click = (i, selector = 'fieldset > div > button') =>
  act(async () => page.elementLocator(all(selector)[i]).click());
const select = (i, v) =>
  act(async () =>
    page.elementLocator(all('select')[i]).selectOptions(String(v)),
  );
const answer = () => all('fieldset > output').at(-1).textContent;
test('Silent learner can find the cause of an incorrect patch, compare peaks and reset each task at mobile width', async () => {
  await page.viewport(320, 800);
  await mount('ru');
  expect(all('.listen-button')).toHaveLength(0);
  expect(all('svg rect')).toHaveLength(140);
  expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth + 1);
  expect(all('output')[0].textContent).toContain('A 0,036 · B 0,036');
  await click(0);
  expect(answer()).toContain('знак');
  await select(0, -9);
  expect(answer()).toBe('');
  await click(0);
  expect(answer()).toContain('подходят');
  await click(1);
  await click(0);
  expect(answer()).toContain('превышение');
  await select(1, 4);
  await click(0);
  expect(answer()).toContain('12 отсчётов');
  await select(2, 200);
  await click(0);
  expect(answer()).toContain('подходят');
  const bars = all('rect').map((r) => r.height.baseVal.value);
  expect(Math.max(...bars)).toBeCloseTo(54);
  // Compare the graph with the numeric readout. A compressed signal may
  // still have a higher peak after the whole-clip level match.
  const [a, b] = all('fieldset > output')[0]
    .textContent.split('Пик · ')[1]
    .match(/0,\d{3}/g)
    .map((value) => Number(value.replace(',', '.')));
  expect(
    Math.max(...bars.slice(0, 70)) / Math.max(...bars.slice(70)),
  ).toBeCloseTo(a / b, 2);
  expect(Math.max(...bars.slice(25, 70))).toBe(0);
  expect(Math.max(...bars.slice(95))).toBeGreaterThan(1);
  await click(1);
  await select(0, 9);
  await select(1, 2);
  await click(0);
  expect(answer()).toContain('отражений');
  await select(3, 300);
  await click(0);
  expect(answer()).toContain('подходят');
  await click(2);
  expect(all('select').map((el) => el.value)).toEqual(['0', '1', '0', '0']);
  expect(answer()).toBe('');
  await click(1);
  await select(2, 100);
  await select(3, 600);
  await click(0);
  expect(answer()).toContain('подходят');
  await click(1);
  expect(all('legend')[0].textContent).toContain('1/4');
});

test('Switching languages retains the settings and changing a stage stops a user-initiated comparison', async () => {
  const props = { listen: vi.fn(async () => {}), stopSound: vi.fn() };
  await mount('en', props);
  expect(all('.listen-note')[0].textContent).toContain(
    'generated on this device',
  );
  await select(2, 200);
  expect(props.listen).not.toHaveBeenCalled();
  await click(1, '.listen-button');
  const sample = props.listen.mock.calls[0][0].sample;
  expect(sample.pcm.slice(6200).some((v) => Math.abs(v) > 0.01)).toBe(true);
  await select(3, 600);
  expect(props.stopSound).toHaveBeenCalledOnce();
  await mount('de', props);
  expect(all('select').map((el) => el.value)).toEqual(['0', '1', '200', '600']);
  expect(container.textContent).toContain('Nachhallzeit');
  await click(0, '.listen-button');
  expect(
    props.listen.mock.calls[1][0].sample.pcm.slice(6200).every((v) => v === 0),
  ).toBe(true);
  await mount('de');
  expect(props.stopSound).toHaveBeenCalledTimes(2);
});

const Offline =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
test.skipIf(!Offline)(
  'A real 48 kHz resampling graph preserves the level match and the distinct extra reflection',
  async () => {
    class Context extends Offline {
      constructor() {
        super(1, 72000, 48000);
      }
      resume() {
        return Promise.resolve();
      }
    }
    const frames = [];
    for (const step of effectSteps(recipes[1].target)) {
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
      frames.push((await engine.context.startRendering()).getChannelData(0));
    }
    const energy = (x) => x.reduce((s, v) => s + v * v, 0);
    const [dry, wet] = frames;
    expect(energy(wet) / energy(dry)).toBeCloseTo(1, 2);
    expect(energy(dry.slice(26000))).toBeLessThan(0.0001);
    expect(energy(wet.slice(26000))).toBeGreaterThan(0.1);
    expect(energy(wet.slice(67200))).toBeLessThan(0.0001);
  },
);
