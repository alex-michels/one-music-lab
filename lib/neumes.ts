import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

// New reading of the opening seven pitches on the upper staff of Met 96.32.8.
// The C clef fixes a relative position. Register and timing are our choices.
export const opening = [62, 60, 57, 59, 60, 62, 64];
export const editions = [
  {
    label: t(
      'A · Equal lengths',
      'A · Ровные длительности',
      'A · Gleiche Längen',
    ),
    midis: opening,
    pulses: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    label: t(
      'B · Longer edges',
      'B · Длиннее по краям',
      'B · Längere Randtöne',
    ),
    midis: opening,
    pulses: [2, 1, 1, 1, 1, 1, 2],
  },
] as const satisfies readonly ListenStep[];
export const groups = [
  {
    x: 103,
    width: 29,
    notes: [],
    text: t(
      'The two parts of the clef enclose the third red line from the bottom. Read this line as C.',
      'Две части ключа охватывают третью снизу красную линию. Читайте её как до.',
      'Die beiden Teile des Schlüssels umschließen die dritte rote Linie von unten. Lies sie als c.',
    ),
  },
  {
    x: 190,
    width: 32,
    notes: [0],
    text: t(
      'One square in the space above the clef line. One step above C gives D.',
      'Квадрат в промежутке над линией ключа. Ступенью выше до находится ре.',
      'Ein Quadrat im Zwischenraum über der Schlüssellinie. Ein Schritt über c ergibt d.',
    ),
  },
  {
    x: 260,
    width: 54,
    notes: [1, 2],
    text: t(
      'Follow the linked squares down from line three to line two. Read C then A. The intervening B is skipped.',
      'Связанные квадраты ведут с третьей линии на вторую. Прочитайте до и ля. Промежуточный звук си пропущен.',
      'Die verbundenen Quadrate führen von der dritten zur zweiten Linie. Lies c und dann a. Das h dazwischen wird übersprungen.',
    ),
  },
  {
    x: 319,
    width: 79,
    notes: [3, 4],
    text: t(
      'The next space and line move up by step, B then C. We take B natural in this reading.',
      'Следующие промежуток и линия ведут вверх по ступеням, си и до. Здесь мы выбрали си без изменения.',
      'Der folgende Zwischenraum und die Linie führen schrittweise aufwärts, h und c. Hier lesen wir h ohne Erniedrigung.',
    ),
  },
  {
    x: 420,
    width: 34,
    notes: [5, 6],
    text: t(
      'In this rising pair read the lower square before the upper one, D then E. Compare the earlier descending pair.',
      'В восходящей паре прочитайте сначала нижний квадрат, потом верхний, ре и ми. Сравните с предыдущим нисходящим оборотом.',
      'Lies bei diesem aufsteigenden Paar zuerst das untere Quadrat, dann das obere, d und e. Vergleiche das fallende Paar von vorhin.',
    ),
  },
];
export const recta = [
  {
    name: t('Natural', 'Натуральный', 'Natürlich'),
    notes: [60, 62, 64, 65, 67, 69],
  },
  { name: t('Hard', 'Твёрдый', 'Hart'), notes: [55, 57, 59, 60, 62, 64] },
  { name: t('Soft', 'Мягкий', 'Weich'), notes: [53, 55, 57, 58, 60, 62] },
];
export const syllables = ['ut', 're', 'mi', 'fa', 'sol', 'la'];
export function mensuration(tempus: number, prolatio: number) {
  if (![2, 3].includes(tempus) || ![2, 3].includes(prolatio))
    throw new RangeError('Choose a binary or ternary division');
  return {
    sign:
      tempus === 3 ? (prolatio === 3 ? '⊙' : '○') : prolatio === 3 ? 'C·' : 'C',
    count: tempus * prolatio,
  };
}

export const penultimate = [
  {
    label: t('Minor sixth', 'Малая секста', 'Kleine Sexte'),
    midis: [52, 60],
    together: true,
  },
  {
    label: t('Major sixth', 'Большая секста', 'Große Sexte'),
    midis: [52, 61],
    together: true,
  },
] as const;
export const resolution = {
  label: t('Final octave', 'Заключительная октава', 'Schlussoktave'),
  midis: [50, 62],
  together: true,
} as const;
export const neumesListening: readonly ListenStep[] = [
  ...editions,
  {
    label: t('Hard hexachord', 'Твёрдый гексахорд', 'Hartes Hexachord'),
    midis: recta[1].notes,
  },
  {
    label: t('Soft hexachord', 'Мягкий гексахорд', 'Weiches Hexachord'),
    midis: recta[2].notes,
  },
];

function pair(
  prompt: LocalText,
  clue: LocalText,
  why: LocalText,
  correct: LocalText,
  incorrect: LocalText,
  feedback: LocalText,
): StudyQuestion {
  return {
    prompt,
    answer: 0,
    hints: [clue, why],
    options: [
      { label: correct, feedback: why },
      { label: incorrect, feedback },
    ],
  };
}
const same = (s: string) => t(s, s, s);
export function neumesQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a nonnegative question number');
  const cycle = Math.floor(index / 5);
  switch (index % 5) {
    case 0:
      return pair(
        t(
          'The C clef encloses line three. Which square is one degree above C?',
          'Ключ до охватывает третью линию. Где находится квадрат на одну ступень выше до?',
          'Der C-Schlüssel umschließt die dritte Linie. Welches Quadrat liegt einen Schritt über c?',
        ),
        t(
          'Count spaces as well as lines.',
          'Считайте и линии, и промежутки.',
          'Zähle auch die Zwischenräume.',
        ),
        groups[1].text,
        t(
          'In the space above line three',
          'В промежутке над третьей линией',
          'Im Zwischenraum über der dritten Linie',
        ),
        t('On line four', 'На четвёртой линии', 'Auf der vierten Linie'),
        t(
          'Line four is two steps up, E.',
          'Четвёртая линия выше на две ступени, это ми.',
          'Linie vier liegt zwei Schritte höher, bei e.',
        ),
      );
    case 1: {
      const tempus = 2 + (cycle % 2),
        prolatio = 2 + (Math.floor(cycle / 2) % 2);
      const { count } = mensuration(tempus, prolatio);
      return pair(
        t(
          'With tempus ' +
            tempus +
            ' and prolatio ' +
            prolatio +
            ', how many minims make one unmodified breve?',
          'При tempus ' +
            tempus +
            ' и prolatio ' +
            prolatio +
            ' сколько миним в одном бревисе без изменений?',
          'Bei Tempus ' +
            tempus +
            ' und Prolatio ' +
            prolatio +
            ', wie viele Minimen enthält eine unveränderte Brevis?',
        ),
        t(
          'Draw one box for each semibreve.',
          'Нарисуйте по клетке на каждый семибревис.',
          'Zeichne für jede Semibrevis ein Feld.',
        ),
        t(
          'Each of ' + tempus + ' boxes has ' + prolatio + ' minims.',
          'В каждой из ' + tempus + ' клеток по ' + prolatio + ' миним.',
          'Jedes der ' + tempus + ' Felder hat ' + prolatio + ' Minimen.',
        ),
        same(String(count)),
        same(String(tempus)),
        t(
          'You counted the semibreves. Subdivide each one.',
          'Вы посчитали семибревисы. Разделите каждый ещё раз.',
          'Du hast die Semibreven gezählt. Unterteile jede noch einmal.',
        ),
      );
    }
    case 2: {
      const h = recta[cycle % 3];
      const start = syllables[h.notes.indexOf(60)];
      return pair(
        t(
          h.name.en + ' hexachord. Which syllable is C?',
          h.name.ru + ' гексахорд. Каким слогом поётся до?',
          h.name.de + 'es Hexachord. Welche Silbe gehört zu c?',
        ),
        t(
          'Count from ut at the lowest note.',
          'Считайте от ut на нижнем звуке.',
          'Zähle vom ut auf dem tiefsten Ton.',
        ),
        t(
          'C occupies position ' +
            (h.notes.indexOf(60) + 1) +
            ' in this six-note sequence.',
          'В этом ряду из шести звуков позиция до — ' +
            (h.notes.indexOf(60) + 1) +
            '.',
          'In dieser Sechstonreihe steht c an Stelle ' +
            (h.notes.indexOf(60) + 1) +
            '.',
        ),
        same(start),
        same('mi'),
        t(
          'Mi is the third step, just below the semitone.',
          'Mi — третья ступень перед полутоном.',
          'Mi ist die dritte Stufe direkt unter dem Halbtonschritt.',
        ),
      );
    }
    case 3:
      return pair(
        t(
          'Two songs in the eight-mode model end on D. Does that alone put both in mode I?',
          'Два напева в восьмиладовой системе заканчиваются на ре. Достаточно ли этого, чтобы отнести оба к первому ладу?',
          'Zwei Gesänge im Achtmodussystem enden auf d. Genügt das für eine Einordnung beider in den ersten Modus?',
        ),
        t(
          'Compare the range above and below the final.',
          'Сопоставьте диапазон выше и ниже финалиса.',
          'Vergleiche den Umfang über und unter der Finalis.',
        ),
        t(
          'Modes I and II share D as final. Examine the complete melodic range and characteristic turns.',
          'У первого и второго ладов общий финалис ре. Изучите диапазон полного напева и характерные обороты.',
          'Der erste und zweite Modus teilen die Finalis d. Untersuche den ganzen Umfang und die typischen Wendungen.',
        ),
        t(
          'More evidence is needed',
          'Нужны другие признаки',
          'Weitere Anhaltspunkte sind nötig',
        ),
        t(
          'Both must be mode I',
          'Оба обязательно первого лада',
          'Beide gehören sicher zum ersten Modus',
        ),
        t(
          'A plagal melody can end on the same degree.',
          'Плагальный напев может закончиться на той же ступени.',
          'Ein plagaler Gesang kann auf derselben Stufe enden.',
        ),
      );
    default:
      return pair(
        t(
          'An editor raises C before D to make a major sixth above E. Which claim needs a separate check?',
          'Редактор повысил до перед ре ради большой сексты над ми. Какое утверждение требует отдельной проверки?',
          'Ein Herausgeber erhöht c vor d für eine große Sexte über e. Welche Aussage braucht einen eigenen Nachweis?',
        ),
        t(
          'Separate the page from your interval calculation.',
          'Отделите наблюдение на странице от расчёта интервала.',
          'Trenne den Seitenbefund von der Intervallrechnung.',
        ),
        t(
          'The sign can be verified only against the source. A preference for the major sixth is a reason for a reading.',
          'Наличие знака проверяют по источнику. Предпочтение большой сексты служит доводом в пользу чтения.',
          'Nur die Quelle belegt das Zeichen. Die Vorliebe für die große Sexte begründet einen Lesungsvorschlag.',
        ),
        t(
          'The scribe wrote a sharp',
          'Писец поставил диез',
          'Der Schreiber setzte ein Kreuz',
        ),
        t(
          'The upper voice now rises a semitone',
          'Верхний голос теперь идёт вверх на полутон',
          'Die Oberstimme steigt jetzt um einen Halbton',
        ),
        t(
          'The semitone follows directly from C sharp moving to D.',
          'Полутон следует из движения от до-диеза к ре.',
          'Der Halbton ergibt sich direkt aus dem Schritt von cis nach d.',
        ),
      );
  }
}
