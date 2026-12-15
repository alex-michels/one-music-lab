import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { keyboardPitch, pitchLabel, type SpelledPitch } from './notation';
import { assertStaffPitch, pitchAtStep, staffStep } from './staff';

export const section = ['flute', 'clarinet', 'horn', 'cello'] as const;
export type Instrument = (typeof section)[number];
export const instruments = {
  flute: {
    name: t('Concert flute', 'Поперечная флейта', 'Querflöte'),
    steps: 0,
    semitones: 0,
    low: 60,
    high: 96,
  },
  clarinet: {
    name: t('Clarinet in B♭', 'Кларнет строя [[си-бемоль]]', 'Klarinette in B'),
    steps: 1,
    semitones: 2,
    low: 50,
    high: 94,
  },
  horn: {
    name: t('Horn in F', 'Валторна строя [[фа]]', 'Horn in F'),
    steps: 4,
    semitones: 7,
    low: 35,
    high: 77,
  },
  cello: {
    name: t('Cello', 'Виолончель', 'Violoncello'),
    steps: 0,
    semitones: 0,
    low: 36,
    high: 76,
  },
};
export type Display = 'concert' | 'written' | 'piano';
export const displays: Display[] = ['concert', 'written', 'piano'];
export function move(
  pitch: SpelledPitch,
  steps: number,
  semitones: number,
): SpelledPitch {
  assertStaffPitch(pitch);
  const position = staffStep(pitch, 'treble') + steps;
  const natural = pitchAtStep(position, 'treble');
  return pitchAtStep(position, 'treble', pitch.midi + semitones - natural.midi);
}
export function transcribe(
  pitch: SpelledPitch,
  id: Instrument,
  to: 'concert' | 'written',
) {
  if (!Object.hasOwn(instruments, id) || !['concert', 'written'].includes(to))
    throw new RangeError('Choose an instrument and a notation');
  const { steps, semitones } = instruments[id];
  const sign = to === 'written' ? 1 : -1;
  return move(pitch, steps * sign, semitones * sign);
}

/** Keys have no harmonic context. Show common flat spellings on the five black keys. */
export function pianoKey(midi: number) {
  const p = keyboardPitch(midi);
  return p.accidental ? move(p, 1, 0) : p;
}
export function rangeFor(notes: SpelledPitch[], id: Instrument) {
  if (!Object.hasOwn(instruments, id) || !notes.length)
    throw new RangeError('Expected an instrument and sounding pitches');
  notes.forEach(assertStaffPitch);
  const { low, high } = instruments[id];
  const below = notes.some((n) => n.midi < low);
  const above = notes.some((n) => n.midi > high);
  return below && above ? 'both' : below ? 'low' : above ? 'high' : 'fits';
}
const lines = {
  flute: [76, 74, 72],
  clarinet: [72, 71, 67],
  horn: [67, 67, 64],
  cello: [48, 55, 48],
};
// Diatonic steps relative to C. A perfect fifth spans four steps but seven semitones.
export const scoreKeys = [-1, 0, 1, 4];

export function ensembleScore(key: number, view: Display) {
  if (!scoreKeys.includes(key) || !displays.includes(view))
    throw new RangeError('Choose a score and a notation');
  const parts = section.map((id) => {
    const concert = lines[id].map((midi) =>
      move(keyboardPitch(midi), key, key === 4 ? 7 : key * 2),
    );
    const written = concert.map((p) => transcribe(p, id, 'written'));
    const display = view === 'written' ? written : concert;
    const clef = id === 'cello' ? ('bass' as const) : ('treble' as const);
    return { id, concert, written, display, clef };
  });
  const sonorities = [0, 1, 2].map((beat) =>
    parts.map((row) => row.concert[beat]),
  );
  const full: ListenStep = {
    label: t('All parts', 'Все партии', 'Alle Stimmen'),
    midis: sonorities.flatMap((chord) => chord.map((p) => p.midi)),
    voicesPerChord: 4,
  };
  const solo = parts.map(
    ({ id, concert }): ListenStep => ({
      label: instruments[id].name,
      midis: concert.map((p) => p.midi),
    }),
  );
  // In this voicing the tenor is too far from the bass for a compact left hand.
  const rows =
    view === 'piano'
      ? [
          {
            title: t('Right hand', 'Правая рука', 'Rechte Hand'),
            clef: 'treble' as const,
            chords: sonorities.map((notes) => notes.slice(0, 3)),
          },
          {
            title: t('Left hand', 'Левая рука', 'Linke Hand'),
            clef: 'bass' as const,
            chords: sonorities.map((notes) => notes.slice(3)),
          },
        ]
      : parts.map((p) => ({
          title: instruments[p.id].name,
          clef: p.clef,
          chords: p.display.map((n) => [n]),
        }));
  return { parts, sonorities, full, solo, rows };
}
const first = ensembleScore(0, 'concert');
export const ensembleListening: readonly ListenStep[] = [
  first.full,
  first.solo[1],
  first.solo[2],
  first.solo[3],
];

export type TaskKind = 'write' | 'read' | 'raise' | 'lower';
const trials: [TaskKind, Instrument, number[]][] = [
  ['write', 'clarinet', [67, 69, 71]],
  ['read', 'horn', [72, 76, 79]],
  ['raise', 'flute', [64, 65, 67]],
  ['write', 'horn', [64, 65, 67]],
  ['read', 'clarinet', [72, 74, 76]],
  ['lower', 'flute', [60, 62, 64]],
  ['write', 'clarinet', [48, 50, 52]],
  ['read', 'horn', [76, 74, 71]],
  ['raise', 'clarinet', [55, 59, 57]],
  ['write', 'horn', [77, 79, 81]],
  ['read', 'clarinet', [64, 67, 65]],
  ['lower', 'cello', [55, 53, 52]],
];
export const trialCount = trials.length;
export function ensembleTrial(index: number) {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative exercise index');
  const [kind, id, midis] = trials[index % trialCount];
  const source = midis.map(keyboardPitch);
  const answer = source.map((p) =>
    kind === 'write'
      ? transcribe(p, id, 'written')
      : kind === 'read'
        ? transcribe(p, id, 'concert')
        : kind === 'raise'
          ? move(p, 1, 2)
          : move(p, -1, -2),
  );
  const sounding = kind === 'write' ? source : answer;
  const range = rangeFor(sounding, id);
  const options = answer.map((p, i) => {
    const other = [
      p,
      source[i],
      move(p, 0, -1),
      move(p, 0, 1),
      move(p, -7, -12),
    ];
    if (p.accidental !== 0) other.push(move(p, p.accidental, 0));
    return other.sort((a, b) => a.midi - b.midi || a.letter - b.letter);
  });
  const base = 12 * Math.floor(Math.min(...answer.map((p) => p.midi)) / 12);
  const keyCount =
    Math.max(...answer.map((p) => p.midi)) >= base + 12 ? 24 : 12;
  const keys = Array.from({ length: keyCount }, (_, i) => pianoKey(base + i));
  const step: ListenStep = {
    label: t('Sounding result', 'Как звучит', 'Klingendes Ergebnis'),
    midis: sounding.map((p) => p.midi),
  };
  return { kind, id, source, answer, range, sounding, options, keys, step };
}
export type EnsembleTrial = ReturnType<typeof ensembleTrial>;
export function judgePart(
  trial: EnsembleTrial,
  attempt: (SpelledPitch | null)[],
  range: string,
) {
  if (
    attempt.length !== 3 ||
    attempt.includes(null) ||
    !['fits', 'low', 'high'].includes(range)
  )
    return { status: 'missing' as const };
  for (let i = 0; i < 3; i++) {
    const played = attempt[i]!;
    assertStaffPitch(played);
    const target = trial.answer[i];
    if (played.midi !== target.midi)
      return {
        status:
          (played.midi - target.midi) % 12 === 0
            ? ('octave' as const)
            : ('move' as const),
        beat: i + 1,
      };
    if (trial.kind === 'write' && played.letter !== target.letter)
      return { status: 'spelling' as const, beat: i + 1 };
  }
  return {
    status: trial.range === range ? ('correct' as const) : ('range' as const),
  };
}

function localPitch(p: SpelledPitch) {
  const [name, octave] = pitchLabel(p, 'ru').split(', ');
  return t(
    pitchLabel(p, 'en'),
    '[[' + name + ']], ' + octave,
    pitchLabel(p, 'de'),
  );
}

type Case = {
  prompt: LocalText;
  hint: LocalText;
  labels: LocalText[];
  explanations: LocalText[];
  answer: number;
  tip: LocalText;
};
const down = t(
  'Go down from the written note to find its sound.',
  'Чтобы получить звучание, идите от написанной ноты вниз.',
  'Gehe für den Klang von der notierten Note abwärts.',
);
const up = t(
  'Write above the desired sound to compensate for the downward shift.',
  'Чтобы компенсировать смещение вниз, записывайте выше нужного звука.',
  'Schreibe über dem gewünschten Ton, um die Verschiebung nach unten auszugleichen.',
);
const none = t(
  'Keeping the pitch unchanged works here for flute and cello. Check the named instrument.',
  'В нашем составе запись совпадает со звучанием у флейты и виолончели. Проверьте название инструмента.',
  'Bei Flöte und Cello stimmen hier Notation und Klang überein. Achte auf das genannte Instrument.',
);
function noteCase(
  id: 'clarinet' | 'horn',
  midi: number,
  write: boolean,
  answer: number,
): Case {
  const base = localPitch(keyboardPitch(midi));
  const name = instruments[id].name;
  const prompt = write
    ? t(
        name.en + ' should sound ' + base.en + '. What do you write?',
        name.ruMarkup +
          '. Нужен звук (' +
          base.ruMarkup +
          '). Что написать в партии?',
        name.de +
          ' soll ' +
          base.de +
          ' spielen. Welcher Ton muss dafür in den Noten stehen?',
      )
    : t(
        name.en + ' has written ' + base.en + '. Which note sounds?',
        name.ruMarkup +
          '. В партии стоит нота (' +
          base.ruMarkup +
          '). Что прозвучит?',
        'In der Stimme für ' +
          name.de +
          ' steht ' +
          base.de +
          '. Welcher Ton erklingt?',
      );
  const tip =
    id === 'clarinet'
      ? t(
          'Use a major second, one letter and two semitones.',
          'Нужна большая секунда, одна ступень и два полутона.',
          'Nutze eine große Sekunde, eine diatonische Stufe und zwei Halbtöne.',
        )
      : t(
          'Use a perfect fifth, four letter steps and seven semitones.',
          'Нужна чистая квинта, четыре ступени и семь полутонов.',
          'Nutze eine reine Quinte, vier Stufen und sieben Halbtöne.',
        );
  const explain = t(
    'Applying the shift in the opposite direction swaps the reading and writing tasks.',
    'Противоположное направление меняет местами чтение и запись партии.',
    'Die Gegenrichtung vertauscht Lesen und Notieren.',
  );
  const labels = [
    localPitch(
      transcribe(keyboardPitch(midi), id, write ? 'written' : 'concert'),
    ),
    base,
    localPitch(
      transcribe(keyboardPitch(midi), id, write ? 'concert' : 'written'),
    ),
  ];
  const feedback = [write ? up : down, none, explain];
  return {
    prompt,
    tip,
    hint: write ? up : down,
    labels: labels.map((_, i) => labels[(3 + i - answer) % 3]),
    explanations: feedback.map((_, i) => feedback[(3 + i - answer) % 3]),
    answer,
  };
}
const methods = [
  t('Concert score', 'Партитура в [[до]]', 'Klingende Partitur'),
  t('Individual part', 'Отдельная партия', 'Einzelstimme'),
  t('Piano reduction', 'Клавирное переложение', 'Klavierauszug'),
];
const uses = [
  t(
    'Compare simultaneous pitches across instruments after undoing their transpositions.',
    'Сопоставляйте одновременные звуки всех инструментов после пересчёта транспозиций.',
    'Vergleiche gleichzeitige Töne aller Instrumente nach dem Zurückrechnen.',
  ),
  t(
    'An individual part follows one performer and retains that instrument’s notation.',
    'Отдельная партия следует за одним исполнителем и сохраняет запись для его инструмента.',
    'Eine Einzelstimme folgt einer Person und behält die Notation ihres Instruments.',
  ),
  t(
    'A keyboard arrangement redistributes the music between two hands. The orchestral colours are lost.',
    'Для клавира музыку распределяют между руками. Оркестровые краски теряются.',
    'Im Klavierauszug verteilt sich die Musik auf zwei Hände. Die Orchesterfarben entfallen.',
  ),
];
const cases: Case[] = [
  noteCase('clarinet', 60, false, 1),
  noteCase('horn', 67, true, 2),
  noteCase('clarinet', 64, true, 0),
  noteCase('horn', 72, false, 2),
  noteCase('clarinet', 71, false, 0),
  noteCase('horn', 65, true, 1),
  ...[
    t(
      'Which view lets you read the sounding chord directly while keeping four separate staves?',
      'Где можно сразу прочитать звучащий аккорд и сохранить четыре отдельных стана?',
      'Wo liest du den klingenden Akkord direkt auf vier getrennten Systemen?',
    ),
    t(
      'Which page would you place on the clarinettist’s stand for this trio of notes?',
      'Что положить на пюпитр кларнетиста для исполнения этих трёх нот?',
      'Welches Blatt gehört für diese drei Töne auf das Pult der Klarinette?',
    ),
    t(
      'Which format puts the four sounding notes on two staves to try with both hands?',
      'Где четыре звука распределены на два стана для исполнения двумя руками?',
      'Welche Form verteilt die vier klingenden Töne zum Spielen mit beiden Händen auf zwei Systeme?',
    ),
  ].map((prompt, answer) => ({
    prompt,
    answer,
    labels: methods,
    explanations: uses,
    hint: t(
      'Who will use the page?',
      'Кто будет работать с нотами?',
      'Wer wird das Blatt lesen?',
    ),
    tip: t(
      'Count the staves and check the purpose of the arrangement.',
      'Посчитайте станы и уточните цель записи.',
      'Zähle die Systeme und prüfe den Zweck der Bearbeitung.',
    ),
  })),
  ...[
    t(
      'Where is concert C3 relative to the clarinet range used here?',
      'Входит ли звучащее [[до]] малой октавы в диапазон кларнета по таблице опыта?',
      'Wo liegt das klingende kleine c im Vergleich zum Klarinettenumfang der Übung?',
    ),
    t(
      'Where is concert G5 relative to the horn range used here?',
      'Где находится звучащее [[соль]] второй октавы относительно принятого диапазона валторны?',
      'Wo liegt das klingende g″ im Vergleich zum Hornumfang der Übung?',
    ),
    t(
      'A cello line goes from C3 to G3. Where does it lie in this table?',
      'Партия виолончели идёт от [[до]] до [[соль]] малой октавы. Где она относительно границ таблицы?',
      'Die Cellostimme geht vom kleinen c zum kleinen g. Wie liegt sie in dieser Tabelle?',
    ),
  ].map((prompt, answer) => ({
    prompt,
    answer,
    hint: t(
      'Compare sounding pitches including octaves.',
      'Сопоставьте звучащие высоты с учётом октавы.',
      'Vergleiche die klingenden Töne samt Oktavlage.',
    ),
    tip: t(
      'The clarinet starts at D3. The horn reaches F5. The cello spans C2 to E5 here.',
      'Низ кларнета — [[ре]] малой октавы. Верх валторны — [[фа]] второй. Виолончель здесь охватывает от [[до]] большой до [[ми]] второй октавы.',
      'Die Klarinette beginnt beim kleinen d. Das Horn reicht bis f″. Das Cello umfasst hier C bis e″.',
    ),
    labels: [
      t('Below', 'Ниже', 'Darunter'),
      t('Above', 'Выше', 'Darüber'),
      t('Within', 'Внутри', 'Innerhalb'),
    ],
    explanations: [
      t(
        'Below means at least one note falls short of the lower limit, as C3 does for this clarinet.',
        'Ниже значит, что хотя бы одна нота не достигает нижней границы, как [[до]] малой октавы у этого кларнета.',
        'Darunter heißt, dass mindestens ein Ton unter der Untergrenze liegt, wie das kleine c bei dieser Klarinette.',
      ),
      t(
        'Above means a note exceeds the upper limit. G5 exceeds F5 for this horn.',
        'Выше означает превышение верхней границы. У валторны [[соль]] второй октавы выше принятой границы [[фа]] второй.',
        'Darüber heißt, dass ein Ton die Obergrenze überschreitet. Beim Horn überschreitet g″ das f″.',
      ),
      t(
        'Every note must fit. C3 and G3 fit the cello range. Comfort still depends on the player.',
        'Войти должны все ноты. [[До]] и [[соль]] малой октавы у виолончели входят. Удобство ещё зависит от исполнителя.',
        'Alle Töne müssen hineinpassen. Das kleine c und g liegen im Umfang des Cellos. Die Spielbarkeit hängt auch von der Person ab.',
      ),
    ],
  })),
];
export function ensembleQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const q = cases[index % cases.length];
  return {
    prompt: q.prompt,
    hints: [q.hint, q.tip],
    answer: q.answer,
    options: q.labels.map((label, i) => ({
      label,
      feedback: q.explanations[i],
    })),
  };
}
