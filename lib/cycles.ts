import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
type Layer = { label: LocalText; marks: readonly number[]; hz: number };
export type Cycle = {
  label: LocalText;
  size: number;
  task: LocalText;
  clue: LocalText;
  layers: readonly Layer[];
};
const plain = (text: string) => t(text, text, text);
const group = t('Group starts', 'Начала групп', 'Gruppenanfänge');
const upper = t('Higher clicks', 'Верхние щелчки', 'Höhere Klicks');
const lower = t('Lower clicks', 'Нижние щелчки', 'Tiefere Klicks');

export function groupStarts(groups: readonly number[]) {
  if (
    groups.length !== 3 ||
    !groups.every((n) => n === 2 || n === 3) ||
    groups.reduce((s, n) => s + n, 0) !== 7
  )
    throw new RangeError('Expected a grouping of seven into twos and a three');
  return [1, 1 + groups[0], 1 + groups[0] + groups[1]];
}
function additive(groups: number[]): Cycle {
  return {
    label: plain(groups.join(' + ')),
    size: 7,
    task: t(
      'Count seven equal eighths in 7/8. Mark the first pulse of each group.',
      'Считайте семь ровных восьмых в 7/8. Выделите первый пульс каждой группы.',
      'Zähle sieben gleichmäßige Achtel im 7/8-Takt. Markiere den ersten Puls jeder Gruppe.',
    ),
    clue: t(
      'Begin at 1. Add each group length to reach the next start. Count the last group all the way back to 1.',
      'Начните с 1. Прибавляйте длину группы до следующего начала. Последнюю группу досчитайте до возврата на 1.',
      'Beginne bei 1. Addiere die Gruppenlänge bis zum nächsten Anfang. Zähle die letzte Gruppe bis zur nächsten 1 durch.',
    ),
    layers: [{ label: group, marks: groupStarts(groups), hz: 410 }],
  };
}

function polyrhythm(a: number, b: number): Cycle {
  const size = a * b;
  const parts = (n: number) =>
    Array.from({ length: n }, (_, i) => 1 + i * (size / n));
  return {
    label: plain(a + ' : ' + b),
    size,
    task: t(
      'Play ' +
        a +
        ' higher and ' +
        b +
        ' lower clicks in the same time. Start both at 1.',
      'Уложите ' +
        a +
        ' верхних и ' +
        b +
        ' нижних щелчка в одно время. Начните вместе на 1.',
      'Spiele ' +
        a +
        ' höhere und ' +
        b +
        ' tiefere Klicks in derselben Zeit. Beginne gemeinsam auf 1.',
    ),
    clue: t(
      'Divide ' +
        size +
        ' by the number of attacks in your layer. Move by that many slots each time.',
      'Разделите ' +
        size +
        ' на число атак своего слоя. Шагайте на такое число позиций.',
      'Teile ' +
        size +
        ' durch die Anzahl deiner Einsätze. Gehe jeweils so viele Felder weiter.',
    ),
    layers: [
      { label: upper, marks: parts(a), hz: 650 },
      { label: lower, marks: parts(b), hz: 240 },
    ],
  };
}
export const cycles: readonly Cycle[] = [
  additive([2, 2, 3]),
  additive([3, 2, 2]),
  additive([2, 3, 2]),
  polyrhythm(3, 2),
  polyrhythm(4, 3),
  {
    label: t(
      'Tīntāl · Hindustani music',
      'Тинтал · традиция хиндустани',
      'Tīntāl · hindustanische Musik',
    ),
    size: 16,
    task: t(
      'Count four groups of four mātrās. Mark the gesture at the start of each group. Here the low cue stands for a hand wave.',
      'Считайте четыре группы по четыре матры. Отметьте жест в начале каждой группы. Низкий сигнал здесь обозначает взмах рукой.',
      'Zähle vier Gruppen mit je vier Mātrās. Markiere die Geste am Anfang jeder Gruppe. Das tiefe Signal steht hier für die Handbewegung ohne Klatschen.',
    ),
    clue: t(
      'Clap at sam, clap, wave at khālī, clap. The wave does not silence the music.',
      'Хлопок на сам, хлопок, взмах на кхали, хлопок. При взмахе музыка может продолжаться.',
      'Klatsche auf Sam, klatsche, winke bei Khālī, klatsche. Beim Winken kann die Musik weiterklingen.',
    ),
    layers: [
      { label: t('Clap', 'Хлопок', 'Klatschen'), marks: [1, 5, 13], hz: 530 },
      { label: t('Wave', 'Взмах', 'Winken'), marks: [9], hz: 235 },
    ],
  },
  {
    label: t(
      'Maqsum · Arabic iqa‘',
      'Максум · арабский ика',
      'Maqsum · arabischer Iqa‘',
    ),
    size: 8,
    task: t(
      'One 4/4 prototype. Use eight eighths. Mark low dum and short high tak separately. A gap in the pattern can be ornamented in performance.',
      'Схема в размере 4/4. На восьми восьмых разметьте отдельно низкий дум и короткий высокий так. В исполнении промежутки могут заполняться украшениями.',
      'Ein Modell in 4/4. Markiere auf acht Achteln tiefes Dum und kurzes hohes Tak getrennt. Lücken können beim Spielen ausgestaltet werden.',
    ),
    clue: t(
      'Count 1 and 2 and 3 and 4 and. Say dum tak · tak dum · tak ·. The dots leave room in the basic pattern.',
      'Считайте «раз и два и три и четыре и». Произнесите «дум так · так дум · так ·». Точка оставляет место в основной схеме.',
      'Zähle 1 und 2 und 3 und 4 und. Sprich Dum Tak · Tak Dum · Tak ·. Die Punkte lassen im Grundmuster Platz.',
    ),
    layers: [
      { label: t('Dum', 'Дум', 'Dum'), marks: [1, 5], hz: 185 },
      { label: t('Tak', 'Так', 'Tak'), marks: [2, 4, 7], hz: 760 },
    ],
  },
  {
    label: t(
      'Udan Mas · Javanese gamelan',
      'Udan Mas · яванский гамелан',
      'Udan Mas · javanisches Gamelan',
    ),
    size: 16,
    task: t(
      'One Bubaran cycle in the Paku Alaman court example from Yogyakarta. Follow the gong parts to the last count. Count 2 has no kempul here.',
      'Один цикл в форме бубаран из примера музыкантов дворца Паку Аламан в Джокьякарте. Проследите за партиями гонгов до последнего счёта. На 2 здесь нет кемпула.',
      'Ein Bubaran-Zyklus im Beispiel der Hofmusiker von Paku Alaman in Yogyakarta. Verfolge die Gongstimmen bis zur letzten Zählzeit. Auf 2 fehlt hier der Kempul.',
    ),
    clue: t(
      'Kenong on every fourth count, kempul two counts before each of the last three kenong strokes, kethuk on odd counts. The gong joins the final kenong.',
      'Кенонг на каждом четвёртом счёте, кемпул за два счёта до каждого из последних трёх ударов кенонга, кетук на нечётных. Гонг совпадает с последним кенонгом.',
      'Kenong auf jeder vierten Zählzeit, Kempul zwei vor jedem der letzten drei Kenong-Schläge, Kethuk auf ungeraden Zahlen. Der Gong fällt mit dem letzten Kenong zusammen.',
    ),
    layers: [
      { label: plain('Kenong'), marks: [4, 8, 12, 16], hz: 410 },
      { label: plain('Kempul'), marks: [6, 10, 14], hz: 310 },
      { label: plain('Kethuk'), marks: [1, 3, 5, 7, 9, 11, 13, 15], hz: 630 },
      { label: t('Gong', 'Гонг', 'Gong'), marks: [16], hz: 145 },
    ],
  },
];

export type CycleMode = 'model' | 'mine' | 'hold' | 'solo';
export const cycleModeLabels = {
  model: t(
    'Both rounds with all parts',
    'Оба круга со всеми партиями',
    'Beide Runden mit allen Stimmen',
  ),
  mine: t('Hear my version', 'Мой вариант', 'Meine Version'),
  hold: t('Hold one layer', 'Удержать слой', 'Eine Stimme halten'),
  solo: t(
    'My layer alone · model',
    'Мой слой отдельно · образец',
    'Meine Stimme allein · Vorbild',
  ),
};
export const slotMs = 300;
export const slotSamples = 3600;
function target(cycle: Cycle, part: number, marks: readonly number[]) {
  if (
    !Number.isInteger(part) ||
    !cycle.layers[part] ||
    marks.length > cycle.size ||
    new Set(marks).size !== marks.length ||
    marks.some((n) => !Number.isInteger(n) || n < 1 || n > cycle.size)
  )
    throw new RangeError('Invalid layer or cycle positions');
  return cycle.layers[part];
}

export function checkLayer(
  cycle: Cycle,
  part: number,
  marks: readonly number[],
) {
  const expected = target(cycle, part, marks).marks;
  for (let n = 1; n <= cycle.size; n++) {
    const needed = expected.includes(n);
    if (needed === marks.includes(n)) continue;
    const heading = t(
      'Slot ' + n + '. ',
      'Позиция ' + n + '. ',
      'Feld ' + n + '. ',
    );
    const issue = needed
      ? t(
          'Missing mark. Count the gap from the previous landmark.',
          'Пропущена отметка. Отсчитайте расстояние от предыдущего ориентира.',
          'Markierung fehlt. Zähle vom letzten Orientierungspunkt aus.',
        )
      : t(
          'Extra mark. Keep counting here without adding a cue to this layer.',
          'Лишняя отметка. Продолжайте счёт без добавления сигнала в этот слой.',
          'Überzählige Markierung. Zähle in dieser Stimme ohne neues Signal weiter.',
        );
    return {
      correct: false,
      slot: n,
      feedback: t(
        heading.en + issue.en,
        heading.ru + issue.ru,
        heading.de + issue.de,
      ),
    };
  }
  return {
    correct: true,
    slot: null,
    feedback: t(
      'All positions match. Keep the same layer through the return, then change roles.',
      'Все позиции совпали. Удержите слой при возврате к началу, затем поменяйтесь ролями.',
      'Alle Positionen stimmen. Halte die Stimme über den Neubeginn hinweg und tausche dann die Rollen.',
    ),
  };
}

// A quiet, neutral time ruler accompanies both passes. These are cue tones,
// never imitations of a tabla stroke, darbuka, or any particular gong tuning.
export function cycleStep(
  cycle: Cycle,
  part: number,
  marks: readonly number[],
  mode: CycleMode,
): ListenStep {
  if (!cycles.includes(cycle)) throw new RangeError('Expected a known cycle');
  target(cycle, part, marks);
  const answer = [...marks];
  return {
    label: cycleModeLabels[mode],
    synth: () => {
      const sampleRate = 12000;
      const pcm = new Float32Array(2 * cycle.size * slotSamples);
      function hit(offset: number, hz: number, level: number) {
        const size = hz < 300 ? 2304 : hz < 600 ? 1464 : 816;
        for (let i = 0; i < size; i++) {
          const attack = Math.min(1, i / 60);
          const envelope =
            Math.sin((attack * Math.PI) / 2) ** 2 *
            Math.cos(((i / (size - 1)) * Math.PI) / 2) ** 2;
          pcm[offset + i] +=
            level * envelope * Math.sin((2 * Math.PI * hz * i) / sampleRate);
        }
      }
      for (let slot = 0; slot < cycle.size * 2; slot++) {
        const offset = slot * slotSamples;
        const count = (slot % cycle.size) + 1;
        hit(offset, 1030, 0.043);
        cycle.layers.forEach((layer, i) => {
          if (i !== part && mode === 'solo') return;
          if (i === part && mode === 'hold' && slot >= cycle.size) return;
          const notes = i === part && mode === 'mine' ? answer : layer.marks;
          if (notes.includes(count)) hit(offset, layer.hz, 0.145);
        });
      }
      return { pcm, sampleRate, cycle: true };
    },
  };
}
export const cyclesListening: readonly ListenStep[] = [0, 1, 3, 4].map((i) => ({
  ...cycleStep(cycles[i], 0, [], 'model'),
  label: cycles[i].label,
}));

function task(
  prompt: LocalText,
  clue: LocalText,
  rule: LocalText,
  right: LocalText,
  wrong: LocalText,
  why: LocalText,
): StudyQuestion {
  return {
    prompt,
    hints: [clue, rule],
    options: [
      { label: right, feedback: rule },
      { label: wrong, feedback: why },
    ],
    answer: 0,
  };
}
export function cyclesQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const pass = Math.floor(index / 10);
  const additiveCycle = cycles[pass % 3];
  const row = pass % 2;
  switch (index % 10) {
    case 0:
      return task(
        t(
          'Where do the groups begin in ' +
            additiveCycle.label.en +
            '? Count from 1.',
          'Где начинаются группы ' + additiveCycle.label.ru + '? Считайте с 1.',
          'Wo beginnen die Gruppen in ' +
            additiveCycle.label.de +
            '? Zähle ab 1.',
        ),
        t('Mark 1 first.', 'Сначала отметьте 1.', 'Markiere zuerst die 1.'),
        additiveCycle.clue,
        plain(additiveCycle.layers[0].marks.join(' · ')),
        plain(cycles[(pass + 1) % 3].layers[0].marks.join(' · ')),
        t(
          'These starts move the long group to a different place.',
          'У этих начал длинная группа в другом месте.',
          'Diese Anfänge verschieben die lange Gruppe.',
        ),
      );
    case 1:
    case 2: {
      const cycle = cycles[index % 10 === 1 ? 3 : 4];
      const part = cycle.layers[row];
      const n = part.marks.length;
      return task(
        t(
          cycle.label.en +
            '. Where do ' +
            n +
            ' even attacks fall across ' +
            cycle.size +
            ' slots starting at 1?',
          cycle.label.ru +
            '. Где поставить ' +
            n +
            ' равномерные атаки на ' +
            cycle.size +
            ' позициях с началом на 1?',
          cycle.label.de +
            '. Wo liegen ' +
            n +
            ' gleichmäßige Einsätze auf ' +
            cycle.size +
            ' Feldern ab 1?',
        ),
        cycle.clue,
        t(
          'Advance by ' +
            cycle.size / n +
            ' slots including the gap back to 1.',
          'Продвигайтесь на ' +
            cycle.size / n +
            ' позиции, включая возврат к 1.',
          'Gehe jeweils ' +
            cycle.size / n +
            ' Felder weiter, auch zurück zur 1.',
        ),
        plain(part.marks.join(' · ')),
        plain(cycle.layers[1 - row].marks.join(' · ')),
        t(
          'That is the other layer. Count your own attacks before choosing the step.',
          'Это второй слой. Сосчитайте свои атаки перед выбором шага.',
          'Das ist die andere Stimme. Zähle deine eigenen Einsätze vor der Wahl der Schrittweite.',
        ),
      );
    }
    case 3:
      return task(
        t(
          'In 4 : 3 starting together, which slots coincide before a new 12-slot round?',
          'В 4 : 3 при совместном начале где совпадения до нового круга из 12 позиций?',
          'Wo treffen sich bei gemeinsam beginnendem 4 : 3 beide Stimmen vor der nächsten Runde von zwölf Feldern?',
        ),
        t(
          'Write the multiples of 3 and 4 as offsets from 1.',
          'От единицы откладывайте шаги по 3 и 4.',
          'Trage ab 1 Schritte von 3 und 4 ein.',
        ),
        t(
          'The first common positive offset is 12. It starts the next round.',
          'Первый общий положительный сдвиг равен 12. Он начинает следующий круг.',
          'Der erste gemeinsame positive Abstand ist 12. Er eröffnet die nächste Runde.',
        ),
        plain('1'),
        plain('1 · 7'),
        t(
          'The four-part layer strikes at 7, but the other has attacks at 5 and 9.',
          'На 7 есть удар слоя из четырёх, у второго атаки на 5 и 9.',
          'Auf 7 setzt die Vierergruppe ein. Die andere hat Einsätze auf 5 und 9.',
        ),
      );
    case 4:
      return task(
        t(
          'What follows the second group of four in the tīntāl gesture sequence?',
          'Что следует за второй четвёркой в жестовой схеме тинтала?',
          'Was folgt im Gestenmuster des Tīntāl auf die zweite Vierergruppe?',
        ),
        t(
          'Start the third group on 9.',
          'Третья группа начинается на 9.',
          'Die dritte Gruppe beginnt auf 9.',
        ),
        cycles[5].clue,
        cycles[5].layers[1].label,
        cycles[5].layers[0].label,
        t(
          'The next clap is on 13. At 9 show khālī.',
          'Следующий хлопок на 13. На 9 покажите кхали.',
          'Erst auf 13 wird wieder geklatscht. Auf 9 zeige Khālī.',
        ),
      );
    case 5:
      return task(
        t(
          'Which eighth slots carry tak in this Maqsum prototype?',
          'На каких восьмых звучит так в данной схеме максума?',
          'Auf welchen Achteln steht Tak in diesem Maqsum-Modell?',
        ),
        t(
          'Count eight positions, including spaces.',
          'Сосчитайте восемь позиций вместе с промежутками.',
          'Zähle acht Felder einschließlich der Lücken.',
        ),
        cycles[6].clue,
        plain('2 · 4 · 7'),
        plain('1 · 5'),
        t(
          'These are the two low dum strokes.',
          'Это два низких удара дум.',
          'Hier stehen die beiden tiefen Dum-Schläge.',
        ),
      );
    case 6:
      return task(
        t(
          'Which part joins the kenong on count 16 in this Udan Mas example?',
          'Что звучит вместе с кенонгом на 16 в нашем примере Udan Mas?',
          'Welche Stimme trifft in diesem Udan-Mas-Beispiel auf 16 mit dem Kenong zusammen?',
        ),
        t(
          'Check the end of the gongan.',
          'Проверьте конец цикла гонган.',
          'Prüfe das Ende des Gongan.',
        ),
        cycles[7].clue,
        cycles[7].layers[3].label,
        cycles[7].layers[1].label,
        t(
          'Kempul last sounded on 14.',
          'Последний кемпул пришёлся на 14.',
          'Der letzte Kempul lag auf 14.',
        ),
      );
    case 7:
      return task(
        t(
          'Does the number 7 alone specify the order of unequal groups?',
          'Задаёт ли само число 7 порядок неравных групп?',
          'Legt die Zahl 7 allein die Folge der ungleichen Gruppen fest?',
        ),
        t(
          'Keep the total but move the long group.',
          'Сохраните сумму и переместите длинную группу.',
          'Behalte die Summe und verschiebe die lange Gruppe.',
        ),
        t(
          'Both 2 + 2 + 3 and 3 + 2 + 2 fit. Look for grouping and performance cues.',
          'Подходят и 2 + 2 + 3, и 3 + 2 + 2. Проверьте группировку и исполнение.',
          '2 + 2 + 3 und 3 + 2 + 2 passen beide. Achte auf Gruppierung und Ausführung.',
        ),
        t('No', 'Нет', 'Nein'),
        t('Yes', 'Да', 'Ja'),
        t(
          'Seven counts the units without locating the long beat.',
          'Семь задаёт число единиц без места длинной доли.',
          'Sieben zählt Einheiten ohne die Lage des langen Schlags.',
        ),
      );
    case 8:
      return task(
        t(
          'Does the wave in tīntāl mean all players must stop?',
          'Должны ли все исполнители замолчать на взмахе в тинтале?',
          'Müssen beim Winken im Tīntāl alle verstummen?',
        ),
        t(
          'Distinguish a hand gesture from a rest.',
          'Различайте жест и паузу.',
          'Unterscheide Geste und Pause.',
        ),
        t(
          'Khālī marks a division. The drum pattern can continue.',
          'Кхали отмечает раздел. Барабанный рисунок может продолжаться.',
          'Khālī kennzeichnet einen Abschnitt. Das Trommelmuster kann weitergehen.',
        ),
        t('No', 'Нет', 'Nein'),
        t('Yes', 'Да', 'Ja'),
        t(
          'The gesture alone does not oblige the players to rest.',
          'Один жест не требует паузы ансамбля.',
          'Die Geste allein verlangt keine Pause des Ensembles.',
        ),
      );
    default:
      return task(
        t(
          'Two diagrams each have 16 positions. Do they identify the same practice?',
          'В двух схемах по 16 позиций. Обозначают ли они одну практику?',
          'Zwei Bilder haben je 16 Felder. Bezeichnen sie dieselbe Praxis?',
        ),
        t(
          'Compare the role of the wave and that of the final gong.',
          'Сопоставьте роль взмаха и завершающего гонга.',
          'Vergleiche die Rolle der Handbewegung und des abschließenden Gongs.',
        ),
        t(
          'In one example we track gestures. In the other we track the entry of named instruments.',
          'В одном примере отслеживаем жесты, в другом вступления конкретных инструментов.',
          'In einem Beispiel verfolgen wir Gesten, im anderen Einsätze bestimmter Instrumente.',
        ),
        t(
          'The count alone cannot identify them',
          'Одного числа недостаточно',
          'Die Zahl allein reicht nicht aus',
        ),
        t(
          'Both must be tīntāl',
          'Обе схемы обязательно означают тинтал',
          'Beide müssen Tīntāl sein',
        ),
        t(
          'The Udan Mas diagram also has 16 slots and a different role for the final count.',
          'В схеме Udan Mas тоже 16 позиций, но у последнего счёта другая роль.',
          'Auch Udan Mas hat hier 16 Felder mit einer anderen Funktion der letzten Zählzeit.',
        ),
      );
  }
}
