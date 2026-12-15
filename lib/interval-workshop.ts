import { localizedText as text, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import type { Wave } from './music';
import { spellPattern, type SpelledPitch } from './notation';

export const intervalRoots = ['C', 'G', 'F', 'D', 'Bb'] as const;
export type IntervalRoot = (typeof intervalRoots)[number];
export type Register = 3 | 4;
export type Timbre = Extract<Wave, 'sine' | 'triangle'>;
export type Operation = 'plain' | 'invert' | 'expand';
export type IntervalMode = 'read' | 'invert' | 'expand' | 'ear' | 'key';

const qualityNames = {
  P: text('Perfect', 'Чистая', 'Reine'),
  M: text('Major', 'Большая', 'Große'),
  m: text('Minor', 'Малая', 'Kleine'),
  A: text('Augmented', 'Увеличенная', 'Übermäßige'),
  d: text('Diminished', 'Уменьшённая', 'Verminderte'),
};
type Quality = keyof typeof qualityNames;
const inverse: Record<Quality, Quality> = {
  P: 'P',
  M: 'm',
  m: 'M',
  A: 'd',
  d: 'A',
};

const sizes = [
  text('unison', 'прима', 'Prime'),
  text('second', 'секунда', 'Sekunde'),
  text('third', 'терция', 'Terz'),
  text('fourth', 'кварта', 'Quarte'),
  text('fifth', 'квинта', 'Quinte'),
  text('sixth', 'секста', 'Sexte'),
  text('seventh', 'септима', 'Septime'),
  text('octave', 'октава', 'Oktave'),
  text('ninth', 'нона', 'None'),
  text('tenth', 'децима', 'Dezime'),
  text('eleventh', 'ундецима', 'Undezime'),
  text('twelfth', 'дуодецима', 'Duodezime'),
  text('thirteenth', 'терцдецима', 'Tredezime'),
  text('fourteenth', 'квартдецима', 'Quartdezime'),
  text('double octave', 'квинтдецима', 'Doppeloktave'),
];

type Form = { number: number; quality: Quality; semitones: number };
function form(number: number, quality: Quality, semitones: number): Form {
  return { number, quality, semitones };
}

// Interval number counts both endpoints. Equal distances may have distinct
// spellings. In particular A2 and m3 must not share a staff position.
export const intervalForms = {
  P1: form(1, 'P', 0),
  m2: form(2, 'm', 1),
  M2: form(2, 'M', 2),
  A2: form(2, 'A', 3),
  m3: form(3, 'm', 3),
  M3: form(3, 'M', 4),
  P4: form(4, 'P', 5),
  A4: form(4, 'A', 6),
  d5: form(5, 'd', 6),
  P5: form(5, 'P', 7),
  m6: form(6, 'm', 8),
  M6: form(6, 'M', 9),
  d7: form(7, 'd', 9),
  m7: form(7, 'm', 10),
  M7: form(7, 'M', 11),
  P8: form(8, 'P', 12),
};
export type IntervalId = keyof typeof intervalForms;

export function intervalName(interval: Form): LocalText {
  const size = sizes[interval.number - 1];
  const quality = qualityNames[interval.quality];
  return text(
    quality.en + ' ' + size.en,
    quality.ru + ' ' + size.ru,
    quality.de + ' ' + size.de,
  );
}

export type WrittenInterval = Form & {
  pitches: [SpelledPitch, SpelledPitch];
};

function octaveAbove(pitch: SpelledPitch): SpelledPitch {
  return { ...pitch, octave: pitch.octave + 1, midi: pitch.midi + 12 };
}

export function writtenInterval(
  root: IntervalRoot,
  register: Register,
  id: IntervalId,
  operation: Operation = 'plain',
): WrittenInterval {
  const { number, quality, semitones } = intervalForms[id];
  const [low, high] = spellPattern(
    root,
    {
      degrees: [0, number - 1],
      steps: [0, semitones],
    },
    register,
  );
  if (operation === 'invert')
    return {
      ...form(9 - number, inverse[quality], 12 - semitones),
      pitches: [high, octaveAbove(low)],
    };
  if (operation === 'expand')
    return {
      ...form(number + 7, quality, semitones + 12),
      pitches: [low, octaveAbove(high)],
    };
  return { ...intervalForms[id], pitches: [low, high] };
}

// These are comparisons, not a random collection of distractors. In aural
// work each set has four distinct widths. Written tasks also contrast
// enharmonic alternatives with the same width.
const notationSets: IntervalId[][] = [
  ['M3', 'm3', 'A2', 'M2'],
  ['P4', 'A4', 'd5', 'P5'],
  ['m6', 'M6', 'd7', 'm7'],
  ['P1', 'm2', 'M7', 'P8'],
];
const earSets: IntervalId[][] = [
  ['M3', 'm3', 'P4', 'P5'],
  ['P1', 'm2', 'M2', 'm3'],
  ['P4', 'A4', 'P5', 'm6'],
  ['M6', 'm7', 'M7', 'P8'],
];

type Degrees = readonly [number, number];
const tonalSets: Degrees[][] = [
  [
    [1, 3],
    [3, 5],
    [4, 6],
    [2, 4],
  ],
  [
    [1, 5],
    [4, 7],
    [2, 6],
    [3, 7],
  ],
  [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
  ],
  [
    [1, 6],
    [2, 7],
    [1, 7],
    [2, 8],
  ],
];

type Choice = {
  given: WrittenInterval;
  answer: WrittenInterval;
  label: LocalText;
  degrees?: Degrees;
};

function inMajor(scale: SpelledPitch[], degrees: Degrees): Choice {
  const [from, to] = degrees;
  const low = scale[from - 1];
  const high = scale[to - 1];
  const number = to - from + 1;
  const semitones = high.midi - low.midi;
  // Every ascending diatonic pair in this major scale has a simple form.
  const description = Object.values(intervalForms).find(
    (item) => item.number === number && item.semitones === semitones,
  )!;
  const answer: WrittenInterval = { ...description, pitches: [low, high] };
  const name = intervalName(answer);
  const prefix = `${from} → ${to} · `;
  return {
    given: answer,
    answer,
    label: text(prefix + name.en, prefix + name.ru, prefix + name.de),
    degrees,
  };
}

export function intervalQuestion(
  mode: IntervalMode,
  index: number,
  register: Register,
) {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative exercise index');
  // Sixteen targets and five starting notes are coprime. Across 80 rounds
  // each target returns in each key, without changing its spelling rules.
  const root = intervalRoots[index % intervalRoots.length];
  const set = Math.floor(index / 4) % 4;
  const scale = spellPattern(
    root,
    {
      steps: [0, 2, 4, 5, 7, 9, 11, 12],
      degrees: [0, 1, 2, 3, 4, 5, 6, 7],
    },
    register,
  );
  const choices =
    mode === 'key'
      ? tonalSets[set].map((degrees) => inMajor(scale, degrees))
      : (mode === 'ear' ? earSets : notationSets)[set].map((id) => {
          const given = writtenInterval(root, register, id);
          const answer =
            mode === 'invert' || mode === 'expand'
              ? writtenInterval(root, register, id, mode)
              : given;
          const label =
            mode === 'ear' && answer.semitones === 6
              ? text('Tritone', 'Тритон', 'Tritonus')
              : intervalName(answer);
          return { given, answer, label } satisfies Choice;
        });
  const picked: Choice = choices[index % 4];
  const offset = (set + Math.floor(index / 16) + 1) % 4;
  const options: Choice[] = [
    ...choices.slice(offset),
    ...choices.slice(0, offset),
  ];
  return { mode, scale, picked, options };
}

export type IntervalQuestion = ReturnType<typeof intervalQuestion>;

/** At most seven sequential tones, or two simultaneous voices. */
export function intervalSteps(
  { pitches: [low, high] }: WrittenInterval,
  wave: Timbre,
  scale?: SpelledPitch[],
): ListenStep[] {
  const pair = [low.midi, high.midi];
  const steps: ListenStep[] = [
    {
      label: text('Lower first', 'Сначала нижний звук', 'Tiefer Ton zuerst'),
      midis: pair,
      wave,
    },
    {
      label: text('Upper first', 'Сначала верхний звук', 'Hoher Ton zuerst'),
      midis: [high.midi, low.midi],
      wave,
    },
    {
      label: text('Together', 'Одновременно', 'Gleichzeitig'),
      midis: pair,
      together: true,
      wave,
    },
  ];
  if (scale)
    steps.unshift({
      label: text(
        'Major key, then the pair',
        'Мажор и затем пара звуков',
        'Durtonart, dann das Tonpaar',
      ),
      midis: [0, 2, 4, 7, 0].map((degree) => scale[degree].midi).concat(pair),
      wave,
    });
  return steps;
}

export function intervalFeedback(question: IntervalQuestion, index: number) {
  const { picked, options } = question;
  const choice = options[index];
  if (!choice) throw new RangeError('Unknown interval choice');
  let feedback: LocalText;
  if (choice === picked)
    feedback = text(
      'Correct. Compare the written span with the distance in semitones.',
      'Верно. Сопоставьте число ступеней с расстоянием в полутонах.',
      'Richtig. Vergleiche die Stufenzahl mit dem Abstand in Halbtönen.',
    );
  else if (choice.degrees)
    feedback = text(
      'Count from the tonic as 1 to each note. The same interval can start on different degrees.',
      'Считайте от тоники как от первой ступени до каждой ноты. Один интервал может начинаться на разных ступенях.',
      'Zähle von der Tonika als Stufe 1 zu jedem Ton. Dasselbe Intervall kommt auf verschiedenen Stufen vor.',
    );
  else if (question.mode === 'ear') {
    const gap = choice.answer.semitones;
    const narrow = gap < picked.answer.semitones;
    feedback = text(
      `The semitone count for your choice is ${gap}. Try a ${narrow ? 'wider' : 'narrower'} interval.`,
      `Число полутонов в вашем варианте — ${gap}. Выберите интервал ${narrow ? 'шире' : 'уже'}.`,
      `Die Halbtonzahl deiner Wahl ist ${gap}. Probiere ein ${narrow ? 'größeres' : 'kleineres'} Intervall.`,
    );
  } else if (choice.answer.semitones === picked.answer.semitones)
    feedback = text(
      'Right sound, different spelling. Count the lines and spaces again, including both endpoints.',
      'Звучание совпадает. Проверьте запись и пересчитайте ступени, включая обе крайние.',
      'Der Klang stimmt. Prüfe die Schreibweise und zähle Linien und Zwischenräume mit beiden Endpunkten.',
    );
  else if (choice.answer.number === picked.answer.number)
    feedback = text(
      'The number is right. Check the quality by counting semitones from zero.',
      'Число ступеней верно. Уточните качество интервала, отсчитав полутоны от нуля.',
      'Die Stufenzahl stimmt. Bestimme die Qualität, indem du die Halbtöne ab null zählst.',
    );
  else
    feedback = text(
      'Check the number first. Count both notes, then apply the requested operation.',
      'Проверьте ступеневую величину. Включите обе ноты в счёт, затем выполните действие из задания.',
      'Prüfe zuerst die Stufenzahl. Zähle beide Töne mit und führe dann den geforderten Schritt aus.',
    );
  return { correct: choice === picked, feedback };
}
