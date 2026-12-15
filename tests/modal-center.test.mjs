/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { ModalCenterLab } from '../components/modal-center-lab.tsx';
import {
  checkPhrase,
  compareModes,
  layerStudy,
  modalCenterListening,
  modalCenterQuestion,
  modalPhrase,
  modernMode,
  phraseCount,
  supports,
} from '../lib/modal-center.ts';
import { pitchName } from '../lib/notation.ts';
import { phraseTiming } from '../lib/phrase-timing.ts';
import topic from '../lib/content/topics/modal-center.ts';
import sources from '../lib/content/modal-center-sources.ts';
import {
  conceptSchema,
  sourceSchema,
  lessonSchema,
} from '../lib/content/schema.ts';
const names = (notes, lang = 'en') => notes.map((p) => pitchName(p, lang));

test('Modern modes preserve diatonic spelling and distinguish four-note segments from a strict fourth in every transposition', () => {
  const patterns = [
    '2212221',
    '2122212',
    '1222122',
    '2221221',
    '2212212',
    '2122122',
    '1221222',
  ];
  for (const [index, pattern] of patterns.entries()) {
    for (let tonic = 0; tonic < 7; tonic++) {
      const m = modernMode(tonic, index);
      expect(m.intervals.join('')).toBe(pattern);
      expect(m.lower).toBe(index === 3 ? 6 : 5);
      expect(m.upper).toBe(index === 6 ? 6 : 5);
      expect(m.lower + m.join + m.upper).toBe(12);
      expect(m.pitches[7].midi - m.pitches[0].midi).toBe(12);
      expect(new Set(m.pitches.map((p) => p.letter)).size).toBe(7);
      const rotated = m.pitches
        .slice(0, 7)
        .map((p) => (p.midi + 12 - m.majorRoot.midi) % 12)
        .sort((a, b) => a - b);
      expect(rotated).toEqual([0, 2, 4, 5, 7, 9, 11]);
    }
  }
  expect(names(modernMode(6, 3).pitches)).toEqual([
    'B',
    'C♯',
    'D♯',
    'E♯',
    'F♯',
    'G♯',
    'A♯',
    'B',
  ]);
  expect(names(modernMode(0, 6).pitches, 'ru')).toEqual([
    'до',
    'ре-бемоль',
    'ми-бемоль',
    'фа',
    'соль-бемоль',
    'ля-бемоль',
    'си-бемоль',
    'до',
  ]);
});
test('Keeping a collection fixes all seven letters and signs. Keeping D changes the third and seventh in Dorian', () => {
  for (let mode = 0; mode < 7; mode++) {
    const row = compareModes(mode, 'collection', 1);
    expect(names(row.b.collection, 'de')).toEqual([
      'C',
      'D',
      'E',
      'F',
      'G',
      'A',
      'H',
    ]);
    expect(row.changed).toEqual([]);
  }
  const { a, b, changed } = compareModes(1, 'centre', 1);
  expect(changed).toEqual([3, 7]);
  expect(names(a.pitches)).toEqual(['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯', 'D']);
  expect(names(b.pitches)).toEqual(['D', 'E', 'F', 'G', 'A', 'B', 'C', 'D']);
  expect(b.alterations).toEqual(['♭3', '♭7']);
  for (const n of [NaN, -1, 1.3, 7]) {
    expect(() => modernMode(n, 2)).toThrow(RangeError);
    expect(() => modernMode(0, n)).toThrow(RangeError);
  }
  expect(() => compareModes(0, 'wrong', 0)).toThrow(RangeError);
  expect(() => layerStudy(1)).toThrow(RangeError);
});
test('All fourteen phrases are complete and independently solvable from written durations and signed letters, including non-centred endings', () => {
  const events = new Set();
  const heardLast = [];
  expect(phraseCount).toBe(14);
  for (let i = 0; i < phraseCount; i++) {
    const q = modalPhrase(i);
    expect(q.step.midis).toEqual(q.notes.map((p) => p.midi));
    expect(phraseTiming(q.step.pulses, 12).total).toBeCloseTo(5.96);
    const closing = q.bars.map((b) => b[2].letter);
    const centre = closing.find(
      (c) => closing.filter((x) => x === c).length === 3,
    );
    const bars = closing.flatMap((c, j) => (c === centre ? [j + 1] : []));
    const proof = supports.findIndex((row) => row.join('') === bars.join(''));
    const letters = [...new Set(q.notes.map((n) => n.midi))];
    const parent = q.notes.find(
      (n) =>
        letters
          .map((x) => (12 + x - n.midi) % 12)
          .sort((a, b) => a - b)
          .join(',') === '0,2,4,5,7,9,11',
    );
    const root = parent.letter;
    const mode = (centre - root + 7) % 7;
    expect(checkPhrase(i, { centre, root, proof, mode })).toBe('correct');
    events.add(q.step.midis.join(','));
    heardLast.push(closing.at(-1) === centre);
  }
  expect(events.size).toBe(14);
  expect(heardLast).toContain(false);
  expect(modalPhrase(14)).toEqual(modalPhrase(0));
  const good = { centre: 1, root: 0, mode: 1, proof: 0 };
  for (const [key, value, result] of [
    ['centre', -1, 'missing'],
    ['centre', 7, 'missing'],
    ['proof', NaN, 'missing'],
    ['proof', -1, 'missing'],
    ['proof', 3, 'missing'],
    ['centre', 0, 'centre'],
    ['proof', 2, 'proof'],
    ['root', 1, 'collection'],
    ['mode', 0, 'mode'],
  ])
    expect(checkPhrase(0, { ...good, [key]: value })).toBe(result);
  for (const bad of [NaN, -1, 1.3, Infinity]) {
    expect(() => modalPhrase(bad)).toThrow(RangeError);
    expect(() => modalCenterQuestion(bad)).toThrow(RangeError);
  }
});
test('Transferring the second rhythm from G Mixolydian to F Dorian changes the support and keeps the off-centre ending', () => {
  const second = modalPhrase(1),
    eighth = modalPhrase(7);
  expect(names(second.bars.map((b) => b[2]))).toEqual(['G', 'G', 'G', 'D']);
  expect(
    names(
      eighth.bars.map((b) => b[2]),
      'ru',
    ),
  ).toEqual(['фа', 'фа', 'фа', 'до']);
  expect(names(eighth.built.pitches, 'de')).toEqual([
    'F',
    'G',
    'As',
    'B',
    'C',
    'D',
    'Es',
    'F',
  ]);
  expect(checkPhrase(7, { centre: 3, root: 2, proof: 1, mode: 1 })).toBe(
    'correct',
  );
  expect(checkPhrase(7, { centre: 3, root: 2, proof: 1, mode: 5 })).toBe(
    'mode',
  );
});
test('A register doubling and two distinct key outlines differ only in the upper pair of each simultaneous attack', () => {
  expect(layerStudy(false).step.midis).toEqual([
    48, 52, 60, 64, 55, 59, 67, 71, 48, 52, 60, 64,
  ]);
  const split = layerStudy(true);
  expect(split.step.midis).toEqual([
    48, 52, 62, 66, 55, 59, 69, 73, 48, 52, 62, 66,
  ]);
  expect(split.step.voicesPerChord).toBe(4);
  expect(modalCenterListening.map((s) => s.midis.length)).toEqual([
    8, 8, 12, 12,
  ]);
  expect(modalCenterListening[2].midis).toEqual(modalPhrase(0).step.midis);
  expect(modalCenterListening[3].midis).toEqual(split.step.midis);
});
test('Cases require both modal pattern reading and distinctions of method and evidence', () => {
  const answers = [
    'Ionian',
    'Dorian',
    'Phrygian',
    'Lydian',
    'Mixolydian',
    'Aeolian',
    'Locrian',
    'One Dorian centre',
    'Two simultaneous keys',
    'Not enough evidence',
    'Simple four-note segment',
    'Two fourths joined by a tone',
    'Historical chant mode',
    'One major key',
    'Polychord',
    'Consider atonality',
  ];
  for (const [i, label] of answers.entries()) {
    const q = modalCenterQuestion(i);
    expect(q.options[q.answer].label.en).toBe(label);
    expect(q.prompt.ru).not.toContain('undefined');
    expect(modalCenterQuestion(i + 16)).toEqual(q);
    for (const lang of ['en', 'ru', 'de']) {
      expect(new Set(q.hints.map((s) => s[lang])).size).toBe(2);
      expect(new Set(q.options.map((s) => s.feedback[lang])).size).toBe(3);
    }
  }
  const ids = sources.map((s) => sourceSchema.parse(s).id);
  expect([...topic.exercises[0].sourceIds].sort()).toEqual(
    [...ids, 'source-092'].sort(),
  );
  expect(topic.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    topic.topic.conceptIds,
  );
  expect(
    lessonSchema
      .parse(topic.lesson)
      .guide.example.some((s) => s.ruMarkup?.includes('[[ре]]')),
  ).toBe(true);
});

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
});
const choose = (fieldset, index, value) =>
  act(async () => {
    const control = host
      .querySelectorAll('fieldset')
      [fieldset].querySelectorAll('select')[index];
    control.value = String(value);
    control.dispatchEvent(new Event('change', { bubbles: true }));
  });
const click = (label) =>
  act(async () => {
    const button = [...host.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === label,
    );
    expect(button, label).toBeDefined();
    button.click();
  });
test('A silent learner can check the fourth boundary, defend a phrase and compare concurrent layers with localized feedback', async () => {
  await mount({ lang: 'en' });
  const result = () =>
    host.querySelectorAll('fieldset')[1].querySelector('output').textContent;
  expect(host.textContent).toContain('The centre has moved');
  await choose(0, 1, 0);
  expect(host.textContent).toContain('Same pattern and centre');
  await choose(0, 0, 1);
  await choose(0, 1, 0);
  await choose(0, 2, 3);
  expect(host.textContent).toContain('six-semitone group');
  expect(host.textContent).toContain('♯4');
  await choose(0, 2, 6);
  expect(host.textContent).toContain('2 + 2 + 2 = 6');
  await click('Hint');
  expect(host.textContent).toContain('2–2–1–2–2–2–1');
  await click('Check phrase');
  expect(result()).toContain('four choices');
  for (let i = 0; i < 4; i++) await choose(1, i, 0);
  await click('Check phrase');
  expect(result()).toContain('long notes');
  await choose(1, 0, 1);
  await choose(1, 1, 1);
  await click('Check phrase');
  expect(result()).toContain('bar');
  await choose(1, 1, 0);
  await choose(1, 2, 1);
  await click('Check phrase');
  expect(result()).toContain('major tonic');
  await choose(1, 2, 0);
  await click('Check phrase');
  expect(result()).toContain('whole and half steps');
  await choose(1, 3, 1);
  await click('Check phrase');
  expect(result()).toContain('D · Dorian');
  await click('Next phrase');
  expect(result()).toBe('');
  await click('Previous phrase');
  await choose(2, 0, 1);
  expect(host.textContent).toContain('bitonal');
  await mount({ lang: 'ru' });
  expect(host.querySelector('figure i').textContent).toBe('до');
  expect(host.textContent).toContain('битональное');
  await mount({ lang: 'de' });
  expect(host.textContent).toContain('bitonale');
});
test('Listening only follows a gesture, switching examples cancels and the four-voice groups are played together', async () => {
  const listen = vi.fn().mockResolvedValue(undefined),
    stopSound = vi.fn();
  await mount({ lang: 'en', listen, stopSound });
  expect(listen).not.toHaveBeenCalled();
  await click('Scale B');
  expect(listen.mock.calls.at(-1)[0].frequencies[0]).toBeCloseTo(293.66, 1);
  await choose(0, 1, 3);
  expect(stopSound).toHaveBeenCalledOnce();
  await click('Phrase');
  expect(listen.mock.calls.at(-1)[0].pulses).toEqual([
    1, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 2,
  ]);
  await click('Next phrase');
  await click('Both layers');
  expect(listen.mock.calls.at(-1)[0].voicesPerChord).toBe(4);
  await choose(2, 0, 1);
  expect(stopSound).toHaveBeenCalledTimes(3);
  expect(listen).toHaveBeenCalledTimes(3);
});
