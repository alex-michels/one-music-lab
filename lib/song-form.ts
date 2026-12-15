import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { spellPattern } from './notation';

const scale = spellPattern('C', {
  degrees: [0, 1, 2, 3, 4, 5, 6, 7],
  steps: [0, 2, 4, 5, 7, 9, 11, 12],
});
export const degreeNotes = scale;
export const songPlans = ['AB', 'AA', 'ABA', 'AAB', 'ABC'] as const;
export type SongPlan = (typeof songPlans)[number];
export type Letter = 'A' | 'B' | 'C';
export type Ending = 'open' | 'closed';
export type Line = { notes: readonly number[]; ending: Ending | 'free' };
export type Tune = Record<Letter, Line>;
export const initialTune: Tune = {
  A: { notes: [1, 3, 4, 5], ending: 'open' },
  B: { notes: [5, 6, 2, 1], ending: 'closed' },
  C: { notes: [6, 4, 2, 1], ending: 'closed' },
};

/** The last chord has the melody in the top voice. Each pair is a short
 * listening comparison, not a harmonization of every beat in a song. */
export const endings = {
  open: {
    label: t(
      'Half cadence · IV–V',
      'Половинная каденция · IV–V',
      'Halbschluss · IV–V',
    ),
    degrees: [4, 5],
    bass: [4, 5],
    midis: [53, 57, 60, 65, 55, 59, 62, 67],
  },
  closed: {
    label: t(
      'Authentic cadence · V–I',
      'Автентическая каденция · V–I',
      'Ganzschluss · V–I',
    ),
    degrees: [2, 1],
    bass: [5, 1],
    midis: [43, 55, 59, 62, 48, 52, 55, 60],
  },
};

function harmony(ending: Ending, label: LocalText): ListenStep {
  return { label, midis: endings[ending].midis, voicesPerChord: 4 };
}

export function phrase(line: Line) {
  if (
    line.notes.length !== 4 ||
    !line.notes.every((n) => Number.isInteger(n) && n >= 1 && n <= 8)
  )
    throw new RangeError('Choose four degrees from 1 to 8');
  if (!['open', 'closed', 'free'].includes(line.ending))
    throw new RangeError('Unknown phrase ending');
  // Keep the draft intact when auditioning a different ending.
  const degrees =
    line.ending === 'free'
      ? [...line.notes]
      : [...line.notes.slice(0, 2), ...endings[line.ending].degrees];
  const pitches = degrees.map((n) => scale[n - 1]);
  return {
    degrees,
    pitches,
    midis: pitches.map((p) => p.midi),
    ending: line.ending,
  };
}

export function syllables(words: string) {
  return words.trim().split(/\s+/u).filter(Boolean);
}

export function arrange(plan: SongPlan, tune: Tune) {
  if (!songPlans.includes(plan)) throw new RangeError('Choose a listed plan');
  const letters = Array.from(plan) as Letter[];
  const parts = [...new Set(letters)];
  const lines = letters.map((letter) => ({ letter, ...phrase(tune[letter]) }));
  const steps: ListenStep[] = [
    {
      label: t('Whole tune', 'Весь напев', 'Ganze Melodie'),
      midis: lines.flatMap((line) => line.midis),
    },
  ];
  for (const letter of parts) {
    const line = phrase(tune[letter]);
    steps.push({
      label: t('Melody ' + letter, 'Мелодия ' + letter, 'Melodie ' + letter),
      midis: line.midis,
    });
    if (line.ending !== 'free')
      steps.push(
        harmony(
          line.ending,
          t(
            'Last two chords ' + letter,
            'Последние два аккорда ' + letter,
            'Letzte zwei Akkorde ' + letter,
          ),
        ),
      );
  }
  const compare = parts.map((letter) => phrase(tune[letter]).midis.join());
  return {
    lines,
    parts,
    steps,
    duplicate: new Set(compare).size !== parts.length,
  };
}

export const songListening: readonly ListenStep[] = [
  {
    label: t('First line', 'Первая строка', 'Erste Zeile'),
    midis: phrase(initialTune.A).midis,
  },
  {
    label: t('Changed ending', 'Изменённый конец', 'Geändertes Ende'),
    midis: phrase({ ...initialTune.A, ending: 'closed' }).midis,
  },
  harmony('open', endings.open.label),
  harmony('closed', endings.closed.label),
];

export const maps = ['A A', 'A A′', 'A B', 'A B A', 'A A B', 'A B B'] as const;
export const trialCount = maps.length * 2;

/** In the ear exercise only, the second idea descends while A always rises.
 * The last line has one of two explicitly played harmonizations. */
export function songTrial(index: number) {
  if (!Number.isInteger(index) || index < 0 || index >= trialCount)
    throw new RangeError('Choose a listening example');
  const map = maps[Math.floor(index / 2)];
  const ending: Ending = index % 2 ? 'closed' : 'open';
  const other: Ending = ending === 'open' ? 'closed' : 'open';
  const tokens = map.split(' ');
  const final = tokens.at(-1);
  const lines = tokens.map((token) =>
    phrase({
      notes: token === 'B' ? [6, 5, 2, 1] : [1, 3, 4, 5],
      ending: token === final ? ending : other,
    }),
  );
  const steps: ListenStep[] = [
    {
      label: t('All lines', 'Все строки', 'Alle Zeilen'),
      midis: lines.flatMap((line) => line.midis),
    },
    harmony(
      ending,
      t('Last two chords', 'Последние два аккорда', 'Letzte zwei Akkorde'),
    ),
  ];
  return { map, lines, ending, steps };
}

const themeChoices = [
  {
    label: t(
      'Parallel period',
      'Период повторного строения',
      'Parallelperiode',
    ),
    feedback: t(
      'A related opening returns after a weaker cadence and leads to a stronger one.',
      'После менее устойчивой каденции начало возвращается и ведёт к более сильному завершению.',
      'Nach dem schwächeren Schluss kehrt der Anfang wieder und führt zum stärkeren Schluss.',
    ),
  },
  {
    label: t('Sentence theme', 'Тема типа sentence', 'Satz'),
    feedback: t(
      'The idea and its repetition lead through continuation to a single cadence.',
      'За изложением мысли и повтором следует продолжение, которое ведёт к одной каденции.',
      'Gedanke und Wiederholung führen über die Fortspinnung zu einer Kadenz.',
    ),
  },
  {
    label: t('Exact repeat', 'Точный повтор', 'Genaue Wiederholung'),
    feedback: t(
      'An exact repeat preserves both the tune and its ending.',
      'При точном повторе сохраняются и напев, и его окончание.',
      'Bei genauer Wiederholung bleiben Melodie und Schluss gleich.',
    ),
  },
];
const formChoices = [
  {
    label: t(
      'Two parts, no return',
      'Две части без возвращения',
      'Zweiteilig ohne Wiederkehr',
    ),
    feedback: t(
      'The second part offers new material and does not bring back the opening.',
      'Во второй части появляется новый материал, а начальный не возвращается.',
      'Der zweite Teil bringt neues Material ohne Wiederkehr des Anfangs.',
    ),
  },
  {
    label: t(
      'Rounded binary',
      'Репризная двухчастная',
      'Zweiteilig mit Reprise',
    ),
    feedback: t(
      'The opening returns within the second part.',
      'Начальный материал возвращается внутри второй части.',
      'Das Anfangsmaterial kehrt innerhalb des zweiten Teils zurück.',
    ),
  },
  {
    label: t('Ternary', 'Трёхчастная', 'Dreiteilig'),
    feedback: t(
      'An independent middle separates the opening section from its return.',
      'Самостоятельная середина отделяет первую часть от её возвращения.',
      'Eine eigenständige Mitte trennt den Anfangsteil von seiner Wiederkehr.',
    ),
  },
];
const vocalChoices = [
  {
    label: t('Strophic', 'Строфическая', 'Strophisch'),
    feedback: t(
      'Each new stanza has the same music.',
      'Каждая новая строфа поётся на ту же музыку.',
      'Jede neue Strophe erhält dieselbe Musik.',
    ),
  },
  {
    label: t(
      'Modified strophic',
      'Вариантно-строфическая',
      'Variiert strophisch',
    ),
    feedback: t(
      'In our example the melody repeats and the accompaniment changes.',
      'В нашем образце мелодия повторяется, а сопровождение меняется.',
      'In unserem Beispiel wiederholt sich die Melodie bei veränderter Begleitung.',
    ),
  },
  {
    label: t('Through-composed', 'Сквозная', 'Durchkomponiert'),
    feedback: t(
      'Successive text sections get new music even if a small motive returns.',
      'Следующие разделы текста получают новую музыку, хотя короткий мотив может повториться.',
      'Jeder Textabschnitt erhält neue Musik, auch wenn ein kurzes Motiv wiederkehrt.',
    ),
  },
];
const cases = [
  [
    themeChoices,
    0,
    t(
      'Two four-bar phrases begin alike. The first stops on V, the second resolves V–I. Which theme model fits?',
      'Два четырёхтактовых построения начинаются сходно. Первое останавливается на V, второе завершается V–I. Какую модель вы узнаёте?',
      'Zwei Viertakter beginnen ähnlich. Der erste hält auf V, der zweite schließt mit V–I. Welches Themenmodell passt?',
    ),
  ],
  [
    formChoices,
    1,
    t(
      'There are two main parts. Part two has a short contrast and a shortened return of the first tune. Which form fits?',
      'Даны две части. Во второй после короткого контраста в сокращении возвращается первый напев. Какая это форма?',
      'Es gibt zwei Hauptteile. Nach kurzem Kontrast kommt im zweiten Teil die erste Melodie verkürzt zurück. Welche Form passt?',
    ),
  ],
  [
    vocalChoices,
    2,
    t(
      'Three stanzas receive different melodies and accompaniments. A two-note motive links them. How is the song built?',
      'У трёх строф разные мелодии и сопровождение. Их связывает мотив из двух звуков. Как построена песня?',
      'Drei Strophen erhalten verschiedene Melodien und Begleitungen. Ein Zweitonmotiv verbindet sie. Wie ist das Lied gebaut?',
    ),
  ],
  [
    themeChoices,
    1,
    t(
      'Two bars of an idea, two of repetition over the tonic, then four of shorter fragments leading to one cadence. Which model?',
      'Два такта начальной мысли, два такта её повтора с опорой на тонику, ещё четыре с дроблением и одной каденцией в конце. Какая модель?',
      'Zwei Takte Grundgedanke, zwei Takte Wiederholung im Tonikabereich, dann vier mit kürzeren Fragmenten und einer Kadenz. Welches Modell?',
    ),
  ],
  [
    formChoices,
    2,
    t(
      'The whole first section returns after an independent contrasting middle of similar length. Which reading fits best?',
      'После самостоятельной контрастной середины сходного масштаба возвращается целиком первая часть. Какое прочтение убедительнее?',
      'Nach einem eigenständigen, ähnlich langen Mittelteil mit neuer Musik kehrt der ganze Anfangsteil zurück. Welche Deutung passt am besten?',
    ),
  ],
  [
    vocalChoices,
    0,
    t(
      'New words in each stanza. The tune and accompaniment are repeated exactly. Which setting?',
      'В каждой строфе новые слова. Напев и сопровождение повторяются точно. Какая форма?',
      'Jede Strophe hat neue Worte. Melodie und Begleitung wiederholen sich genau. Welche Form?',
    ),
  ],
  [
    themeChoices,
    2,
    t(
      'Two four-bar phrases have the same rhythm, pitches, harmony and cadence. How do they relate?',
      'У двух четырёхтактовых фраз совпадают ритм, высоты, гармония и каденция. Как они связаны?',
      'Zwei Viertakter haben denselben Rhythmus, dieselben Tonhöhen, Harmonien und denselben Schluss. Wie hängen sie zusammen?',
    ),
  ],
  [
    formChoices,
    0,
    t(
      'The first section moves to another key. The second brings back the original key with entirely new material. No opening tune returns. Which plan?',
      'Первая часть уводит в другую тональность. Вторая возвращает исходную с совершенно новым материалом. Начальный напев не возвращается. Каков план?',
      'Der erste Teil führt in eine andere Tonart. Der zweite kehrt mit ganz neuem Material zur Ausgangstonart zurück. Die erste Melodie kommt nicht wieder. Welcher Plan passt?',
    ),
  ],
  [
    vocalChoices,
    1,
    t(
      'New words, the same vocal line and new piano writing for every stanza. Which setting fits best?',
      'В новых строфах меняются слова и партия фортепиано, вокальная мелодия остаётся. Какой вариант точнее?',
      'In jeder Strophe wechseln Text und Klaviersatz. Die Singstimme bleibt gleich. Welche Form trifft am genauesten zu?',
    ),
  ],
] as const;

/** The shared study runner shuffles each set and preserves the option feedback. */
export function songQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Invalid question');
  const [choices, answer, prompt] = cases[index % cases.length];
  const hints: StudyQuestion['hints'] =
    choices === themeChoices
      ? [
          t(
            'Count cadences, not just bars.',
            'Сосчитайте каденции. Одной длины мало.',
            'Zähle die Kadenzen. Die Länge allein reicht nicht.',
          ),
          t(
            'Compare the two endings. Is there one close, a stronger second close or a repeated close?',
            'Сравните окончания. Каденция одна, вторая сильнее первой или повторена та же?',
            'Vergleiche die Schlüsse. Gibt es einen Schluss, einen stärkeren zweiten oder denselben zweimal?',
          ),
        ]
      : choices === formChoices
        ? [
            t(
              'Locate the return of the opening tune.',
              'Найдите возвращение начального напева.',
              'Suche die Wiederkehr der Anfangsmelodie.',
            ),
            t(
              'Does it return within part two, in a separate third part or not at all?',
              'Есть ли возвращение внутри второй части, в отдельной третьей или его нет?',
              'Kommt sie innerhalb des zweiten Teils, als eigener dritter Teil oder gar nicht wieder?',
            ),
          ]
        : [
            t(
              'Compare the music of entire stanzas.',
              'Сравните музыку целых строф.',
              'Vergleiche die Musik ganzer Strophen.',
            ),
            t(
              'Check the vocal melody first and the accompaniment next.',
              'Сначала проверьте вокальную мелодию, затем сопровождение.',
              'Prüfe zuerst die Gesangsmelodie, dann die Begleitung.',
            ),
          ];
  const reason = choices[answer].feedback;
  return {
    prompt,
    answer,
    hints,
    options: choices.map(({ label, feedback }, i) => ({
      label,
      feedback:
        i === answer
          ? reason
          : t(
              label.en +
                ' — ' +
                feedback.en +
                ' ' +
                choices[answer].label.en +
                ' — ' +
                reason.en,
              label.ru +
                ' — ' +
                feedback.ru +
                ' ' +
                choices[answer].label.ru +
                ' — ' +
                reason.ru,
              label.de +
                ' — ' +
                feedback.de +
                ' ' +
                choices[answer].label.de +
                ' — ' +
                reason.de,
            ),
    })),
  };
}
