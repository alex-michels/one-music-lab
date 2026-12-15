import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';

const divisions = [19, 24, 31, 53];
const value = (n: number) => String(Number(n.toFixed(2)));
const decimal = (n: number) => value(n).replace('.', ',');
const hz = (n: number) =>
  t(value(n) + ' Hz', decimal(n) + ' Гц', decimal(n) + ' Hz');
const cents = (n: number) =>
  t(
    value(n) + ' cents',
    decimal(n) + (Number.isInteger(n) ? ' центов' : ' цента'),
    decimal(n) + ' Cent',
  );

/** Unrounded sine frequencies. The common lower tone makes the gaps comparable. */
export const scalaListening: readonly ListenStep[] = divisions.map((n) => {
  const top = 440 * 2 ** (1 / n);
  return {
    label: t(
      n + '-EDO · 440 + ' + value(top) + ' Hz',
      n + '-EDO · 440 + ' + decimal(top) + ' Гц',
      n + '-EDO · 440 + ' + decimal(top) + ' Hz',
    ),
    sineHertz: [440, top],
    level: 0.4,
  };
});

type Option = StudyQuestion['options'][number];
const option = (label: LocalText, feedback: LocalText): Option => ({
  label,
  feedback,
});

function stepSize(n: number): StudyQuestion {
  return {
    prompt: t(
      `How wide is one step in ${n}-EDO? Round to the nearest hundredth of a cent.`,
      `Чему равен один шаг ${n}-EDO? Округлите ответ до сотых долей цента.`,
      `Wie groß ist ein Schritt in ${n}-EDO? Runde auf ein Hundertstel Cent.`,
    ),
    hints: [
      t(
        'An octave contains 1200 cents.',
        'В октаве 1200 центов.',
        'Eine Oktave umfasst 1200 Cent.',
      ),
      t(
        'Divide that span into as many equal parts as the number before EDO.',
        'Разделите этот интервал на число равных частей, указанное перед EDO.',
        'Teile diesen Umfang durch die Zahl vor EDO.',
      ),
    ],
    options: [
      option(
        cents(1200 / n),
        t(
          `1200 divided by ${n} gives the width in cents. Keep the full precision for later calculations.`,
          `Разделив 1200 на ${n}, получим размер шага в центах. Для дальнейших расчётов сохраните точное значение.`,
          `1200 geteilt durch ${n} ergibt die Größe in Cent. Rechne danach mit dem ungerundeten Wert weiter.`,
        ),
      ),
      option(
        cents(100),
        t(
          '100 cents is one step in 12-EDO. This grid has more steps, so each is smaller.',
          'В 12-EDO шаг равен 100 центам. Здесь шагов больше, поэтому каждый из них меньше.',
          '100 Cent ist ein Schritt in 12-EDO. Hier sind es mehr Schritte, also ist jeder kleiner.',
        ),
      ),
      option(
        cents(1200 / (n + 1)),
        t(
          'The starting point is not an extra step. Count spaces between points.',
          'Начальная точка не добавляет шага. Считайте промежутки между точками.',
          'Der Anfangspunkt ergibt keinen zusätzlichen Schritt. Zähle die Abstände zwischen den Punkten.',
        ),
      ),
    ],
    answer: 0,
  };
}

/** One adjacent key on a linear map, always starting at the stated reference. */
function nextKey(n: number, base: number): StudyQuestion {
  const next = base * 2 ** (1 / n);
  return {
    prompt: t(
      `Map successive keys to successive degrees of ${n}-EDO. Key 60 is ${base} Hz. What frequency goes on key 61, rounded to 0.01 Hz?`,
      `Назначьте соседним клавишам последовательные ступени ${n}-EDO. Клавиша 60 даёт ${base} Гц. Какова частота клавиши 61 с точностью до 0,01 Гц?`,
      `Belege aufeinanderfolgende Tasten mit aufeinanderfolgenden Stufen von ${n}-EDO. Taste 60 hat ${base} Hz. Welche Frequenz hat Taste 61, gerundet auf 0,01 Hz?`,
    ),
    hints: [
      t(
        'One key is one equal step here. The frequency must increase.',
        'Здесь одна клавиша даёт один шаг. Частота должна вырасти.',
        'Eine Taste entspricht hier einem Schritt. Die Frequenz muss steigen.',
      ),
      t(
        `Use ${base} × 2^(1/${n}). More than twelve steps fit in this octave.`,
        `Вычислите ${base} × 2^(1/${n}). В эту октаву входит больше двенадцати шагов.`,
        `Berechne ${base} × 2^(1/${n}). In diese Oktave passen mehr als zwölf Schritte.`,
      ),
    ],
    options: [
      option(
        hz(base * 2 ** (1 / 12)),
        t(
          'This would move one 12-EDO semitone. The chosen division has a smaller step.',
          'Получился полутон 12-EDO. В выбранном делении шаг меньше.',
          'Das wäre ein Halbton in 12-EDO. Die gewählte Teilung hat kleinere Schritte.',
        ),
      ),
      option(
        hz(next),
        t(
          `Multiplying ${base} by 2^(1/${n}) gives about ${value(next)} Hz.`,
          `Умножаем ${base} на корень степени ${n} из двух. Получаем примерно ${decimal(next)} Гц.`,
          `Multipliziere ${base} mit der ${n}. Wurzel aus zwei. Das ergibt rund ${decimal(next)} Hz.`,
        ),
      ),
      option(
        hz(base * 2 ** (-1 / n)),
        t(
          'That is the key below the reference. For the key above it use a positive exponent.',
          'Это клавиша ниже опорной. Для клавиши выше возьмите положительную степень.',
          'Das ist die Taste unter der Referenz. Für die Taste darüber nimm einen positiven Exponenten.',
        ),
      ),
    ],
    answer: 1,
  };
}

/** An independent worked map for checking the lab. Its rows are relative to 1/1. */
function mappedKey(reference: number): StudyQuestion {
  const origin = (reference * 4) / 5;
  const target = (origin * 3) / 2;
  return {
    prompt: t(
      `The scale rows are 5/4, 3/2, 2/1. Keys 60–63 use 0, x, 1, 2. Key 62 is ${reference} Hz. What frequency goes on key 63?`,
      `Строки шкалы — 5/4, 3/2, 2/1. На клавишах 60–63 стоит шаблон 0, x, 1, 2. Клавиша 62 даёт ${reference} Гц. Какова частота клавиши 63?`,
      `Die Skala enthält 5/4, 3/2, 2/1. Tasten 60–63 tragen das Muster 0, x, 1, 2. Taste 62 hat ${reference} Hz. Welche Frequenz hat Taste 63?`,
    ),
    hints: [
      t(
        'The x still counts. Key 62 has degree 1, and key 63 has degree 2.',
        'Позиция x учитывается. На клавише 62 стоит ступень 1, на клавише 63 — ступень 2.',
        'Das x zählt mit. Taste 62 trägt Stufe 1, Taste 63 trägt Stufe 2.',
      ),
      t(
        'Return to degree 0 with the factor 4/5. Then use the factor 3/2.',
        'Вернитесь к ступени 0 с множителем 4/5. Затем примените множитель 3/2.',
        'Gehe mit dem Faktor 4/5 auf Stufe 0 zurück. Wende dann den Faktor 3/2 an.',
      ),
    ],
    options: [
      option(
        hz(origin),
        t(
          'This gives key 60. You still need to move to degree 2.',
          'Это частота клавиши 60. Осталось перейти к ступени 2.',
          'Das ergibt Taste 60. Gehe noch zu Stufe 2.',
        ),
      ),
      option(
        hz((reference * 3) / 2),
        t(
          'The reference is already at 5/4. Applying 3/2 directly would treat it as 1/1.',
          'Опора уже находится на 5/4. Умножая сразу на 3/2, вы принимаете её за 1/1.',
          'Die Referenz liegt schon bei 5/4. Mit dem direkten Faktor 3/2 würdest du sie als 1/1 behandeln.',
        ),
      ),
      option(
        hz(target),
        t(
          `Degree 0 is ${origin} Hz. Degree 2 gives ${origin} × 3/2 = ${target} Hz.`,
          `Частота ступени 0 равна ${origin} Гц. Для ступени 2 получаем ${origin} × 3/2 = ${target} Гц.`,
          `Stufe 0 liegt bei ${origin} Hz. Stufe 2 ergibt ${origin} × 3/2 = ${target} Hz.`,
        ),
      ),
    ],
    answer: 2,
  };
}

const transfer: StudyQuestion[] = [
  {
    prompt: t(
      'Start at 300 Hz. Build thirteen equal divisions of 3:1. Which frequency completes the first period?',
      'От 300 Гц постройте тринадцать равных делений 3:1. На какой частоте закончится первый период?',
      'Beginne bei 300 Hz und teile 3:1 in dreizehn gleiche Schritte. Bei welcher Frequenz endet die erste Periode?',
    ),
    hints: [
      t(
        'Check the period before counting the steps.',
        'Сначала проверьте период, затем считайте шаги.',
        'Prüfe zuerst die Periode und zähle dann die Schritte.',
      ),
      t(
        'Set k = N in the frequency formula. The exponent becomes 1.',
        'Подставьте k = N в формулу частоты. Показатель степени станет равным 1.',
        'Setze k = N in die Frequenzformel ein. Der Exponent wird 1.',
      ),
    ],
    options: [
      option(
        hz(600),
        t(
          'Doubling would complete an octave. Here the period is a tritave.',
          'Удвоение дало бы октаву. Здесь периодом служит тритава.',
          'Verdoppeln ergäbe eine Oktave. Hier ist die Periode eine Tritave.',
        ),
      ),
      option(
        hz(900),
        t(
          'Thirteen steps give the full ratio 3:1, so 300 × 3 = 900 Hz.',
          'За тринадцать шагов получаем отношение 3:1. Значит, 300 × 3 = 900 Гц.',
          'Dreizehn Schritte ergeben 3:1, also 300 × 3 = 900 Hz.',
        ),
      ),
      option(
        hz(100),
        t(
          'Dividing by three moves down one tritave. This question goes up.',
          'Деление на три ведёт на тритаву вниз. Здесь нужно идти вверх.',
          'Durch drei teilen führt eine Tritave abwärts. Hier geht es aufwärts.',
        ),
      ),
    ],
    answer: 1,
  },
  {
    prompt: t(
      'The .scl pitch rows should give a 100-cent step followed by the octave, both from degree 0. Which two rows work?',
      'В .scl нужно записать ступень в 100 центов и октаву, обе от ступени 0. Какие две строки подойдут?',
      'Die .scl-Zeilen sollen 100 Cent und die Oktave angeben, beide ab Stufe 0. Welche zwei Zeilen passen?',
    ),
    hints: [
      t(
        'A decimal point marks cents.',
        'Десятичная точка обозначает центы.',
        'Ein Dezimalpunkt kennzeichnet Cent.',
      ),
      t(
        'An integer 2 gives the same ratio as 2/1.',
        'Целое число 2 даёт то же отношение, что и 2/1.',
        'Die ganze Zahl 2 hat dasselbe Verhältnis wie 2/1.',
      ),
    ],
    options: [
      option(
        t('100.0 · 2/1', '100.0 · 2/1', '100.0 · 2/1'),
        t(
          '100.0 is a cent value, and 2/1 sets the octave period.',
          '100.0 задано в центах, а 2/1 задаёт октавный период.',
          '100.0 ist ein Centwert, 2/1 bestimmt die Oktavperiode.',
        ),
      ),
      option(
        t('100 · 2/1', '100 · 2/1', '100 · 2/1'),
        t(
          'A bare 100 means the ratio 100/1. Add the decimal point for cents.',
          'Число 100 без точки означает 100/1. Для центов добавьте точку.',
          'Eine einzelne 100 bedeutet 100/1. Ergänze für Cent den Dezimalpunkt.',
        ),
      ),
      option(
        t('100.0 · 2.0', '100.0 · 2.0', '100.0 · 2.0'),
        t(
          'The final 2.0 means two cents. An octave would be 1200.0 cents.',
          'В конце 2.0 означает два цента. Октаву в центах записывают как 1200.0.',
          'Am Schluss bedeutet 2.0 zwei Cent. Eine Oktave in Cent schreibt man als 1200.0.',
        ),
      ),
    ],
    answer: 0,
  },
  {
    prompt: t(
      'The pattern 0, x, 1, 2 starts on key 60 and advances by three degrees every four keys. What goes on key 65?',
      'Шаблон 0, x, 1, 2 начинается на клавише 60 и каждые четыре клавиши сдвигается на три ступени. Что назначено клавише 65?',
      'Das Muster 0, x, 1, 2 beginnt auf Taste 60 und rückt alle vier Tasten um drei Stufen weiter. Wie ist Taste 65 belegt?',
    ),
    hints: [
      t(
        'Locate the start of the second pattern.',
        'Найдите начало второго шаблона.',
        'Finde den Beginn des zweiten Musters.',
      ),
      t(
        'Key 65 has the same position in its pattern as key 61.',
        'Клавиши 65 и 61 занимают одинаковое место в своих шаблонах.',
        'Die Tasten 65 und 61 haben dieselbe Position im jeweiligen Muster.',
      ),
    ],
    options: [
      option(
        t('Degree 3', 'Ступень 3', 'Stufe 3'),
        t(
          'Degree 3 is at the start of the second pattern, key 64.',
          'Ступень 3 начинает второй шаблон на клавише 64.',
          'Stufe 3 beginnt das zweite Muster auf Taste 64.',
        ),
      ),
      option(
        t('Degree 4', 'Ступень 4', 'Stufe 4'),
        t(
          'Degree 4 is on key 66. The intervening position still counts.',
          'Ступень 4 находится на клавише 66. Промежуточная позиция сохраняется.',
          'Stufe 4 liegt auf Taste 66. Die Position dazwischen zählt mit.',
        ),
      ),
      option(
        t('Unmapped', 'Без назначения', 'Unbelegt'),
        t(
          'The repeat reads 3, x, 4, 5. The x remains in the second position.',
          'После сдвига получаем 3, x, 4, 5. Позиция x остаётся второй.',
          'Die Wiederholung lautet 3, x, 4, 5. Das x bleibt an zweiter Stelle.',
        ),
      ),
    ],
    answer: 2,
  },
  {
    prompt: t(
      'An archive entry contains only a valid .scl file. What can you determine from its pitch rows?',
      'В архивной записи есть только корректный файл .scl. Что можно определить по строкам высот?',
      'Ein Archiveintrag enthält nur eine gültige .scl-Datei. Was kannst du aus den Tonhöhenzeilen bestimmen?',
    ),
    hints: [
      t(
        'Separate the scale, the keyboard and the performer.',
        'Разделите шкалу, клавиатуру и действия исполнителя.',
        'Unterscheide Skala, Tastatur und Spielweise.',
      ),
      t(
        'Look at the row with the highest degree number.',
        'Посмотрите на строку с наибольшим номером ступени.',
        'Sieh dir die Zeile mit der höchsten Stufennummer an.',
      ),
    ],
    options: [
      option(
        t('Frequency of key 69', 'Частоту клавиши 69', 'Frequenz von Taste 69'),
        t(
          'A key needs a mapping and an absolute reference frequency.',
          'Для клавиши нужны карта и опорная частота.',
          'Für eine Taste brauchst du eine Belegung und eine Referenzfrequenz.',
        ),
      ),
      option(
        t('The scale period', 'Период шкалы', 'Die Skalenperiode'),
        t(
          'The last pitch row specifies the repeating interval. Check it even when the name suggests an octave.',
          'Последняя строка высоты задаёт интервал повторения. Проверьте её, даже если название намекает на октаву.',
          'Die letzte Tonhöhenzeile bestimmt das Wiederholungsintervall. Prüfe sie auch bei einem Namen, der eine Oktave nahelegt.',
        ),
      ),
      option(
        t(
          'How a singer phrases a melody',
          'Как певец фразирует мелодию',
          'Wie eine Melodie gesungen wird',
        ),
        t(
          'The file describes intervals. For phrasing study the performance and its context.',
          'Файл описывает интервалы. Для разбора фразировки нужны исполнение и контекст.',
          'Die Datei beschreibt Intervalle. Untersuche für die Phrasierung das Spiel oder den Gesang im jeweiligen Kontext.',
        ),
      ),
    ],
    answer: 1,
  },
];

/** Each four-question round connects a division to sound, a calibration and a transfer task. */
export function scalaQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 4) % divisions.length;
  const n = divisions[round];
  switch (index % 4) {
    case 0:
      return stepSize(n);
    case 1:
      return nextKey(n, [440, 432, 442, 415][round]);
    case 2:
      return mappedKey([550, 500, 540, 525][round]);
    default:
      return transfer[round];
  }
}
