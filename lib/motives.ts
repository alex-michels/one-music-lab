import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import { pitchName, spellPattern } from './notation';

// One degree (1 = lower tonic, 8 = upper tonic) per quarter-note beat.
export type Motive = readonly [number, number, number, number];
export const opening: Motive = [1, 2, 3, 2];
export const majorKeys = ['C', 'D', 'F', 'G'] as const;
export type MotiveKey = (typeof majorKeys)[number];
export function motiveScale(key: MotiveKey) {
  return spellPattern(key, {
    steps: [0, 2, 4, 5, 7, 9, 11, 12],
    degrees: [0, 1, 2, 3, 4, 5, 6, 7],
  });
}

export function melodyStep(
  label: LocalText,
  degrees: readonly number[],
  key: MotiveKey,
): ListenStep {
  const scale = motiveScale(key);
  if (!degrees.length || degrees.length > 8)
    throw new RangeError('Expected one to eight melody notes');
  const midis = degrees.map((degree) => {
    if (!Number.isInteger(degree) || degree < 1 || degree > 8)
      throw new RangeError('Expected a scale degree from 1 to 8');
    return scale[degree - 1].midi;
  });
  return { label, midis };
}

export function newEnding([a, b, c, d]: Motive): Motive {
  return [a, b, c, d === 1 ? 2 : 1];
}

export function backwards([a, b, c, d]: Motive): Motive {
  return [d, c, b, a];
}

export function contrast([a, b]: Motive): Motive {
  return a < b ? [5, 4, 3, 1] : [1, 2, 3, 5];
}

export const motiveListening: readonly ListenStep[] = [
  melodyStep(
    t('Opening · 1 2 | 3 2', 'Начало · 1 2 | 3 2', 'Anfang · 1 2 | 3 2'),
    opening,
    'C',
  ),
  melodyStep(
    t('Opening twice', 'Дважды подряд', 'Zweimal der Anfang'),
    [...opening, ...opening],
    'C',
  ),
  melodyStep(
    t(
      'Opening and a new ending',
      'Начало и ответ с новой концовкой',
      'Anfang und Antwort mit neuem Schluss',
    ),
    [...opening, ...newEnding(opening)],
    'C',
  ),
  melodyStep(
    t('Opening in D major', 'Начало в [[ре]] мажоре', 'Anfang in D-Dur'),
    opening,
    'D',
  ),
];

// Original examples, all beginning on 1. The last bar of each length has a
// distinct job so the learner cannot solve longer items by adding a fixed tag.
const echoes = [
  [1, 3, 2, 1, 3, 2, 2, 1],
  [1, 2, 4, 3, 4, 5, 3, 1],
  [1, 3, 5, 3, 2, 3, 2, 1],
  [1, 1, 3, 2, 3, 1, 5, 5],
  [1, 2, 3, 5, 6, 5, 4, 3],
  [1, 5, 4, 3, 2, 1, 2, 3],
  [1, 4, 3, 2, 3, 4, 5, 1],
  [1, 3, 4, 5, 3, 2, 1, 1],
];

export function memoryMelody(bars: number, index: number): number[] {
  if (![2, 3, 4].includes(bars) || !Number.isSafeInteger(index) || index < 0)
    throw new RangeError(
      'Expected two to four bars and a non-negative melody index',
    );
  return echoes[index % echoes.length].slice(0, bars * 2);
}

export function beatName(index: number) {
  const bar = Math.floor(index / 2) + 1;
  const beat = (index % 2) + 1;
  return t(
    `Bar ${bar}, beat ${beat}`,
    `Такт ${bar}, доля ${beat}`,
    `Takt ${bar}, Schlag ${beat}`,
  );
}

export function barsText(degrees: readonly number[]) {
  return degrees
    .map((n, i) => (i > 0 && i % 2 === 0 ? '| ' : '') + n)
    .join(' ');
}

const figures: readonly Motive[] = [
  opening,
  [1, 3, 4, 2],
  [2, 3, 4, 3],
  [3, 4, 5, 4],
  [2, 4, 5, 3],
  [1, 2, 4, 3],
];
function change(figure: Motive, round: number): StudyQuestion {
  const original = barsText(figure);
  const variants = [figure, newEnding(figure), backwards(figure)];
  const prompts = [
    t(
      'Keep the pitches in the exact same order.',
      'В точности повторите все звуки по порядку.',
      'Wiederhole alle Töne in genau derselben Folge.',
    ),
    t(
      'Keep the first three beats and change the last one.',
      'Сохраните три первые доли и измените последнюю.',
      'Behalte die ersten drei Schläge bei und ändere den letzten.',
    ),
    t(
      'Read the four notes backwards.',
      'Прочитайте четыре ноты в обратном порядке.',
      'Lies die vier Töne rückwärts.',
    ),
  ];
  const feedback = [
    t(
      'Exact repeat. Every beat matches.',
      'Точный повтор. Совпадают все доли.',
      'Genaue Wiederholung. Alle Schläge stimmen überein.',
    ),
    t(
      'Variation. Only beat 2 of bar 2 moves to degree 1.',
      'Вариант. Только на второй доле второго такта появляется новая нота, I ступень.',
      'Variante. Nur auf Schlag 2 in Takt 2 ändert sich der Ton zur Stufe 1.',
    ),
    t(
      'Retrograde. The old last note comes first, then the third, second and first.',
      'Ракоход. За последним звуком идут третий, второй и первый.',
      'Krebs. Auf den letzten Ton folgen der dritte, zweite und erste.',
    ),
  ];
  const answer = round % 3;
  const goal = prompts[answer];
  return {
    prompt: t(
      `${original} · ${goal.en}`,
      `${original} · ${goal.ru}`,
      `${original} · ${goal.de}`,
    ),
    hints: [
      t(
        'Count two quarter notes per bar. The line divides bars.',
        'В каждом такте две четверти. Черта разделяет такты.',
        'Zähle zwei Viertel je Takt. Der Strich trennt die Takte.',
      ),
      [
        t(
          'Check the last note as well as the first.',
          'Сверьте и первую, и последнюю ноту.',
          'Vergleiche auch den letzten Ton mit der Vorlage.',
        ),
        t(
          'Try degree 1 on beat 2 of the second bar.',
          'Попробуйте I ступень на второй доле второго такта.',
          'Probiere Stufe 1 auf Schlag 2 im zweiten Takt.',
        ),
        t(
          'Start at the right edge, then cross the barline going left.',
          'Начните справа и двигайтесь влево через тактовую черту.',
          'Beginne rechts und lies über den Taktstrich nach links.',
        ),
      ][answer],
    ],
    options: variants.map((v, i) => {
      const s = barsText(v);
      return { label: t(s, s, s), feedback: feedback[i] };
    }),
    answer,
  };
}

function transpose(figure: Motive, round: number): StudyQuestion {
  const key = majorKeys[1 + (round % 3)];
  const destination = [
    t('D major', '[[ре]] мажор', 'D-Dur'),
    t('F major', '[[фа]] мажор', 'F-Dur'),
    t('G major', '[[соль]] мажор', 'G-Dur'),
  ][round % 3];
  const notes = (k: MotiveKey, melody: Motive) => {
    const scale = motiveScale(k);
    const pitches = melody.map((n) => scale[n - 1]);
    return t(
      pitches.map((p) => pitchName(p, 'en')).join(' – '),
      pitches.map((p) => '[[' + pitchName(p, 'ru') + ']]').join(' – '),
      pitches.map((p) => pitchName(p, 'de')).join(' – '),
    );
  };
  const original = notes('C', figure);
  const s = barsText(figure);
  const distance = motiveScale(key)[0].midi - 60;
  return {
    prompt: t(
      `C major · ${original.en} (${s}). Which line transposes it to ${destination.en}?`,
      `[[до]] мажор · ${original.ruMarkup} (${s}). Где точное транспонирование в ${destination.ruMarkup}?`,
      `C-Dur · ${original.de} (${s}). Welche Folge ist die Transposition nach ${destination.de}?`,
    ),
    hints: [
      t(
        'Copy the degree numbers into the new major scale.',
        'Перенесите номера ступеней в новую мажорную гамму.',
        'Übertrage die Stufenzahlen in die neue Durtonleiter.',
      ),
      t(
        `Raise every note by the same number of semitones (${distance}).`,
        `Все звуки нужно повысить на одинаковое число полутонов (${distance}).`,
        `Erhöhe jeden Ton um gleich viele Halbtöne (${distance}).`,
      ),
    ],
    options: [
      {
        label: original,
        feedback: t(
          'These are the original pitches in C major. Move the first pitch as well.',
          'Это исходные звуки в [[до]] мажоре. Сдвиньте и первый звук.',
          'Das sind die Ausgangstöne in C-Dur. Verschiebe auch den ersten Ton.',
        ),
      },
      {
        label: notes(key, figure),
        feedback: t(
          `All four pitches move together. The degrees stay ${s}.`,
          `Все четыре звука сдвинуты одинаково. Ступени прежние, ${s}.`,
          `Alle vier Töne rücken um denselben Abstand. Die Stufen bleiben ${s}.`,
        ),
      },
      {
        label: notes(key, newEnding(figure)),
        feedback: t(
          `The last note has changed to 1. Keep degree ${figure[3]} at the end.`,
          `В конце появилась I ступень. Верните прежний номер последней ступени (${figure[3]}).`,
          `Der letzte Ton liegt nun auf Stufe 1. Behalte am Schluss Stufe ${figure[3]} bei.`,
        ),
      },
    ],
    answer: 1,
  };
}

function compare(figure: Motive, round: number): StudyQuestion {
  const which = (round % 3) + 1;
  const other = [...figure];
  other[which] = other[which] + 1;
  const pair = barsText(figure) + ' → ' + barsText(other);
  const point = beatName(which);
  const expected = figure[which],
    actual = other[which];
  return {
    prompt: t(
      `${pair}. Where does the echo first differ?`,
      `${pair}. На какой доле впервые изменился ответ?`,
      `${pair}. Wo weicht das Echo zum ersten Mal ab?`,
    ),
    hints: [
      t(
        'Read the first bar twice, once from each line.',
        'Прочитайте первый такт сначала в образце, затем в ответе.',
        'Lies den ersten Takt zuerst im Vorbild, dann im Echo.',
      ),
      t(
        'Compare the numbers in pairs across the arrow. Restart the beat count at the barline.',
        'Сопоставляйте числа попарно по обе стороны стрелки. После черты считайте доли заново.',
        'Vergleiche die Zahlen auf beiden Seiten des Pfeils paarweise. Zähle nach dem Taktstrich wieder ab eins.',
      ),
    ],
    options: figure.map((n, i) => ({
      label: beatName(i),
      feedback:
        i === which
          ? t(
              `${point.en}. Degree ${expected} becomes ${actual}, a step up.`,
              `${point.ru}. Вместо ${expected} стоит ${actual}, на ступень выше.`,
              `${point.de}. Die Stufe ${expected} wird zu ${actual}, eine Stufe höher.`,
            )
          : t(
              `Both have ${n} here. Compare ${expected} with ${actual} at ${point.en.toLowerCase()}.`,
              `Здесь в обоих случаях ${n}. Сравните ${expected} и ${actual}. ${point.ru}.`,
              `Hier steht beide Male ${n}. Vergleiche ${expected} mit ${actual}. ${point.de}.`,
            ),
    })),
    answer: which,
  };
}

function shape(figure: Motive): StudyQuestion {
  const pair = barsText(figure) + ' → ' + barsText(newEnding(figure));
  return {
    prompt: t(
      `${pair}. What survives when the final note changes?`,
      `${pair}. Что сохранилось при замене последней ноты?`,
      `${pair}. Was bleibt trotz des neuen Schlusstons erhalten?`,
    ),
    hints: [
      t(
        'Trace each line in the air as the pitch rises or falls.',
        'Проведите рукой по воздуху, следуя за движением мелодии.',
        'Zeichne den Verlauf jeder Linie mit der Hand nach.',
      ),
      t(
        'Compare the direction of the last move, then its size.',
        'Сравните направление последнего хода, затем его величину.',
        'Vergleiche zuerst die Richtung, dann die Größe des letzten Schritts.',
      ),
    ],
    options: [
      {
        label: t('All pitches', 'Все высоты', 'Alle Tonhöhen'),
        feedback: t(
          'Compare beat 2 of bar 2. Only the answer ends on 1.',
          'Сравните вторую долю второго такта. Только ответ заканчивается на I ступени.',
          'Vergleiche Schlag 2 in Takt 2. Nur die Antwort endet auf Stufe 1.',
        ),
      },
      {
        label: t(
          'Size of the final drop',
          'Величина последнего спуска',
          'Größe des letzten Abstiegs',
        ),
        feedback: t(
          'Both descend from the same peak. The answer lands lower and travels farther.',
          'Обе линии спускаются с одной вершины. Ответ приходит ниже и проходит большее расстояние.',
          'Beide Linien fallen vom selben Gipfel. Die Antwort reicht tiefer und legt einen längeren Weg zurück.',
        ),
      },
      {
        label: t(
          'Directions of motion',
          'Направления движения',
          'Bewegungsrichtungen',
        ),
        feedback: t(
          'Both rise twice and fall once. The outline can stay the same as the last interval grows.',
          'В обоих случаях два хода вверх и один вниз. Направления сохранились, последний интервал вырос.',
          'Beide steigen zweimal und fallen einmal. Die Richtungen bleiben gleich, das letzte Intervall wächst.',
        ),
      },
    ],
    answer: 2,
  };
}

function ending(figure: Motive): StudyQuestion {
  const pair = barsText(figure) + ' · ' + barsText(newEnding(figure));
  return {
    prompt: t(
      `${pair}. These are melody notes in major. What can we tell about the close?`,
      `${pair}. Даны только звуки мажорной мелодии. Что можно сказать об окончании?`,
      `${pair}. Nur die Durmelodie liegt vor. Was lässt sich über den Schluss sagen?`,
    ),
    hints: [
      t(
        'Find the very last scale degree.',
        'Найдите последнюю ступень мелодии.',
        'Bestimme die letzte Stufe der Melodie.',
      ),
      t(
        'A single line leaves the bass and chords open.',
        'Один голос оставляет выбор баса и аккордов открытым.',
        'Eine einzelne Stimme lässt Bass und Akkorde offen.',
      ),
    ],
    options: [
      {
        label: t(
          'The melody reaches the tonic.',
          'Мелодия пришла к тонике.',
          'Die Melodie erreicht den Grundton der Tonart.',
        ),
        feedback: t(
          'The answer ends on 1. Try it over I and over vi to hear how the supporting chord matters.',
          'Ответ завершается на I ступени. Сравните её на фоне трезвучий I и VI ступеней, чтобы заметить роль гармонии.',
          'Die Antwort endet auf Stufe 1. Probiere den Ton über I und über vi, um die Rolle der Begleitung zu hören.',
        ),
      },
      {
        label: t(
          'The chords must be V–I.',
          'Здесь обязательно звучат аккорды V–I.',
          'Die Akkorde sind zwingend V–I.',
        ),
        feedback: t(
          'Degree 1 could also sit above vi. We need the harmony to identify that cadence.',
          'I ступень может звучать и в трезвучии VI ступени. Для определения каденции нужна гармония.',
          'Stufe 1 passt auch zur vi. Für die Bestimmung dieser Kadenz brauchen wir die Harmonie.',
        ),
      },
      {
        label: t(
          'Every four bars form a complete phrase.',
          'Любые четыре такта образуют законченную фразу.',
          'Je vier Takte bilden immer eine abgeschlossene Phrase.',
        ),
        feedback: t(
          'A phrase can have a different length. Look for an arrival in context, for example the end of a sung line.',
          'Длина фразы бывает разной. Поищите признаки завершения, например конец строки в песне.',
          'Phrasen können unterschiedlich lang sein. Suche im Zusammenhang nach einem Ziel, etwa dem Ende einer gesungenen Zeile.',
        ),
      },
    ],
    answer: 0,
  };
}

const tasks = [change, shape, transpose, compare, ending];
export function motiveQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / tasks.length);
  return tasks[index % tasks.length](figures[round % figures.length], round);
}
