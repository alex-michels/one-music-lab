import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { ResonanceLab } from '../../components/resonance-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(ResonanceLab, props)));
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

test('At phone width both graphs have numeric alternatives and the pressure mode and source controls work without audio', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    for (const element of host.querySelectorAll('select')) {
      expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
    expect(host.querySelectorAll('svg')).toHaveLength(2);
    for (const chart of host.querySelectorAll('svg'))
      expect(chart.getBoundingClientRect().width).toBeGreaterThan(145);
    expect(host.querySelectorAll('thead th[scope="col"]')).toHaveLength(4);
    expect(host.querySelectorAll('tbody th[scope="row"]')).toHaveLength(5);
  }
  const [pipes, voice, brass] = host.querySelectorAll('fieldset');
  await choose('Left end', 'Closed');
  pipes.querySelectorAll('select')[2].focus();
  await act(async () => userEvent.keyboard('2'));
  expect(pipes.querySelector('output').textContent).toContain(
    '3 × 170 = 510 Hz',
  );
  expect(pipes.querySelectorAll('circle')).toHaveLength(2);
  await choose('Lower peak R₁', '660 Hz');
  expect(voice.querySelector('output').textContent).toContain(
    'component 660 Hz',
  );
  await choose('Lower harmonic', '4');
  expect(brass.querySelector('output').textContent).toContain('386.31 cents');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'Rendered pipe modes exclude harmonic two at a closed end. The filter boosts an existing harmonic without shifting its frequency',
  async () => {
    const rate = 24000;
    let context, engine;
    class PipeContext extends OfflineContext {
      constructor() {
        super(1, rate * 5, rate);
        context = this;
      }
      resume() {
        return Promise.resolve();
      }
    }
    vi.stubGlobal('AudioContext', PipeContext);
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
    async function render(name) {
      await click(name);
      const samples = (await context.startRendering()).getChannelData(0);
      return (hz) => {
        let sine = 0,
          cosine = 0;
        for (let i = 0; i < rate / 5; i++) {
          const sample = samples[rate / 2 + i];
          const angle = (2 * Math.PI * hz * i) / rate;
          sine += sample * Math.sin(angle);
          cosine += sample * Math.cos(angle);
        }
        return (10 * Math.hypot(sine, cosine)) / rate;
      };
    }
    await choose('Left end', 'Closed');
    expect(context).toBeUndefined();
    const stopped = await render('Closed on the left');
    for (const peak of [170, 510, 850, 1190])
      expect(stopped(peak)).toBeGreaterThan(0.0001);
    expect(stopped(340)).toBeLessThan(stopped(170) * 0.01);
    const before = await render('Source alone');
    const after = await render('After filtering');
    expect(before(440) / before(220)).toBeCloseTo(0.5, 2);
    expect(after(440) / after(220)).toBeCloseTo(3, 2);
    expect(after(330)).toBeLessThan(after(220) * 0.01);
  },
);
