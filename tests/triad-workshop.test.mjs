/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { TriadWorkshop } from '../components/triad-workshop.tsx';
import { planListenStep } from '../lib/lesson-listening.ts';
import { experimentTonics, pitchName } from '../lib/notation.ts';
import { layout } from '../lib/staff.ts';
import {
  anotherTriad,
  namedPitch,
  triadResult,
  triadSpellings,
  triadSteps,
  triadSymbol,
  triadTasks,
  voiceTriad,
} from '../lib/triad-workshop.ts';
import chords from '../lib/content/topics/chords.ts';
import sources from '../lib/content/triad-sources.ts';

const start = { tonic: 'C', quality: 'major', inversion: 0, spread: false };
const make = (changes) => voiceTriad({ ...start, ...changes });
const midis = (voices) => voices.map((pitch) => pitch.midi);
const names = (voices, lang = 'en') =>
  voices.map((pitch) => pitchName(pitch, lang));

test('Four stacks of two thirds retain their written letters, including double accidentals and German B/H', () => {
  for (const [quality, pitches, symbol] of [
    ['major', ['C', 'E', 'G'], 'C'],
    ['minor', ['C', 'E♭', 'G'], 'Cm'],
    ['diminished', ['C', 'E♭', 'G♭'], 'Cdim'],
    ['augmented', ['C', 'E', 'G♯'], 'C+'],
  ]) {
    const chord = make({ quality });
    expect(names(chord.voices)).toEqual(pitches);
    expect(triadSymbol(chord, 'ru')).toBe(symbol);
  }
  const b = make({ tonic: 'B', quality: 'minor', inversion: 1 });
  expect(triadSymbol(b, 'de')).toBe('Hm/D');
  expect(triadSymbol(b, 'en')).toBe('Bm/D');
  expect(triadSymbol(make({ tonic: 'Bb' }), 'de')).toBe('B');
  const sharp = make({ tonic: 'F#', quality: 'augmented' });
  const flat = make({ tonic: 'Gb', quality: 'augmented' });
  expect(midis(sharp.voices)).toEqual(midis(flat.voices));
  expect(names(sharp.voices, 'ru')).toEqual([
    'фа-диез',
    'ля-диез',
    'до-дубль-диез',
  ]);
  expect(names(flat.voices, 'ru')).toEqual(['соль-бемоль', 'си-бемоль', 'ре']);
  expect(names(make({ tonic: 'Gb', quality: 'diminished' }).voices)).toEqual([
    'G♭',
    'B𝄫',
    'D𝄫',
  ]);
});

test('All 408 lab settings preserve the bass, chord membership and spelling with playable pitches and drawable staff positions', () => {
  const qualitySteps = {
    major: [0, 4, 7],
    minor: [0, 3, 7],
    diminished: [0, 3, 6],
    augmented: [0, 4, 8],
  };
  expect(experimentTonics).toHaveLength(17);
  for (const tonic of experimentTonics)
    for (const [quality, expected] of Object.entries(qualitySteps))
      for (const inversion of [0, 1, 2]) {
        const closed = make({ tonic, quality, inversion });
        const opened = make({ tonic, quality, inversion, spread: true });
        const [low, middle, top] = midis(closed.voices);
        expect(midis(opened.voices)).toEqual([low, top, middle + 12]);
        expect(top - low).toBeLessThan(12);
        expect(middle + 12 - low).toBeGreaterThan(12);
        expect(triadSymbol(closed, 'en')).toBe(triadSymbol(opened, 'en'));
        for (const chord of [closed, opened]) {
          const base = chord.members[0];
          const keys = midis(chord.voices);
          expect(keys[0]).toBe(base.midi + expected[inversion]);
          expect(
            keys.map((midi) => (midi - base.midi) % 12).sort((a, b) => a - b),
          ).toEqual(expected);
          expect(
            chord.voices
              .map((pitch) => (pitch.letter - base.letter + 7) % 7)
              .sort((a, b) => a - b),
          ).toEqual([0, 2, 4]);
          expect(keys[0]).toBeLessThan(keys[1]);
          expect(keys[1]).toBeLessThan(keys[2]);
          expect(layout(chord.voices, 'treble').notes).toHaveLength(3);
          const [reference, arpeggio, block] =
            triadSteps(chord).map(planListenStep);
          expect(reference.frequencies[1]).toBe(block.frequencies[0]);
          expect(arpeggio.frequencies).toEqual(block.frequencies);
          expect(block.spacing).toBe(0);
          expect(arpeggio.spacing).toBeGreaterThan(arpeggio.duration);
          expect(arpeggio.total).toBeLessThan(2);
          expect(block.frequencies[0]).toBeGreaterThan(180);
          expect(block.frequencies[2]).toBeLessThan(2000);
        }
      }
});

test('Invalid spellings, prototype properties and impossible voicings fail before any sound plan', () => {
  for (const changes of [
    { tonic: 'H' },
    { quality: 'maj7' },
    { quality: 'toString' },
    { inversion: 3 },
    { inversion: 1.5 },
    { inversion: NaN },
    { spread: 1 },
  ]) {
    expect(() => make(changes)).toThrow(RangeError);
  }
  for (const draw of [NaN, -0.01, 1, Infinity])
    expect(() => anotherTriad(0, draw)).toThrow(RangeError);
});

test('Every exercise can be answered, the ear draw changes the type or inversion and the spelling task rejects enharmonic substitutes', () => {
  const pairs = new Set();
  for (const [i, task] of triadTasks.entries()) {
    pairs.add(task.quality + task.inversion);
    expect(anotherTriad(i, 0)).not.toBe(i);
    expect(anotherTriad(i, 0.99999)).not.toBe(i);
    const chord = voiceTriad(task);
    const [lowNote, middleNote, highNote] = names(chord.voices).map((note) =>
      triadSpellings.find((key) => namedPitch(key, 'en') === note),
    );
    expect(triadResult(chord, 'build', { lowNote, middleNote, highNote })).toBe(
      'correct',
    );
    const quality = task.quality;
    const bass = String(task.inversion);
    expect(triadResult(chord, 'ear', { quality, bass })).toBe('correct');
    const top = String(names(chord.members).indexOf(names(chord.voices)[2]));
    expect(
      triadResult(chord, 'read', { root: task.tonic, quality, bass, top }),
    ).toBe('correct');
  }
  expect(pairs.size).toBe(12);
  const a = make({ tonic: 'A', quality: 'augmented' });
  expect(
    triadResult(a, 'build', { lowNote: 'A', middleNote: 'C#', highNote: 'F' }),
  ).toBe('highNote');
  expect(
    triadResult(a, 'build', { lowNote: 'A', middleNote: 'Db', highNote: 'E#' }),
  ).toBe('middleNote');
  expect(
    triadResult(a, 'build', { lowNote: 'A', middleNote: 'C#', highNote: 'E#' }),
  ).toBe('correct');
  expect(
    triadResult(a, 'read', { root: 'A', quality: 'augmented', bass: '0' }),
  ).toBe('missing');
});

test('Lesson, definitions and practice share the checked readings and teach the symmetric case in all languages', () => {
  const practice = chords.exercises.find((item) => item.id === 'study-chords');
  for (const source of sources) {
    expect(practice.sourceIds).toContain(source.id);
    expect(source.verification).toBe('checked');
  }
  expect(chords.topic.roadmapIds).toEqual(['039', '040', '041', '042', '043']);
  for (const [lang, marker] of [
    ['en', 'equally spaced'],
    ['ru', 'равноотстоящих'],
    ['de', 'gleichen Abständen'],
  ]) {
    const paragraphs = chords.lesson.paragraphs.map((p) => p[lang]).join(' ');
    expect(paragraphs).toContain(marker);
    expect(paragraphs).toContain('Dm/A');
    expect(
      chords.concepts.find((c) => c.id === 'Triad inversions').body[lang],
    ).toContain('C/E');
    expect(
      chords.concepts.find((c) => c.id === 'Triad voicing').body[lang],
    ).toMatch(/C–G–E|до — соль — ми/);
  }
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(lang = 'en', listen, stopSound) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() =>
    root.render(createElement(TriadWorkshop, { lang, listen, stopSound })),
  );
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  root = host = null;
  vi.restoreAllMocks();
});
const lab = () => host.querySelector('fieldset');
const practice = () => host.querySelectorAll('fieldset')[1];
const output = () => practice().querySelector(':scope > output').textContent;
const button = (name, area = practice()) =>
  [...area.querySelectorAll('button')].find(
    (item) => item.textContent === name,
  );
const pick = (name, area) => act(async () => button(name, area).click());
const select = (i, value, area = practice()) =>
  act(async () => {
    const field = area.querySelectorAll('select')[i];
    field.value = value;
    expect(field.value).toBe(value);
    field.dispatchEvent(new Event('change', { bubbles: true }));
  });

test('Changing the spacing preserves C/E and the bass. The staff, top member and next playback change together', async () => {
  const listen = vi.fn(async () => {});
  const stop = vi.fn();
  await mount('en', listen, stop);
  await select(2, '1', lab());
  expect(lab().querySelector('title').textContent).toBe('E4, G4, C5');
  expect(lab().textContent).toContain('Member at the top — Root');
  expect(listen).not.toHaveBeenCalled();
  await pick('Low to high', lab());
  expect(listen.mock.lastCall[0].frequencies[1]).toBeCloseTo(392, 1);
  await select(3, 'spread', lab());
  expect(stop).toHaveBeenCalledTimes(1);
  expect(lab().querySelector('title').textContent).toBe('E4, C5, G5');
  expect(lab().textContent).toContain('Member at the top — Fifth');
  expect(lab().querySelector('strong').textContent).toBe('C/E');
  await pick('All three together', lab());
  expect(listen.mock.lastCall[0].frequencies[2]).toBeCloseTo(784, 1);
  expect(listen.mock.lastCall[0].spacing).toBe(0);
  await select(0, 'Bb', lab());
  await select(1, 'minor', lab());
  await mount('ru', listen, stop);
  expect(lab().querySelector('strong').textContent).toBe('B♭m/D♭');
  expect(lab().querySelector('figcaption i').textContent).toBe('ре-бемоль');
  expect(lab().querySelector('select').className).toBe('russian-note-name');
  await mount('de', listen, stop);
  expect(lab().querySelector('strong').textContent).toBe('Bm/Des');
});

test('Silent reading distinguishes a mistaken bass, quality and top, keeps the learner’s answer across translations and resets for the next triad', async () => {
  await mount();
  expect(host.querySelector('.listen-button')).toBeNull();
  expect(host.querySelector('option[value="ear"]')).toBeNull();
  expect(practice().querySelector('title').textContent).toBe('B3, D4, G4');
  await pick('Check triad');
  expect(output()).toContain('each field');
  await pick('Hint');
  expect(practice().textContent).toContain('skips a letter');
  await pick('Hint');
  for (const [i, answer] of ['B', 'minor', '0', '1'].entries())
    await select(i + 1, answer);
  for (const [field, correction, fragment] of [
    [1, 'G', 'Root.'],
    [2, 'major', '4 + 3'],
    [3, '1', 'Member in the bass'],
    [4, '0', 'Member at the top'],
  ]) {
    await pick('Check triad');
    expect(output()).toContain(fragment);
    expect(practice().textContent).not.toContain('G/B');
    await select(field, correction);
    expect(output()).toBe('');
  }
  await mount('ru');
  await pick('Проверить трезвучие');
  expect(output()).toContain('Верно');
  expect(practice().textContent).toContain('G/B');
  await mount('de');
  expect(practice().textContent).toContain('G/H');
  await pick('Nächster Dreiklang');
  expect(document.activeElement).toBe(host.querySelector('h3'));
  expect(output()).toBe('');
  expect(practice().querySelectorAll('select')[1].value).toBe('');
  expect(practice().querySelector('title').textContent).toBe('a′, f″, d‴');
});

test('The slash sets the bass but the separate instruction sets the spacing. Worked solutions are distinct from correct attempts', async () => {
  await mount();
  await select(0, 'build');
  expect(practice().textContent).toContain('Dm/A');
  expect(practice().querySelector('.staff')).toBeNull();
  for (const [i, name] of ['D', 'D', 'F'].entries()) await select(i + 1, name);
  await pick('Check triad');
  expect(output()).toContain('slash specifies');
  await select(1, 'A');
  await pick('Check triad');
  expect(output()).toContain('Middle note');
  await select(2, 'F');
  await select(3, 'D');
  await pick('Check triad');
  expect(output()).toContain('Correct');
  expect(practice().querySelector('title').textContent).toBe('A4, F5, D6');
  await pick('Next triad');
  expect(practice().textContent).toContain('As close as possible');
  await pick('Show solution');
  expect(output()).toContain('Worked solution');
  expect(practice().textContent).toContain('Bdim');
  expect(practice().querySelector('title').textContent).toBe('B3, D4, F4');
});

test('Ear practice gives only the root, requires the complete chord to be scheduled and closes the answer again on the next trial', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const listen = vi.fn(async () => {});
  const stop = vi.fn();
  await mount('en', listen, stop);
  await select(0, 'ear');
  expect(listen).not.toHaveBeenCalled();
  expect(practice().textContent).toContain('Root — C4');
  expect(practice().textContent).not.toContain('Cm/G');
  expect(practice().querySelector('svg.staff')).toBeNull();
  await pick('Root, then bass');
  expect(button('Check triad').disabled).toBe(true);
  await pick('Low to high');
  expect(button('Check triad').disabled).toBe(false);
  await select(1, 'minor');
  await select(2, '2');
  await pick('Check triad');
  expect(output()).toContain('Correct');
  expect(practice().textContent).toContain('Cm/G');
  expect(practice().querySelector('title').textContent).toBe('G4, E♭5, C6');
  await pick('Next triad');
  expect(stop).toHaveBeenCalled();
  expect(output()).toBe('');
  expect(button('Check triad').disabled).toBe(true);
  expect(practice().querySelector('svg.staff')).toBeNull();
  await pick('All three together');
  expect(button('Check triad').disabled).toBe(false);
  await mount('en');
  expect(practice().querySelector('select').value).toBe('read');
  expect(host.querySelector('.listen-button')).toBeNull();
});

test('A rejected, cancelled, superseded or stale ear playback cannot unlock Check', async () => {
  const pending = [];
  const listen = () =>
    new Promise((resolve, reject) => pending.push({ resolve, reject }));
  const stop = vi.fn();
  await mount('en', listen, stop);
  await select(0, 'ear');
  for (const action of [
    'reject',
    'cancel',
    'replace',
    'next',
    'mode',
    'escape',
  ]) {
    await pick('All three together');
    const current = pending.at(-1);
    if (action === 'reject')
      await act(async () => current.reject(new Error('blocked')));
    if (action === 'cancel') await pick('All three together');
    if (action === 'replace') await pick('Root, then bass', lab());
    if (action === 'next') await pick('Next triad');
    if (action === 'mode') {
      await select(0, 'read');
      await select(0, 'ear');
    }
    if (action === 'escape')
      await act(async () => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      });
    if (action === 'reject')
      expect(practice().textContent).toContain('could not start');
    else await act(async () => current.resolve());
    expect(button('Check triad').disabled).toBe(true);
  }
});
