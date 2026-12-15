import { localizedText as text, type LocalText } from './i18n';

// Twelve ticks fit both four sixteenths and three triplet eighths exactly.
// Each part consumes time. A minus sign marks silence.
const beatTicks = 12;

function cell(label: LocalText, parts: readonly number[]) {
  return { label, parts };
}

export const rhythmCells = {
  quarter: cell(text('Quarter note', 'Четверть', 'Viertelnote'), [12]),
  pair: cell(text('Two eighths', 'Две восьмые', 'Zwei Achtel'), [6, 6]),
  late: cell(
    text(
      'Eighth rest + eighth note',
      'Восьмая пауза + восьмая',
      'Achtelpause + Achtelnote',
    ),
    [-6, 6],
  ),
  early: cell(
    text(
      'Eighth note + eighth rest',
      'Восьмая + восьмая пауза',
      'Achtelnote + Achtelpause',
    ),
    [6, -6],
  ),
  dotted: cell(
    text(
      'Dotted eighth + sixteenth',
      'Восьмая с точкой + шестнадцатая',
      'Punktierte Achtel + Sechzehntel',
    ),
    [9, 3],
  ),
  reverse: cell(
    text(
      'Sixteenth + dotted eighth',
      'Шестнадцатая + восьмая с точкой',
      'Sechzehntel + punktierte Achtel',
    ),
    [3, 9],
  ),
  triplet: cell(
    text('Eighth-note triplet', 'Триоль восьмыми', 'Achteltriole'),
    [4, 4, 4],
  ),
  rest: cell(text('Quarter rest', 'Четвертная пауза', 'Viertelpause'), [-12]),
};

export type RhythmCell = keyof typeof rhythmCells;
export type RhythmBar = { first: RhythmCell; second: RhythmCell; tie: boolean };

// Contrast order, then introduce silence, unequal subdivisions and triplets.
// The final four bars sustain one pitch across the beat boundary.
export const rhythmTasks: readonly RhythmBar[] = [
  { first: 'quarter', second: 'pair', tie: false },
  { first: 'pair', second: 'quarter', tie: false },
  { first: 'quarter', second: 'rest', tie: false },
  { first: 'late', second: 'pair', tie: false },
  { first: 'early', second: 'late', tie: false },
  { first: 'dotted', second: 'pair', tie: false },
  { first: 'pair', second: 'reverse', tie: false },
  { first: 'reverse', second: 'dotted', tie: false },
  { first: 'triplet', second: 'pair', tie: false },
  { first: 'pair', second: 'triplet', tie: false },
  { first: 'rest', second: 'triplet', tie: false },
  { first: 'quarter', second: 'quarter', tie: false },
  { first: 'quarter', second: 'quarter', tie: true },
  { first: 'pair', second: 'pair', tie: true },
  { first: 'late', second: 'early', tie: true },
  { first: 'dotted', second: 'triplet', tie: true },
];

function partsOf(name: RhythmCell) {
  if (!Object.hasOwn(rhythmCells, name))
    throw new RangeError('Unknown rhythm cell');
  return rhythmCells[name].parts;
}

export function canTie(bar: RhythmBar): boolean {
  const first = partsOf(bar.first);
  const second = partsOf(bar.second);
  return first[first.length - 1] > 0 && second[0] > 0;
}

/** Sounding notes in ticks from the start of the 2/4 bar, on one pitch. */
export function rhythmEvents(bar: RhythmBar) {
  if (bar.tie && !canTie(bar))
    throw new RangeError('A tie requires notes on both sides of the beat');
  const events: { start: number; ticks: number }[] = [];
  let start = 0;
  for (const part of [...partsOf(bar.first), ...partsOf(bar.second)]) {
    if (part > 0) {
      if (bar.tie && start === beatTicks)
        events[events.length - 1].ticks += part;
      else events.push({ start, ticks: part });
    }
    start += Math.abs(part);
  }
  return events;
}

// Locate the first audible difference. A held sound and a fresh attack can
// cover exactly the same ticks, especially when comparing tied quarters.
function soundingBar(bar: RhythmBar) {
  const states = Array<'rest' | 'attack' | 'hold'>(2 * beatTicks).fill('rest');
  for (const { start, ticks } of rhythmEvents(bar)) {
    states[start] = 'attack';
    states.fill('hold', start + 1, start + ticks);
  }
  return states;
}

const counting: Record<RhythmCell, LocalText> = {
  quarter: text(
    'Sustain one sound for the whole beat.',
    'Держите один звук всю долю.',
    'Halte einen Ton die ganze Zählzeit lang.',
  ),
  pair: text(
    'Divide the beat in two. The second sound starts halfway through.',
    'Разделите долю пополам. Второй звук начинается в середине доли.',
    'Teile die Zählzeit in zwei Hälften. Der zweite Ton beginnt in der Mitte.',
  ),
  late: text(
    'Wait for half a beat, then play for the other half.',
    'Выдержите паузу в первой половине доли и сыграйте вторую.',
    'Pausiere in der ersten Hälfte der Zählzeit und spiele in der zweiten.',
  ),
  early: text(
    'Sound the first half of the beat and leave the second half silent.',
    'Звук занимает первую половину доли, пауза — вторую.',
    'In der ersten Hälfte der Zählzeit klingt ein Ton, in der zweiten ist Pause.',
  ),
  dotted: text(
    'Count four equal parts. The longer sound comes first, the short one starts on four.',
    'Отсчитайте четыре равные части. Сначала звучит длинная нота, на четвёртой части вступает короткая.',
    'Zähle vier gleiche Teile. Zuerst klingt der lange Ton, auf vier setzt der kurze ein.',
  ),
  reverse: text(
    'Count four equal parts. The short sound comes first, the long one starts on two.',
    'Отсчитайте четыре равные части. Сначала звучит короткая нота, на второй части вступает длинная.',
    'Zähle vier gleiche Teile. Zuerst klingt der kurze Ton, auf zwei setzt der lange ein.',
  ),
  triplet: text(
    'Divide the beat into three equal parts. Keep the pulse steady.',
    'Разделите долю на три равные части, сохраняя ровный пульс.',
    'Teile die Zählzeit in drei gleiche Teile. Halte den Puls gleichmäßig.',
  ),
  rest: text(
    'Count the entire beat in silence.',
    'Отсчитайте всю долю без звука.',
    'Zähle die ganze Zählzeit als Pause.',
  ),
};

type RhythmResult = {
  correct: boolean;
  beat: 1 | 2 | null;
  feedback: LocalText;
};

function correction(beat: 1 | 2, hint: LocalText): RhythmResult {
  return {
    correct: false,
    beat,
    feedback: text(
      `Check beat ${beat}. ${hint.en}`,
      `Проверьте ${beat}-ю долю. ${hint.ru}`,
      `Prüfe Zählzeit ${beat}. ${hint.de}`,
    ),
  };
}

export function checkRhythm(
  expected: RhythmBar,
  attempt: RhythmBar,
): RhythmResult {
  const target = soundingBar(expected);
  // A stale tie after editing a rest must neither crash the exercise nor
  // earn credit. Still give priority to an earlier error on the first beat.
  const invalidTie = attempt.tie && !canTie(attempt);
  const answer = soundingBar(invalidTie ? { ...attempt, tie: false } : attempt);
  const tick = target.findIndex((state, index) => state !== answer[index]);
  if (invalidTie && (tick < 0 || tick >= beatTicks))
    return correction(
      2,
      text(
        'Remove the tie. A rest touches the beat boundary, so there is no note to tie on one side.',
        'Уберите связующую лигу. У границы долей стоит пауза, а лигой можно связать только ноты.',
        'Entferne den Haltebogen. An der Grenze liegt eine Pause. Nur zwei Noten lassen sich überbinden.',
      ),
    );
  if (tick < 0)
    return {
      correct: true,
      beat: null,
      feedback: text(
        'Correct. The starts and lengths of the sounds match on both beats.',
        'Верно. Начала и длительности звуков совпадают на обеих долях.',
        'Richtig. Einsätze und Tonlängen stimmen auf beiden Zählzeiten überein.',
      ),
    };
  if (tick === beatTicks && target[tick] === 'hold' && answer[tick] === 'rest')
    return correction(
      2,
      text(
        'The sound continues through the gap. Choose a pattern that starts with a note, then tie it to the previous note.',
        'На месте паузы звук продолжается. Выберите рисунок, который начинается с ноты, и соедините её лигой с предыдущей.',
        'An der Stelle der Pause klingt der Ton weiter. Wähle eine Figur, die mit einer Note beginnt, und verbinde sie durch einen Haltebogen mit der vorigen Note.',
      ),
    );
  if (tick === beatTicks && target[tick] === 'hold')
    return correction(
      2,
      text(
        'Sustain the last sound into beat 2. Use a tie to avoid a new attack.',
        'Продлите последний звук на вторую долю. Связующая лига уберёт повторную атаку.',
        'Halte den letzten Ton in die zweite Zählzeit hinein. Ein Haltebogen verhindert einen neuen Einsatz.',
      ),
    );
  if (
    tick === beatTicks &&
    answer[tick] === 'hold' &&
    target[tick] === 'attack'
  )
    return correction(
      2,
      text(
        'A new sound starts on beat 2. Remove the tie to hear both attacks.',
        'Вторая доля начинается с нового звука. Уберите связующую лигу, чтобы услышать обе атаки.',
        'Auf der zweiten Zählzeit beginnt ein neuer Ton. Entferne den Haltebogen, damit du beide Einsätze hörst.',
      ),
    );
  return tick < beatTicks
    ? correction(1, counting[expected.first])
    : correction(2, counting[expected.second]);
}
