import type { StudyQuestion } from './foundation-study';
import { localizedText as t } from './i18n';
import type { ListenStep } from './lesson-listening';
import { pitchName, spellPattern } from './notation';

export const systems = [
  t(
    'Pythagorean keyboard',
    'Пифагоров строй, 12 клавиш',
    'Pythagoreische Stimmung, 12 Tasten',
  ),
  t(
    'Quarter-comma meantone',
    'Среднетоновая, ¼ синтонической коммы',
    'Viertelkomma-Mitteltönigkeit',
  ),
  t('Werckmeister III', 'Веркмейстер III', 'Werckmeister III'),
  t('12 equal steps', '12 равных ступеней', '12 gleich große Stufen'),
];
export const systemNotes = [
  t(
    'Keep eleven fifths pure. The last link takes the whole shortfall. Four regular fifths give 81/64 after octave reduction.',
    'Одиннадцать квинт чисты. Всё сужение приходится на замыкающее звено. Четыре обычные квинты после переноса в одну октаву дают 81/64.',
    'Elf Quinten bleiben rein. Die gesamte Verengung trifft den letzten Anschluss. Vier normale Quinten ergeben nach Oktavversetzung 81/64.',
  ),
  t(
    'Narrow eleven fifths by a quarter of the syntonic comma each. Four regular steps give 5/4. The last link must stretch.',
    'Сузьте каждую из одиннадцати квинт на четверть синтонической коммы. Четыре обычных шага дадут 5/4. Замыкающее звено приходится расширить.',
    'Verkleinere elf Quinten um je ein Viertel des syntonischen Kommas. Vier normale Schritte liefern 5/4. Das letzte Glied muss größer werden.',
  ),
  t(
    'Share the Pythagorean comma over C–G, G–D, D–A and B–F♯. The other eight fifths stay pure. Thirds vary with position.',
    'Разделите пифагорову комму поровну между квинтами [[до]] – [[соль]], [[соль]] – [[ре]], [[ре]] – [[ля]] и [[си]] – [[фа-диез]]. Ещё восемь квинт чисты. Терции в разных местах неодинаковы.',
    'Verteile das pythagoreische Komma gleichmäßig auf C–G, G–D, D–A und H–Fis. Die übrigen acht Quinten bleiben rein. Die Terzen sind je nach Lage verschieden.',
  ),
  t(
    'Share the Pythagorean comma equally over all twelve fifths. Every fifth is 700 cents and every major third is 400 cents.',
    'Распределите пифагорову комму поровну между двенадцатью квинтами. Каждая квинта равна 700 центам, каждая большая терция — 400.',
    'Verteile das pythagoreische Komma gleichmäßig auf alle zwölf Quinten. Jede Quinte hat 700 Cent, jede große Terz 400 Cent.',
  ),
];
const commaP = 531441 / 524288;
const commaS = 81 / 80;
export const discrepancies = [
  {
    name: t('Pythagorean comma', 'Пифагорова комма', 'Pythagoreisches Komma'),
    formula: '(3/2)¹² ÷ 2⁷ = 531441/524288',
    ratio: commaP,
  },
  {
    name: t('Syntonic comma', 'Синтоническая комма', 'Syntonisches Komma'),
    formula: '(81/64) ÷ (5/4) = 81/80',
    ratio: commaS,
  },
  {
    name: t('Schisma', 'Схизма', 'Schisma'),
    formula: '(531441/524288) ÷ (81/80) = 32805/32768',
    ratio: 32805 / 32768,
  },
  {
    name: t('Lesser diesis', 'Малый диезис', 'Kleine Diesis'),
    formula: '2 ÷ (5/4)³ = 128/125',
    ratio: 128 / 125,
  },
];

export function inCents(ratio: number) {
  if (!Number.isFinite(ratio) || ratio <= 0)
    throw new RangeError('Expected a positive frequency ratio');
  return 1200 * Math.log2(ratio);
}

function name(code: string) {
  const p = spellPattern(code, { steps: [0], degrees: [0] })[0];
  return t(
    pitchName(p, 'en'),
    '[[' + pitchName(p, 'ru') + ']]',
    pitchName(p, 'de'),
  );
}

// The closed keyboard has twelve keys. Keep the written diminished sixth
// G♯–E♭ visible at the seam rather than respelling the upper key as D♯.
export const keyNames = [
  'Eb',
  'Bb',
  'F',
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
  'G#',
].map(name);
const thirdRows = [
  ['Ab', 'Eb', 'Bb', 'F', 'C'].map(name),
  keyNames.slice(3, 8),
  ['E', 'B', 'F#', 'C#', 'G#'].map(name),
];
export function lattice(fifths: number, thirds: number) {
  if (
    !Number.isInteger(fifths) ||
    fifths < 0 ||
    fifths > 4 ||
    !Number.isInteger(thirds) ||
    Math.abs(thirds) > 1
  )
    throw new RangeError('Outside the displayed ratio lattice');
  let top = 3 ** fifths;
  let bottom = 2 ** fifths;
  if (thirds === 1) {
    top *= 5;
    bottom *= 4;
  }
  if (thirds === -1) {
    top *= 4;
    bottom *= 5;
  }
  while (top >= bottom * 2) bottom *= 2;
  while (top < bottom) top *= 2;
  while (top % 2 === 0 && bottom % 2 === 0) {
    top /= 2;
    bottom /= 2;
  }
  return {
    note: thirdRows[thirds + 1][fifths],
    ratio: top / bottom,
    fraction: top + '/' + bottom,
  };
}

const octaveCycle = 7 * 1200;
const cleanFifth = inCents(3 / 2);
const meanFifth = cleanFifth - inCents(commaS) / 4;
export function keyboard(system: number) {
  if (!Number.isInteger(system) || !systems[system])
    throw new RangeError('Unknown keyboard tuning');
  const fifths = keyNames.map((_, i) => {
    if (system === 0)
      return i === 11 ? octaveCycle - 11 * cleanFifth : cleanFifth;
    if (system === 1)
      return i === 11 ? octaveCycle - 11 * meanFifth : meanFifth;
    if (system === 2)
      return [3, 4, 5, 8].includes(i)
        ? cleanFifth - inCents(commaP) / 4
        : cleanFifth;
    return 700;
  });
  return fifths.map((fifth, i) => ({
    lower: keyNames[i],
    fifthName: keyNames[(i + 1) % 12],
    thirdName: keyNames[(i + 4) % 12],
    fifth,
    third:
      [0, 1, 2, 3].reduce((acc, step) => acc + fifths[(i + step) % 12], 0) -
      2400,
  }));
}

export function fifthWalk(system: number, count: number) {
  if (!Number.isInteger(count) || count < 0 || count > 12)
    throw new RangeError('Expected zero to twelve links');
  const sum = keyboard(system)
    .slice(0, count)
    .reduce((total, link) => total + link.fifth, 0);
  return {
    sum,
    pure: count * cleanFifth,
    name: keyNames[count % 12],
    shortOfSeven: octaveCycle - sum,
  };
}

export function toneComparison(
  system: number,
  key: number,
  third: boolean,
  base: number,
) {
  const position = keyboard(system)[key];
  if (!Number.isInteger(key) || !position || ![192, 256, 320].includes(base))
    throw new RangeError('Unknown key or comparison pitch');
  const size = third ? position.third : position.fifth;
  const target = third ? 5 / 4 : 3 / 2;
  const pure = base * target;
  const error = size - inCents(target);
  const upper = Math.abs(error) < 1e-8 ? pure : base * 2 ** (size / 1200);
  const steps: ListenStep[] = [
    {
      label: t('Chosen interval', 'Выбранный интервал', 'Gewähltes Intervall'),
      sineHertz: [base, upper],
      level: 0.4,
    },
    {
      label: t('Pure reference', 'Чистый образец', 'Reiner Vergleich'),
      sineHertz: [base, pure],
      level: 0.4,
    },
    {
      label: t(
        'Compare upper notes',
        'Сравнить верхние звуки',
        'Obere Töne vergleichen',
      ),
      sineHertz: [upper, pure],
      level: 0.4,
    },
  ];
  const seam = third ? key >= 8 : key === 11;
  return {
    position,
    upper,
    pure,
    steps,
    size,
    error,
    seam,
    beats: Math.abs(upper - pure),
  };
}

export const temperamentListening: readonly ListenStep[] = [
  {
    label: t(
      'Pure third · 256 + 320 Hz',
      'Чистая терция · 256 + 320 Гц',
      'Reine Terz · 256 + 320 Hz',
    ),
    sineHertz: [256, 320],
    level: 0.4,
  },
  {
    label: t(
      'Pythagorean third · 256 + 324 Hz',
      'Пифагорова терция · 256 + 324 Гц',
      'Pythagoreische Terz · 256 + 324 Hz',
    ),
    sineHertz: [256, 324],
    level: 0.4,
  },
  {
    label: t(
      'Two upper notes · 320 + 324 Hz',
      'Два верхних звука · 320 + 324 Гц',
      'Beide oberen Töne · 320 + 324 Hz',
    ),
    sineHertz: [320, 324],
    level: 0.4,
  },
  {
    label: t(
      'Equal third · 400 cents',
      'Равномерная терция · 400 центов',
      'Gleichstufige Terz · 400 Cent',
    ),
    sineHertz: [256, 256 * 2 ** (1 / 3)],
    level: 0.4,
  },
];

export const relatives = [
  {
    chord: t('E–G–B', '[[ми]] – [[соль]] – [[си]]', 'E–G–H'),
    common: t(
      'E and G. The second triad is minor.',
      '[[ми]] и [[соль]]. Второе трезвучие минорное.',
      'E und G. Der zweite Dreiklang ist Moll.',
    ),
    count: 2,
  },
  {
    chord: t('E–G♯–B', '[[ми]] – [[соль-диез]] – [[си]]', 'E–Gis–H'),
    common: t(
      'E alone. Both triads are major.',
      'Только [[ми]]. Оба трезвучия мажорные.',
      'Nur E. Beide Dreiklänge sind Dur.',
    ),
    count: 1,
  },
  {
    chord: t('A–C–E', '[[ля]] – [[до]] – [[ми]]', 'A–C–E'),
    common: t(
      'C and E. The second triad is minor.',
      '[[до]] и [[ми]]. Второе трезвучие минорное.',
      'C und E. Der zweite Dreiklang ist Moll.',
    ),
    count: 2,
  },
  {
    chord: t('A–C♯–E', '[[ля]] – [[до-диез]] – [[ми]]', 'A–Cis–E'),
    common: t(
      'E alone. C and C♯ are different notes.',
      'Только [[ми]]. [[до]] и [[до-диез]] — разные звуки.',
      'Nur E. C und Cis sind verschiedene Töne.',
    ),
    count: 1,
  },
];

function identifyComma(round: number): StudyQuestion {
  const prompts = [
    t(
      'Twelve pure fifths overshoot seven octaves. Name the excess.',
      'Двенадцать чистых квинт превышают семь октав. Назовите избыток.',
      'Zwölf reine Quinten überschreiten sieben Oktaven. Wie heißt der Überschuss?',
    ),
    t(
      'From one root, compare 81/64 with 5/4. Which gap is this?',
      'Сравните 81/64 и 5/4 от одного звука. Как называется разница?',
      'Vergleiche 81/64 und 5/4 vom selben Grundton aus. Wie heißt der Abstand?',
    ),
    t(
      'The Pythagorean comma exceeds the syntonic one by which interval?',
      'На какой интервал пифагорова комма больше синтонической?',
      'Um welches Intervall ist das pythagoreische Komma größer als das syntonische?',
    ),
    t(
      'Three pure major thirds fall short of an octave. Name the remaining interval.',
      'Три чистые большие терции меньше октавы. Назовите недостающий интервал.',
      'Drei reine große Terzen erreichen die Oktave nicht ganz. Wie heißt der Rest?',
    ),
  ];
  const right = discrepancies[round];
  return {
    prompt: prompts[round],
    hints: [
      t(
        'For a difference of intervals divide the larger ratio by the smaller.',
        'Для разности интервалов разделите большее отношение на меньшее.',
        'Teile für die Intervalldifferenz das größere Verhältnis durch das kleinere.',
      ),
      t(right.formula, right.formula, right.formula),
    ],
    options: discrepancies.map((item) => ({
      label: item.name,
      feedback: t(
        `${item.name.en} · ${item.formula}. The calculation here gives ${right.name.en.toLowerCase()}.`,
        `${item.name.ru} · ${item.formula}. В задании получается ${right.name.ru.toLowerCase()}.`,
        `${item.name.de} · ${item.formula}. Gesucht ist hier „${right.name.de}“.`,
      ),
    })),
    answer: round,
  };
}

function diagnose(round: number): StudyQuestion {
  const clues = [
    t(
      'You want eleven pure fifths. The music avoids the narrow closing link at about 678.49 cents. Which tuning fits?',
      'Нужно сохранить одиннадцать чистых квинт. В пьесе нет узкого замыкающего интервала в 678,49 цента. Какой строй подойдёт?',
      'Du möchtest elf reine Quinten. Das Stück vermeidet das enge Schlussglied von etwa 678,49 Cent. Welche Stimmung passt?',
    ),
    t(
      'You want eight pure major thirds and can avoid the wide closing link near 737.64 cents. Which tuning fits?',
      'Нужны восемь чистых больших терций. Можно обойтись без широкого замыкающего интервала в 737,64 цента. Какая настройка подойдёт?',
      'Du möchtest acht reine große Terzen und kannst das weite Schlussglied von etwa 737,64 Cent vermeiden. Welche Stimmung passt?',
    ),
    t(
      'Four fifths share the Pythagorean comma. The other eight are pure. Which model?',
      'Четыре квинты делят пифагорову комму, ещё восемь чисты. Какая это модель?',
      'Vier Quinten teilen sich das pythagoreische Komma. Acht bleiben rein. Welches Modell?',
    ),
    t(
      'Every major third has 400 cents, regardless of starting key. Which model?',
      'Любая большая терция от любой клавиши равна 400 центам. Какая это модель?',
      'Jede große Terz hat von jeder Taste aus 400 Cent. Welches Modell?',
    ),
  ];
  const rule = systemNotes[round];
  return {
    prompt: clues[round],
    hints: [
      t(
        'Count the fifths that depart from 3/2. Look for an exceptional last link.',
        'Сосчитайте квинты, отличные от 3/2. Найдите особое последнее звено.',
        'Zähle die von 3/2 abweichenden Quinten. Achte auf ein besonderes Schlussglied.',
      ),
      rule,
    ],
    options: systems.map((label, i) => ({
      label,
      feedback:
        i === round
          ? rule
          : t(
              `${label.en}. ${systemNotes[i].en} Here the clues fit ${systems[round].en}.`,
              `${label.ru}. ${systemNotes[i].ruMarkup ?? systemNotes[i].ru} Условию соответствует вариант «${systems[round].ru}».`,
              `${label.de}. ${systemNotes[i].de} Zu den Angaben passt „${systems[round].de}“.`,
            ),
    })),
    answer: round,
  };
}

function compareThirds(round: number): StudyQuestion {
  const f = [192, 256, 320, 288][round];
  const fromFifths = (f * 81) / 64;
  const pure = (f * 5) / 4;
  const difference = fromFifths - pure;
  const ru = (n: number) => String(n).replace('.', ',');
  const solution = t(
    `${fromFifths} − ${pure} = ${difference} Hz. Compare only the two upper notes.`,
    `${ru(fromFifths)} − ${ru(pure)} = ${ru(difference)} Гц. Сравниваем только два верхних звука.`,
    `${ru(fromFifths)} − ${ru(pure)} = ${ru(difference)} Hz. Vergleiche nur die beiden oberen Töne.`,
  );
  return {
    prompt: t(
      `Start at ${f} Hz. How many beats per second between the upper tones of thirds 81/64 and 5/4?`,
      `Начните от ${f} Гц. Сколько биений в секунду дадут верхние звуки терций 81/64 и 5/4?`,
      `Starte bei ${f} Hz. Wie viele Schwebungen pro Sekunde ergeben die oberen Töne der Terzen 81/64 und 5/4?`,
    ),
    hints: [
      t(
        'Multiply each ratio by the same starting frequency.',
        'Умножьте каждое отношение на одну и ту же исходную частоту.',
        'Multipliziere beide Verhältnisse mit derselben Ausgangsfrequenz.',
      ),
      t(
        'Write 5/4 as 80/64. The difference in hertz equals the starting frequency divided by 64.',
        'Запишите 5/4 как 80/64. Разность в герцах равна исходной частоте, делённой на 64.',
        'Schreibe 5/4 als 80/64. Die Differenz in Hertz ist die Ausgangsfrequenz geteilt durch 64.',
      ),
    ],
    options: [difference, difference * 2, fromFifths - f].map((n, i) => ({
      label: t(String(n), ru(n), ru(n)),
      feedback: [
        solution,
        t(
          'Doubling the answer would require a root one octave higher. ' +
            solution.en,
          'Удвоенный ответ получился бы от звука на октаву выше. ' +
            solution.ru,
          'Das doppelte Ergebnis gilt für den eine Oktave höheren Ausgangston. ' +
            solution.de,
        ),
        t(
          'This subtracts the root from the upper note. ' + solution.en,
          'Здесь из верхней частоты вычтена исходная. ' + solution.ru,
          'Hier wurde der Ausgangston vom oberen Ton abgezogen. ' + solution.de,
        ),
      ][i],
    })),
    answer: 0,
  };
}

export function commonToneQuestion(round: number): StudyQuestion {
  const example = relatives[round];
  if (!example) throw new RangeError('Unknown triad pair');
  const chord = example.chord;
  return {
    prompt: t(
      `C–E–G and ${chord.en}. How many pitch names do these triads share?`,
      `[[до]] – [[ми]] – [[соль]] и ${chord.ruMarkup}. Сколько у трезвучий общих звуков?`,
      `C–E–G und ${chord.de}. Wie viele Tonnamen teilen diese Dreiklänge?`,
    ),
    hints: [
      t(
        'The roots are a third apart. Check the notes of the chords one by one.',
        'Основные тоны отстоят на терцию. Проверьте звуки трезвучий по одному.',
        'Die Grundtöne liegen eine Terz auseinander. Vergleiche jeden Akkordton einzeln.',
      ),
      t(
        'E is in both. Look for an exact match for C or G, including accidentals.',
        'В обоих есть [[ми]]. Проверьте, совпадает ли [[до]] или [[соль]] с учётом знаков.',
        'E ist beiden gemeinsam. Prüfe C und G einschließlich der Vorzeichen.',
      ),
    ],
    options: [0, 1, 2].map((n) => ({
      label: t(String(n), String(n), String(n)),
      feedback: t(
        `${n === example.count ? 'Yes.' : n === 0 ? 'Look for E in both.' : 'Check the accidentals.'} ${example.common.en} The roots are a third apart.`,
        `${n === example.count ? 'Верно.' : n === 0 ? 'Найдите [[ми]] в обоих трезвучиях.' : 'Сверьте знаки альтерации.'} ${example.common.ruMarkup} Основные тоны отстоят на терцию.`,
        `${n === example.count ? 'Richtig.' : n === 0 ? 'Suche E in beiden.' : 'Prüfe die Vorzeichen.'} ${example.common.de} Die Grundtöne liegen eine Terz auseinander.`,
      ),
    })),
    answer: example.count,
  };
}

const probes = [identifyComma, diagnose, compareThirds, commonToneQuestion];
export function temperamentQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  return probes[index % 4](Math.floor(index / 4) % 4);
}
