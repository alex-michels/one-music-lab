/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { AlteredLab } from '../components/altered-lab.tsx';
import {
  alteredListening,
  alteredQuestion,
  alteredRoute,
  alteredTask,
  caseCount,
  checkAltered,
  shapeNames,
  writtenSigns,
} from '../lib/altered.ts';
import { pitchLabel, pitchName } from '../lib/notation.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import {
  sourceSchema,
  conceptSchema,
  lessonSchema,
} from '../lib/content/schema.ts';
import topic from '../lib/content/topics/altered.ts';
import sources from '../lib/content/altered-sources.ts';
const names = (chord, lang = 'en') => chord.map((n) => pitchName(n, lang));
const classes = (chord) =>
  [...new Set(chord.map((n) => n.midi % 12))].sort((a, b) => a - b);

test('Two identical E-flat augmented triads have different harmonic surroundings and the staff cancels B flat', () => {
  const a = alteredRoute(0, 0),
    b = alteredRoute(1, 0);
  expect(a.key.en).toBe('A♭ major');
  expect(b.key.ru).toBe('до минор');
  expect(a.focusChord.midis).toEqual([51, 55, 63, 71]);
  expect(a.focusChord.midis).toEqual(b.focusChord.midis);
  expect(names(a.lines[3].notes, 'de')).toEqual(['B', 'H', 'C']);
  expect(names(b.lines[3].notes, 'ru')).toEqual(['до', 'си', 'до']);
  expect(a.lines.map((l) => l.delta)).toEqual([-7, 1, 0, 1]);
  expect(b.lines.map((l) => l.delta)).toEqual([0, 0, 0, 1]);
  expect(writtenSigns(a.lines[3].notes)).toEqual([true, true, false]);
  expect(writtenSigns(b.lines[0].notes)).toEqual([true, false, false]);
  expect(a.solos[3].midis).toEqual([70, 71, 72]);
  expect(b.solos[3].midis).toEqual([72, 71, 72]);
  expect(a.ensemble.midis.at(-4)).toBe(44);
  expect(b.ensemble.midis.at(-4)).toBe(51);
});
test('Enharmonic leading tones and chordal sevenths change their direction while preserving sounding keys', () => {
  const a = alteredRoute(2, 0),
    b = alteredRoute(3, 0);
  expect(a.focusChord.midis).toEqual(b.focusChord.midis);
  expect(names(a.rows[0])).toEqual(['D', 'A♭', 'B', 'F']);
  expect(names(b.rows[0])).toEqual(['D', 'A♭', 'C♭', 'F']);
  expect(a.lines[2].notes.map((n) => pitchLabel(n, 'en'))).toEqual([
    'B3',
    'C4',
  ]);
  expect(b.lines[2].notes.map((n) => pitchLabel(n, 'en'))).toEqual([
    'C♭4',
    'B♭3',
  ]);
  expect(a.lines[2].delta).toBe(1);
  expect(b.lines[2].delta).toBe(-1);
  expect(classes(a.rows[1])).toEqual([0, 3, 7]);
  expect(classes(b.rows[1])).toEqual([3, 7, 10]);
});
test('The three sixths surround G. Only the direct German route has consecutive bass–tenor perfect fifths. The seventh spelling goes elsewhere', () => {
  for (const [id, tenor] of [
    [4, 'C'],
    [5, 'D'],
    [6, 'E♭'],
    [7, 'E♭'],
  ]) {
    const r = alteredRoute(id, 0);
    expect(names(r.rows[0])).toEqual(['A♭', tenor, 'C', 'F♯']);
    expect(names(r.rows.at(-1))).toEqual(['G', 'D', 'B', 'G']);
    expect(r.lines[0].delta).toBe(-1);
    expect(r.lines[3].delta).toBe(1);
    expect(r.rows[0][3].midi - r.rows[0][0].midi).toBe(22);
    expect(r.rows[1][3].midi - r.rows[1][0].midi).toBe(24);
    const fifths = r.rows.map((row) => row[1].midi - row[0].midi);
    expect(fifths.some((n, i) => n === 7 && fifths[i + 1] === 7)).toBe(
      id === 7,
    );
  }
  const seventh = alteredRoute(8, 0);
  expect(seventh.focusChord.midis).toEqual(alteredRoute(6, 0).focusChord.midis);
  expect(names(seventh.lines[3].notes)).toEqual(['G♭', 'F']);
  expect(seventh.key.de).toBe('Des-Dur');
  expect(names(seventh.rows[1])).toEqual(['D♭', 'D♭', 'D♭', 'F']);
});
test('The altered fifths move in opposite directions and omitting the fifth produces a different chord from omitting the root', () => {
  const sharp = alteredRoute(9, 0),
    flat = alteredRoute(10, 0);
  expect(names(sharp.lines[3].notes)).toEqual(['D', 'D♯', 'E']);
  expect(names(flat.lines[3].notes)).toEqual(['D', 'D♭', 'C']);
  expect(names(sharp.rows.at(-1))).toEqual(['C', 'C', 'E', 'E']);
  const full = alteredRoute(11, 0),
    noFifth = alteredRoute(12, 0),
    noRoot = alteredRoute(13, 0);
  expect(classes(full.rows[0])).toEqual([2, 5, 7, 11]);
  expect(classes(noFifth.rows[0])).toEqual([5, 7, 11]);
  expect(classes(noRoot.rows[0])).toEqual([2, 5, 11]);
  expect(classes(full.rows[1])).toEqual([0, 4]);
  expect(classes(noFifth.rows[1])).toEqual([0, 4, 7]);
  expect(names(noRoot.lines[1].notes)).toEqual(['F', 'G']);
});
test('All transpositions preserve written distances, independent parts and exact four-note attacks', () => {
  for (const [id] of shapeNames.entries()) {
    const original = alteredRoute(id, 0);
    for (const [shift, semitones, steps] of [
      [0, 0, 0],
      [1, 2, 1],
      [2, 5, 3],
    ]) {
      const r = alteredRoute(id, shift);
      expect(r.rows.flatMap((row) => row.map((n) => n.midi))).toEqual(
        original.ensemble.midis.map((n) => n + semitones),
      );
      for (const [j, row] of r.rows.entries()) {
        expect(row).toHaveLength(4);
        for (const [k, n] of row.entries()) {
          expect(n.letter).toBe((original.rows[j][k].letter + steps) % 7);
          if (k) expect(n.midi).toBeGreaterThan(row[k - 1].midi);
          expect(r.solos[k].midis[j]).toBe(n.midi);
        }
      }
      const harmony = planListenStep(r.ensemble);
      expect(harmony.voicesPerChord).toBe(4);
      expect(harmony.total).toBeLessThan(4);
      expect(harmony.frequencies.slice(4 * r.focus, 4 * r.focus + 4)).toEqual(
        planListenStep(r.focusChord).frequencies,
      );
      expect(planListenStep(r.focusChord).spacing).toBe(0);
    }
  }
  expect(alteredListening.map((s) => s.midis.length)).toEqual([12, 12, 12, 8]);
  for (const bad of [NaN, -1, 0.5, Infinity]) {
    expect(() => alteredRoute(bad, 0)).toThrow(RangeError);
    expect(() => alteredRoute(0, bad)).toThrow(RangeError);
    expect(() => alteredTask(bad)).toThrow(RangeError);
    expect(() => alteredQuestion(bad)).toThrow(RangeError);
  }
  expect(() => alteredRoute(14, 0)).toThrow(RangeError);
  expect(() => alteredRoute(0, 3)).toThrow(RangeError);
});
test('Every exercise needs a signed movement and an interpretation, with no repeated pair in the 42-case cycle', () => {
  expect(caseCount).toBe(42);
  const variants = new Set();
  const deltas = new Set();
  for (let i = 0; i < caseCount; i++) {
    const task = alteredTask(i);
    const { route: r, id, shift, options } = task;
    variants.add(id + '-' + shift);
    const expected =
      r.rows[r.focus + 1][r.moving].midi - r.rows[r.focus][r.moving].midi;
    deltas.add(expected);
    expect(new Set(options).size).toBe(3);
    expect(checkAltered(task, expected, id)).toBe('correct');
    expect(checkAltered(task, expected, -1)).toBe('missing');
    expect(checkAltered(task, NaN, id)).toBe('missing');
    expect(checkAltered(task, expected === 0 ? 1 : 0, id)).toBe('motion');
    for (const wrong of options.filter((n) => n !== id))
      expect(checkAltered(task, expected, wrong)).toBe('reading');
  }
  expect(variants.size).toBe(42);
  expect([...deltas].sort((a, b) => a - b)).toEqual([-2, -1, 0, 1, 2]);
  expect(alteredTask(42)).toEqual(alteredTask(0));
});
test('Written cases connect their leading evidence with theoretical symmetry, omissions and conventional labels in three languages', () => {
  const answers = [
    'Augmented dominant',
    'Neighbor within the tonic',
    'Leading-tone seventh in first inversion',
    'Leading-tone seventh in root position',
    'Italian sixth to V',
    'French sixth to V',
    'German sixth via cadential 6/4',
    'German sixth straight to V',
    'Enharmonic dominant seventh',
    'Dominant seventh with raised fifth',
    'Dominant seventh with lowered fifth',
    'Complete V7 to incomplete I',
    'V7 without fifth',
    'Leading-tone triad or rootless V7',
    '4 and 3 semitones',
    'V7(♭9) without root',
    'Degree 2 is included',
  ];
  for (const [i, name] of answers.entries()) {
    const q = alteredQuestion(i);
    expect(q.options[q.answer].label.en).toBe(name);
    for (const lang of ['en', 'ru', 'de']) {
      expect(q.prompt[lang]).not.toMatch(/undefined|\[\[/);
      expect(new Set(q.hints.map((s) => s[lang])).size).toBe(2);
      expect(new Set(q.options.map((s) => s.feedback[lang])).size).toBe(3);
    }
    expect(alteredQuestion(i + 17)).toEqual(q);
  }
  expect(alteredQuestion(0).prompt.ruMarkup).toContain(
    '[[си-бемоль]]–[[си]]–[[до]]',
  );
  expect(
    alteredQuestion(0).options.find(
      (o) => o.label.en === 'Neighbor within the tonic',
    ).feedback.en,
  ).toContain('bass moves');
  expect(sources.map((s) => sourceSchema.parse(s).id)).toEqual(
    topic.exercises[0].sourceIds,
  );
  expect(topic.concepts.map((c) => conceptSchema.parse(c).id)).toEqual(
    topic.topic.conceptIds,
  );
  expect(lessonSchema.parse(topic.lesson).guide.example[1].ruMarkup).toContain(
    '[[си-бемоль]]–[[си]]–[[до]]',
  );
});
test('Restoring an implied root is a separate comparison that leaves the written model intact', () => {
  for (const [id, expected] of [
    [2, [2, 5, 7, 8, 11]],
    [13, [2, 5, 7, 11]],
  ]) {
    for (const [shift, offset] of [0, 2, 5].entries()) {
      const route = alteredRoute(id, shift);
      const extra = route.comparison[0];
      expect(extra.midis).toEqual([43 + offset, ...route.focusChord.midis]);
      expect(route.focusChord.midis).toHaveLength(4);
      expect(planListenStep(extra).spacing).toBe(0);
      expect(
        [...new Set(extra.midis.map((n) => (n - offset) % 12))].sort(
          (a, b) => a - b,
        ),
      ).toEqual(expected);
    }
  }
  expect(alteredRoute(12, 0).comparison).toEqual([]);
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
async function mount(props) {
  host ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(host);
  await act(() => root.render(createElement(AlteredLab, props)));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  host?.remove();
  host = root = null;
});
const choose = (index, value) =>
  act(async () => {
    const control = host.querySelectorAll('select')[index];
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
test('Visual comparison and a reasoning retry work silently. The next question clears answers and takes focus.', async () => {
  await mount({ lang: 'en' });
  const feedback = () =>
    host.querySelectorAll('fieldset')[1].querySelector('output').textContent;
  expect(host.querySelector('figure').textContent).toContain('B♭4');
  await choose(0, 6);
  expect(host.textContent).toContain('both inner voices');
  await choose(1, 1);
  expect(host.querySelector('figure').textContent).toContain('G♯4');
  await choose(2, 0);
  expect(host.querySelector('figure').textContent).toContain('B♭2');
  expect(host.querySelector('figure svg title').textContent).toContain('B♭2');
  await click('Hint');
  expect(host.textContent).toContain('Up is positive');
  await click('Check reasoning');
  expect(feedback()).toContain('both');
  await choose(3, -1);
  await click('Neighbor within the tonic');
  await click('Check reasoning');
  expect(feedback()).toContain('Count');
  await choose(3, 1);
  expect(feedback()).toBe('');
  await click('Check reasoning');
  expect(feedback()).toContain('motion is right');
  await click('Augmented dominant');
  await click('Check reasoning');
  expect(feedback()).toContain('Motion and reading agree');
  expect(host.querySelectorAll('figure')[1].textContent).toContain(
    'Soprano · +1',
  );
  await click('Next case');
  expect(feedback()).toBe('');
  expect(document.activeElement).toBe(host.querySelector('h3'));
  expect(host.querySelector('[aria-pressed=true]')).toBeNull();
  await click('Previous case');
  await mount({ lang: 'ru' });
  expect(host.querySelector('figure i').textContent).toBe('ре');
  expect(host.textContent).toContain('кадансовый');
  await mount({ lang: 'de' });
  expect(host.textContent).toContain('Kadenzquartsextakkord');
  expect(host.textContent).toContain('gis');
});
test('Playback starts by gesture, tracks the selected voice and stops when the comparison or case is replaced', async () => {
  const listen = vi.fn().mockResolvedValue(undefined),
    stopSound = vi.fn();
  await mount({ lang: 'en', listen, stopSound });
  expect(listen).not.toHaveBeenCalled();
  await click('Whole progression');
  expect(listen.mock.calls.at(-1)[0].voicesPerChord).toBe(4);
  await choose(2, 0);
  expect(stopSound).toHaveBeenCalledOnce();
  await click('Bass');
  expect(listen.mock.calls.at(-1)[0].frequencies[0]).toBeCloseTo(155.56, 1);
  await choose(1, 2);
  await click('Marked chord only');
  expect(listen.mock.calls.at(-1)[0].spacing).toBe(0);
  await choose(0, 2);
  await click('With implied root');
  expect(listen.mock.calls.at(-1)[0].frequencies[0]).toBeCloseTo(130.81, 1);
  expect(host.textContent).toContain('V7(♭9)');
  await choose(0, 13);
  expect(host.textContent).toContain('One functional reading');
  expect(host.textContent).not.toContain('V7(♭9)');
  await click('Voice to measure');
  expect(listen.mock.calls.at(-1)[0].frequencies[1]).toBeCloseTo(493.88, 1);
  await click('Next case');
  expect(stopSound).toHaveBeenCalledTimes(5);
  await click('Play the case');
  expect(listen.mock.calls.at(-1)[0].frequencies).toHaveLength(8);
});
