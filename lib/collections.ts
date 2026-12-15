import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import { pitchName } from './notation';
import type { ListenStep } from './lesson-listening';

export const periods = [12, 6, 8] as const;
export type Period = (typeof periods)[number];
type Pattern = {
  name: LocalText;
  gaps: readonly number[];
  period: Period;
  leap: number;
};
export const models: readonly Pattern[] = [
  {
    name: t('Major pentatonic', 'Мажорная пентатоника', 'Durpentatonik'),
    period: 12,
    gaps: [2, 2, 3, 2, 3],
    leap: 3,
  },
  {
    name: t('Minor pentatonic', 'Минорная пентатоника', 'Mollpentatonik'),
    period: 12,
    gaps: [3, 2, 2, 3, 2],
    leap: 3,
  },
  {
    name: t('Whole tone', 'Целотонная гамма', 'Ganztonleiter'),
    period: 12,
    gaps: [2, 2, 2, 2, 2, 2],
    leap: 2,
  },
  {
    name: t('Chromatic', 'Хроматическая гамма', 'Chromatische Tonleiter'),
    period: 12,
    gaps: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    leap: 1,
  },
  {
    name: t(
      'Octatonic · half–whole',
      'Уменьшённая · полутон–тон',
      'Oktatonik · Halbton–Ganzton',
    ),
    period: 12,
    gaps: [1, 2, 1, 2, 1, 2, 1, 2],
    leap: 1,
  },
  {
    name: t(
      'Octatonic · whole–half',
      'Уменьшённая · тон–полутон',
      'Oktatonik · Ganzton–Halbton',
    ),
    period: 12,
    gaps: [2, 1, 2, 1, 2, 1, 2, 1],
    leap: 1,
  },
  {
    name: t('Hexatonic · 1–3', 'Шестизвучие · 1–3', 'Hexatonik · 1–3'),
    period: 12,
    gaps: [1, 3, 1, 3, 1, 3],
    leap: 3,
  },
  {
    name: t('Short cycle · 1–2', 'Короткий цикл · 1–2', 'Kurzer Zyklus · 1–2'),
    period: 6,
    gaps: [1, 2, 1, 2],
    leap: 2,
  },
  {
    name: t('Short cycle · 1–3', 'Короткий цикл · 1–3', 'Kurzer Zyklus · 1–3'),
    period: 8,
    gaps: [1, 3, 1, 3],
    leap: 3,
  },
];

export function positions(gaps: readonly number[], period: Period) {
  if (!periods.includes(period) || gaps.length > period)
    throw new RangeError('Unsupported cycle');
  let next = 0;
  const offsets = gaps.map((gap) => {
    if (!Number.isInteger(gap) || gap < 1)
      throw new RangeError('Use positive semitone steps');
    next += gap;
    return next - gap;
  });
  if (next !== period) throw new RangeError('Steps must close the cycle');
  return offsets;
}

export const range = (count: number) =>
  Array.from({ length: count }, (_, i) => i);
export const tonics = range(12).map((i) => 60 + i);
function checkSet(offsets: readonly number[], period: Period) {
  if (
    !periods.includes(period) ||
    !offsets.length ||
    offsets.length > period ||
    new Set(offsets).size !== offsets.length ||
    offsets.some((n) => !validPosition(n, period))
  )
    throw new RangeError('Use unique positions in one cycle');
}
const validPosition = (n: number, p: Period) =>
  Number.isInteger(n) && n >= 0 && n < p;
const ascending = (a: number, b: number) => a - b;
function mapPosition(
  n: number,
  period: Period,
  index: number,
  mirror: boolean,
) {
  return (index + (mirror ? -n : n) + period) % period;
}
export function analyse(
  offsets: readonly number[],
  period: Period,
  amount: number,
  mirror: boolean,
) {
  checkSet(offsets, period);
  if (!validPosition(amount, period))
    throw new RangeError('Transformation index outside this circle');
  const ordered = [...offsets].sort(ascending);
  const closing = ordered[0] + period;
  const gaps = ordered.map((n, i) => (ordered[i + 1] ?? closing) - n);
  function transform(k: number, invert: boolean) {
    return ordered
      .map((n) => mapPosition(n, period, k, invert))
      .sort(ascending);
  }
  function invariant(shift: number, invert: boolean) {
    return transform(shift, invert).every((n, i) => n === ordered[i]);
  }
  const all = range(period);
  const shifts = all.slice(1).filter((n) => invariant(n, false));
  const reflections = all.filter((n) => invariant(n, true));
  const changed = transform(amount, mirror);
  const removed = ordered.filter((n) => !changed.includes(n));
  const added = changed.filter((n) => !ordered.includes(n));
  const mapping = all.map((n) => mapPosition(n, period, amount, mirror));
  return {
    ordered,
    closing,
    gaps,
    shifts,
    reflections,
    changed,
    removed,
    added,
    mapping,
    distinct: period / (shifts.length + 1),
  };
}

// The labels identify keys in this grid. They are intentionally stable under
// changes of tonic, even when a score would use another enharmonic spelling.
const letters = [0, 0, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6];
const signs = [0, 1, 0, -1, 0, 0, 1, 0, -1, 0, -1, 0];
export function collectionPitch(midi: number): LocalText {
  if (!Number.isInteger(midi) || midi < 60 || midi > 94)
    throw new RangeError('Pitch outside this keyboard');
  const slot = midi % 12;
  const octave = Math.floor(midi / 12) - 1;
  const note = { midi, octave, letter: letters[slot], accidental: signs[slot] };
  return t(
    pitchName(note, 'en') + octave,
    '[[' +
      pitchName(note, 'ru') +
      ']] ' +
      ['первой', 'второй', 'третьей'][octave - 4] +
      ' октавы',
    pitchName(note, 'de').toLowerCase() + ['′', '″', '‴'][octave - 4],
  );
}
export function keyboard(tonic: number, offsets: readonly number[]): LocalText {
  const notes = offsets.map((n) => collectionPitch(tonic + n));
  return t(
    notes.map((v) => v.en).join(' · '),
    notes.map((v) => v.ruMarkup).join(' · '),
    notes.map((v) => v.de).join(' · '),
  );
}

export function collectionStep(
  label: LocalText,
  tonic: number,
  offsets: readonly number[],
): ListenStep {
  if (
    !tonics.includes(tonic) ||
    offsets.length === 0 ||
    offsets.length > 13 ||
    offsets.some((n) => !Number.isInteger(n) || n < 0 || n > 23)
  )
    throw new RangeError('Expected a bounded collection or phrase');
  return {
    label,
    midis: offsets.map((n) => tonic + n),
    wave: 'sine',
    pulses: offsets.map(() => 1),
  };
}
export const collectionsListening: readonly ListenStep[] = [0, 2, 3, 4].map(
  (i) => {
    const { name, gaps, period } = models[i];
    return collectionStep(name, 60, [...positions(gaps, period), period]);
  },
);

export function compareModel(
  model: Pattern,
  offsets: readonly number[],
): LocalText {
  const { ordered, gaps } = analyse(offsets, model.period, 0, false);
  if (ordered[0] !== 0) throw new RangeError('Start from zero');
  positions(model.gaps, model.period);
  const i = gaps.findIndex((g, k) => g !== model.gaps[k]);
  if (i === -1)
    return t(
      'Every step matches, including the return. Now test a shift and compose.',
      'Все шаги совпадают, включая замыкающий. Проверьте сдвиг и сочините фразу.',
      'Alle Schritte stimmen, auch der letzte. Prüfe eine Verschiebung und komponiere.',
    );
  const at = ordered[i],
    actual = gaps[i],
    want = model.gaps[i];
  const change = actual > want ? at + want : ordered[i + 1];
  return t(
    `After ${at} your gap is ${actual}. Aim for ${want}. ${actual > want ? 'Add' : 'Remove'} position ${change} and check the next gap.`,
    `После ${at} у вас шаг ${actual}. Нужен шаг ${want}. ${actual > want ? 'Добавьте' : 'Уберите'} позицию ${change} и проверьте следующий шаг.`,
    `Nach ${at} ist dein Abstand ${actual}. Gesucht ist ${want}. ${actual > want ? 'Ergänze' : 'Entferne'} Position ${change} und prüfe den nächsten Schritt.`,
  );
}

export function assessPhrase(
  model: Pattern,
  offsets: readonly number[],
  phrase: readonly number[],
): LocalText {
  checkSet(offsets, model.period);
  if (
    phrase.length !== 5 ||
    phrase.some((n) => !validPosition(n, model.period))
  )
    throw new RangeError('Choose five notes within the cycle');
  const outside = phrase.findIndex((n) => !offsets.includes(n));
  if (outside !== -1)
    return t(
      `Note ${outside + 1} uses position ${phrase[outside]}, outside your set. Choose a marked position or edit the set.`,
      `Звук ${outside + 1} на позиции ${phrase[outside]} вне вашего набора. Выберите отмеченную позицию или исправьте набор.`,
      `Ton ${outside + 1} liegt mit Position ${phrase[outside]} außerhalb deiner Auswahl. Nimm eine markierte Position oder ändere die Auswahl.`,
    );
  if (phrase[4] !== 0)
    return t(
      'Return to position 0 on the fifth attack to emphasise your chosen centre.',
      'На пятом звуке вернитесь к позиции 0, чтобы выделить выбранный центр.',
      'Kehre beim fünften Ton auf Position 0 zurück, um die gewählte Mitte zu betonen.',
    );
  if (new Set(phrase).size < 3)
    return t(
      'Use at least three different positions. Try changing a middle note.',
      'Нужно хотя бы три разные позиции. Попробуйте заменить один из средних звуков.',
      'Nutze mindestens drei verschiedene Positionen. Ändere einen der mittleren Töne.',
    );
  const step = phrase
    .slice(1)
    .findIndex((n, i) => Math.abs(n - phrase[i]) === model.leap);
  if (step === -1)
    return t(
      `Include a move of ${model.leap} semitone${model.leap === 1 ? '' : 's'} up or down between neighbouring attacks.`,
      `Добавьте между соседними звуками ход вверх или вниз. Его величина в полутонах — ${model.leap}.`,
      `Gehe zwischen zwei aufeinanderfolgenden Tönen ${model.leap} Halbtonschritt${model.leap === 1 ? '' : 'e'} aufwärts oder abwärts.`,
    );
  if (
    offsets.length !== model.gaps.length ||
    !positions(model.gaps, model.period).every((n) => offsets.includes(n))
  )
    return compareModel(model, offsets);
  return t(
    `Your phrase fits. Notes ${step + 1} and ${step + 2} make the requested move. Explain the effect of ending on 0, then change the rhythm by hand.`,
    `Фраза подходит. Звуки ${step + 1} и ${step + 2} дают нужный ход. Объясните роль окончания на 0 и измените ритм, отстучав его рукой.`,
    `Deine Phrase passt. Töne ${step + 1} und ${step + 2} bilden den gesuchten Schritt. Erkläre die Wirkung des Schlusses auf 0 und klopfe einen neuen Rhythmus.`,
  );
}
function question(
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

function rows(pattern: Pattern, index: number) {
  const { gaps, period, name } = pattern;
  const offsets = positions(gaps, period);
  const values = offsets.join(' · ');
  const steps = gaps.join('–');
  const missing = offsets.slice(0, -1).join(' · ');
  const complete = t(
    `The gaps ${steps} sum to ${period}. Stop before counting the return twice.`,
    `Сумма шагов ${steps} равна ${period}. Возврат в начало повторно не засчитывайте.`,
    `Die Schritte ${steps} ergeben ${period}. Zähle die Rückkehr zum Anfang nicht doppelt.`,
  );
  const label = (s: string) =>
    t('Positions ' + s, 'Позиции ' + s, 'Positionen ' + s);
  const choices: [LocalText, LocalText][] = [
    [
      label(missing),
      t(
        'The last position before the return is missing. ' + complete.en,
        'Пропущена последняя позиция перед возвратом. ' + complete.ru,
        'Die letzte Position vor der Rückkehr fehlt. ' + complete.de,
      ),
    ],
    [
      label(values + ' · ' + period),
      t(
        'The final number repeats position 0. ' + complete.en,
        'Последнее число повторяет позицию 0. ' + complete.ru,
        'Die letzte Zahl wiederholt Position 0. ' + complete.de,
      ),
    ],
  ];
  const answer = (index + 1) % 3;
  choices.splice(answer, 0, [label(values), complete]);
  return question(
    t(
      `${name.en}. Add the steps ${steps} from zero. Which list counts every position once?`,
      `${name.ru}. Сложите шаги ${steps} от нуля. В каком списке каждая позиция учтена один раз?`,
      `${name.de}. Addiere die Schritte ${steps} ab null. Welche Liste zählt jede Position genau einmal?`,
    ),
    [
      t(
        'Mark 0 first. Keep a running sum of the steps.',
        'Сначала отметьте 0. Каждый следующий шаг прибавляйте к предыдущей сумме.',
        'Markiere zuerst 0. Addiere jeden Schritt zur bisherigen Summe.',
      ),
      complete,
    ],
    choices,
    answer,
  );
}

function shiftTask(pattern: Pattern, index: number) {
  const { period, name, gaps } = pattern;
  const degrees = positions(gaps, period);
  const { shifts } = analyse(degrees, period, 0, false);
  const first = shifts[0] ?? period;
  const options = [1, 2, 3, 4, period].filter((n) => n !== first).slice(0, 2);
  const compare = t(
    `Start with ${degrees.join(' · ')}. Add the same number to each position and wrap at ${period}.`,
    `Начните с ${degrees.join(' · ')}. Добавьте одно число ко всем позициям. На ${period} вернитесь к нулю.`,
    `Beginne mit ${degrees.join(' · ')}. Addiere überall dieselbe Zahl und springe bei ${period} zurück auf null.`,
  );
  const answer = (index + 2) % 3;
  options.splice(answer, 0, first);
  return question(
    t(
      `${name.en}, period ${period}. What is the smallest positive shift in semitones that restores the complete set? Include a full turn if necessary.`,
      `${name.ru}, период ${period}. Какой наименьший положительный сдвиг в полутонах вернёт весь набор? Учитывайте и полный оборот.`,
      `${name.de}, Periode ${period}. Welche kleinste positive Verschiebung in Halbtönen ergibt dieselbe Menge? Auch ein voller Umlauf zählt.`,
    ),
    [
      compare,
      t(
        'Compare all positions, ignoring order. A match for one note is insufficient.',
        'Сравните все позиции без учёта порядка. Совпадения одной ноты мало.',
        'Vergleiche alle Positionen ohne Rücksicht auf die Reihenfolge. Eine einzelne Übereinstimmung reicht nicht.',
      ),
    ],
    options.map((k) => {
      const { added } = analyse(degrees, period, k % period, false);
      const feedback =
        k === first
          ? t(
              `Yes. The positions first coincide after ${k}. The step pattern is ${gaps.join('–')}.`,
              `Верно. Первое совпадение после сдвига на ${k}. Шаги идут так — ${gaps.join('–')}.`,
              `Ja. Nach ${k} stimmen alle Positionen erstmals überein. Das Schrittmuster ist ${gaps.join('–')}.`,
            )
          : added.length
            ? t(
                `The shift adds position ${added[0]}, absent from the original.`,
                `Сдвиг даёт позицию ${added[0]}, которой в исходном наборе нет.`,
                `Die Verschiebung führt zur neuen Position ${added[0]}.`,
              )
            : t(
                `This works, but ${first} already gives the same set.`,
                `Сдвиг подходит, но уже при ${first} набор совпадает.`,
                `Das geht, aber schon ${first} ergibt dieselbe Menge.`,
              );
      return [t('Shift ' + k, 'Сдвиг ' + k, 'Verschiebung ' + k), feedback];
    }),
    answer,
  );
}

const transfer = [
  question(
    t(
      'A melody uses only C, D, E, G and A. Which conclusion is justified?',
      'Мелодия использует только [[до]], [[ре]], [[ми]], [[соль]] и [[ля]]. Какой вывод обоснован?',
      'Eine Melodie nutzt nur C, D, E, G und A. Welcher Schluss ist begründet?',
    ),
    [
      t(
        'Separate a list of notes from information about the performance.',
        'Различайте перечень звуков и сведения об исполнении.',
        'Trenne Tonvorrat und Angaben zur Aufführung.',
      ),
      t(
        'Look for half steps and check what you know about the accompaniment.',
        'Проверьте наличие полутонов и вспомните, что известно о сопровождении.',
        'Suche nach Halbtonschritten und prüfe dein Wissen zur Begleitung.',
      ),
    ],
    [
      [
        t(
          'Every chord must use only these five notes.',
          'Все аккорды должны состоять из этих пяти звуков.',
          'Jeder Akkord darf nur diese fünf Töne enthalten.',
        ),
        t(
          'The accompaniment can add other pitches. Check its notes independently.',
          'Сопровождение может добавить другие звуки. Его нужно проверить отдельно.',
          'Die Begleitung kann weitere Töne enthalten. Prüfe sie getrennt.',
        ),
      ],
      [
        t(
          'The melody fits our pentatonic model without semitones.',
          'Мелодия подходит к нашей бесполутоновой пентатонике.',
          'Die Melodie passt zu unserer halbtonlosen Pentatonik.',
        ),
        t(
          'The steps are 2–2–3–2–3. The list alone leaves the musical setting open.',
          'Шаги 2–2–3–2–3. Одного списка мало для определения музыкального контекста.',
          'Die Schritte sind 2–2–3–2–3. Die Liste allein lässt den musikalischen Kontext offen.',
        ),
      ],
      [
        t(
          'The list identifies a single national tradition.',
          'Список указывает на одну конкретную национальную традицию.',
          'Die Liste bestimmt genau eine nationale Tradition.',
        ),
        t(
          'Five pitches appear in many settings. Seek a source, performers and context.',
          'Пять звуков встречаются в разных практиках. Уточните источник, исполнителей и контекст.',
          'Fünf Töne kommen in verschiedenen Zusammenhängen vor. Prüfe Quelle, Mitwirkende und Kontext.',
        ),
      ],
    ],
    1,
  ),
  question(
    t(
      'Which five-note phrase stays in our C major pentatonic, uses a three-semitone move and ends on C?',
      'Какая фраза из пяти звуков остаётся в нашей мажорной пентатонике от [[до]], содержит ход на три полутона и заканчивается на [[до]]?',
      'Welche fünftönige Phrase bleibt in unserer C-Durpentatonik, enthält einen Schritt von drei Halbtönen und endet auf C?',
    ),
    [
      t(
        'Check the last note first.',
        'Сначала проверьте последний звук.',
        'Prüfe zuerst den Schlusston.',
      ),
      t(
        'Allowed positions are 0, 2, 4, 7 and 9.',
        'Разрешены позиции 0, 2, 4, 7 и 9.',
        'Erlaubt sind 0, 2, 4, 7 und 9.',
      ),
    ],
    [
      [
        keyboard(60, [0, 4, 7, 9, 7]),
        t(
          'The notes fit but the last note is G.',
          'Звуки подходят, но в конце стоит [[соль]].',
          'Die Töne passen, aber am Schluss steht G.',
        ),
      ],
      [
        keyboard(60, [0, 2, 5, 2, 0]),
        t(
          'The third attack is F, outside this set.',
          'Третья нота [[фа]] отсутствует в этом наборе.',
          'Der dritte Ton F liegt außerhalb dieser Auswahl.',
        ),
      ],
      [
        keyboard(60, [0, 4, 7, 2, 0]),
        t(
          'E to G rises three semitones and C returns at the end.',
          'От [[ми]] до [[соль]] три полутона, в конце возвращается [[до]].',
          'Von E nach G sind es drei Halbtöne. C kehrt am Ende zurück.',
        ),
      ],
    ],
    2,
  ),
  question(
    t(
      'Reflect position 9 using 4 minus the position on a twelve-place circle. Where does it land?',
      'Отразите позицию 9 на круге из двенадцати позиций по правилу 4 минус позиция. Куда она перейдёт?',
      'Spiegle Position 9 auf einem Zwölferkreis mit der Regel 4 minus Position. Wo landet sie?',
    ),
    [
      t(
        'Compute 4 minus 9 first.',
        'Сначала вычислите 4 минус 9.',
        'Berechne zuerst 4 minus 9.',
      ),
      t(
        'Add 12 to a negative result to return to the circle.',
        'Прибавьте 12 к отрицательному результату для возврата на круг.',
        'Addiere bei negativem Ergebnis 12, um in den Kreis zurückzukehren.',
      ),
    ],
    [
      [
        t('Position 7', 'Позиция 7', 'Bei 7'),
        t(
          '4 minus 9 gives −5. Adding 12 gives 7.',
          'Из 4 вычитаем 9 и получаем −5. Прибавляем 12 и получаем 7.',
          '4 minus 9 ergibt −5. Plus 12 ergibt 7.',
        ),
      ],
      [
        t('Position 1', 'Позиция 1', 'Bei 1'),
        t(
          'This adds 4 to 9, which is a shift.',
          'Так получится, если к 9 прибавить 4. Это сдвиг.',
          'So addierst du 4 zu 9 und erhältst eine Verschiebung.',
        ),
      ],
      [
        t('Position 5', 'Позиция 5', 'Bei 5'),
        t(
          'Taking the absolute difference loses the direction around the circle.',
          'Модуль разности теряет направление на круге.',
          'Der Betrag der Differenz verliert die Richtung im Kreis.',
        ),
      ],
    ],
    0,
  ),
];

export function collectionsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative question index');
  const i = index % 21;
  if (i % 7 === 6) return transfer[Math.floor(i / 7)];
  const slot = Math.floor(i / 7) * 3 + Math.floor((i % 7) / 2);
  return (i % 7) % 2 === 0
    ? rows(models[slot], slot)
    : shiftTask(models[slot], slot);
}
