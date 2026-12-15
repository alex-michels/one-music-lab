/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { FirstSound } from '../components/first-sound.tsx';
import { soundQuestion } from '../lib/first-sound.ts';
import { studyQuestion } from '../lib/foundation-study.ts';
import { termsByTopic, termSearchText } from '../lib/topics.ts';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(lang) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(FirstSound, { lang })));
}

afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.unstubAllGlobals();
});

const change = (slider, value) =>
  act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    ).set.call(slider, String(value));
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  });

// Take measurements from the trace the reader sees. Each pass through the
// centre line corresponds to half a cycle. The axes remain fixed throughout.
function measuredWave() {
  const y = container
    .querySelector('polyline')
    .getAttribute('points')
    .split(' ')
    .map((point) => Number(point.split(',')[1]));
  const centre = (Math.min(...y) + Math.max(...y)) / 2;
  const direction = y
    .map((height) => Math.sign(height - centre))
    .filter((sign) => sign !== 0);
  const crossings = direction.filter(
    (sign, index) => index > 0 && sign !== direction[index - 1],
  );
  return {
    centre,
    peakToPeak: Math.max(...y) - Math.min(...y),
    cycles: crossings.length / 2,
  };
}
test('An octave doubles the cycles in view without shrinking the amplitude. Amplitude changes only the height. Reset is silent.', async () => {
  const AudioContext = vi.fn();
  vi.stubGlobal('AudioContext', AudioContext);
  await mount('ru');
  const [frequency, amplitude] = container.querySelectorAll(
    'input[type="range"]',
  );
  const result = () => container.querySelector('figure output').textContent;
  expect(frequency.getAttribute('aria-valuetext')).toBe('220 Гц');
  expect(amplitude.getAttribute('aria-valuetext')).toBe('0,5');
  expect(result()).toContain('4,55 мс');
  const initial = measuredWave();
  expect(initial.cycles).toBe(2);
  expect(initial.peakToPeak).toBeGreaterThan(0);
  await change(frequency, 440);
  expect(measuredWave()).toEqual({ ...initial, cycles: 4 });
  expect(result()).toContain('2,27 мс');
  await change(amplitude, 1);
  expect(measuredWave()).toEqual({
    ...initial,
    cycles: 4,
    peakToPeak: initial.peakToPeak * 2,
  });
  expect(result()).toContain('2,27 мс');
  await act(() => container.querySelector('button').click());
  expect(measuredWave()).toEqual(initial);
  expect(frequency.valueAsNumber).toBe(220);
  expect(amplitude.valueAsNumber).toBe(0.5);
  expect(AudioContext).not.toHaveBeenCalled();
});

test('Both ends of the graph have distinct visible cycles. Changing language keeps the settings and updates all units and source links.', async () => {
  await mount('en');
  const [frequency, amplitude] = container.querySelectorAll('input');
  await change(frequency, 110);
  await change(amplitude, 0.25);
  const low = measuredWave();
  expect(low.cycles).toBe(1);
  expect(container.querySelector('output').textContent).toContain('9.09 ms');
  expect(amplitude.getAttribute('aria-valuetext')).toBe('0.25');
  await change(frequency, 880);
  expect(measuredWave()).toEqual({ ...low, cycles: 8 });
  await mount('de');
  expect(frequency.getAttribute('aria-label')).toBe('Frequenz');
  expect(frequency.getAttribute('aria-valuetext')).toBe('880 Hz');
  expect(amplitude.getAttribute('aria-valuetext')).toBe('0,25');
  expect(container.querySelector('output').textContent).toContain('1,14 ms');
  expect(container.querySelector('p.prose').textContent).toContain(
    'Gehör nicht testen',
  );
  await mount('ru');
  expect(frequency.getAttribute('aria-valuetext')).toBe('880 Гц');
  expect(container.querySelector('output').textContent).toContain('1,14 мс');
  const hosts = [...container.querySelectorAll('a')].map(
    (a) => new URL(a.href).host,
  );
  expect(hosts).toContain('www.open.edu');
  expect(hosts).toContain('www.who.int');
});

test('Changing the reference numbers preserves the correct period, octave and peak amplitude after answer rotation', () => {
  const cases = [
    { start: 0, hz: 250, period: 4, octave: 660, amplitude: '0.75' },
    { start: 8, hz: 125, period: 8, octave: 220, amplitude: '0.25' },
    { start: 16, hz: 500, period: 2, octave: 880, amplitude: '0.5' },
    { start: 24, hz: 200, period: 5, octave: 1320, amplitude: '1' },
  ];
  for (const { start, hz, period, octave, amplitude } of cases) {
    const read = studyQuestion('sound', start);
    expect(read.prompt.en).toContain(`${hz} Hz`);
    expect(read.options[read.answer].label).toEqual({
      en: `${period} ms`,
      ru: `${period} мс`,
      de: `${period} ms`,
    });
    const interval = studyQuestion('sound', start + 4);
    expect(interval.prompt.de).toContain(`${octave / 2} Hz`);
    expect(interval.options[interval.answer].label.ru).toBe(`${octave} Гц`);
    const wave = studyQuestion('sound', start + 6);
    expect(wave.prompt.en).toContain(`−${amplitude}`);
    expect(wave.options[wave.answer].label.en).toBe(amplitude);
    expect(wave.options[wave.answer].label.de).toBe(
      amplitude.replace('.', ','),
    );
    expect(wave.options[wave.answer].label.ru).toBe(
      amplitude.replace('.', ','),
    );
  }
});

test('A slider, a hearing boundary and a loud environment require distinct responses, independent of option placement', () => {
  for (const start of [0, 8, 16, 24, 32]) {
    const answer = (n) => {
      const item = studyQuestion('sound', start + n);
      return item.options[item.answer];
    };
    expect(answer(1).label.en).toContain('Only the app setting');
    expect(answer(1).feedback.ru).toContain('убавьте громкость');
    expect(answer(2).label.ru).toBe('Амплитуда');
    expect(answer(3).label.de).toContain('keinen verlässlichen Hörtest');
    expect(answer(5).label.ru).toContain('позже в тишине');
    expect(answer(7).label.en).toContain('earplugs');
    expect(answer(7).feedback.ru).toContain('Перерывы');
  }
});

test('Every situation offers separate hints and feedback for each choice in each language, including after the full cycle', () => {
  for (let i = 0; i < 33; i++) {
    const item = soundQuestion(i);
    for (const lang of ['en', 'de', 'ru']) {
      const labels = item.options.map((o) => o.label[lang]);
      const reasons = item.options.map((o) => o.feedback[lang]);
      const hints = item.hints.map((h) => h[lang]);
      expect(new Set(hints).size).toBe(2);
      expect(new Set(labels).size).toBe(3);
      expect(new Set(reasons).size).toBe(3);
      for (const value of [item.prompt[lang], ...hints, ...reasons, ...labels])
        expect(value.trim()).toBeTruthy();
      expect(labels[item.answer]).toBeTruthy();
    }
  }
  expect(soundQuestion(32)).toEqual(soundQuestion(0));
  for (const index of [-1, NaN, Infinity, 0.5, Number.MAX_SAFE_INTEGER + 1])
    expect(() => soundQuestion(index)).toThrow(RangeError);
  expect(soundQuestion(Number.MAX_SAFE_INTEGER).options).toHaveLength(3);
});

test('Search can find the sources for hearing protection and peak amplitude in the first lesson', () => {
  const find = (lang, term) =>
    termsByTopic.sound.find((entry) =>
      termSearchText(entry, lang).includes(term),
    );
  expect(find('ru', 'гигиена слуха').source.url).toContain('who.int');
  expect(find('en', 'peak amplitude').source.url).toContain('open.edu');
  expect(find('de', 'schwingungsdauer').id).toBe('Period');
  expect(find('ru', 'герц').id).toBe('Frequency');
});
