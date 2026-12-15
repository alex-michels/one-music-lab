/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { WorkshopPlayback } from '../components/workshop-playback.tsx';
import { lessonListening } from '../lib/lesson-listening.ts';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const show = async (props) => {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(WorkshopPlayback, {
        lang: 'ru',
        steps: lessonListening.cadences,
        ...props,
      }),
    ),
  );
};
afterEach(async () => {
  await act(() => root.unmount());
  container.remove();
  container = root = null;
});
const play = () => act(async () => container.querySelector('button').click());

test('A direct-frequency comparison describes the level and makes no tuning promise', async () => {
  const listen = vi.fn().mockResolvedValue();
  const stopSound = vi.fn();
  const label = { en: 'Pair', ru: 'Пара', de: 'Paar' };
  for (const [lang, text] of [
    ['ru', 'герцах'],
    ['en', 'hertz'],
    ['de', 'Hertz'],
  ]) {
    await show({
      lang,
      listen,
      stopSound,
      steps: [{ label, sineHertz: [440, 442], level: 0.4 }],
    });
    expect(container.textContent).toContain(text);
    expect(container.textContent).not.toContain('440');
  }
  expect(listen).not.toHaveBeenCalled();
  await play();
  expect(listen).toHaveBeenCalledWith(
    expect.objectContaining({
      frequencies: [440, 442],
      gain: 0.4,
      duration: 4,
    }),
  );
});

test('The study remains silent without a stop handle, a playable example or an audio callback', async () => {
  const listen = vi.fn(),
    stopSound = vi.fn();
  for (const props of [
    { stopSound },
    { listen },
    { listen, stopSound, steps: [] },
  ]) {
    await show(props);
    expect(container.textContent).toBe('');
  }
  expect(listen).not.toHaveBeenCalled();
});
test('Only a successful start belonging to the current musical example can enable a listening answer', async () => {
  let finish;
  const listen = vi
    .fn()
    .mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    )
    .mockRejectedValueOnce(new Error('Audio unavailable'))
    .mockResolvedValue();
  const stopSound = vi.fn(),
    onScheduled = vi.fn();
  const props = { listen, stopSound, onScheduled };
  await show({ ...props, key: 'one' });
  expect(listen).not.toHaveBeenCalled();
  await play();
  expect(onScheduled).not.toHaveBeenCalled();
  await show({ ...props, key: 'two' });
  expect(stopSound).toHaveBeenCalledOnce();
  await act(async () => finish());
  expect(onScheduled).not.toHaveBeenCalled();
  await play();
  expect(container.querySelector('output').textContent).toContain(
    'Звук не запустился',
  );
  expect(onScheduled).not.toHaveBeenCalled();
  await play();
  expect(onScheduled).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ voicesPerChord: 4, total: 3.05 }),
    0,
  );
  expect(container.querySelector('button').getAttribute('aria-pressed')).toBe(
    'true',
  );
  await play();
  expect(stopSound).toHaveBeenCalledTimes(2);
  expect(onScheduled).toHaveBeenCalledOnce();
});
