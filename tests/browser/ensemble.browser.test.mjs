import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { EnsembleLab } from '../../components/ensemble-lab.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import { glyphs } from '../../lib/glyphs.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(EnsembleLab, props)));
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

test('Aligned notes stay on screen. Keyboard-only readers can enter a new line and check the sounding register', async () => {
  await page.viewport(320, 800);
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    // Measure the noteheads. Stems deliberately switch sides at the middle line.
    const staves = [...host.querySelectorAll('figure svg')].map((svg) =>
      [...svg.querySelectorAll('path')]
        .filter((path) => path.getAttribute('d') === glyphs.noteheadBlack)
        .map((path) => path.getBoundingClientRect().x),
    );
    expect(staves.map((staff) => staff.length)).toEqual([3, 3, 3, 3]);
    for (const beat of [0, 1, 2]) {
      const x = staves.map((staff) => staff[beat]);
      expect(Math.max(...x) - Math.min(...x)).toBeLessThan(1);
    }
  }
  await choose('Score view', 'Piano reduction');
  await choose('Concert key', 'D major');
  expect(host.querySelectorAll('figure')).toHaveLength(2);
  expect(host.querySelector('figure').textContent).toContain('F♯5');
  await click('Next task');
  for (const note of ['F4', 'A4', 'C5']) {
    const key = host.querySelector('button[aria-label="' + note + '"]');
    key.focus();
    await act(async () => userEvent.keyboard('{Enter}'));
  }
  await choose('Sounding range check', 'Within the range');
  await click('Check the part');
  expect(host.querySelector('output').textContent).toContain('All three');
  for (const lang of ['ru', 'de', 'en']) {
    await mount({ lang });
    expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth + 1);
    for (const control of host.querySelectorAll('button,select')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(321);
    }
  }
});

test('Wrapping back to cello shows the bass clef and accepts a descending whole-tone transposition', async () => {
  await mount({ lang: 'en' });
  await click('Previous task');
  const task = [...host.querySelectorAll('fieldset')].find((field) =>
    field.querySelector('legend')?.textContent.includes('Cello'),
  );
  expect(task).toBeDefined();
  const staff = task.querySelector('svg');
  expect(
    [...staff.querySelectorAll('path')].some(
      (path) => path.getAttribute('d') === glyphs.fClef,
    ),
  ).toBe(true);
  expect(staff.querySelector('title').textContent).toContain('G3, F3, E3');
  for (const note of ['F3', 'E♭3', 'D3']) await click(note);
  await choose('Sounding range check', 'Within the range');
  await click('Check the part');
  expect(task.querySelector('output').textContent).toContain('All three');
  expect(task.textContent).toContain('Sounding pitches');
  expect([...task.querySelectorAll('ol')].at(-1).textContent).toContain('E♭3');
});

const OfflineContext =
  globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
const audioTest = OfflineContext ? test : test.skip;
audioTest(
  'Written D5 sounds as C5 in the clarinet and G4 in the horn. Concert view keeps the clarinet pitch',
  async () => {
    const rate = 24000;
    let context, engine;
    class TestContext extends OfflineContext {
      constructor() {
        super(1, 3 * rate, rate);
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
        );
      },
      stopSound: () => engine.stopAll(),
    });
    const firstFrequency = async (name) => {
      await click(name);
      const pcm = (await context.startRendering()).getChannelData(0);
      let rises = 0;
      for (let i = rate / 10; i < rate / 2; i++)
        if (pcm[i] <= 0 && pcm[i + 1] > 0) rises++;
      return rises / 0.4;
    };
    await choose('Score view', 'Written parts');
    await choose('Focus', 'Clarinet in B♭');
    expect(context).toBeUndefined();
    expect(host.querySelector('figure').textContent).toContain('D5');
    expect(
      Math.abs((await firstFrequency('Clarinet in B♭')) - 523.25),
    ).toBeLessThan(3);
    await choose('Score view', 'Concert score');
    expect(host.querySelector('figure').textContent).toContain('C5');
    expect(
      Math.abs((await firstFrequency('Clarinet in B♭')) - 523.25),
    ).toBeLessThan(3);
    await choose('Score view', 'Written parts');
    await choose('Focus', 'Horn in F');
    expect(host.querySelector('figure').textContent).toContain('D5');
    expect(Math.abs((await firstFrequency('Horn in F')) - 392)).toBeLessThan(3);
  },
);
