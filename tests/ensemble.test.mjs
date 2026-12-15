/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { EnsembleLab } from '../components/ensemble-lab.tsx';
import {
  ensembleListening,
  ensembleScore,
  ensembleQuestion,
  ensembleTrial,
  judgePart,
  move,
  transcribe,
  rangeFor,
  pianoKey,
  trialCount,
} from '../lib/ensemble.ts';
import { keyboardPitch, pitchLabel } from '../lib/notation.ts';
import bundle from '../lib/content/topics/ensemble.ts';
import sources from '../lib/content/ensemble-sources.ts';
import {
  conceptSchema,
  sourceSchema,
  lessonSchema,
} from '../lib/content/schema.ts';
const names = (notes, lang = 'en') => notes.map((p) => pitchLabel(p, lang));
const values = (notes) => notes.map((n) => n.midi);

test('Written C crosses an octave boundary, keeps the required spelling and round-trips through both transposing parts', () => {
  const middle = keyboardPitch(60);
  expect(
    names([
      transcribe(middle, 'clarinet', 'concert'),
      transcribe(middle, 'horn', 'concert'),
    ]),
  ).toEqual(['B♭3', 'F3']);
  expect(names([transcribe(keyboardPitch(71), 'clarinet', 'written')])).toEqual(
    ['C♯5'],
  );
  expect(names([pianoKey(70), keyboardPitch(71)], 'de')).toEqual(['b′', 'h′']);
  expect(names([pianoKey(70), keyboardPitch(71)], 'ru')).toEqual([
    'си-бемоль, первая октава',
    'си, первая октава',
  ]);
  for (const id of ['clarinet', 'horn', 'cello', 'flute'])
    for (let midi = 48; midi <= 82; midi++) {
      const p = pianoKey(midi);
      expect(transcribe(transcribe(p, id, 'written'), id, 'concert')).toEqual(
        p,
      );
    }
  expect(() => transcribe(middle, 'trumpet', 'written')).toThrow(RangeError);
  expect(() => transcribe(middle, 'clarinet', 'other')).toThrow(RangeError);
  expect(() => move(middle, 0, 3)).toThrow(RangeError);
  expect(() => move({ ...middle, midi: 50 }, 1, 2)).toThrow(RangeError);
});
test('Written D5s in the first column become two distinct voices. Concert, transposed score and hand reduction keep every attack', () => {
  const pitches = [76, 72, 67, 48, 74, 71, 67, 55, 72, 67, 64, 48];
  const written = ensembleScore(0, 'written');
  expect(written.parts.map((p) => names(p.display))).toEqual([
    ['E5', 'D5', 'C5'],
    ['D5', 'C♯5', 'A4'],
    ['D5', 'D5', 'B4'],
    ['C3', 'G3', 'C3'],
  ]);
  expect(ensembleListening.map((s) => s.midis)).toEqual([
    pitches,
    [72, 71, 67],
    [67, 67, 64],
    [48, 55, 48],
  ]);
  for (const [key, distance] of [
    [-1, -2],
    [0, 0],
    [1, 2],
    [4, 7],
  ]) {
    const expected = pitches.map((n) => n + distance);
    for (const view of ['written', 'concert', 'piano']) {
      const score = ensembleScore(key, view);
      expect(score.full).toMatchObject({ voicesPerChord: 4, midis: expected });
      expect(score.parts.map((p) => rangeFor(p.concert, p.id))).toEqual(
        Array(4).fill('fits'),
      );
      if (view === 'piano') {
        expect(score.rows).toHaveLength(2);
        for (let beat = 0; beat < 3; beat++) {
          const right = values(score.rows[0].chords[beat]),
            left = values(score.rows[1].chords[beat]);
          expect(right[0] - right[2]).toBeLessThan(12);
          expect([...right, ...left]).toEqual(
            expected.slice(beat * 4, beat * 4 + 4),
          );
        }
      }
    }
  }
  expect(names(ensembleScore(1, 'concert').parts[0].display)).toEqual([
    'F♯5',
    'E5',
    'D5',
  ]);
  expect(names(ensembleScore(-1, 'concert').parts[0].display)).toEqual([
    'D5',
    'C5',
    'B♭4',
  ]);
  expect(() => ensembleScore(2, 'concert')).toThrow(RangeError);
  expect(() => ensembleScore(0, 'unknown')).toThrow(RangeError);
});
test('The cited reference ranges use inclusive sounding limits with precise octave checks', () => {
  for (const [id, lo, hi] of [
    ['flute', 60, 96],
    ['clarinet', 50, 94],
    ['horn', 35, 77],
    ['cello', 36, 76],
  ]) {
    expect(rangeFor([lo, hi].map(pianoKey), id)).toBe('fits');
    expect(rangeFor([lo - 1, hi].map(pianoKey), id)).toBe('low');
    expect(rangeFor([lo, hi + 1].map(pianoKey), id)).toBe('high');
    expect(rangeFor([lo - 1, hi + 1].map(pianoKey), id)).toBe('both');
  }
  expect(() => rangeFor([], 'flute')).toThrow(RangeError);
  expect(() => rangeFor([pianoKey(60)], 'viola')).toThrow(RangeError);
});
test('All twelve drills can be solved from the supplied notes, including an out-of-range line and alternate names for the same key', () => {
  const targets = [
    [69, 71, 73],
    [65, 69, 72],
    [66, 67, 69],
    [71, 72, 74],
    [70, 72, 74],
    [58, 60, 62],
    [50, 52, 54],
    [69, 67, 64],
    [57, 61, 59],
    [84, 86, 88],
    [62, 65, 63],
    [53, 51, 50],
  ];
  expect(trialCount).toBe(12);
  expect(ensembleTrial(12)).toEqual(ensembleTrial(0));
  for (const [i, target] of targets.entries()) {
    const task = ensembleTrial(i);
    expect(values(task.answer)).toEqual(target);
    const verdict = [5, 6].includes(i) ? 'low' : i === 9 ? 'high' : 'fits';
    expect(task.range).toBe(verdict);
    const input =
      task.kind === 'write'
        ? task.options.map((options, j) =>
            options.find(
              (o) => o.midi === target[j] && o.letter === task.answer[j].letter,
            ),
          )
        : target.map((m) => task.keys.find((k) => k.midi === m));
    expect(judgePart(task, input, verdict)).toEqual({ status: 'correct' });
    expect(task.step.midis).toEqual(
      task.kind === 'write' ? values(task.source) : target,
    );
  }
  const first = ensembleTrial(0);
  expect(judgePart(first, [null, null, null], 'fits').status).toBe('missing');
  expect(judgePart(first, first.answer, '').status).toBe('missing');
  expect(judgePart(first, first.answer, 'low').status).toBe('range');
  expect(judgePart(first, [57, 71, 73].map(keyboardPitch), 'fits')).toEqual({
    status: 'octave',
    beat: 1,
  });
  expect(judgePart(first, [69, 70, 73].map(keyboardPitch), 'fits')).toEqual({
    status: 'move',
    beat: 2,
  });
  expect(judgePart(first, [69, 71, 73].map(pianoKey), 'fits')).toEqual({
    status: 'spelling',
    beat: 3,
  });
});
test('Study questions transfer concert and written directions to new pitches in all languages and link the score to sources', () => {
  for (const index of [NaN, -1, 0.5, Infinity]) {
    expect(() => ensembleQuestion(index)).toThrow(RangeError);
    expect(() => ensembleTrial(index)).toThrow(RangeError);
  }
  const answers = [
    'B♭3',
    'D5',
    'F♯4',
    'F4',
    'A4',
    'C5',
    'Concert score',
    'Individual part',
    'Piano reduction',
    'Below',
    'Above',
    'Within',
  ];
  for (const [i, label] of answers.entries()) {
    const q = ensembleQuestion(i);
    expect(q.options[q.answer].label.en).toBe(label);
    expect(q.prompt.ru).not.toMatch(/undefined|\[\[/);
    for (const lang of ['en', 'ru', 'de']) {
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(3);
      expect(new Set(q.options.map((o) => o.feedback[lang])).size).toBe(3);
      expect(new Set(q.hints.map((h) => h[lang])).size).toBe(2);
    }
  }
  expect(lessonSchema.parse(bundle.lesson).guide.example[1].ruMarkup).toContain(
    '[[соль]]',
  );
  expect(bundle.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    Array.from({ length: 15 }, (_, i) => 'concept-' + (581 + i)),
  );
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  expect(bundle.exercises[0].sourceIds).toEqual(ids);
  for (const c of bundle.concepts) expect(ids).toContain(c.sourceId);
});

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
});
const choose = (fieldset, index, label) =>
  act(async () => {
    const control = host
      .querySelectorAll('fieldset')
      [fieldset].querySelectorAll('select')[index];
    const option = [...control.options].find((o) => o.textContent === label);
    expect(option, label).toBeDefined();
    control.value = option.value;
    control.dispatchEvent(new Event('change', { bubbles: true }));
  });
const click = (label) =>
  act(async () => {
    const button = [...host.querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') ?? b.textContent.trim()) === label,
    );
    expect(button, label).toBeDefined();
    button.click();
  });
test('Notation switching holds the solo focus, cancels playback, and preserves each concert pitch through reduction', async () => {
  const listen = vi.fn().mockResolvedValue(undefined),
    stopSound = vi.fn();
  await mount({ lang: 'en', listen, stopSound });
  expect(listen).not.toHaveBeenCalled();
  await choose(0, 2, 'Clarinet in B♭');
  await click('Clarinet in B♭');
  await choose(0, 0, 'Written parts');
  expect(stopSound).toHaveBeenCalledOnce();
  expect(host.querySelectorAll('figure')).toHaveLength(1);
  expect(host.querySelector('figure').textContent).toContain('C♯5');
  await click('Clarinet in B♭');
  expect(listen.mock.calls[0][0].frequencies).toEqual(
    listen.mock.calls[1][0].frequencies,
  );
  await choose(0, 0, 'Piano reduction');
  expect(host.querySelectorAll('figure')).toHaveLength(2);
  expect(
    [...host.querySelectorAll('figcaption')].map((e) => e.textContent),
  ).toEqual(['Right hand · treble clef', 'Left hand · bass clef']);
  await click('All parts');
  expect(listen.mock.calls.at(-1)[0].voicesPerChord).toBe(4);
  await choose(0, 1, 'G major');
  const [right, left] = host.querySelectorAll('figure');
  expect(right.textContent).toContain('B5');
  expect(left.textContent).toContain('D4');
  // B5 and A5 each need the first treble ledger. D4 is in the space
  // above the first ledger line in bass.
  expect(right.querySelectorAll('g > path[d$="h20"]')).toHaveLength(2);
  expect(left.querySelectorAll('g > path[d$="h20"]')).toHaveLength(1);
  await choose(0, 1, 'B♭ major');
  expect(host.querySelector('figure').textContent).toContain('B♭4');
  await mount({ lang: 'ru' });
  expect(host.querySelector('figure i').textContent).toBe('ре');
  await mount({ lang: 'de' });
  expect(host.querySelector('figure').textContent).toContain('Rechte Hand');
});
test('A silent learner can try, correct spelling, check octave and deliberately replay a fresh keyboard line', async () => {
  await mount({ lang: 'en' });
  const next = () => click('Next task');
  const check = async (text) => {
    await click('Check the part');
    expect(host.querySelector('output').textContent).toContain(text);
  };
  await check('Complete');
  await click('Show or hide source notes');
  await choose(1, 0, 'A3');
  await choose(1, 1, 'B4');
  await choose(1, 2, 'D♭5');
  await choose(1, 3, 'Within the range');
  await check('wrong octave');
  await choose(1, 0, 'A4');
  await check('different spelling');
  await choose(1, 2, 'C♯5');
  await check('All three');
  await next();
  await check('Complete');
  await click('F4');
  await click('A4');
  await click('B4');
  await choose(1, 0, 'Within the range');
  await check('−7 semitones');
  await click('Undo last key');
  await click('C5');
  await check('All three');
  await click('C5');
  expect(host.textContent).toContain('Your keys · 1/3');
  await next();
  for (const key of ['F4', 'G4', 'A4']) await click(key);
  await choose(1, 0, 'Within the range');
  await check('+2 semitones');
  await click('Previous task');
  expect(host.textContent).toContain('Your keys · 0/3');
});
test('Players are warned when a correctly transcribed part still leaves its register', async () => {
  await mount({ lang: 'en' });
  for (let i = 0; i < 10; i++) {
    if (i === 5 || i === 9) {
      if (i === 5) {
        for (const key of ['B♭3', 'C4', 'D4']) await click(key);
        await choose(1, 0, 'Below the range');
      } else {
        for (const [j, label] of [
          'C6',
          'D6',
          'E6',
          'Above the range',
        ].entries())
          await choose(1, j, label);
      }
      await click('Check the part');
      expect(host.textContent).toContain(
        i === 5 ? 'up one octave' : 'down one octave',
      );
    }
    await click('Next task');
  }
});
