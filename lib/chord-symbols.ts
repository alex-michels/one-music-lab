import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { pitchName } from './notation';

export const sizes = [2, 3, 4, 5];
export const families = [
  t(
    'Mixed spacing',
    'Смешанное расположение интервалов',
    'Gemischte Intervallschichtung',
  ),
  t('Seconds', 'Секунды', 'Sekunden'),
  t('Thirds', 'Терции', 'Terzen'),
  t('Fourths', 'Кварты', 'Quarten'),
  t('Fifths', 'Квинты', 'Quinten'),
];
export const recipes = [
  { bass: 50, gaps: [4, 4] },
  { bass: 48, gaps: [5, 5] },
  { bass: 48, gaps: [2, 2, 2] },
  { bass: 50, gaps: [4, 3, 2] },
  { bass: 48, gaps: [4, 4] },
  { bass: 48, gaps: [3, 3] },
];

const whites = [0, 2, 4, 5, 7, 9, 11];
export function stack(bass: number, intervals: readonly number[]) {
  if (
    ![48, 50].includes(bass) ||
    ![2, 3].includes(intervals.length) ||
    intervals.some((n) => !sizes.includes(n))
  )
    throw new RangeError(
      'Choose two or three supported intervals above C3 or D3',
    );
  let place = whites.indexOf(bass - 48);
  const notes = [bass];
  for (const interval of intervals) {
    place += interval - 1;
    notes.push(48 + 12 * Math.floor(place / 7) + whites[place % 7]);
  }
  const gaps = notes.slice(1).map((n, i) => n - notes[i]);
  const family = intervals.every((n) => n === intervals[0])
    ? intervals[0] - 1
    : 0;
  const classes = new Set(notes.map((n) => n % 12));
  return {
    notes,
    gaps,
    family,
    repeated: classes.size < notes.length,
    augmented: intervals.some((n, i) => n === 4 && gaps[i] === 6),
  };
}

const spellings: Record<number, [number, number]> = {
  0: [0, 0],
  2: [1, 0],
  4: [2, 0],
  5: [3, 0],
  6: [3, 1],
  7: [4, 0],
  9: [5, 0],
  10: [6, -1],
  11: [6, 0],
};
export function chordPitch(midi: number): LocalText {
  const slot = midi % 12;
  if (midi < 41 || midi > 74 || !Object.hasOwn(spellings, slot))
    throw new RangeError('Pitch outside this chord lesson');
  const [letter, accidental] = spellings[slot];
  const octave = Math.floor(midi / 12) - 1;
  const note = { midi, octave, letter, accidental };
  return t(
    pitchName(note, 'en') + octave,
    '[[' +
      pitchName(note, 'ru') +
      ']] ' +
      ['большой', 'малой', 'первой', 'второй'][octave - 2] +
      ' октавы',
    octave === 2
      ? pitchName(note, 'de')
      : pitchName(note, 'de').toLowerCase() + ['', '′', '″'][octave - 3],
  );
}
export function chordNotes(midis: readonly number[]): LocalText {
  const row = midis.map(chordPitch);
  return t(
    row.map((n) => n.en).join(' · '),
    row.map((n) => n.ruMarkup).join(' · '),
    row.map((n) => n.de).join(' · '),
  );
}

export const codes = ['lead', 'roman', 'role', 'figures'] as const;
export type Code = (typeof codes)[number];
export const languages: Record<Code, LocalText> = {
  lead: t('Lead-sheet symbol', 'Буквенный символ', 'Akkordsymbol'),
  roman: t('Roman numeral', 'Ступеневая запись', 'Stufenbezeichnung'),
  role: t(
    'Functional symbol',
    'Функциональное обозначение',
    'Funktionszeichen',
  ),
  figures: t('Bass and figures', 'Бас и цифровка', 'Bass und Bezifferung'),
};
const keyC = t('C major', '[[до]] мажор', 'C-Dur');
const keyG = t('G major', '[[соль]] мажор', 'G-Dur');
const keyF = t('F major', '[[фа]] мажор', 'F-Dur');

const voicings = {
  C: [[48, 55, 60, 64]],
  F: [[41, 48, 57, 65]],
  G: [[43, 55, 59, 67]],
  G7: [[43, 53, 59, 62]],
  D7: [[50, 57, 60, 66]],
  'C/E': [
    [52, 55, 60, 64],
    [52, 60, 64, 67],
  ],
  C7: [
    [48, 55, 58, 64],
    [48, 58, 64, 67],
  ],
} as const;
type SymbolName = keyof typeof voicings;
type Setting = {
  key: LocalText;
  row: readonly SymbolName[];
  focus: number;
  roman: string;
  role: string;
  figures: string;
  reason: LocalText;
};
export const settings: readonly Setting[] = [
  {
    key: keyC,
    row: ['C', 'C/E', 'G7', 'C'],
    focus: 1,
    roman: 'I⁶',
    role: 'T₃',
    figures: '6',
    reason: t(
      'C is the first degree here. The first two chords keep tonic harmony while the bass rises to its third.',
      'Здесь [[до]] — первая ступень. В первых двух аккордах тоническая гармония сохраняется, а бас поднимается к её терцовому тону.',
      'C ist hier die erste Stufe. Die ersten beiden Akkorde behalten die Tonika bei, während der Bass zu ihrer Terz steigt.',
    ),
  },
  {
    key: keyG,
    row: ['G', 'C/E', 'D7', 'G'],
    focus: 1,
    roman: 'IV⁶',
    role: 'S₃',
    figures: '6',
    reason: t(
      'C is degree four in G major. Here C/E prepares the dominant D7. E is the third of the subdominant chord.',
      'В [[соль]] мажоре [[до]] — четвёртая ступень. Здесь C/E готовит доминанту D7. В басу терцовый тон субдоминанты [[ми]].',
      'In G-Dur ist C die vierte Stufe. C/E bereitet hier die Dominante D7 vor. E ist die Terz der Subdominante.',
    ),
  },
  {
    key: keyF,
    row: ['F', 'C/E', 'C7', 'F'],
    focus: 1,
    roman: 'V⁶',
    role: 'D₃',
    figures: '6',
    reason: t(
      'C is degree five in F major. C/E and C7 both carry dominant function here. The second chord of the line has E in the bass.',
      'В [[фа]] мажоре [[до]] — пятая ступень. У C/E и C7 здесь доминантовая функция. В басу второго аккорда стоит [[ми]].',
      'In F-Dur ist C die fünfte Stufe. C/E und C7 haben hier Dominantfunktion. Der zweite Akkord der Folge hat E im Bass.',
    ),
  },
  {
    key: keyC,
    row: ['C7', 'F', 'G7', 'C'],
    focus: 0,
    roman: 'V⁷/IV',
    role: '(D⁷)',
    figures: '♭7',
    reason: t(
      'C7 points locally to F, the subdominant. We read (D⁷) S. B flat needs an explicit flat on the seventh above C. G7 brings the progression back to C.',
      'C7 направлен к [[фа]], субдоминанте. Читаем (D⁷) S. Чтобы над [[до]] прозвучал звук [[си-бемоль]], рядом с 7 нужен бемоль. G7 возвращает к [[до]].',
      'C7 zielt lokal auf F, die Subdominante. Wir lesen (D⁷) S. Für B braucht die Septime über C ein Be-Zeichen. G7 führt nach C zurück.',
    ),
  },
  {
    key: keyF,
    row: ['F', 'C7', 'F'],
    focus: 1,
    roman: 'V⁷',
    role: 'D⁷',
    figures: '7',
    reason: t(
      'In F major C7 is the main dominant seventh. We read D⁷ T. The key signature already supplies B flat, so a plain 7 works above C.',
      'В [[фа]] мажоре C7 — основной доминантсептаккорд. Читаем D⁷ T. При ключе уже есть [[си-бемоль]], поэтому над [[до]] хватает цифры 7.',
      'In F-Dur ist C7 der Dominantseptakkord zur Tonika. Wir lesen D⁷ T. B steht bereits in der Vorzeichnung, daher genügt die 7 über C.',
    ),
  },
];

export function harmony(index: number, open: boolean) {
  const item = settings[index];
  if (!Number.isInteger(index) || !item)
    throw new RangeError('Unknown progression');
  const row = item.row.map((label, i) => {
    const choices = voicings[label];
    return open && i === item.focus && choices.length === 2
      ? choices[1]
      : choices[0];
  });
  const tones = row[item.focus];
  const lead = item.row[item.focus];
  const bass = chordPitch(tones[0]);
  return { ...item, tones, lead, rowNotes: row, bass };
}

export const codeChoices: Record<Code, string[]> = {
  lead: ['C', 'C/E', 'E/C', 'C7', 'F7'],
  roman: ['I⁶', 'IV⁶', 'V⁶', 'V⁷', 'V⁷/IV'],
  role: ['T₃', 'S₃', 'D₃', 'D⁷', '(D⁷)'],
  figures: ['3', '6', '7', '♭7'],
};

export const prompts: Record<Code, LocalText> = {
  lead: t(
    'What chord and bass should a player read without a key?',
    'Как указать аккорд и бас исполнителю без указания тональности?',
    'Welches Akkordsymbol mit Bass kann man ohne Tonart lesen?',
  ),
  roman: t(
    'Which symbol locates the root and inversion in this key, including a local target if needed?',
    'Как записать ступень основного тона и обращение в этой тональности с учётом возможной местной цели?',
    'Welche Stufenangabe zeigt Grundton und Umkehrung in dieser Tonart und bei Bedarf das lokale Ziel?',
  ),
  role: t(
    'Which functional symbol describes the highlighted chord in our convention?',
    'Какой функциональный символ подходит выделенному аккорду в принятой здесь записи?',
    'Welches Funktionszeichen passt nach unserer Konvention zum markierten Akkord?',
  ),
  figures: t(
    'Which abbreviated figure belongs to the given bass with this key signature?',
    'Какая сокращённая цифровка нужна при данном басе и ключевых знаках?',
    'Welche abgekürzte Bezifferung braucht dieser Bass bei der gegebenen Vorzeichnung?',
  ),
};
export const strategies: Record<Code, LocalText> = {
  lead: t(
    'Find the chord root, then check the lowest pitch. A slash names the bass. Here a plain chord symbol uses the root in the bass.',
    'Определите основной тон, затем проверьте нижний звук. После черты указан бас. Без черты в этом опыте в басу основной тон.',
    'Bestimme den Grundton und prüfe den tiefsten Ton. Nach dem Schrägstrich steht der Bass. Ohne Strich liegt hier der Grundton unten.',
  ),
  roman: t(
    'Count from the tonic to the root. A 6 marks first inversion of a triad. Read V⁷/IV as the dominant seventh of degree four.',
    'Отсчитайте от тоники ступень основного тона. Цифра 6 отмечает первое обращение трезвучия. V⁷/IV — доминантсептаккорд к четвёртой ступени.',
    'Zähle vom Grundton der Tonart bis zum Akkordgrundton. Eine 6 markiert die erste Dreiklangsumkehrung. V⁷/IV meint den Dominantseptakkord zur vierten Stufe.',
  ),
  role: t(
    'Use T, S, D for the main roles. A low 3 means the chordal third is in the bass. Parentheses make a local reference to the next function.',
    'Для главных функций используйте T, S, D. Нижняя 3 указывает терцовый тон в басу. Круглые скобки связывают функцию со следующей.',
    'Nutze T, S, D für die Hauptfunktionen. Eine tiefgestellte 3 nennt die Akkordterz im Bass. Runde Klammern beziehen sich hier auf die folgende Funktion.',
  ),
  figures: t(
    'Count intervals above the bass. Use 6 for third and sixth, 7 for a root-position seventh chord. Check whether B flat is in the key signature.',
    'Считайте интервалы от баса. Для терции и сексты возьмите 6, для септаккорда в основном виде 7. Проверьте, есть ли при ключе [[си-бемоль]].',
    'Zähle Intervalle über dem Bass. Für Terz und Sexte steht 6, für einen Septakkord in Grundstellung 7. Prüfe, ob B vorgezeichnet ist.',
  ),
};

const commonSense = {
  lead: t(
    'The triad is C major and E is its lowest member. C/E preserves both facts.',
    'Трезвучие мажорное от [[до]], внизу [[ми]]. C/E сохраняет обе детали.',
    'Der Dreiklang ist C-Dur mit E unten. C/E hält beides fest.',
  ),
  figures: t(
    'Above E, G gives a third and C a sixth after octave reduction. The 3 is understood in 6.',
    'Если убрать октавные переносы, над басом [[ми]] звук [[соль]] образует терцию, [[до]] — сексту. В записи 6 терция подразумевается.',
    'Nach Oktavreduktion ergibt G über E eine Terz und C eine Sexte. Die 3 ist bei 6 mitgemeint.',
  ),
};
const cSeven = t(
  'C, E, G and B flat give C7 with C in the bass. The symbol alone does not say which tonic governs the passage.',
  'Звуки [[до]], [[ми]], [[соль]] и [[си-бемоль]] образуют C7 с [[до]] в басу. По одному символу нельзя назвать тонику всего отрывка.',
  'C, E, G und B ergeben C7 mit C im Bass. Das Symbol allein lässt die Tonika des Ausschnitts offen.',
);
export function reasonFor(index: number, code: Code) {
  const item = harmony(index, false);
  if (code === 'lead') return item.lead === 'C/E' ? commonSense.lead : cSeven;
  if (code === 'figures' && item.lead === 'C/E') return commonSense.figures;
  return item.reason;
}

export function stackStep(
  notes: readonly number[],
  broken: boolean,
): ListenStep {
  if (
    ![3, 4].includes(notes.length) ||
    notes.some(
      (n, i) =>
        !Number.isInteger(n) ||
        n < 48 ||
        n > 74 ||
        (i > 0 && n <= notes[i - 1]),
    )
  )
    throw new RangeError('Choose three or four ordered pitches');
  return {
    label: broken
      ? t('Bottom to top', 'Снизу вверх', 'Von unten nach oben')
      : t('Together', 'Вместе', 'Zusammen'),
    midis: [...notes],
    together: !broken,
  };
}
export function contextStep(
  index: number,
  open: boolean,
  label: LocalText,
): ListenStep {
  const item = harmony(index, open);
  return { label, midis: item.rowNotes.flat(), voicesPerChord: 4 };
}

export const chordSymbolsListening: readonly ListenStep[] = [
  {
    ...stackStep([50, 55, 60], false),
    label: t('Two fourths', 'Две кварты', 'Zwei Quarten'),
  },
  {
    ...stackStep([48, 55, 62], false),
    label: t('Two fifths', 'Две квинты', 'Zwei Quinten'),
  },
  contextStep(
    0,
    false,
    t('C/E in C major', 'C/E в [[до]] мажоре', 'C/E in C-Dur'),
  ),
  contextStep(
    1,
    false,
    t('C/E in G major', 'C/E в [[соль]] мажоре', 'C/E in G-Dur'),
  ),
];

function sentence(first: LocalText, second: LocalText): LocalText {
  return t(
    first.en + ' ' + second.en,
    (first.ruMarkup ?? first.ru) + ' ' + (second.ruMarkup ?? second.ru),
    first.de + ' ' + second.de,
  );
}
function choiceSet(
  prompt: LocalText,
  hints: [LocalText, LocalText],
  entries: [LocalText, LocalText][],
  answer: number,
): StudyQuestion {
  return {
    prompt,
    hints,
    options: entries.map(([label, feedback]) => ({ label, feedback })),
    answer,
  };
}

function readingQuestion(index: number, code: Code): StudyQuestion {
  const item = harmony(index, index % 2 === 1);
  const correct = item[code];
  const others = codeChoices[code].filter((s) => s !== correct);
  const answer = (index + codes.indexOf(code)) % 3;
  const choices = [
    others[index % others.length],
    others[(index + 1) % others.length],
  ];
  choices.splice(answer, 0, correct);
  const key = item.key;
  const tones = chordNotes(item.tones);
  const row = item.row
    .map((name, i) => (item.focus === i ? '?' : name))
    .join(' → ');
  const where = t(
    `${key.en} · ${row}. The missing chord from the bass up is ${tones.en}.`,
    `Тональность — ${key.ruMarkup}. Ход ${row}. Пропущенный аккорд снизу вверх — ${tones.ruMarkup}.`,
    `${key.de} · ${row}. Der fehlende Akkord von unten nach oben ist ${tones.de}.`,
  );
  const why = reasonFor(index, code);
  return choiceSet(
    sentence(where, prompts[code]),
    [strategies[code], why],
    choices.map((label) => {
      const clue = t(
        `${label} does not fit here. Try ${correct}.`,
        `${label} здесь не подходит. Проверьте ${correct}.`,
        `${label} passt hier nicht. Prüfe ${correct}.`,
      );
      return [
        t(label, label, label),
        label === correct ? why : sentence(clue, why),
      ];
    }),
    answer,
  );
}

function spacingQuestion(index: number): StudyQuestion {
  const recipe = recipes[index];
  const item = stack(recipe.bass, recipe.gaps);
  const notes = chordNotes(item.notes);
  const sequence = recipe.gaps.join(' · ');
  const steps = item.gaps.join(' · ');
  const explanation = t(
    `Written intervals from the bottom are ${sequence}. The corresponding semitones are ${steps}.`,
    `Ступеневые величины интервалов снизу вверх — ${sequence}. В полутонах — ${steps}.`,
    `Die geschriebenen Intervalle von unten sind ${sequence}. In Halbtönen ergeben sie ${steps}.`,
  );
  const answer = index % 3;
  const options = [(item.family + 1) % 5, (item.family + 2) % 5];
  options.splice(answer, 0, item.family);
  return choiceSet(
    t(
      `${notes.en}. How are neighbouring notes spaced in this exact order?`,
      `${notes.ruMarkup}. Как расположены соседние звуки именно в таком порядке?`,
      `${notes.de}. Welche Intervalle liegen in genau dieser Reihenfolge zwischen den Nachbartönen?`,
    ),
    [
      t(
        'Count written note names inclusively for each neighbouring pair. Keep the notes where they are.',
        'Считайте названия ступеней для каждой соседней пары, включая обе границы. Не переставляйте звуки.',
        'Zähle die Stammtöne für jedes benachbarte Paar mit beiden Grenzen. Lass die Reihenfolge stehen.',
      ),
      explanation,
    ],
    options.map((id) => [
      families[id],
      id === item.family
        ? explanation
        : sentence(
            t(
              'Check the written distances again.',
              'Ещё раз проверьте расстояния по ступеням.',
              'Prüfe die geschriebenen Abstände erneut.',
            ),
            explanation,
          ),
    ]),
    answer,
  );
}

const transfer = [
  choiceSet(
    t(
      'The accompanist wants the chord root and requested bass without first establishing a key. Which instruction fits?',
      'Исполнителю нужны основной тон и заданный бас без предварительного определения тональности. Какая запись подходит?',
      'Die Begleitung braucht Akkordgrundton und Basston ohne vorgegebene Tonart. Welche Angabe passt?',
    ),
    [
      t(
        'Which system names the notes directly?',
        'Какая система прямо называет звуки?',
        'Welches System nennt die Töne direkt?',
      ),
      strategies.lead,
    ],
    [
      [
        t('IV⁶', 'IV⁶', 'IV⁶'),
        t(
          'The fourth degree depends on the key.',
          'Четвёртая ступень зависит от тональности.',
          'Die vierte Stufe hängt von der Tonart ab.',
        ),
      ],
      [
        t('S₃', 'S₃', 'S₃'),
        t(
          'A subdominant role and third in the bass still leave the key open.',
          'Субдоминанта с терцовым тоном в басу ещё не задаёт тональность.',
          'Subdominantfunktion und Terzbass lassen die Tonart offen.',
        ),
      ],
      [t('C/E', 'C/E', 'C/E'), commonSense.lead],
    ],
    2,
  ),
  choiceSet(
    t(
      'In the bracket convention here, what does (D⁷) [S] tell a performer about S?',
      'Что в нашей системе скобок запись (D⁷) [S] сообщает исполнителю о S?',
      'Was sagt (D⁷) [S] in unserer Klammerkonvention über S aus?',
    ),
    [
      t(
        'Identify which brackets mark a relation and which mark an inferred target.',
        'Различайте обозначение связи и обозначение подразумеваемой цели.',
        'Unterscheide Beziehung und erschlossenes Ziel.',
      ),
      t(
        'Check the actual attacks before adding any note.',
        'Проверьте фактические вступления, прежде чем добавлять звуки.',
        'Prüfe die tatsächlichen Einsätze, bevor du Töne ergänzt.',
      ),
    ],
    [
      [
        t(
          'S is an inferred goal that does not sound.',
          'S — предполагаемая цель, которая не звучит.',
          'S ist ein erschlossenes Ziel, das nicht erklingt.',
        ),
        t(
          'Square brackets mark the missing reference chord in this reading. Only the round brackets identify the local relation.',
          'Квадратные скобки в этом разборе отмечают пропущенную цель. Круглые показывают местную связь.',
          'Eckige Klammern markieren hier den fehlenden Bezugsakkord. Die runden zeigen die lokale Beziehung.',
        ),
      ],
      [
        t(
          'Play S one octave higher.',
          'Сыграть S октавой выше.',
          'S eine Oktave höher spielen.',
        ),
        t(
          'No octave mark is given.',
          'Октавного указания здесь нет.',
          'Es fehlt jede Oktavangabe.',
        ),
      ],
      [
        t('Repeat S twice.', 'Повторить S дважды.', 'S zweimal wiederholen.'),
        t(
          'A harmonic inference cannot add attacks to the score.',
          'Гармоническая гипотеза не добавляет вступлений в ноты.',
          'Eine harmonische Deutung fügt keine Einsätze hinzu.',
        ),
      ],
    ],
    0,
  ),
  choiceSet(
    t(
      'A bass stays on C while the figures move from 8 to 7. What can you infer first?',
      'Бас остаётся на [[до]], цифровка меняется с 8 на 7. Какой вывод можно сделать сначала?',
      'Der Bass bleibt auf C und die Ziffern wechseln von 8 zu 7. Was lässt sich zuerst erkennen?',
    ),
    [
      t(
        'Hold the bass and count both intervals above it.',
        'Удерживайте бас и отсчитайте оба интервала от него.',
        'Halte den Bass und zähle beide Intervalle darüber.',
      ),
      t(
        'Separate motion in one voice from a change of function.',
        'Отделяйте движение одного голоса от смены функции.',
        'Trenne die Bewegung einer Stimme vom Funktionswechsel.',
      ),
    ],
    [
      [
        t(
          'The key must change.',
          'Тональность обязана смениться.',
          'Die Tonart muss wechseln.',
        ),
        t(
          'The two figures do not establish another tonic.',
          'Две цифры ещё не устанавливают новую тонику.',
          'Die beiden Ziffern legen keine neue Tonika fest.',
        ),
      ],
      [
        t(
          'A voice moves from an octave to a seventh above the bass.',
          'Один голос переходит с октавы на септиму над басом.',
          'Eine Stimme geht von der Oktave zur Septime über dem Bass.',
        ),
        t(
          'The figures can describe voice leading. Check the context before naming another chord.',
          'Цифровка может описывать голосоведение. Проверьте контекст перед выделением нового аккорда.',
          'Ziffern können Stimmführung zeigen. Prüfe den Kontext vor der Annahme eines neuen Akkords.',
        ),
      ],
      [
        t(
          'The bass rises one step.',
          'Бас идёт на ступень вверх.',
          'Der Bass steigt eine Stufe.',
        ),
        t(
          'The given bass stays on C.',
          'По условию бас остаётся на [[до]].',
          'Der vorgegebene Bass bleibt auf C.',
        ),
      ],
    ],
    1,
  ),
  choiceSet(
    t(
      'Why can D–G–C and C–G–D have the same pitch classes and different spacing?',
      'Почему у [[ре]]–[[соль]]–[[до]] и [[до]]–[[соль]]–[[ре]] совпадают классы высот при разных интервалах между соседями?',
      'Warum können D–G–C und C–G–D dieselben Tonklassen bei verschiedenen Nachbarintervallen haben?',
    ),
    [
      t(
        'Read the sounds from low to high in each case.',
        'В каждом случае прочитайте звуки снизу вверх.',
        'Lies jeweils vom tiefsten zum höchsten Ton.',
      ),
      t(
        'Compare the bass and the top note.',
        'Сравните бас и верхний звук.',
        'Vergleiche Bass und Oberstimme.',
      ),
    ],
    [
      [
        t(
          'Every rearrangement changes the pitch classes.',
          'Любая перестановка меняет классы высот.',
          'Jede Umordnung ändert die Tonklassen.',
        ),
        t(
          'Both sets contain the same three note names.',
          'В обоих наборах те же три названия звуков.',
          'Beide Mengen enthalten dieselben drei Tonnamen.',
        ),
      ],
      [
        t(
          'Both are necessarily tonic chords.',
          'Оба обязательно тонические.',
          'Beide sind zwingend Tonika.',
        ),
        t(
          'The given order alone establishes no tonic.',
          'Сам порядок ещё не устанавливает тонику.',
          'Die Reihenfolge allein bestimmt keine Tonika.',
        ),
      ],
      [
        t(
          'A fourth stack becomes a fifth stack by changing order and register.',
          'Изменением порядка и регистра кварты превращаются в квинты.',
          'Durch Umordnung und Lagenwechsel werden aus den Quarten Quinten.',
        ),
        t(
          'The first stack has two gaps of five semitones. The second has two gaps of seven.',
          'В первом созвучии дважды по пять полутонов, во втором дважды по семь.',
          'Der erste Klang hat zweimal fünf Halbtöne, der zweite zweimal sieben.',
        ),
      ],
    ],
    2,
  ),
];
export function chordSymbolsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const i = index % 30;
  const block = Math.floor(i / 6);
  const task = i % 6;
  if (task === 0) return spacingQuestion(block);
  if (task < 5) return readingQuestion(block, codes[task - 1]);
  return block === 4 ? spacingQuestion(5) : transfer[block];
}
