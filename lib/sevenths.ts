import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import {
  pitchName,
  spellPattern,
  type SpelledPitch,
  type MusicLanguage,
} from './notation';

export const bases = ['C', 'D', 'F', 'G', 'A'] as const;
export const bassNames = [
  t('Root position · 7', 'Основной вид · 7', 'Grundstellung · 7'),
  t('First inversion · 6/5', 'Квинтсекстаккорд · 6/5', 'Quintsextakkord · 6/5'),
  t('Second inversion · 4/3', 'Терцквартаккорд · 4/3', 'Terzquartakkord · 4/3'),
  t('Third inversion · 4/2', 'Секундаккорд · 4/2', 'Sekundakkord · 4/2'),
];

type Recipe = {
  suffix: string;
  steps: number[];
  numbers: number[];
  name: LocalText;
  clue: LocalText;
};
export const recipes: readonly Recipe[] = [
  {
    suffix: '7',
    steps: [0, 4, 7, 10],
    numbers: [1, 3, 5, 7],
    name: t(
      'Dominant seventh type',
      'Малый мажорный септаккорд',
      'Durseptakkord mit kleiner Septime',
    ),
    clue: t(
      'Major triad and minor seventh. The symbol alone does not establish a dominant function.',
      'Мажорное трезвучие и малая септима. Для определения доминантовой функции нужен контекст.',
      'Dur-Dreiklang und kleine Septime. Die Dominantfunktion ergibt sich erst aus dem Zusammenhang.',
    ),
  },
  {
    suffix: 'maj7',
    steps: [0, 4, 7, 11],
    numbers: [1, 3, 5, 7],
    name: t(
      'Major seventh chord',
      'Большой мажорный септаккорд',
      'Großer Durseptakkord',
    ),
    clue: t(
      'Major triad and major seventh. The top lies one semitone below the octave.',
      'Мажорное трезвучие и большая септима. До октавы сверху остаётся полутон.',
      'Dur-Dreiklang und große Septime. Bis zur Oktave fehlt ein Halbton.',
    ),
  },
  {
    suffix: 'm7',
    steps: [0, 3, 7, 10],
    numbers: [1, 3, 5, 7],
    name: t(
      'Minor seventh chord',
      'Малый минорный септаккорд',
      'Kleiner Mollseptakkord',
    ),
    clue: t(
      'Minor triad and minor seventh. Lower only the third of the dominant seventh type.',
      'Минорное трезвучие и малая септима. У малого мажорного септаккорда понизьте только терцию на полутон.',
      'Moll-Dreiklang und kleine Septime. Senke beim Dominantseptakkord nur die Terz um einen Halbton.',
    ),
  },
  {
    suffix: 'ø7',
    steps: [0, 3, 6, 10],
    numbers: [1, 3, 5, 7],
    name: t(
      'Half-diminished seventh',
      'Малый септаккорд с уменьшённой квинтой',
      'Halbverminderter Septakkord',
    ),
    clue: t(
      'Diminished triad and minor seventh. Compare its fifth with that of a minor seventh chord.',
      'Уменьшённое трезвучие и малая септима. Сравните квинту с квинтой малого минорного септаккорда.',
      'Verminderter Dreiklang und kleine Septime. Vergleiche die Quinte mit der des kleinen Mollseptakkords.',
    ),
  },
  {
    suffix: '°7',
    steps: [0, 3, 6, 9],
    numbers: [1, 3, 5, 7],
    name: t(
      'Diminished seventh chord',
      'Уменьшённый септаккорд',
      'Verminderter Septakkord',
    ),
    clue: t(
      'Three minor thirds. The seventh spans nine semitones, with a different spelling from the major sixth.',
      'Три малые терции. В уменьшённой септиме девять полутонов. От большой сексты её отличает написание.',
      'Drei kleine Terzen. Die verminderte Septime umfasst neun Halbtöne und wird anders geschrieben als die große Sexte.',
    ),
  },
  {
    suffix: 'm(maj7)',
    steps: [0, 3, 7, 11],
    numbers: [1, 3, 5, 7],
    name: t(
      'Minor-major seventh',
      'Большой минорный септаккорд',
      'Großer Mollseptakkord',
    ),
    clue: t(
      'Minor triad and major seventh. Compare the third with that of the major seventh chord.',
      'Минорное трезвучие и большая септима. Сравните терцию с терцией большого мажорного септаккорда.',
      'Moll-Dreiklang und große Septime. Vergleiche die Terz mit der des großen Durseptakkords.',
    ),
  },
  {
    suffix: '9',
    steps: [0, 4, 7, 10, 14],
    numbers: [1, 3, 5, 7, 9],
    name: t(
      'Dominant ninth type',
      'Малый мажорный септаккорд с большой ноной',
      'Dominantseptnonakkord',
    ),
    clue: t(
      'The complete stack includes the minor seventh and the major ninth. Remove the seventh to get add9.',
      'В полном составе есть малая септима и большая нона. Уберите септиму, чтобы получить add9.',
      'Im vollen Akkord erklingen die kleine Septime und die große None. Ohne Septime entsteht add9.',
    ),
  },
  {
    suffix: 'm11',
    steps: [0, 3, 7, 10, 14, 17],
    numbers: [1, 3, 5, 7, 9, 11],
    name: t(
      'Minor eleventh chord',
      'Минорный ундецимаккорд',
      'Mollundezimakkord',
    ),
    clue: t(
      'The full stack includes a minor third and a perfect eleventh. Both remain audible.',
      'В полном составе слышны и малая терция, и чистая ундецима.',
      'Im vollen Akkord hörst du sowohl die kleine Terz als auch die reine Undezime.',
    ),
  },
  {
    suffix: '13',
    steps: [0, 4, 7, 10, 14, 17, 21],
    numbers: [1, 3, 5, 7, 9, 11, 13],
    name: t(
      'Full thirteenth stack',
      'Полный терцдецимаккорд',
      'Vollständiger Terzdezimakkord',
    ),
    clue: t(
      'Seven notes in thirds. This full stack includes the eleventh. A player can thin the voicing.',
      'Семь звуков по терциям. В полном составе есть ундецима. Исполнитель может выбрать более разреженное звучание.',
      'Sieben Töne in Terzen. Diesmal erklingt auch die Undezime. Im Spiel kann man den Satz ausdünnen.',
    ),
  },
  {
    suffix: 'add9',
    steps: [0, 4, 7, 14],
    numbers: [1, 3, 5, 9],
    name: t(
      'Major triad with added ninth',
      'Мажорное трезвучие с добавленной ноной',
      'Dur-Dreiklang mit hinzugefügter None',
    ),
    clue: t(
      'Keep the third and add a ninth. The symbol does not call for a seventh.',
      'Сохраните терцию и добавьте нону. Септима в это обозначение не входит.',
      'Behalte die Terz bei und füge eine None hinzu. Das Zeichen verlangt keine Septime.',
    ),
  },
  {
    suffix: '7sus4',
    steps: [0, 5, 7, 10],
    numbers: [1, 4, 5, 7],
    name: t(
      'Seventh chord with suspended fourth',
      'Септаккорд с квартой вместо терции',
      'Septakkord mit Quarte statt Terz',
    ),
    clue: t(
      'In this convention the fourth replaces the third. Compare the same seventh over a major triad.',
      'В принятой здесь записи кварта заменяет терцию. Сравните с той же септимой над мажорным трезвучием.',
      'Hier ersetzt die Quarte die Terz. Vergleiche dieselbe Septime über einem Dur-Dreiklang.',
    ),
  },
  {
    suffix: '6',
    steps: [0, 4, 7, 9],
    numbers: [1, 3, 5, 6],
    name: t(
      'Major triad with added sixth',
      'Мажорное трезвучие с добавленной секстой',
      'Dur-Dreiklang mit hinzugefügter Sexte',
    ),
    clue: t(
      'The third remains. This 6 names an added note in a chord symbol. In figured bass a 6 has another role.',
      'Терция сохранена. Здесь 6 в буквенном обозначении означает добавление сексты. У цифры 6 в генерал-басе другая роль.',
      'Die Terz bleibt. Die 6 im Akkordsymbol fügt eine Sexte hinzu. Im Generalbass hat die 6 eine andere Aufgabe.',
    ),
  },
];
export function buildSeventh(root: string, shape: number, bass: number) {
  if (
    !bases.some((b) => b === root) ||
    !Number.isInteger(shape) ||
    shape < 0 ||
    shape >= recipes.length ||
    !Number.isInteger(bass) ||
    bass < 0 ||
    bass > 3 ||
    (shape >= 6 && bass !== 0)
  )
    throw new RangeError('Choose an available root, formula and bass');
  const recipe = recipes[shape];
  // Spell the simple interval in its actual octave, then lift the
  // members below the chosen bass. Their staff letters never change.
  const stacked = recipe.steps.map((semitones, i) => {
    const number = recipe.numbers[i];
    const octave = number > 7 ? 1 : 0;
    const [pitch] = spellPattern(
      root,
      { steps: [semitones - octave * 12], degrees: [number - 1 - octave * 7] },
      3 + octave,
    );
    return { pitch, number, semitones };
  });
  const symbol =
    root +
    recipe.suffix +
    (bass ? '/' + pitchName(stacked[bass].pitch, 'en') : '');
  const sounding = [
    ...stacked.slice(bass),
    ...stacked.slice(0, bass).map(({ pitch, ...tone }) => ({
      ...tone,
      pitch: { ...pitch, midi: pitch.midi + 12, octave: pitch.octave + 1 },
    })),
  ];
  return { symbol, recipe, stacked, sounding };
}
export function lineNames(pitches: SpelledPitch[], lang: MusicLanguage) {
  return pitches.map((p) => pitchName(p, lang)).join(' – ');
}
export function chordSounds(pitches: SpelledPitch[]): ListenStep[] {
  const midis = pitches.map((p) => p.midi);
  return [
    {
      label: t('From the bass up', 'По звукам от баса', 'Vom Bass aufwärts'),
      midis,
    },
    { label: t('Together', 'Вместе', 'Zusammen'), midis, together: true },
  ];
}
export const resolutionStep = {
  label: t(
    'G7 to C · follow F to E',
    'От [[соль]] к [[до]] · следите за [[фа]] и [[ми]]',
    'G7 nach C · folge F nach E',
  ),
  midis: [43, 53, 59, 62, 48, 52, 60, 60],
  voicesPerChord: 4,
} satisfies ListenStep;

export const seventhsListening: readonly ListenStep[] = [
  resolutionStep,
  {
    label: t(
      'C9 · with B♭',
      'Нонаккорд от [[до]] · с [[си-бемоль]]',
      'C9 · mit B',
    ),
    midis: [48, 52, 55, 58, 62],
    together: true,
  },
  {
    label: t(
      'Cadd9 · without B♭',
      'Трезвучие с ноной от [[до]] · без [[си-бемоль]]',
      'Cadd9 · ohne B',
    ),
    midis: [48, 52, 55, 62],
    together: true,
  },
  {
    label: t(
      'C6 or Am7/C',
      'Сексту добавили к [[до]] или обратили септаккорд от [[ля]]?',
      'C6 oder Am7/C',
    ),
    midis: [48, 52, 55, 57],
    together: true,
  },
];

function names(pitches: SpelledPitch[]): LocalText {
  return t(
    lineNames(pitches, 'en'),
    pitches.map((p) => '[[' + pitchName(p, 'ru') + ']]').join(' – '),
    lineNames(pitches, 'de'),
  );
}

export function seventhsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('A nonnegative exercise number is required');
  const n = index % 24;
  const root = bases[Math.floor(index / 24) % bases.length];
  if (n < 12) {
    const shape = n,
      bass = n < 6 ? (n + 1) % 4 : 0;
    const chord = buildSeventh(root, shape, bass);
    const list = names(chord.sounding.map((c) => c.pitch));
    const candidates = shape < 6 ? [0, 1, 2, 3, 4, 5] : [6, 7, 8, 9, 10, 11];
    return {
      prompt: t(
        'Root ' +
          root +
          '. Name this complete formula, from the bass up. ' +
          list.en +
          '.',
        'Основной тон [[' +
          pitchName(chord.stacked[0].pitch, 'ru') +
          ']]. Определите полный состав по звукам от баса. ' +
          list.ruMarkup +
          '.',
        'Grundton ' +
          root +
          '. Welche vollständige Akkordform steht hier vom Bass aufwärts? ' +
          list.de +
          '.',
      ),
      hints: [
        t(
          'Start on the given root. Write the other notes above it in thirds where possible.',
          'Начните с указанного основного тона. По возможности расположите остальные звуки по терциям.',
          'Beginne mit dem angegebenen Grundton. Schichte die anderen Töne möglichst in Terzen.',
        ),
        chord.recipe.clue,
      ],
      options: candidates.map((i) => {
        const item = buildSeventh(root, i, 0);
        const example = names(item.stacked.map((c) => c.pitch));
        return {
          label: item.recipe.name,
          feedback: t(
            example.en + '. ' + item.recipe.clue.en,
            example.ruMarkup + '. ' + item.recipe.clue.ru,
            example.de + '. ' + item.recipe.clue.de,
          ),
        };
      }),
      answer: candidates.indexOf(shape),
    };
  }
  if (n < 20) {
    const shape = (n - 12) % 6,
      bass = (n - 12) % 4;
    const chord = buildSeventh(root, shape, bass);
    const list = names(chord.sounding.map((c) => c.pitch));
    return {
      prompt: t(
        'Identify the inversion, lowest note first. ' + list.en + '.',
        'Определите обращение или основной вид септаккорда. Звуки даны снизу вверх. ' +
          list.ruMarkup +
          '.',
        'Bestimme die Stellung nach dem Bass. Von unten nach oben erklingt ' +
          list.de +
          '.',
      ),
      hints: [
        t(
          'Restack the notes in thirds before locating the bass.',
          'Сначала соберите терции, затем найдите место баса.',
          'Schichte zuerst Terzen und ordne dann den Basston zu.',
        ),
        names(chord.stacked.map((c) => c.pitch)),
      ],
      options: bassNames.map((label, i) => {
        const b = chord.stacked[i];
        return {
          label,
          feedback: t(
            'This needs member ' +
              b.number +
              ' in the bass, ' +
              pitchName(b.pitch, 'en') +
              '.',
            'Для этого варианта нужен тон ' +
              b.number +
              ' в басу, то есть [[' +
              pitchName(b.pitch, 'ru') +
              ']].',
            'Hier muss Ton ' +
              b.number +
              ' im Bass liegen, also ' +
              pitchName(b.pitch, 'de') +
              '.',
          ),
        };
      }),
      answer: bass,
    };
  }
  const tasks = [
    t(
      'Which note can you omit from C9 to get Cadd9?',
      'Какой звук убрать из полного нонаккорда от [[до]] с малой септимой, чтобы оставить мажорное трезвучие с добавленной ноной?',
      'Welcher Ton muss aus C9 wegfallen, damit Cadd9 entsteht?',
    ),
    t(
      'An ensemble plays C–E–G–B♭–D. Which note could drop out while keeping the third, seventh, ninth and bass?',
      'Ансамбль играет [[до]] – [[ми]] – [[соль]] – [[си-бемоль]] – [[ре]]. Какой звук можно снять, сохранив терцию, септиму, нону и бас?',
      'Es erklingt C–E–G–B–D. Welcher Ton darf entfallen, wenn Terz, Septime, None und Bass bleiben sollen?',
    ),
    t(
      'In our G7 to C cadence the seventh F descends one step. Where does it arrive?',
      'В нашем обороте от доминантсептаккорда к тонике в [[до]] мажоре септима [[фа]] идёт на ступень вниз. Куда?',
      'In unserer Kadenz von G7 nach C fällt die Septime F um eine Stufe. Wo landet sie?',
    ),
    t(
      'Keep C–E–G–A in this order. Which root lets us read it as an inverted minor seventh chord?',
      'Сохраните порядок [[до]] – [[ми]] – [[соль]] – [[ля]]. Какой основной тон даёт чтение как обращения малого минорного септаккорда?',
      'Behalte die Anordnung C–E–G–A. Welcher Grundton ergibt die Umkehrung eines kleinen Mollseptakkords?',
    ),
  ];
  const k = n - 20;
  const members = buildSeventh('C', 8, 0).stacked.filter((m) =>
    [3, 5, 7, 13].includes(m.number),
  );
  const replies = [
    t(
      'E is the third of C major and the step just below F.',
      '[[ми]] — терция мажорного трезвучия от [[до]] и соседняя ступень под [[фа]].',
      'E ist die Terz von C-Dur und die Stufe unter F.',
    ),
    t(
      'G is the fifth above C. Removing it keeps the third and seventh in place.',
      '[[соль]] — квинта от [[до]]. Без неё остаются терция и септима.',
      'G ist die Quinte über C. Ohne sie bleiben Terz und Septime erhalten.',
    ),
    t(
      'B♭ is the minor seventh above C. It separates C9 from Cadd9.',
      '[[си-бемоль]] — малая септима от [[до]]. Она отличает нонаккорд от трезвучия с добавленной ноной.',
      'B ist die kleine Septime über C. Sie unterscheidet C9 von Cadd9.',
    ),
    t(
      'A–C–E–G gives Am7. With C below it we can also hear C major with an added sixth.',
      '[[ля]] – [[до]] – [[ми]] – [[соль]] образуют малый минорный септаккорд. С [[до]] в басу возможна и трактовка как мажорного трезвучия с добавленной секстой.',
      'A–C–E–G ergibt Am7. Mit C im Bass ist auch C-Dur mit hinzugefügter Sexte möglich.',
    ),
  ];
  const answer = [2, 1, 0, 3][k];
  return {
    prompt: tasks[k],
    hints: [
      t(
        'Name the notes and count from the root, including the first letter.',
        'Назовите звуки и считайте от основного тона, включая его.',
        'Benenne die Töne und zähle vom Grundton aus. Zähle ihn mit.',
      ),
      replies[answer],
    ],
    options: members.map((m, i) => ({
      label: names([m.pitch]),
      feedback: replies[i],
    })),
    answer,
  };
}

export const reductionTasks = [
  {
    shape: 6,
    remove: [7],
    name: t(
      'Make a major triad with an added ninth from the ninth chord.',
      'Получите из нонаккорда мажорное трезвучие с добавленной ноной.',
      'Mache aus dem Nonakkord einen Dur-Dreiklang mit hinzugefügter None.',
    ),
    why: t(
      'The major ninth stays and the minor seventh drops out.',
      'Большая нона остаётся, малая септима выбывает.',
      'Die große None bleibt, die kleine Septime fällt weg.',
    ),
  },
  {
    shape: 8,
    remove: [11],
    name: t(
      'Play the thirteenth as in the Trombone Tools chart. Omit only the note one octave above the fourth.',
      'Озвучьте терцдецимаккорд по таблице Trombone Tools. Пропустите только звук на октаву выше кварты.',
      'Spiele den Terzdezimakkord nach der Tabelle von Trombone Tools. Lass nur den Ton eine Oktave über der Quarte weg.',
    ),
    why: t(
      'The fourth moved up an octave is the eleventh. The ninth remains.',
      'Кварта с добавленной октавой даёт ундециму. Нона остаётся.',
      'Die oktavierte Quarte ist die Undezime. Die None bleibt.',
    ),
  },
  {
    shape: 7,
    remove: [5, 9],
    name: t(
      'Fit the minor eleventh into four parts. Keep the root, third, seventh and highest extension.',
      'Уложите минорный ундецимаккорд в четыре голоса. Оставьте основной тон, терцию, септиму и верхнюю надстройку.',
      'Spiele den Mollundezimakkord vierstimmig. Behalte Grundton, Terz, Septime und höchste Erweiterung.',
    ),
    why: t(
      'The fifth and ninth have gone. The third is still present, so this is not our sus4.',
      'Сняты квинта и нона. Терция осталась, что отличает этот вариант от принятого здесь sus4.',
      'Quinte und None entfallen. Die Terz bleibt, anders als bei unserem sus4.',
    ),
  },
  {
    shape: 0,
    remove: [5],
    name: t(
      'Keep the bass and the two notes that distinguish major from minor and maj7 from 7.',
      'Оставьте бас и два звука, которые отличают мажор от минора, а большую септиму от малой.',
      'Behalte Bass und die beiden Töne, die Dur von Moll und die große von der kleinen Septime unterscheiden.',
    ),
    why: t(
      'Here the third and seventh identify the quality once the root is given.',
      'При известном основном тоне в этом сравнении достаточно терции и септимы.',
      'Hier genügen beim gegebenen Grundton Terz und Septime für den Vergleich.',
    ),
  },
];

export function cutStudy(
  root: string,
  task: number,
  removed: readonly number[],
) {
  if (!Number.isInteger(task) || task < 0 || task >= reductionTasks.length)
    throw new RangeError('Choose a reduction exercise');
  const target = reductionTasks[task];
  const chord = buildSeventh(root, target.shape, 0);
  if (
    new Set(removed).size !== removed.length ||
    removed.some((n) => n === 1 || !chord.recipe.numbers.includes(n))
  )
    throw new RangeError('Only distinct upper members may be muted');
  const missing = chord.stacked.find(
    (m) => removed.includes(m.number) && !target.remove.includes(m.number),
  );
  const surplus = chord.stacked.find(
    (m) => !removed.includes(m.number) && target.remove.includes(m.number),
  );
  const issue = missing ?? surplus;
  const kept = chord.stacked
    .filter((m) => !removed.includes(m.number))
    .map((m) => m.pitch);
  const note = issue ? names([issue.pitch]) : null;
  const feedback = note
    ? missing
      ? t(
          'Restore ' + note.en + ' and check the requested tones.',
          'Верните ' + note.ruMarkup + ' и сверьтесь с заданным составом.',
          'Nimm ' + note.de + ' wieder auf und prüfe die verlangten Töne.',
        )
      : t(
          'You can still hear ' +
            note.en +
            '. Compare its number with the target.',
          'Ещё звучит ' +
            note.ruMarkup +
            '. Сопоставьте номер этого тона с заданием.',
          'Es erklingt noch ' +
            note.de +
            '. Vergleiche seine Nummer mit der Aufgabe.',
        )
    : target.why;
  return { target, chord, kept, correct: !issue, feedback };
}
