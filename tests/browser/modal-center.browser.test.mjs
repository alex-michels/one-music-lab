import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { ModalCenterLab } from '../../components/modal-center-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(ModalCenterLab, props)));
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

test('The silent route fits a small screen, shows proportional durations and accepts evidence for a centre other than the final note', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    const durations = [...host.querySelectorAll('fieldset small')];
    expect(durations).toHaveLength(12);
    const widths = durations
      .slice(0, 3)
      .map((text) => text.parentElement.getBoundingClientRect().width);
    expect(Math.abs(widths[0] - widths[1])).toBeLessThan(1);
    expect(Math.abs(widths[2] - widths[0] * 2)).toBeLessThan(1);
    for (const control of host.querySelectorAll('button,select')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
  }
  await click('Next phrase');
  await choose('Centre', 'D');
  await choose('Supporting bars', '1, 2, 3');
  await choose('Major tonic', 'C');
  await choose('Mode', 'Mixolydian');
  await click('Check phrase');
  const feedback = () =>
    host.querySelectorAll('fieldset')[1].querySelector('output').textContent;
  expect(feedback()).toContain('long notes');
  await choose('Centre', 'G');
  expect(feedback()).toBe('');
  const checkPhrase = page
    .getByRole('button', { name: 'Check phrase', exact: true })
    .element();
  checkPhrase.focus();
  expect(document.activeElement).toBe(checkPhrase);
  await act(async () => userEvent.keyboard('{Enter}'));
  await expect.poll(feedback).toContain('G · Mixolydian');
  await choose('Upper layer', 'D major');
  expect(host.querySelectorAll('fieldset')[2].textContent).toContain('bitonal');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'The first phrase holds D4 at bars one, three and four and B4 at bar two in real Web Audio',
  async () => {
    const rate = 24000;
    let context, engine;
    class TestContext extends OfflineContext {
      constructor() {
        super(1, 7 * rate, rate);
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
          plan.pulses,
        );
      },
      stopSound: () => engine.stopAll(),
    });
    expect(context).toBeUndefined();
    await click('Phrase');
    const pcm = (await context.startRendering()).getChannelData(0);
    for (const [bar, hz] of [293.66, 493.88, 293.66, 293.66].entries()) {
      const start = Math.round((1.5 * bar + 0.85) * rate);
      let rises = 0;
      for (let i = start; i < start + rate / 2; i++)
        if (pcm[i] <= 0 && pcm[i + 1] > 0) rises++;
      expect(Math.abs(2 * rises - hz)).toBeLessThan(3);
    }
    expect(pcm.slice(Math.round(6.2 * rate)).every((x) => x === 0)).toBe(true);
  },
);
