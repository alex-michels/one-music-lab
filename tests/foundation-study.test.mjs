/** @vitest-environment jsdom */
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, test } from 'vitest';
import { Practice, Theory } from '../components/learning.tsx';
import { studies } from '../lib/content/adapters.ts';
import { studyQuestion } from '../lib/foundation-study.ts';

const solution = (topic, i, lang = 'en') => {
  const { options, answer } = studyQuestion(topic, i);
  return options[answer].label[lang];
};
test('Re-anchoring preserves octave ratios, including downward motion and non-440 references', () => {
  expect(solution('tuning', 0)).toBe('864 Hz');
  expect(solution('tuning', 1, 'ru')).toBe('221 Гц');
  expect(solution('tuning', 2, 'de')).toBe('522,87 Hz');
  expect(solution('tuning', 3)).toBe('665.25 Hz');
  for (const n of [-1, 0.1, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])
    expect(() => studyQuestion('tuning', n)).toThrow(RangeError);
});
test('A harmonic is counted from the fundamental and multiplies its frequency', () => {
  expect(solution('timbre', 0)).toBe('330 Hz');
  expect(solution('timbre', 1, 'ru')).toBe('1100 Гц');
  expect(solution('timbre', 2)).toBe('660 Hz');
  const ranks = new Set();
  for (let i = 0; i < 20; i++) {
    const { options, answer } = studyQuestion('timbre', i);
    const values = options.map((o) => parseFloat(o.label.en));
    ranks.add(values.filter((hz) => hz < values[answer]).length);
  }
  expect([...ranks].sort((a, b) => a - b)).toEqual([0, 1, 2]);
});
test('The same three semitones are not always a third', () => {
  expect(studyQuestion('intervals', 0).prompt.ru).toContain('до – ми');
  expect(solution('intervals', 0)).toBe('Major third');
  expect(studyQuestion('intervals', 10).prompt.en).toContain('C – E♭');
  expect(solution('intervals', 10)).toBe('Minor third');
  expect(studyQuestion('intervals', 5).prompt.en).toContain('C – D♯');
  expect(solution('intervals', 5)).toBe('Augmented second');
  const response = studyQuestion('intervals', 1).options.find(
    (o) => o.label.en === 'Major third',
  );
  expect(response.feedback.ru).toMatch(
    /четыре полутона.*ре – фа.*три полутона/,
  );
});
test('Major scales reject the enharmonic key when it repeats a letter and respect B/H', () => {
  expect(
    studyQuestion('scales', 0)
      .options.map((o) => o.label.en)
      .sort(),
  ).toEqual(['F', 'F♯', 'G♭']);
  expect(solution('scales', 0, 'ru')).toBe('фа-диез');
  expect(solution('scales', 1, 'de')).toBe('B');
  expect(solution('scales', 2, 'de')).toBe('Fis');
  expect(studyQuestion('scales', 5).prompt.de).toContain('H – Cis');
  expect(Array.from({ length: 12 }, (_, i) => solution('scales', i))).toEqual([
    'F♯',
    'B♭',
    'F♯',
    'G',
    'E♭',
    'D♯',
    'C♯',
    'A',
    'G♯',
    'C',
    'G♯',
    'B',
  ]);
  // All three spellings of a letter must sometimes be the right choice.
  for (const [i, expected] of [
    [3, 'G'],
    [4, 'E♭'],
    [6, 'C♯'],
  ]) {
    const q = studyQuestion('scales', i);
    expect(q.options.map((o) => o.label.en).sort()).toEqual([
      expected[0],
      expected[0] + '♭',
      expected[0] + '♯',
    ]);
    expect(solution('scales', i)).toBe(expected);
  }
});
test('The first inversion keeps C as root, while the bass of second inversion D minor is A', () => {
  expect(studyQuestion('chords', 0).prompt.en).toContain('E – G – C');
  expect(solution('chords', 0)).toBe('C');
  expect(studyQuestion('chords', 1).prompt.en).toContain('A – D – F');
  expect(solution('chords', 1, 'ru')).toBe('ля');
  expect(solution('chords', 2)).toBe('G');
  const choice = (label) =>
    studyQuestion('chords', 1).options.find((o) => o.label.en === label);
  expect(choice('D').feedback.ru).toContain('основной тон');
  expect(choice('F').feedback.ru).toContain('терцовый тон');
  expect(choice('A').feedback.ru).toContain('квинтовый тон');
  expect(studyQuestion('chords', 2).prompt.en).toContain('bass');
  expect(studyQuestion('chords', 3).prompt.en).toContain('root');
  expect(solution('chords', 3)).toBe('B♭');
});
test('Every exercise has distinct answers, hints and complete feedback across cycles and locales', () => {
  expect(studies.map((s) => s.topicId).sort()).toEqual([
    'accents',
    'acoustic-modes',
    'altered',
    'beats',
    'cadences',
    'chord-symbols',
    'chords',
    'collections',
    'cycles',
    'ear-copy',
    'effects',
    'encoding',
    'ensemble',
    'figured-bass',
    'filters',
    'hearing',
    'intervals',
    'listening-context',
    'midi',
    'modal-center',
    'motives',
    'neumes',
    'practice-plan',
    'resonance',
    'sampling',
    'scala',
    'scales',
    'sevenths',
    'song-form',
    'sound',
    'spatial',
    'strings',
    'synthesis',
    'tablature',
    'temperaments',
    'timbre',
    'tuning',
  ]);
  for (const { topicId } of studies) {
    const positions = new Set();
    for (let i = 0; i < 36; i++) {
      const q = studyQuestion(topicId, i);
      positions.add(q.answer);
      expect(q.options[q.answer]).toBeDefined();
      for (const lang of ['en', 'ru', 'de']) {
        expect(
          new Set(q.options.map((o) => o.label[lang])).size,
          topicId + ' ' + i,
        ).toBe(q.options.length);
        for (const str of [
          q.prompt,
          ...q.hints,
          ...q.options.flatMap((o) => [o.label, o.feedback]),
        ])
          expect(str[lang]).toMatch(/^(?!.*(?:undefined|NaN|\[\[))\S/);
      }
    }
    expect(positions.size).toBeGreaterThan(1);
  }
});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const show = async (component, props) => {
  container ??= document.body.appendChild(document.createElement('div'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(component, props)));
};
const click = (node) => act(() => node.click());
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  root = container = null;
});
test('Each lesson offers a specific practice route with a changed example, hints and feedback', async () => {
  for (const lang of ['ru', 'de', 'en'])
    for (const study of studies) {
      const topic = study.topicId;
      await show(Theory, {
        lang,
        lessonId: topic,
        anchor: null,
        openLab: () => {},
      });
      const find = (selector) =>
        container.querySelector('.foundation-study ' + selector);
      const prompt = () => find('.exercise-prompt').textContent;
      const initial = prompt();
      expect(find('a').hash).toBe('#/' + lang + '/t/' + topic + '/drill');
      await show(Practice, { lang, topic });
      expect(prompt()).not.toBe(initial);
      expect(find('h2').textContent).toBe(study.label[lang]);
      for (let i = 1; i <= 2; i++) {
        await click(find('.practice-hints button'));
        expect(container.querySelectorAll('.practice-hints li')).toHaveLength(
          i,
        );
      }
      expect(find('.practice-hints button')).toBeNull();
      const wrong = studyQuestion(topic, 1);
      const choice = (wrong.answer + 1) % wrong.options.length;
      const options = () => [
        ...container.querySelectorAll('.foundation-study .answer-grid button'),
      ];
      await click(options()[choice]);
      expect(find('.answer-wrong')).toBe(options()[choice]);
      expect(find('.answer-correct')).toBe(options()[wrong.answer]);
      expect(find('output').textContent).toContain(
        wrong.options[choice].feedback[lang],
      );
      expect(document.activeElement).toBe(find('output'));
      expect(find('output').textContent).toContain(
        wrong.options[choice].label[lang],
      );
      expect(find('output').textContent).toContain(
        wrong.options[wrong.answer].label[lang],
      );
      expect(options().every((o) => o.disabled)).toBe(true);
      await click(find('.primary-button'));
      expect(find('output')).toBeNull();
      expect(find('.practice-hints li')).toBeNull();
      expect(document.activeElement).toBe(find('.exercise-prompt'));
      const next = studyQuestion(topic, 2);
      expect(prompt()).toBe(next.prompt[lang]);
      await click(options()[next.answer]);
      expect(document.activeElement).toBe(find('output'));
      expect(find('.answer-wrong')).toBeNull();
      expect(find('output.correct').textContent).toContain(
        next.options[next.answer].feedback[lang],
      );
      expect(find('.source-link').href).toMatch(/^https:\/\//);
      if (lang === 'ru' && topic === 'scales')
        expect(find('.answer-correct i').textContent).toBe('фа-диез');
    }
});
test('A learner can locate the source section for both a worked example and a related exercise without leaving the lesson', async () => {
  for (const [topic, lang, expected, words] of [
    [
      'tuning',
      'ru',
      'Для дальнейшего чтения',
      ['§17.6', 'figure 17.29', 'Equation (4)'],
    ],
    [
      'beat-division',
      'en',
      'Further reading',
      ['Die Triole', '§1.2.4', 'Automatic beams'],
    ],
    ['articulation', 'de', 'Weiter', ['Articulations', 'examples 3–7']],
  ]) {
    await show(Theory, {
      lang,
      lessonId: topic,
      anchor: null,
      openLab: () => {},
    });
    const sources = container.querySelector('details.lesson-sources');
    expect(sources.open).toBe(false);
    const summary = sources.querySelector('summary');
    expect(summary.textContent).toContain(expected);
    await click(summary);
    expect(sources.open).toBe(true);
    const rows = [...sources.querySelectorAll('li')];
    expect(new Set(rows.map((row) => row.textContent)).size).toBe(rows.length);
    for (const word of words) expect(sources.textContent).toContain(word);
    for (const row of rows) {
      expect(row.lang).toMatch(/^(de|en)$/);
      expect(row.querySelector('a').href).toMatch(/^https:\/\//);
      expect(row.querySelector('p').textContent).not.toMatch(/null|undefined/);
    }
    // Match actual navigation, which remounts the reading view.
    await show(Practice, { lang, topic: 'sound' });
  }
});

test('A language change retains the answer, a new topic clears it', async () => {
  await show(Practice, { lang: 'en', topic: 'intervals' });
  await click(container.querySelector('.foundation-study .answer-grid button'));
  await show(Practice, { lang: 'ru', topic: 'intervals' });
  expect(
    container.querySelector('.foundation-study output').textContent,
  ).toContain('малую терцию');
  await show(Practice, { lang: 'ru', topic: 'chords' });
  expect(container.querySelector('.foundation-study output')).toBeNull();
});
