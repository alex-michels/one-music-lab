import { localizedText as text } from './i18n';

// Compare one whole bar at a fixed eighth-note duration, using the usual
// three quarter-note or two dotted-quarter pulses of these examples only.
export const metres = {
  '3/4': {
    starts: [1, 3, 5],
    grouping: '2 + 2 + 2',
    reading: text(
      '3/4 is simple triple meter. The 3 counts beats and the 4 gives each beat a quarter note. Each beat divides into two eighths. Tap at positions 1, 3 and 5, with the most weight on 1.',
      '3/4 — простой трёхдольный размер. Верхнее число 3 указывает число долей в такте, нижнее 4 — длительность доли, четверть. На каждую долю приходятся две восьмые. Отстучите позиции 1, 3 и 5 с главной опорой на 1.',
      '3/4 ist ein einfacher Dreiertakt. Die 3 gibt die Zahl der Zählzeiten an, die 4 steht für eine Viertelnote als Zählzeit. Jede Viertel teilt sich in zwei Achtel. Klopfe an den Stellen 1, 3 und 5 mit dem größten Gewicht auf 1.',
    ),
    hint: text(
      'A quarter lasts two eighths. Mark the beginning of each pair before checking for rests.',
      'Четверть длится две восьмые. Наметьте начало каждой пары, затем учтите паузы.',
      'Eine Viertel dauert zwei Achtel. Suche zuerst den Anfang jedes Paares und beachte dann die Pausen.',
    ),
  },
  '6/8': {
    starts: [1, 4],
    grouping: '3 + 3',
    reading: text(
      '6/8 is compound duple meter. The 6 counts divisions and the 8 means eighth notes. Group three eighths into each of two beats. Each lasts a quarter plus an eighth, called a dotted quarter. Tap on 1 and 4, with less weight on 4.',
      '6/8 — сложный шестидольный размер. Верхнее число 6 указывает число восьмых, нижнее 8 — их длительность. Соберите две группы по три восьмые. Каждую группу можно считать одной крупной долей. Она длится четверть и ещё восьмую, то есть четверть с точкой. Отстучите позиции 1 и 4. Первая восьмая сильная, четвёртая относительно сильная.',
      '6/8 ist ein zusammengesetzter Takt. Die 6 gibt die Zahl der Unterteilungen an, die 8 steht für Achtelnoten. Fasse je drei Achtel zu einer von zwei großen Zählzeiten zusammen. Eine Viertel plus eine Achtel ergibt eine punktierte Viertel. Klopfe auf 1 und 4, mit weniger Gewicht auf 4.',
    ),
    hint: text(
      'Divide the six eighths into two equal groups. Find the start of each group, then check for rests.',
      'Обе крупные доли равны. Разделите шесть восьмых на две равные группы, затем учтите паузы.',
      'Die beiden großen Zählzeiten sind gleich lang. Teile die sechs Achtel in zwei gleiche Gruppen und beachte dann die Pausen.',
    ),
  },
};
export type Metre = keyof typeof metres;
export const positions = [1, 2, 3, 4, 5, 6] as const;
export type Position = (typeof positions)[number];
export type MetreTask = {
  signature: Metre;
  rest: Position;
  target: 'all' | 'sounded' | 'downbeat';
};

// Exactly one slot is silent. The rest can coincide with a beat, including
// the downbeat. Every other slot represents a separate eighth-note attack.
export const metreTasks: readonly MetreTask[] = [
  { signature: '6/8', rest: 4, target: 'all' },
  { signature: '3/4', rest: 5, target: 'sounded' },
  { signature: '6/8', rest: 1, target: 'downbeat' },
  { signature: '3/4', rest: 1, target: 'all' },
  { signature: '6/8', rest: 1, target: 'sounded' },
  { signature: '3/4', rest: 2, target: 'downbeat' },
];
export const goals = {
  all: text(
    'Mark every beat start, even if it falls on a rest.',
    'Отметьте начала всех крупных долей, включая те, что приходятся на паузу.',
    'Markiere den Anfang jeder großen Zählzeit, auch wenn dort eine Pause steht.',
  ),
  sounded: text(
    'Mark only the beat starts on which a note begins.',
    'Отметьте только те начала крупных долей, на которых вступает нота.',
    'Markiere nur die Anfänge der großen Zählzeiten, auf denen ein Ton einsetzt.',
  ),
  downbeat: text(
    'Mark only the downbeat, even if it is silent.',
    'Отметьте только первую, сильную долю такта, даже если на неё приходится пауза.',
    'Markiere nur die Eins des Taktes, auch wenn sie stumm bleibt.',
  ),
};

const corrections = {
  downbeat: text(
    'The downbeat is always the first position of a complete measure in this example. A rest leaves it in place.',
    'В этом полном такте сильная доля всегда начинается с первой позиции. Пауза её не сдвигает.',
    'Die Eins beginnt hier immer an der ersten Stelle des vollständigen Taktes. Eine Pause verschiebt sie nicht.',
  ),
  silent: text(
    'The pulse continues here, but the rest means no note begins. This time select only sounding beat starts.',
    'Доля здесь есть, но на паузе нота не вступает. В этом задании отметьте только звучащие начала долей.',
    'Der Puls geht weiter, aber in der Pause setzt kein Ton ein. Markiere hier nur Zählzeiten mit einem Toneinsatz.',
  ),
  subdivision: text(
    'This eighth is inside a group. Go back to its first eighth to find the beat.',
    'Эта восьмая внутри группы. Найдите первую восьмую той же группы — там начинается доля.',
    'Diese Achtel liegt innerhalb einer Gruppe. Gehe zur ersten Achtel der Gruppe zurück, um den Schlag zu finden.',
  ),
  held: text(
    'A rest takes time too. Keep tapping through this silent beat.',
    'Пауза тоже занимает время. Продолжайте отстукивать пульс и на этой беззвучной доле.',
    'Auch eine Pause braucht Zeit. Klopfe den Puls auf dieser stummen Zählzeit weiter.',
  ),
  missing: text(
    'A group starts here. Check that you marked the beginning of every required group.',
    'Здесь начинается группа. Проверьте, все ли нужные начала групп отмечены.',
    'Hier beginnt eine Gruppe. Prüfe, ob du jeden gesuchten Gruppenanfang markiert hast.',
  ),
};

export function checkMetre(task: MetreTask, selected: readonly Position[]) {
  const { signature, target, rest } = task;
  const starts = metres[signature].starts;
  const expected = starts.filter((n) => {
    if (target === 'downbeat') return n === 1;
    return target === 'all' || n !== rest;
  });
  const position = positions.find(
    (n) => selected.includes(n) !== expected.includes(n),
  );
  if (position === undefined) return { correct: true, expected } as const;
  const reason =
    target === 'downbeat'
      ? 'downbeat'
      : !starts.includes(position)
        ? 'subdivision'
        : position === rest
          ? target === 'sounded'
            ? 'silent'
            : 'held'
          : 'missing';
  return { correct: false, position, feedback: corrections[reason] } as const;
}
