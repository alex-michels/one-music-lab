/** @vitest-environment jsdom */
import { act, createElement, Fragment } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { KeyboardFoundations } from '../components/keyboard-foundations.tsx';
import { Encyclopedia } from '../components/learning.tsx';
import { LessonListen, START_ALLOWANCE } from '../components/lesson-listen.tsx';
import { listeningPatterns } from '../lib/keyboard-foundations.ts';
import { terms } from '../lib/learning.ts';
import { MAX_LISTEN_SECONDS, planListenStep } from '../lib/lesson-listening.ts';
import { frequencyForMidi } from '../lib/music.ts';
import { pitchLabel, pitchName, spellPattern } from '../lib/notation.ts';
import { termSearch } from '../lib/term-search.ts';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function mount(lang = 'en', listen, stopSound) {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() =>
    root.render(
      createElement(
        Fragment,
        null,
        listen &&
          stopSound &&
          createElement(LessonListen, {
            topic: 'note-names',
            lang,
            play: listen,
            stop: stopSound,
          }),
        createElement(KeyboardFoundations, { lang, listen, stopSound }),
      ),
    ),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
  vi.useRealTimers();
});
const all = (selector) => [...container.querySelectorAll(selector)];
const keys = () => all('.kf-key button');
const legend = () => all('legend')[0].textContent;
const trace = () => all('.kf-trace li').map((item) => item.textContent);
const feedback = () => all('fieldset output').map((item) => item.textContent);
const click = (node) => act(async () => node.click());
const pick = (label) =>
  click(
    all('.keyboard-foundations button').find(
      (node) => node.textContent.trim() === label,
    ),
  );
const answer = (fieldset, value) =>
  click(
    [...all('fieldset')[fieldset].querySelectorAll('button')].find(
      (node) => node.textContent === String(value),
    ),
  );

const [lower, upper] = spellPattern('D', { steps: [0, 12], degrees: [0, 7] });
const [sharp, flat] = spellPattern('C#', { steps: [0, 0], degrees: [0, 1] });

test('The unison example starts twice on D4, unlike an octave jump or a change of spelling', () => {
  const plan = planListenStep(listeningPatterns[0]);
  expect(plan.spacing).toBeGreaterThan(plan.duration);
  expect(plan.frequencies.slice(0, 2)).toEqual([
    frequencyForMidi(lower.midi),
    frequencyForMidi(lower.midi),
  ]);
  expect(frequencyForMidi(upper.midi)).toBeCloseTo(2 * plan.frequencies[0], 8);
  expect(sharp.midi).toBe(flat.midi);
  expect(flat.letter - sharp.letter).toBe(1);
});

test.each([
  ['en', 'Unison', 'чистая прима', 'diminished second'],
  ['ru', 'Унисон', 'Einklang', 'уменьшённая секунда'],
  ['de', 'Reine Prime', 'perfect unison', 'vermindert'],
])(
  'The %s unison article points to the named activity and distinguishes the octave and diminished second',
  async (lang, title, alias, diminished) => {
    const search = termSearch(alias, lang);
    const hits = terms.filter(search.matches).filter(search.exact);
    expect(hits.map((term) => term.id)).toEqual(['Unison']);
    await mount(lang);
    const activity = all('.keyboard-foundations h2')[1].textContent;
    await act(() =>
      root.render(
        createElement(Encyclopedia, {
          lang,
          subject: 'intervals',
          anchor: 'Unison',
          openLesson: vi.fn(),
        }),
      ),
    );
    expect(all('.term-entry h2')[0].textContent).toBe(title);
    const body = all('.term-entry p')[1].textContent;
    for (const phrase of [activity, '1:1', '2:1', diminished])
      expect(body).toContain(phrase);
    if (lang === 'ru') {
      expect(all('.term-entry i').map((note) => note.textContent)).toEqual(
        expect.arrayContaining(
          [lower, sharp, flat].map((pitch) => pitchName(pitch, lang)),
        ),
      );
      expect(body).toContain('ре второй октавы');
    } else {
      for (const pitch of [lower, upper, sharp, flat])
        expect(body).toContain(pitchLabel(pitch, lang));
    }
    expect(all('.term-entry a').map((a) => a.hash)).toEqual(
      expect.arrayContaining([
        `#/${lang}/t/intervals/define~Unison`,
        `#/${lang}/t/note-names/read`,
        `#/${lang}/t/enharmonics/read`,
        `#/${lang}/t/intervals/drill`,
      ]),
    );
  },
);

test('An unnamed piano gives spatial descriptions, directional correction, then the seven names and a shifted transfer question', async () => {
  await mount();
  expect(legend()).toBe('Select the key for F');
  expect(keys().every((key) => key.textContent === '')).toBe(true);
  expect(keys()[3].getAttribute('aria-label')).toBe(
    'Left of the group of three',
  );
  expect(all('.kf-key > span')).toHaveLength(5);
  await click(keys()[0]);
  expect(feedback()[0]).toBe('You chose C. Try further right.');
  await click(keys()[4]);
  expect(feedback()[0]).toBe('You chose G. Try further left.');
  await pick('Show a keyboard clue');
  expect(all('fieldset p')[0].textContent).toBe('Left of the group of three.');
  await pick('Hide the keyboard clue');
  expect(all('fieldset p')).toHaveLength(0);
  await click(keys()[3]);
  expect(feedback()[0]).toBe('Correct. Left of the group of three.');
  expect(
    keys()
      .map((k) => k.textContent)
      .join(''),
  ).toBe('CDEFGAB');
  await click(keys()[1]);
  expect(feedback()[0]).toContain('Correct.');
  await pick('Another key');
  expect(legend()).toBe('Select the key for C');
  expect(keys()[0].getAttribute('aria-label')).toBe(
    'Left of the group of three',
  );
  expect(keys()[4].getAttribute('aria-label')).toBe('Left of the pair');
  expect(feedback()[0]).toBe('');
  await click(keys()[4]);
  expect(
    keys()
      .map((k) => k.textContent)
      .join(''),
  ).toBe('FGABCDE');
  await pick('Start again');
  expect(legend()).toBe('Select the key for F');
  expect(keys().every((key) => key.textContent === '')).toBe(true);
});

test('All seven white keys can be found with German H and Russian note typography, even on a silent page', async () => {
  await mount('de');
  for (const [name, position] of [
    ['F', 3],
    ['C', 4],
    ['D', 1],
    ['H', 3],
    ['G', 4],
    ['E', 6],
    ['A', 5],
  ]) {
    expect(legend()).toBe('Wähle die Taste für ' + name);
    await click(keys()[position]);
    expect(feedback()[0]).toContain('Richtig.');
    expect(keys()[position].textContent).toBe(name);
    await pick('Andere Taste');
  }
  expect(legend()).toBe('Wähle die Taste für F');
  await mount('ru');
  expect(all('.listen-button')).toHaveLength(0);
  expect(all('legend i')[0].textContent).toBe('фа');
  await click(keys()[0]);
  expect(all('output i')[0].textContent).toBe('до');
  await click(keys()[3]);
  expect(all('.kf-key i').map((node) => node.textContent)).toEqual([
    'до',
    'ре',
    'ми',
    'фа',
    'соль',
    'ля',
    'си',
  ]);
  expect(trace()).toEqual(['ре', 'ре', 'соль', 'соль']);
  expect(all('.kf-trace i')).toHaveLength(4);
  expect(container.textContent).not.toContain('[[');
});

test('Three starts at the same pitch and a change after repeats are different musical tasks', async () => {
  await mount();
  expect(trace()).toEqual(['D', 'D', 'G', 'G']);
  await answer(1, 2);
  expect(feedback()[1]).toContain('including repetitions');
  await answer(1, 5);
  expect(feedback()[1]).toContain('too many');
  expect(all('fieldset')).toHaveLength(2);
  await answer(1, 4);
  expect(all('fieldset')[2].textContent).toContain('first change');
  await answer(2, 2);
  expect(feedback()[2]).toContain('still repeats');
  await answer(2, 4);
  expect(feedback()[2]).toContain('earlier change');
  await answer(2, 'No change');
  expect(feedback()[2]).toContain('earlier change');
  await answer(2, 3);
  expect(feedback()[2]).toBe('Correct. The pitch goes up. D → G');
  expect(all('.kf-trace [data-change="true"]')[0].textContent).toBe('G');
  await answer(1, 2);
  expect(all('fieldset')).toHaveLength(2);
  await answer(1, 4);
  expect(feedback()[2]).toBe('');
  await pick('Another pattern');
  expect(trace()).toEqual(['F', 'F', 'F']);
  expect(feedback()[1]).toBe('');
  await answer(1, 3);
  await answer(2, 2);
  expect(feedback()[2]).toContain('still repeats');
  await answer(2, 'No change');
  expect(feedback()[2]).toContain('The same key starts every sound');
  expect(all('.kf-trace [data-change="true"]')).toHaveLength(0);
});

test('Later examples transfer the distinction to falling, immediate, late and returning notes', async () => {
  await mount('ru');
  await pick('Другой пример');
  for (const [notes, first, direction] of [
    [['соль', 'соль', 'соль', 'ми', 'ми'], 4, 'ниже'],
    [['ми', 'ля', 'ля'], 2, 'выше'],
    [['си', 'си', 'си', 'си', 'си', 'ля'], 6, 'ниже'],
    [['ре', 'ре', 'ми', 'ми', 'ре'], 3, 'выше'],
  ]) {
    await pick('Другой пример');
    expect(trace()).toEqual(notes);
    await answer(1, notes.length);
    await answer(2, first);
    expect(feedback()[2]).toContain(direction);
    expect(all('fieldset output i').map((n) => n.textContent)).toEqual([
      notes[0],
      notes[first - 1],
    ]);
  }
  await pick('Другой пример');
  expect(trace()).toEqual(['ре', 'ре', 'соль', 'соль']);
  expect(feedback()).toEqual(['', '']);
});

test('All patterns use separate, bounded piano-range tones and have as many attacks as keys, including repeats', () => {
  for (const pattern of listeningPatterns) {
    const plan = planListenStep(pattern);
    expect(plan.frequencies).toHaveLength(pattern.midis.length);
    expect(plan.frequencies.every((hz) => hz > 261 && hz < 494)).toBe(true);
    expect(plan.duration).toBeGreaterThan(0);
    expect(plan.spacing).toBeGreaterThan(plan.duration);
    expect(plan.total).toBeLessThan(MAX_LISTEN_SECONDS);
    expect(plan.gain).toBeLessThanOrEqual(1);
  }
});

test('A gesture schedules the same notes as the trace. Replacing the pattern, resetting or stopping silences the old one', async () => {
  const listen = vi.fn(async () => {});
  const stop = vi.fn();
  await mount('en', listen, stop);
  expect(trace()).toHaveLength(0);
  await pick('Show the pattern');
  expect(trace()).toEqual(['D', 'D', 'G', 'G']);
  await pick('Hide the pattern');
  expect(trace()).toHaveLength(0);
  expect(listen).not.toHaveBeenCalled();
  await pick('Play the pattern');
  expect(listen.mock.lastCall[0].frequencies.map(Math.round)).toEqual([
    294, 294, 392, 392,
  ]);
  await pick('Play the pattern');
  expect(stop).toHaveBeenCalledTimes(1);
  await pick('Play the pattern');
  await pick('Another pattern');
  expect(stop).toHaveBeenCalledTimes(2);
  await pick('Play the pattern');
  expect(listen.mock.lastCall[0].frequencies.map(Math.round)).toEqual([
    349, 349, 349,
  ]);
  await pick('Start again');
  expect(stop).toHaveBeenCalledTimes(3);
  expect(all('.listen-button[aria-pressed="true"]')).toHaveLength(0);
  await answer(1, 4);
  await answer(2, 3);
  expect(trace()).toEqual(['D', 'D', 'G', 'G']);
  await pick('Start again');
  expect(trace()).toHaveLength(0);
});

test('The lesson player and the practice pattern cannot both claim to be playing, even with a late start', async () => {
  const pending = [];
  const listen = vi.fn(
    () => new Promise((resolve, reject) => pending.push({ resolve, reject })),
  );
  const stop = vi.fn();
  await mount('en', listen, stop);
  const buttons = all('.listen-button');
  const pressed = () =>
    buttons.map((button) => button.getAttribute('aria-pressed'));
  await click(buttons[0]);
  await click(buttons[1]);
  await act(async () => pending[0].reject(new Error('late')));
  expect(pressed()).toEqual(['false', 'true']);
  expect(all('.listen-status.failed')).toHaveLength(0);
  await click(buttons[0]);
  await act(async () => pending[1].resolve());
  expect(pressed()).toEqual(['true', 'false']);
  await pick('Another pattern');
  expect(stop).not.toHaveBeenCalled();
  expect(all('.listen-button')[0].getAttribute('aria-pressed')).toBe('true');
  await act(async () => pending[2].resolve());
  await click(all('.listen-button')[1]);
  await act(async () => pending[3].reject(new Error('denied')));
  expect(
    all('.keyboard-foundations .listen-status.failed output')[0].textContent,
  ).toContain('could not start');
  await pick('Show the pattern');
  expect(trace()).toEqual(['F', 'F', 'F']);
});

test('A browser stalled during resume cannot play a pattern after the startup deadline', async () => {
  vi.useFakeTimers();
  let resolve;
  const listen = vi.fn(
    () =>
      new Promise((finish) => {
        resolve = finish;
      }),
  );
  const stop = vi.fn();
  await mount('en', listen, stop);
  await pick('Play the pattern');
  const { total } = listen.mock.lastCall[0];
  await act(() => vi.advanceTimersByTime((total + START_ALLOWANCE) * 1000 + 5));
  expect(stop).toHaveBeenCalledTimes(1);
  expect(all('.listen-status.failed')).toHaveLength(1);
  await act(async () => resolve());
  expect(all('.listen-button[aria-pressed="true"]')).toHaveLength(0);
  expect(vi.getTimerCount()).toBe(0);
});
