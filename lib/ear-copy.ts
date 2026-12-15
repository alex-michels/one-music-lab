import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import { pitchName, spellPattern } from './notation';

export type CopyNote = { degree: number; pulses: 1 | 2 };
export const directions = [
  t('↓ Lower', '↓ Ниже', '↓ Tiefer'),
  t('→ Same pitch', '→ Та же высота', '→ Gleiche Höhe'),
  t('↑ Higher', '↑ Выше', '↑ Höher'),
];

const tunes: [number[], (1 | 2)[]][] = [
  [
    [1, 2, 1],
    [1, 1, 2],
  ],
  [
    [1, 3, 2],
    [2, 1, 1],
  ],
  [
    [1, 1, 3],
    [1, 1, 2],
  ],
  [
    [3, 2, 1],
    [2, 1, 1],
  ],
  [
    [1, 2, 3, 5],
    [1, 1, 1, 1],
  ],
  [
    [5, 3, 3, 1],
    [1, 1, 1, 1],
  ],
  [
    [1, 2, 3, 1, 1],
    [1, 1, 2, 2, 2],
  ],
  [
    [1, 3, 5, 4, 3],
    [2, 1, 1, 2, 2],
  ],
  [
    [5, 4, 3, 4, 2, 1],
    [1, 1, 2, 1, 1, 2],
  ],
  [
    [1, 1, 4, 3, 2, 1],
    [2, 1, 1, 1, 1, 2],
  ],
];
const roots = ['C', 'G', 'F'] as const;
export type CopyRoot = (typeof roots)[number];
export function direction(from: number, to: number) {
  return Math.sign(to - from) + 1;
}
export function copyPhrase(index: number, root: CopyRoot) {
  if (!Number.isSafeInteger(index) || index < 0 || !roots.includes(root))
    throw new RangeError('Choose an exercise and a supported major key');
  const [degrees, lengths] = tunes[index % tunes.length];
  const notes = degrees.map((degree, i) => ({ degree, pulses: lengths[i] }));
  const pitches = spellPattern(
    root,
    { steps: [0, 2, 4, 5, 7], degrees: [0, 1, 2, 3, 4] },
    root === 'G' ? 3 : 4,
  );
  const keys = pitches.map((p) =>
    t(pitchName(p, 'en'), '[[' + pitchName(p, 'ru') + ']]', pitchName(p, 'de')),
  );
  const total = lengths.reduce<number>((sum, n) => sum + n, 0);
  function listen(input: CopyNote[], label: LocalText): ListenStep {
    return {
      label,
      midis: input.map((n) => pitches[n.degree - 1].midi),
      pulses: input.map((n) => n.pulses),
    };
  }
  const cue: ListenStep = {
    label: t('Find the tonic', 'Послушать тонику', 'Grundton anhören'),
    midis: [pitches[0].midi],
  };
  return {
    notes,
    total,
    keys,
    listen,
    cue,
    model: listen(
      notes,
      t('Play the hidden tune', 'Послушать мелодию', 'Melodie anhören'),
    ),
  };
}

export const copyRoots = roots;
export const copyListening: ListenStep[] = [
  copyPhrase(0, 'C').cue,
  {
    ...copyPhrase(0, 'C').model,
    label: t('C – D – C', '[[до]] – [[ре]] – [[до]]', 'C – D – C'),
  },
  {
    ...copyPhrase(1, 'C').model,
    label: t('C – E – D', '[[до]] – [[ми]] – [[ре]]', 'C – E – D'),
  },
];

/** Compare the first changed event, separating rhythmic and melodic errors.
 * A correct contour can still contain a wrong pitch. */
export function compareCopy(model: CopyNote[], answer: CopyNote[]) {
  for (const [index, note] of model.entries()) {
    const entry = answer[index];
    if (!entry) return { index, kind: 'missing' } as const;
    if (entry.pulses !== note.pulses) return { index, kind: 'length' } as const;
    if (entry.degree !== note.degree) {
      if (index === 0) return { index, kind: 'start' } as const;
      const prev = model[index - 1].degree;
      return {
        index,
        kind:
          direction(prev, note.degree) === direction(prev, entry.degree)
            ? 'size'
            : 'direction',
      } as const;
    }
  }
  if (answer.length > model.length)
    return { index: model.length, kind: 'extra' } as const;
  return null;
}

export const copyTips = {
  length: t(
    'Listen for the next attack. A quarter occupies two eighth-note slots.',
    'Дождитесь следующего вступления. Четверть занимает две клетки восьмой.',
    'Achte auf den nächsten Einsatz. Eine Viertelnote füllt zwei Achtelfelder.',
  ),
  start: t(
    'Compare the opening note to the tonic before trying the rest.',
    'Сначала сравните первый звук с тоникой.',
    'Vergleiche zuerst den Anfangston mit dem Grundton.',
  ),
  direction: t(
    'Compare two neighbours. Does the second go up, down or stay level?',
    'Сравните соседние ноты. Вторая выше, ниже или на той же высоте?',
    'Vergleiche die Nachbartöne. Ist der zweite höher, tiefer oder gleich hoch?',
  ),
  size: t(
    'The direction fits. Count how many steps you moved.',
    'Направление верное. Проверьте, на сколько ступеней вы сдвинулись.',
    'Die Richtung stimmt. Zähle die Schritte zwischen den Tönen.',
  ),
  extra: t(
    'There is an extra attack at the end.',
    'В конце появилось лишнее вступление.',
    'Am Ende gibt es einen Einsatz zu viel.',
  ),
  missing: t(
    'There are more notes to enter.',
    'Продолжите ввод нот.',
    'Gib die restlichen Töne ein.',
  ),
};

export function copyQuestion(index: number): StudyQuestion {
  const { notes, keys } = copyPhrase(
    index,
    roots[Math.floor(index / tunes.length) % 3],
  );
  const pair = notes.slice(-2);
  const [a, b] = pair.map((n) => keys[n.degree - 1]);
  const answer = direction(pair[0].degree, pair[1].degree);
  const span = pair.map((n) => n.degree).join(' → ');
  return {
    prompt: t(
      'Low to high: ' +
        keys.map((n) => n.en).join(' – ') +
        '. How does the pitch change from ' +
        a.en +
        ' to ' +
        b.en +
        '? The second note is ' +
        (pair[1].pulses === 1 ? 'an eighth note.' : 'a quarter note.'),
      'Снизу вверх — ' +
        keys.map((n) => n.ruMarkup).join(' – ') +
        '. Как меняется высота от ' +
        a.ruMarkup +
        ' к ' +
        b.ruMarkup +
        '? Длительность второй ноты — ' +
        (pair[1].pulses === 1 ? 'восьмая.' : 'четверть.'),
      'Von tief nach hoch: ' +
        keys.map((n) => n.de).join(' – ') +
        '. Wie ändert sich die Tonhöhe von ' +
        a.de +
        ' nach ' +
        b.de +
        '? Der zweite Ton ist eine ' +
        (pair[1].pulses === 1 ? 'Achtelnote.' : 'Viertelnote.'),
    ),
    hints: [
      copyTips.direction,
      t(
        'Compare the degrees ' + span + '. Ignore length here.',
        'Сравните номера ступеней ' +
          span +
          '. Длительность здесь не влияет на ответ.',
        'Vergleiche die Stufen ' +
          span +
          '. Die Länge spielt hier keine Rolle.',
      ),
    ],
    options: directions.map((label, i) => ({
      label,
      feedback: t(
        'Degrees ' +
          span +
          '. ' +
          [
            'A fall needs a smaller number.',
            'A repeated pitch keeps its number.',
            'A rise needs a larger number.',
          ][i],
        'Ступени ' +
          span +
          '. ' +
          [
            'При движении вниз номер уменьшается.',
            'Повтор высоты сохраняет номер.',
            'При движении вверх номер растёт.',
          ][i],
        'Stufen ' +
          span +
          '. ' +
          [
            'Abwärts wird die Zahl kleiner.',
            'Bei gleicher Höhe bleibt die Zahl gleich.',
            'Aufwärts wird die Zahl größer.',
          ][i],
      ),
    })),
    answer,
  };
}
