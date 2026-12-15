import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { pitchName, spellPattern, type SpelledPitch } from './notation';

export const modeNames = [
  t('Ionian', 'Ионийский', 'Ionisch'),
  t('Dorian', 'Дорийский', 'Dorisch'),
  t('Phrygian', 'Фригийский', 'Phrygisch'),
  t('Lydian', 'Лидийский', 'Lydisch'),
  t('Mixolydian', 'Миксолидийский', 'Mixolydisch'),
  t('Aeolian', 'Эолийский', 'Äolisch'),
  t('Locrian', 'Локрийский', 'Lokrisch'),
];
export const naturals = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const major = [2, 2, 1, 2, 2, 2, 1];
const distances = [0, 2, 4, 5, 7, 9, 11, 12];
const validate = (i: number) => {
  if (!Number.isInteger(i) || i < 0 || i > 6)
    throw new RangeError('Choose one of seven positions');
};

/** Ascending pitch spellings. Rotation selects a step pattern, not a conclusion
 * about the centre of any particular tune. */
export function modernMode(tonic: number, mode: number) {
  validate(tonic);
  validate(mode);
  const intervals = major.map((_, i) => major[(i + mode) % 7]);
  const steps = [0];
  for (const d of intervals) steps.push(steps.at(-1)! + d);
  const pitches = spellPattern(
    naturals[tonic],
    { steps, degrees: [0, 1, 2, 3, 4, 5, 6, 7] },
    tonic >= 4 ? 3 : 4,
  );
  const span = (i: number) => steps[i + 3] - steps[i];
  const profile = steps.map((d, i) => d - distances[i]);
  const alterations = profile.flatMap((d, i) =>
    d === 0 ? [] : [(d === 1 ? '♯' : '♭') + (i + 1)],
  );
  const collection = pitches.slice(0, 7).sort((a, b) => a.letter - b.letter);
  const majorRoot = pitches[(7 - mode) % 7];
  return {
    tonic,
    mode,
    pitches,
    steps,
    intervals,
    profile,
    alterations,
    collection,
    majorRoot,
    lower: span(0),
    upper: span(4),
    join: intervals[3],
  };
}
export type Mode = ReturnType<typeof modernMode>;
export function compareModes(
  mode: number,
  fixed: 'centre' | 'collection',
  tonic: number,
) {
  if (fixed !== 'centre' && fixed !== 'collection')
    throw new RangeError('Choose the constant in this comparison');
  const a = modernMode(fixed === 'centre' ? tonic : 0, 0);
  const b = modernMode(fixed === 'centre' ? tonic : mode, mode);
  const changed = b.pitches
    .slice(0, 7)
    .flatMap((pitch, i) =>
      a.collection[pitch.letter].accidental === pitch.accidental ? [] : [i + 1],
    );
  return { a, b, changed };
}
export function lineStep(notes: SpelledPitch[], label: LocalText): ListenStep {
  return { label, midis: notes.map((n) => n.midi) };
}

export const phraseCount = 14;
export const supports = [
  [1, 3, 4],
  [1, 2, 3],
  [2, 3, 4],
];
const phrases = [
  [3, 2, 1, 4, 5, 6, 7, 5, 1, 3, 2, 1],
  [2, 3, 1, 5, 4, 1, 6, 7, 1, 3, 2, 5],
  [6, 4, 5, 2, 3, 1, 7, 6, 1, 3, 2, 1],
];
export function modalPhrase(index: number) {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative phrase index');
  const i = index % phraseCount;
  const mode = (1 + 3 * i) % 7;
  const tonic = i < 7 ? mode : (mode + 2) % 7;
  const built = modernMode(tonic, mode);
  const proof = i % 3;
  const degrees = phrases[proof];
  const pulses = degrees.map((_, j) =>
    j % 3 === 2 ? (2 as const) : (1 as const),
  );
  const notes = degrees.map((d) => built.pitches[d - 1]);
  const bars = [0, 1, 2, 3].map((bar) => notes.slice(bar * 3, bar * 3 + 3));
  const step: ListenStep = {
    label: t('Phrase', 'Фраза', 'Phrase'),
    midis: notes.map((p) => p.midi),
    pulses,
  };
  return { built, proof, notes, bars, step };
}
export type PhraseAttempt = {
  centre: number;
  root: number;
  mode: number;
  proof: number;
};
export function checkPhrase(index: number, answer: PhraseAttempt) {
  const { built, proof } = modalPhrase(index);
  if (
    ![answer.centre, answer.root, answer.mode].every(
      (n) => Number.isInteger(n) && n >= 0 && n <= 6,
    ) ||
    !Number.isInteger(answer.proof) ||
    answer.proof < 0 ||
    answer.proof >= supports.length
  )
    return 'missing';
  if (answer.centre !== built.tonic) return 'centre';
  if (answer.proof !== proof) return 'proof';
  if (answer.root !== built.majorRoot.letter) return 'collection';
  if (answer.mode !== built.mode) return 'mode';
  return 'correct';
}

// Two independent I–V–I outlines in stacked thirds. No key detector is implied.
export function layerStudy(split: boolean) {
  if (typeof split !== 'boolean')
    throw new RangeError('Choose a common or split centre');
  const bottom = spellPattern(
    'C',
    { steps: distances, degrees: [0, 1, 2, 3, 4, 5, 6, 7] },
    3,
  );
  const top = spellPattern(
    split ? 'D' : 'C',
    { steps: distances, degrees: [0, 1, 2, 3, 4, 5, 6, 7] },
    4,
  );
  const chords = (notes: SpelledPitch[]) =>
    [0, 4, 0].map((n) => [notes[n], notes[n + 2]]);
  const lower = chords(bottom),
    upper = chords(top);
  const step: ListenStep = {
    label: t('Both layers', 'Оба слоя', 'Beide Schichten'),
    midis: lower.flatMap((pair, i) =>
      [...pair, ...upper[i]].map((p) => p.midi),
    ),
    voicesPerChord: 4,
  };
  return { lower, upper, step };
}

const cIonian = modernMode(0, 0);
const dDorian = modernMode(1, 1);
export const modalCenterListening: readonly ListenStep[] = [
  lineStep(cIonian.pitches, t('C Ionian', 'Ионийский от [[до]]', 'C-Ionisch')),
  lineStep(dDorian.pitches, t('D Dorian', 'Дорийский от [[ре]]', 'D-Dorisch')),
  modalPhrase(0).step,
  layerStudy(true).step,
];

const characteristics = [
  t(
    'Ionian has the major pattern with half steps 3–4 and 7–8.',
    'В ионийском мажорный рисунок с полутонами 3–4 и 7–8.',
    'Ionisch hat das Durmuster mit Halbtonschritten 3–4 und 7–8.',
  ),
  t(
    'Dorian has a minor third and a major sixth above the centre.',
    'В дорийском от центра малая терция и большая секста.',
    'Dorisch hat eine kleine Terz und eine große Sexte über dem Zentrum.',
  ),
  t(
    'Phrygian has a minor second and a perfect fifth.',
    'Во фригийском малая секунда и чистая квинта.',
    'Phrygisch hat eine kleine Sekunde und eine reine Quinte.',
  ),
  t(
    'Lydian raises the fourth of the major pattern. The lower four notes span six semitones.',
    'В лидийском повышена четвёртая ступень мажорного образца. Размах нижней четвёрки равен шести полутонам.',
    'Lydisch erhöht die vierte Durstufe. Die unteren vier Töne umfassen sechs Halbtöne.',
  ),
  t(
    'Mixolydian has a major third, perfect fourth and lowered seventh.',
    'В миксолидийском большая терция, чистая кварта и пониженная седьмая ступень.',
    'Mixolydisch hat eine große Terz, reine Quarte und erniedrigte siebte Stufe.',
  ),
  t(
    'Aeolian matches natural minor with a major second, minor third and minor sixth.',
    'Эолийский соответствует натуральному минору с большой секундой, малой терцией и малой секстой.',
    'Äolisch entspricht natürlichem Moll mit großer Sekunde, kleiner Terz und kleiner Sexte.',
  ),
  t(
    'Locrian has a minor second and a diminished fifth.',
    'В локрийском малая секунда и уменьшённая квинта.',
    'Lokrisch hat eine kleine Sekunde und eine verminderte Quinte.',
  ),
];
const nameOf = (p: SpelledPitch) =>
  t(pitchName(p, 'en'), '[[' + pitchName(p, 'ru') + ']]', pitchName(p, 'de'));

function patternQuestion(mode: number): StudyQuestion {
  const row = modernMode((mode + 1) % 7, mode);
  const center = nameOf(row.pitches[0]);
  const names = row.pitches.map(nameOf);
  const prompt = t(
    'Centre ' +
      center.en +
      '. Which modern mode fits ' +
      names.map((n) => n.en).join('–') +
      '?',
    'Центр ' +
      center.ruMarkup +
      '. Какой современный лад даёт ряд ' +
      names.map((n) => n.ruMarkup).join('–') +
      '?',
    'Zentrum ' +
      center.de +
      '. Welcher moderne Modus passt zu ' +
      names.map((n) => n.de).join('–') +
      '?',
  );
  const answer = (mode + 1) % 3;
  const pool = [mode, (mode + 2) % 7, (mode + 4) % 7];
  return {
    prompt,
    answer,
    hints: [
      t(
        'Compare the third with the major third. Next check degrees 2, 4, 5, 6 and 7.',
        'Сопоставьте терцию с большой терцией. Затем проверьте ступени 2, 4, 5, 6 и 7.',
        'Vergleiche die Terz mit der großen Terz. Prüfe danach die Stufen 2, 4, 5, 6 und 7.',
      ),
      t(
        'Steps in semitones · ' + row.intervals.join('–'),
        'Шаги в полутонах · ' + row.intervals.join('–'),
        'Schritte in Halbtönen · ' + row.intervals.join('–'),
      ),
    ],
    options: pool.map((_, i) => {
      const k = pool[(3 + i - answer) % 3];
      return { label: modeNames[k], feedback: characteristics[k] };
    }),
  };
}
const contexts = [
  t('One Dorian centre', 'Один дорийский центр', 'Ein dorisches Zentrum'),
  t(
    'Two simultaneous keys',
    'Две тональности одновременно',
    'Zwei gleichzeitige Tonarten',
  ),
  t('Not enough evidence', 'Мало данных', 'Zu wenig Hinweise'),
];
const contextAnswers = [
  t(
    'Emphasis on D with white keys, including F and B, supports D Dorian. No second layer is required.',
    'При опоре на [[ре]] белые клавиши, включая [[фа]] и [[си]], поддерживают дорийский от [[ре]]. Второй слой не требуется.',
    'Betontes D mit weißen Tasten einschließlich F und H stützt D-Dorisch. Eine zweite Schicht ist dafür nicht nötig.',
  ),
  t(
    'Bitonality asks for two concurrent key organizations. Follow each layer across time.',
    'Для битональности нужны две одновременные тональные организации. Проследите каждую линию во времени.',
    'Bitonalität erfordert zwei gleichzeitige Tonartzusammenhänge. Verfolge beide Schichten im Verlauf.',
  ),
  t(
    'One vertical clash cannot establish two keys or the absence of a centre. Look at what comes before and after.',
    'По одному резкому созвучию нельзя установить две тональности или отсутствие центра. Нужен предшествующий и последующий контекст.',
    'Ein einziger Zusammenklang belegt weder zwei Tonarten noch ein fehlendes Zentrum. Prüfe den Verlauf davor und danach.',
  ),
];
const situations = [
  t(
    'A single line uses the seven white keys. D regularly receives long notes and ends the phrase. Which reading has the most support?',
    'Одна линия использует семь белых клавиш. На [[ре]] постоянно приходятся длинные ноты и конец фразы. Какое чтение обоснованнее?',
    'Eine Linie nutzt alle sieben weißen Tasten. D wird mehrfach lang gehalten und beendet die Phrase. Welche Lesart liegt nahe?',
  ),
  t(
    'The lower line maintains C major while an independent upper line maintains D major throughout. Which description fits this design?',
    'Внизу сохраняется [[до]] мажор, а независимая верхняя линия всё время в [[ре]] мажоре. Как описать такой замысел?',
    'Die untere Schicht bleibt in C-Dur, die unabhängige obere gleichzeitig in D-Dur. Wie lässt sich dieser Aufbau beschreiben?',
  ),
  t(
    'You have one chord with two clashing thirds and no surrounding music. Do the notes establish how many centres govern the passage?',
    'Дано одно созвучие с двумя конфликтующими терциями без окружающей музыки. Можно ли установить число центров фрагмента?',
    'Du kennst nur einen Klang mit zwei reibenden Terzen. Was weißt du über die Zahl der Zentren im Abschnitt?',
  ),
];
const readings = [
  t(
    'Simple four-note segment',
    'Просто четыре соседних звука',
    'Einfacher Viertonausschnitt',
  ),
  t(
    'Two fourths joined by a tone',
    'Две кварты с тоном между ними',
    'Zwei Quarten im Ganztonabstand der Randtöne',
  ),
  t(
    'Historical chant mode',
    'Исторический церковный лад',
    'Historischer Kirchenton',
  ),
];
const readingAnswers = [
  t(
    'Any four consecutive degrees form a segment. A six-semitone span exceeds the stricter perfect fourth.',
    'Четыре соседние ступени дают отрезок. Размах в шесть полутонов превышает чистую кварту строгого определения.',
    'Vier benachbarte Stufen bilden einen Ausschnitt. Sechs Halbtöne überschreiten die reine Quarte der engeren Definition.',
  ),
  t(
    'The major scale uses two groups spanning five semitones each. Two more semitones connect them.',
    'У мажорной гаммы две группы по пять полутонов с соединительным шагом в два полутона.',
    'Die Durtonleiter hat zwei Gruppen mit je fünf Halbtönen und einen verbindenden Ganzton.',
  ),
  t(
    'Final, ambitus and reciting tone belong to the eightfold chant classification. The modern scale alone leaves these questions open.',
    'Финалис, амбитус и тон речитации нужны для восьмиладовой классификации распевов. Современная гамма сама их не определяет.',
    'Finalis, Ambitus und Rezitationston gehören zur achtteiligen Gesangsklassifikation. Die moderne Skala allein legt sie nicht fest.',
  ),
];
const comparisons = [
  t(
    'C–D–E–F♯ spans six semitones. Which description works even if a strict tetrachord requires a perfect fourth?',
    '[[До]]–[[ре]]–[[ми]]–[[фа-диез]] охватывает шесть полутонов. Как его описать, если в строгом смысле у тетрахорда требуется чистая кварта?',
    'C–D–E–Fis umfasst sechs Halbtöne. Welche Bezeichnung passt auch dann, wenn ein Tetrachord streng eine reine Quarte verlangt?',
  ),
  t(
    'A major octave splits into two groups of four successive notes. Which answer explains all twelve semitones?',
    'Октаву мажорной гаммы разбили на две четвёрки. Как объяснить все двенадцать полутонов?',
    'Eine Duroktave zerfällt in zwei Vierergruppen. Welche Erklärung erfasst alle zwölf Halbtöne?',
  ),
  t(
    'Two chants share a final on D. You compare range and reciting tones to decide between the authentic and plagal forms. Which framework is this?',
    'У двух распевов финалис [[ре]]. Сравниваете диапазоны и тоны речитации, чтобы различить автентический и плагальный варианты. Какова система?',
    'Zwei Gesänge haben die Finalis D. Du vergleichst Umfang und Rezitationstöne für authentische und plagale Formen. Welches System ist gemeint?',
  ),
];
const tonalReadings = [
  t('One major key', 'Одна мажорная тональность', 'Eine Durtonart'),
  t('Polychord', 'Полиаккорд', 'Polychord'),
  t('Consider atonality', 'Рассмотреть атональность', 'Atonalität erwägen'),
];
const tonalCases = [
  t(
    'Two players double the same major I–V–I an octave apart. What does the return to a common tonic support?',
    'Два музыканта играют один мажорный оборот I–V–I в октаву. Что подтверждает возвращение к общей тонике?',
    'Zwei Personen spielen dieselbe Durfolge I–V–I im Oktavabstand. Wofür spricht die Rückkehr zur gemeinsamen Tonika?',
  ),
  t(
    'A C major triad sounds under a D major triad. How can you name this single sonority without inferring the keys of the piece?',
    'Мажорное трезвучие от [[до]] звучит под мажорным трезвучием от [[ре]]. Как назвать само созвучие, оставив открытым вопрос о тональностях пьесы?',
    'Ein C-Dur-Dreiklang erklingt unter einem D-Dur-Dreiklang. Wie nennst du den Zusammenklang, ohne auf die Tonarten des Stücks zu schließen?',
  ),
  t(
    'A passage contains one brief triad. Across all its phrases, no governing tonic explains the pitch relationships. Which interpretation is worth exploring?',
    'В отрывке мелькнуло трезвучие. Во всём ходе фраз общая тоника не объясняет звуковых связей. Какую версию стоит рассмотреть?',
    'Im Abschnitt erscheint kurz ein Dreiklang. Keine übergreifende Tonika erklärt die Tonbeziehungen im Verlauf aller Phrasen. Welche Deutung lohnt eine Prüfung?',
  ),
];
const tonalFeedback = [
  t(
    'An octave doubling preserves pitch classes. A shared major cadence supports one tonic.',
    'Октавное удвоение сохраняет высотные классы. Общая мажорная каденция подтверждает одну тонику.',
    'Eine Oktavverdopplung erhält die Tonklassen. Eine gemeinsame Durkadenz stützt eine Tonika.',
  ),
  t(
    'The label polychord describes several simultaneous chords. It leaves the larger tonal plan open.',
    'Полиаккорд описывает наложение нескольких аккордов. Общий тональный план остаётся под вопросом.',
    'Der Polychord benennt mehrere gleichzeitig erklingende Akkorde. Der größere tonale Verlauf bleibt offen.',
  ),
  t(
    'Atonality is a possible reading when a governing tonic fails to explain the passage. A local triad alone cannot settle this.',
    'Атональность можно рассмотреть, когда общая тоника не объясняет отрывок. Отдельное трезвучие вопроса не решает.',
    'Atonalität kommt infrage, wenn eine übergreifende Tonika den Abschnitt nicht erklärt. Ein lokaler Dreiklang entscheidet das nicht.',
  ),
];
export function modalCenterQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const i = index % 16;
  if (i < 7) return patternQuestion(i);
  const answer = (i - 7) % 3;
  if (i >= 13)
    return {
      prompt: tonalCases[answer],
      answer,
      hints: [
        t(
          'Check the length of the evidence. Is it one sound or a progression?',
          'Уточните, что дано. Одно созвучие или целая последовательность?',
          'Wie weit reicht der Beleg? Ist es ein Klang oder eine ganze Folge?',
        ),
        t(
          'Distinguish a local chord from a tonic organizing the whole passage.',
          'Отличите местный аккорд от тоники, организующей весь отрывок.',
          'Unterscheide einen lokalen Akkord von einer Tonika, die den ganzen Abschnitt ordnet.',
        ),
      ],
      options: tonalReadings.map((label, j) => ({
        label,
        feedback: tonalFeedback[j],
      })),
    };
  const context = i < 10;
  const questions = context ? situations : comparisons;
  const labels = context ? contexts : readings;
  const comments = context ? contextAnswers : readingAnswers;
  return {
    prompt: questions[answer],
    answer,
    hints: context
      ? [
          t(
            'Separate a moment from a sustained line.',
            'Отличите один момент от протяжённой линии.',
            'Unterscheide einen Moment von einer längeren Linie.',
          ),
          t(
            'How many independent centres are supported over time?',
            'Сколько независимых центров подтверждает развитие музыки?',
            'Wie viele eigene Zentren stützt der Verlauf?',
          ),
        ]
      : [
          t(
            'Ask whether the object is part of a scale, a full octave or a historical melody.',
            'Определите, дан отрезок, октава или историческая мелодия.',
            'Geht es um einen Ausschnitt, eine Oktave oder einen historischen Gesang?',
          ),
          t(
            'A perfect fourth spans five semitones here. A chant also needs historical evidence.',
            'Чистая кварта здесь равна пяти полутонам. Для распева важны и исторические признаки.',
            'Eine reine Quarte umfasst hier fünf Halbtöne. Beim Gesang zählen auch historische Merkmale.',
          ),
        ],
    options: labels.map((label, j) => ({ label, feedback: comments[j] })),
  };
}
