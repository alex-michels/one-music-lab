/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, afterEach, test, vi } from 'vitest';
import { SongLab } from '../components/song-lab.tsx';
import song from '../lib/content/topics/song-form.ts';
import sources from '../lib/content/song-sources.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import {
  arrange,
  initialTune,
  phrase,
  songListening,
  songPlans,
  songQuestion,
  songTrial,
  syllables,
  trialCount,
} from '../lib/song-form.ts';

test('The worked example changes just its second bar. Both harmonizations have the advertised bass and melody', () => {
  const [first, second, half, full] = songListening;
  expect(first.midis).toEqual([60, 64, 65, 67]);
  expect(second.midis).toEqual([60, 64, 62, 60]);
  for (const [step, bass, top, pitchClasses] of [
    [
      half,
      [53, 55],
      [65, 67],
      [
        [0, 5, 9],
        [2, 7, 11],
      ],
    ],
    [
      full,
      [43, 48],
      [62, 60],
      [
        [2, 7, 11],
        [0, 4, 7],
      ],
    ],
  ]) {
    expect([step.midis[0], step.midis[4]]).toEqual(bass);
    expect([step.midis[3], step.midis[7]]).toEqual(top);
    for (let i = 0; i < 2; i++) {
      const chord = step.midis.slice(i * 4, i * 4 + 4);
      expect(
        [...new Set(chord.map((n) => n % 12))].sort((a, b) => a - b),
      ).toEqual(pitchClasses[i]);
    }
    const plan = planListenStep(step);
    expect(plan.voicesPerChord).toBe(4);
    expect(plan.total).toBeCloseTo(2);
  }
});

test('A four-note idea survives a cadence comparison. The top degree is the upper tonic, not a second low C.', () => {
  const draft = { notes: [8, 7, 3, 6], ending: 'free' };
  expect(phrase({ ...draft, ending: 'open' }).degrees).toEqual([8, 7, 4, 5]);
  expect(phrase({ ...draft, ending: 'closed' }).degrees).toEqual([8, 7, 2, 1]);
  expect(phrase(draft).midis).toEqual([72, 71, 64, 69]);
  const changed = arrange('ABA', { ...initialTune, A: draft });
  expect(changed.steps[0].midis).toEqual([
    72, 71, 64, 69, 67, 69, 62, 60, 72, 71, 64, 69,
  ]);
  expect(changed.steps).toHaveLength(4);
  expect(changed.duplicate).toBe(false);
  expect(arrange('AB', { ...initialTune, B: initialTune.A }).duplicate).toBe(
    true,
  );
  for (const plan of songPlans)
    for (const step of arrange(plan, initialTune).steps) {
      const audio = planListenStep(step);
      expect(audio.total).toBeLessThan(8);
      expect(audio.frequencies.every((hz) => hz > 90 && hz < 530)).toBe(true);
    }
  expect(syllables('  Ве  тер\tды\nшит ')).toEqual(['Ве', 'тер', 'ды', 'шит']);
  expect(syllables(' ')).toEqual([]);
});

test('Refuse impossible degrees, missing beats, unknown plans, invalid cadence names or trial numbers', () => {
  for (const notes of [
    [1, 2, 3],
    [1, 2, 3, 4, 5],
    [1, 0, 3, 4],
    [1, 2, 9, 4],
    [1, 2, 3, 4.2],
    [1, NaN, 3, 4],
  ])
    expect(() => phrase({ notes, ending: 'free' })).toThrow(RangeError);
  expect(() => phrase({ ...initialTune.A, ending: 'constructor' })).toThrow(
    RangeError,
  );
  expect(() => arrange('AAA', initialTune)).toThrow(RangeError);
  for (const index of [-1, 0.5, NaN, Infinity]) {
    expect(() => songTrial(index)).toThrow(RangeError);
    expect(() => songQuestion(index)).toThrow(RangeError);
  }
  expect(() => songTrial(trialCount)).toThrow(RangeError);
});

test('Every audible line map and cadence is recoverable from the two actual signals, without the label', () => {
  const pairs = new Set();
  for (let i = 0; i < trialCount; i++) {
    const trial = songTrial(i);
    const [melody, chords] = trial.steps;
    expect(melody.midis).toHaveLength(4 * trial.lines.length);
    const opening = melody.midis.slice(0, 4);
    const map = trial.lines
      .map(({ midis }) => {
        if (midis[0] > midis[1]) return 'B';
        return String(midis) === String(opening) ? 'A' : 'A′';
      })
      .join(' ');
    expect(trial.map).toBe(map);
    expect(chords.midis.filter((_, k) => k % 4 === 3)).toEqual(
      melody.midis.slice(-2),
    );
    expect(chords.midis.at(-1)).toBe(trial.ending === 'open' ? 67 : 60);
    expect(planListenStep(melody).total).toBeLessThan(8);
    pairs.add(map + trial.ending);
  }
  expect(pairs.size).toBe(12);
});

test('Practice distinguishes analytical scale, phrase function and how words are set. Every choice has a rationale in each language', () => {
  const answers = [
    'Parallel period',
    'Rounded binary',
    'Through-composed',
    'Sentence theme',
    'Ternary',
    'Strophic',
    'Exact repeat',
    'Two parts, no return',
    'Modified strophic',
  ];
  for (const [i, label] of answers.entries()) {
    const q = songQuestion(i);
    expect(q.options[q.answer].label.en).toBe(label);
    expect(songQuestion(i + answers.length)).toEqual(q);
    for (const lang of ['en', 'ru', 'de']) {
      expect(q.hints[0][lang]).not.toBe(q.hints[1][lang]);
      expect(new Set(q.options.map((item) => item.feedback[lang])).size).toBe(
        3,
      );
      for (const option of q.options)
        expect(option.feedback[lang]).toContain(
          q.options[q.answer].feedback[lang],
        );
      expect(song.lesson.guide.example[2][lang]).toContain('A A′');
    }
  }
  expect(song.lesson.prerequisites).toEqual(['cadences', 'motives']);
  for (const source of sources) {
    expect(song.exercises[0].sourceIds).toContain(source.id);
    expect(source.verification).toBe('checked');
  }
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props = {}) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() =>
    root.render(createElement(SongLab, { lang: 'en', ...props })),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  host = root = null;
  vi.restoreAllMocks();
});
const find = (selector) => host.querySelector(selector);
const all = (selector) => Array.from(host.querySelectorAll(selector));
const field = (label) =>
  all('label')
    .find(
      (node) =>
        node.firstChild.textContent.trim() === label ||
        node.textContent.startsWith(label),
    )
    .querySelector('select');
const button = (name) =>
  all('button').find((node) => node.textContent === name);
const click = (name) => act(async () => button(name).click());
const select = (name, id) =>
  act(async () => {
    const node = field(name);
    node.value = id;
    expect(node.value).toBe(id);
    node.dispatchEvent(new Event('change', { bubbles: true }));
  });
const input = (node, value) =>
  act(async () => {
    Reflect.set(Object.getPrototypeOf(node), 'value', value, node);
    node.dispatchEvent(new Event('input', { bubbles: true }));
  });
const verdict = () => find('fieldset > output').textContent;
const transcript = () => find('textarea[readonly]').value;

test('The silent route provides the pitches, separate hints about contrast and closure, corrective feedback and a new trial', async () => {
  await mount();
  const task = find('fieldset');
  expect(task.querySelectorAll('svg.staff')).toHaveLength(2);
  expect(task.textContent).toContain('Final bass degrees · 5–1');
  expect(host.querySelector('.listen-button')).toBeNull();
  expect(button('Check map').disabled).toBe(true);
  await click('Hint');
  expect(task.textContent).toContain('Compare the first two');
  await click('Hint');
  await select('Line map', 'A A');
  expect(button('Check map').disabled).toBe(true);
  await select('Final cadence', 'open');
  await click('Check map');
  expect(verdict()).toContain('Compare the first two');
  await select('Line map', 'A B');
  await click('Check map');
  expect(verdict()).toContain('Follow the bass');
  await select('Final cadence', 'closed');
  expect(verdict()).toBe('');
  await click('Check map');
  expect(verdict()).toContain('Correct · A B');
  vi.spyOn(Math, 'random').mockReturnValue(0);
  await click('New tune');
  expect(document.activeElement).toBe(find('h3'));
  expect(verdict()).toBe('');
  expect(field('Line map').value).toBe('');
  await click('Show analysis');
  expect(verdict()).toContain('Analysis · A B A');
  expect(verdict()).toContain('IV–V');
});

test('Repeated phrases share edits while lines keep distinct words. Lyrics are rendered as text and the copyable draft preserves decisions', async () => {
  await mount();
  await select('Song plan', 'ABA');
  await select('Ending A', 'free');
  await select('A · Note 4', '8');
  expect(transcript().match(/1–3–4–8/g)).toHaveLength(2);
  await select('Ending A', 'closed');
  expect(field('A · Note 4').disabled).toBe(true);
  expect(transcript().match(/1–3–2–1/g)).toHaveLength(2);
  await select('Ending A', 'free');
  expect(field('A · Note 4').value).toBe('8');
  await input(find('input'), 'too few');
  expect(find('input').getAttribute('aria-invalid')).toBe('true');
  expect(host.textContent).toContain('Check the spaces');
  await input(find('input'), '<b> day is here');
  expect(find('input').getAttribute('aria-invalid')).toBe('false');
  expect(host.querySelector('b')).toBeNull();
  expect(find('bdi').textContent).toBe('<b>');
  await input(find('textarea'), 'I kept the upward leap.');
  expect(transcript()).toContain('I kept the upward leap.');
  expect(transcript()).toContain('Gold en rain drops');
  await select('Song plan', 'AA');
  expect(transcript()).not.toContain('Gold en rain drops');
  await mount({ lang: 'ru' });
  expect(find('input').value).toBe('<b> day is here');
  expect(transcript()).toContain('Ли стья слы шат');
  expect(find('figcaption i').textContent).toBe('до');
  await mount({ lang: 'de' });
  expect(transcript()).toContain('Blät ter tan zen');
});

test('Editing one phrase updates the staff and future sound. The editor flags identical plans but leaves their artistic value open', async () => {
  const listen = vi.fn(async () => {});
  const stopSound = vi.fn();
  await mount({ listen, stopSound });
  expect(listen).not.toHaveBeenCalled();
  await click('Whole tune');
  expect(listen.mock.lastCall[0].frequencies).toHaveLength(8);
  await select('Song plan', 'ABC');
  expect(stopSound).toHaveBeenCalledTimes(1);
  await select('C · Note 1', '5');
  await select('C · Note 2', '6');
  expect(host.textContent).toContain('Two different letters');
  await click('Melody C');
  expect(listen.mock.lastCall[0].frequencies[1]).toBe(440);
  await select('Ending C', 'open');
  expect(host.textContent).not.toContain('Two different letters');
  await click('Last two chords C');
  expect(listen.mock.lastCall[0].voicesPerChord).toBe(4);
  await select('Ending C', 'free');
  expect(button('Last two chords C')).toBeUndefined();
  await click('Whole tune');
  expect(listen.mock.lastCall[0].frequencies).toHaveLength(12);
});

test('Ear answers require both examples in this trial. Blocked starts, stale promises and score reveal are distinct states', async () => {
  let resolve;
  const listen = vi
    .fn()
    .mockRejectedValueOnce(new Error('blocked'))
    .mockImplementationOnce(
      () =>
        new Promise((done) => {
          resolve = done;
        }),
    )
    .mockResolvedValue(undefined);
  const stopSound = vi.fn();
  await mount({ listen, stopSound });
  const score = () => find('fieldset').querySelector('svg.staff');
  expect(score()).toBeNull();
  await click('All lines');
  expect(find('.listen-status').textContent).toContain('could not start');
  await click('All lines');
  await click('New tune');
  expect(stopSound).toHaveBeenCalled();
  await act(async () => resolve());
  await select('Line map', 'A B');
  await select('Final cadence', 'closed');
  await click('Last two chords');
  expect(button('Check map').disabled).toBe(true);
  await click('All lines');
  expect(button('Check map').disabled).toBe(false);
  expect(score()).toBeNull();
  await click('New tune');
  await click('Show notes without sound');
  expect(score()).not.toBeNull();
  expect(verdict()).toBe('');
  await click('Show analysis');
  expect(verdict()).toContain('Analysis');
});
