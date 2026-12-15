import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import Home from '../../app/(root)/page.tsx';
import { AudioEngine } from '../../lib/audio.ts';
import { LANGUAGE_STORAGE_KEY } from '../../lib/client-store.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const mount = () => {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  return act(() => root.render(createElement(Home)));
};
beforeEach(async () => {
  await page.viewport(1280, 900);
});
afterEach(async () => {
  if (root) await act(() => root.unmount());
  root = null;
  container?.remove();
  container = null;
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  vi.restoreAllMocks();
});
const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const rgb = (element, property) =>
  getComputedStyle(element).getPropertyValue(property);

/**
 * One mount for everything that is a computed style on a default lab.
 *
 * Each of these used to mount the whole application for itself, which is four
 * builds of the sidebar, the audio engine and the canvas to read four numbers.
 * The browser suite runs three engines in CI and the slowest test in it already
 * spends most of a sixty-second budget, so a test file that costs four times
 * what it needs to is not free — it is taken out of somebody else's timeout.
 */
test('The lens is a bed, with display type, insets and a two-column instrument', async () => {
  await mount();
  const lens = container.querySelector('.lens-play');
  expect(lens.dataset.lens).toBe('play');
  const ground = rgb(lens, 'background-color');
  // The bed is one surface inside the page, so the page around it keeps the
  // theme the reader chose. A light-mode setting is often an accommodation.
  expect(rgb(document.body, 'background-color')).not.toBe(ground);
  expect(document.documentElement.dataset.theme).toBe('light');
  // Chrome that sits straight on the bed has to be readable on it: the ink
  // tokens are near-black in the light theme.
  const tabs = container.querySelector('.lens-play > .section-tabs');
  expect(rgb(tabs, 'color')).not.toBe(rgb(document.body, 'color'));
  // The panels keep their own surface, and their own ink, and sit on the bed.
  const panel = container.querySelector('.panel.generator');
  expect(rgb(panel, 'background-color')).not.toBe(ground);
  expect(rgb(panel, 'color')).not.toBe(rgb(lens, 'color'));

  // Audio equivalence: the state of the tone is a live region, so a reader who
  // cannot hear it is told what happened rather than watching a dot change
  // colour. Whether it can be made to say “Playing” needs an audio engine and
  // is asserted below; that it is a live region at all does not.
  const status = container.querySelector('.soft-badge');
  expect(status.tagName).toBe('OUTPUT');
  expect(status.getAttribute('aria-live')).toBe('polite');

  // The frequency and the current note are one display size, in mono.
  const frequency = container.querySelector('.frequency-input input');
  const note = container.querySelector('.current-note');
  const size = getComputedStyle(frequency).fontSize;
  expect(size).toBe(getComputedStyle(note).fontSize);
  expect(size).toBe('46px'); // 2.875rem at the root's 16px.
  for (const element of [frequency, note])
    expect(getComputedStyle(element).fontFamily.toLowerCase()).toContain(
      'mono',
    );

  // Prose exists only as an inset, and a third would mean the material
  // belongs in the read lens.
  const insets = container.querySelectorAll('.lens-play .inset');
  expect(insets.length).toBeGreaterThan(0);
  expect(insets.length).toBeLessThanOrEqual(2);
  for (const inset of insets)
    expect(
      Number.parseFloat(getComputedStyle(inset).maxWidth),
    ).toBeLessThanOrEqual(420);

  // Instrument left, controls right, down to 1000px.
  const columns = () =>
    getComputedStyle(
      container.querySelector('.instrument-grid'),
    ).gridTemplateColumns.split(' ').length;
  expect(columns()).toBe(2);
  await page.viewport(900, 900);
  expect(columns()).toBe(1);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
    window.innerWidth + 1,
  );
});

/**
 * Starting a tone needs Web Audio, which WebKit under Playwright does not
 * have: `new AudioEngine()` throws in its constructor and the page shows the
 * audio-unavailable banner instead of ever reaching the spy. The same
 * `test.skip` the audio suites use, for the same reason. The half of this that
 * is engine-independent — that the readout is a live region at all — is
 * asserted above, where it runs everywhere.
 */
const audioTest = globalThis.AudioContext ? test : test.skip;

audioTest(
  'A cancelled start, stopping, leaving and playing a new example return the scope to the preview',
  async () => {
    const start = vi
      .spyOn(AudioEngine.prototype, 'start')
      .mockResolvedValueOnce(false)
      .mockResolvedValue(true);
    const preview = vi
      .spyOn(AudioEngine.prototype, 'preview')
      .mockResolvedValue();
    const stop = vi.spyOn(AudioEngine.prototype, 'stopAll');
    await mount();
    const resting = () => {
      expect(container.querySelector('.scope-header').textContent).toContain(
        'WAVEFORM PREVIEW',
      );
      expect(
        container.querySelector('.generator .soft-badge').textContent,
      ).toContain('Ready to play');
    };
    await click('Play tone Space');
    resting();
    expect(container.querySelector('[role=alert]')).toBeNull();
    await click('Play tone Space');
    await click('Stop tone Space');
    expect(stop).toHaveBeenCalled();
    resting();
    await click('Play tone Space');
    stop.mockClear();
    await act(async () => {
      window.dispatchEvent(new Event('pagehide'));
    });
    expect(stop).toHaveBeenCalled();
    resting();
    await click('Play tone Space');
    await act(async () =>
      page
        .elementLocator(container.querySelector('.experiments .primary-button'))
        .click(),
    );
    expect(preview).toHaveBeenCalledOnce();
    expect(preview.mock.calls[0][0].length).toBeGreaterThan(1);
    resting();
    expect(start).toHaveBeenCalledTimes(4);
  },
);

audioTest(
  'Reading settings never starts audio. Reconfiguring or stopping a live tone clears its indicator and scope',
  async () => {
    const original = Object.getOwnPropertyDescriptor(document, 'modelContext');
    const registrations = new Map();
    Object.defineProperty(document, 'modelContext', {
      configurable: true,
      value: {
        registerTool(tool, { signal }) {
          registrations.set(tool.name, { ...tool, signal });
        },
      },
    });
    try {
      const start = vi
        .spyOn(AudioEngine.prototype, 'start')
        .mockResolvedValue(true);
      const stop = vi.spyOn(AudioEngine.prototype, 'stopAll');
      await mount();
      const read = registrations.get('read_sound_lab').execute;
      const set = registrations.get('configure_sound_lab').execute;
      const silence = registrations.get('stop_lab_audio');
      expect(read()).toMatchObject({ playing: false, frequency: 440 });
      for (const [invalid, error] of [
        [null, /object/],
        [[], /object/],
        ['tone', /object/],
        [{ volume: 1 }, /Unknown/],
        [{ frequency: NaN }, /Frequency/],
        [{ frequency: '440' }, /Frequency/],
        [{ frequency: 20000.1 }, /Frequency/],
        [{ reference: 19.9 }, /Frequency/],
        [{ reference: 2001 }, /Frequency/],
        [{ wave: 'silence' }, /waveform/],
        [{ tuning: 'other' }, /tuning/],
      ])
        expect(() => set(invalid)).toThrow(error);
      expect(start).not.toHaveBeenCalled();
      await click('Play tone Space');
      expect(read().playing).toBe(true);
      await act(async () => {
        expect(
          set({
            frequency: 220,
            reference: 432,
            wave: 'triangle',
            tuning: 'just',
          }),
        ).toMatchObject({
          playing: false,
          frequency: 220,
          reference: 432,
          wave: 'triangle',
          tuning: 'just',
        });
      });
      expect(stop).toHaveBeenCalled();
      expect(container.querySelector('#frequency').value).toBe('220');
      expect(container.querySelector('.scope-header').textContent).toContain(
        'WAVEFORM PREVIEW',
      );
      await act(async () => {
        expect(set({ wave: 'sine' }).frequency).toBe(220);
        expect(set({ tuning: 'equal' }).frequency).toBeCloseTo(216);
      });
      await click('Play tone Space');
      stop.mockClear();
      await act(async () => {
        expect(silence.execute({}).playing).toBe(false);
      });
      expect(stop).toHaveBeenCalled();
      expect(start).toHaveBeenCalledTimes(2);
      expect(
        container.querySelector('.generator .soft-badge').textContent,
      ).toContain('Ready to play');
      await act(() => root.unmount());
      root = null;
      expect(silence.signal.aborted).toBe(true);
    } finally {
      if (original) Object.defineProperty(document, 'modelContext', original);
      else delete document.modelContext;
    }
  },
);

audioTest(
  'The tone that is sounding is named in ink, not only heard',
  async () => {
    vi.spyOn(AudioEngine.prototype, 'start').mockResolvedValue(true);
    await mount();
    const status = container.querySelector('.soft-badge');
    expect(status.textContent).toContain('Ready to play');
    await click('Play tone Space');
    expect(status.textContent).toContain('Playing');
    // The pitch and the frequency, both of which the ear was getting for free.
    expect(status.textContent).toContain('A4');
    expect(status.textContent).toContain('440.00 Hz');
  },
);

audioTest(
  'An unavailable analyser leaves the tone off and a retry works',
  async () => {
    const start = vi
      .spyOn(AudioEngine.prototype, 'start')
      .mockResolvedValue(true);
    vi.spyOn(AudioEngine.prototype, 'samples').mockImplementationOnce(() => {
      throw new Error('test analyser unavailable');
    });
    await mount();
    await click('Play tone Space');
    expect(container.querySelector('[role="alert"]').textContent).toContain(
      'Audio could not start',
    );
    expect(start).not.toHaveBeenCalled();
    await click('Play tone Space');
    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(start).toHaveBeenCalledOnce();
    expect(container.querySelector('.scope-header').textContent).toContain(
      'LIVE SIGNAL',
    );
  },
);

audioTest(
  'Reduced motion switches a sounding tone to the four-cycle model and back',
  async () => {
    const real = window.matchMedia.bind(window);
    const query = '(prefers-reduced-motion: reduce)';
    const settings = Object.assign(new EventTarget(), { matches: false });
    vi.spyOn(window, 'matchMedia').mockImplementation((value) =>
      value === query ? settings : real(value),
    );
    const start = vi
      .spyOn(AudioEngine.prototype, 'start')
      .mockResolvedValue(true);
    await mount();
    await click('Play tone Space');
    const scope = container.querySelector('.scope');
    expect(scope.textContent).toContain('LIVE SIGNAL');
    const reduce = (matches) =>
      act(async () => {
        settings.matches = matches;
        settings.dispatchEvent(new Event('change'));
      });
    await reduce(true);
    expect(scope.textContent).toContain('WAVEFORM PREVIEW');
    expect(scope.textContent).toContain('9.09 ms');
    expect(container.querySelector('.soft-badge').textContent).toContain(
      'Playing',
    );
    await reduce(false);
    const sampleRate = start.mock.instances[0].context.sampleRate;
    expect(scope.textContent).toContain('LIVE SIGNAL');
    expect(scope.textContent).toContain(
      `${(2048000 / sampleRate).toFixed(2)} ms`,
    );
    expect(scope.textContent).toContain(`${sampleRate} Hz`);
    expect(start).toHaveBeenCalledOnce();
  },
);

test('A silent comparison retains harmonic numbers, ratios and units on a phone', async () => {
  await page.viewport(360, 800);
  const start = vi.spyOn(AudioEngine.prototype, 'start');
  await mount();
  const scope = container.querySelector('.scope');
  const graph = scope.querySelector('canvas');
  const scale = document.getElementById(graph.getAttribute('aria-describedby'));
  expect(scale.textContent).toContain('9.09 ms');
  expect(scale.textContent).toContain('−1 to +1');
  await click('One octave down');
  expect(scale.textContent).toContain('18.18 ms');
  await act(async () =>
    page.elementLocator(scope.querySelector('summary')).click(),
  );
  const rows = [...scope.querySelectorAll('tbody tr')];
  const at = (k) => [...rows[k - 1].cells].map((cell) => cell.textContent);
  const width = (k) =>
    rows[k - 1].querySelector('[aria-hidden]').getBoundingClientRect().width;
  expect(at(1)).toEqual(['1', '220', '1']);
  expect(at(3)).toEqual(['3', '660', '0']);
  await click('Square');
  expect(at(2)).toEqual(['2', '440', '0']);
  expect(at(3)).toEqual(['3', '660', '1/3']);
  expect(width(3) / width(1)).toBeCloseTo(1 / 3);
  await click('Triangle');
  expect(at(3)).toEqual(['3', '660', '1/9']);
  expect(width(3) / width(1)).toBeCloseTo(1 / 9);
  await click('Sawtooth');
  expect(at(2)).toEqual(['2', '440', '1/2']);
  for (const [lang, heading, unit] of [
    ['RU', 'Спектр идеальной волны', '18,18 мс'],
    ['DE', 'Ideales harmonisches Spektrum', '18,18 ms'],
    ['EN', 'Ideal harmonic spectrum', '18.18 ms'],
  ]) {
    await click(lang);
    expect(scope.querySelector('summary').textContent).toBe(heading);
    expect(scale.textContent).toContain(unit);
    expect(at(8)).toEqual(['8', '1760', '1/8']);
    expect(scope.scrollWidth).toBeLessThanOrEqual(scope.clientWidth);
  }
  expect(start).not.toHaveBeenCalled();
});

test('A reader who asks for less motion gets a still scope, not a hidden one', async () => {
  // The site's reduced-motion block turns off animations and transitions. A
  // requestAnimationFrame loop is neither, so the query has to be read here.
  const real = window.matchMedia.bind(window);
  vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
    query === '(prefers-reduced-motion: reduce)'
      ? {
          matches: true,
          media: query,
          addEventListener() {},
          removeEventListener() {},
          dispatchEvent: () => false,
          onchange: null,
        }
      : real(query),
  );
  const frames = vi.spyOn(window, 'requestAnimationFrame');
  await mount();
  const canvas = container.querySelector('.scope canvas');
  expect(canvas).not.toBeNull();
  // The picture is still drawn — four static cycles — and then nothing more is
  // scheduled. React, the sidebar and the previous test's teardown all
  // schedule frames of their own, so the assertion is that the count is
  // *stable across a later window*, not that it is zero and not that it stops
  // growing the instant this line runs. A 60 fps loop would add about twenty.
  expect(canvas.width).toBeGreaterThan(0);
  const settle = () => new Promise((resolve) => setTimeout(resolve, 300));
  await settle();
  const settled = frames.mock.calls.length;
  await settle();
  expect(frames.mock.calls.length).toBe(settled);
});

test('Resizing leaves no draw loop running after the lens is gone', async () => {
  await mount();
  const frames = vi.spyOn(window, 'requestAnimationFrame');
  // Three resizes used to fork three more chains: the resize handler called
  // the drawing function directly, which scheduled a frame while the previous
  // one was still pending, and only the last one was ever written down to be
  // cancelled. Unmounting then stopped one of the four.
  for (const width of [1100, 1000, 1200]) await page.viewport(width, 900);
  await act(() => root.unmount());
  root = null;
  // What is asserted is the invariant — nothing is scheduled once the lens is
  // gone — and not a frame rate. How fast an engine animates a headless page
  // is its own business: WebKit schedules nothing at all here and Firefox
  // throttles, so a rate is not a fact about this code. An orphaned chain, by
  // contrast, keeps asking for frames wherever frames are given at all, and
  // where none are this simply holds vacuously.
  const before = frames.mock.calls.length;
  await new Promise((resolve) => setTimeout(resolve, 400));
  expect(frames.mock.calls.length - before).toBe(0);
});

test('Leaving the generator unmounts its canvas, and the bed contains either tab', async () => {
  await page.viewport(375, 812);
  await mount();
  const lens = container.querySelector('.lens-play');
  const fits = (where) => {
    // A grid item's automatic minimum is its min-content width, so the bed's
    // single column would otherwise be sized by the widest thing on it — the
    // notes lab, which is four panels with a staff in them.
    expect(lens.scrollWidth, `${where} overflows the bed`).toBeLessThanOrEqual(
      lens.clientWidth,
    );
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      window.innerWidth + 1,
    );
  };
  expect(container.querySelector('.scope canvas')).not.toBeNull();
  fits('the generator');

  await click('Notes');
  expect(container.querySelector('.scope canvas')).toBeNull();
  // Nothing left behind in the accessibility tree either.
  expect(
    page.getByRole('button', { name: 'Play tone Space' }).elements(),
  ).toHaveLength(0);
  fits('the notes lab');

  await click('Tone generator');
  expect(container.querySelector('.scope canvas')).not.toBeNull();
});
