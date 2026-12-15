import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const registers = [220, 440, 880];
export const offsets = [
  -64, -32, -16, -8, -4, -2, -1, 0, 1, 2, 4, 8, 16, 32, 64, 128,
];
export const levels = [0.2, 0.4, 0.6];

export type PairSettings = {
  base: number;
  offset: number;
  partials: 1 | 2;
  level: number;
};
export const initialPair: PairSettings = {
  base: 440,
  offset: 2,
  partials: 1,
  level: 0.4,
};
export const hertz = (f: number) => t(f + ' Hz', f + ' Гц', f + ' Hz');

export function pairModel({ base, offset, partials, level }: PairSettings) {
  if (
    !registers.includes(base) ||
    !offsets.includes(offset) ||
    !levels.includes(level) ||
    (partials !== 1 && partials !== 2)
  )
    throw new RangeError(
      'Choose a listed frequency, offset, spectrum and level',
    );
  const second = base + offset;
  const gap = Math.abs(offset);
  // One shared time axis keeps the two pairs comparable. The shortest
  // period on screen always has at least 24 intervals between samples.
  const windowMs = gap > 4 ? 8000 / gap : 2000;
  const tracks = Array.from({ length: partials }, (_, i) => {
    const harmonic = i + 1;
    const difference = harmonic * gap;
    const cycles = (difference * windowMs) / 1000;
    return {
      harmonic,
      left: base * harmonic,
      right: second * harmonic,
      difference,
      cycles,
      periodMs: difference === 0 ? null : 1000 / difference,
      outline: Array.from({ length: 385 }, (_, j) =>
        Math.abs(Math.cos((Math.PI * cycles * j) / 384)),
      ),
    };
  });
  const sineHertz = tracks.flatMap((track) => [track.left, track.right]);
  const pair = base + ' + ' + second;
  const label =
    partials === 1
      ? t(
          pair + ' Hz · sine pair',
          pair + ' Гц · две синусоиды',
          pair + ' Hz · Sinuspaar',
        )
      : t(
          pair + ' Hz · with second harmonics',
          pair + ' Гц · со вторыми гармониками',
          pair + ' Hz · mit zweiten Teiltönen',
        );
  const step = { label, sineHertz, level };
  return {
    gap,
    tracks,
    windowMs,
    step,
    levelPerComponent: level / sineHertz.length,
  };
}
export type PairModel = ReturnType<typeof pairModel>;
export const beatsListening: readonly ListenStep[] = [
  pairModel(initialPair).step,
  pairModel({ ...initialPair, offset: 32 }).step,
  pairModel({ ...initialPair, partials: 2 }).step,
];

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

export function beatsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 8);
  const f = registers[round % registers.length];
  const rate = [2, 4, 1][round % 3];
  const g = f + (round % 2 ? -rate : rate);
  const pair = f + ' + ' + g;
  switch (index % 8) {
    case 0:
      return task(
        t(
          pair + ' Hz. How many beats per second for this sine pair?',
          pair + ' Гц. Какова частота биений двух синусоид?',
          pair + ' Hz. Welche Schwebungsfrequenz hat das Sinuspaar?',
        ),
        t(
          'Which tone gains cycles on the other?',
          'Какой тон быстрее набирает циклы?',
          'Welcher Ton gewinnt Schwingungen gegenüber dem anderen?',
        ),
        t(
          'Subtract the lower frequency from the higher. The relative phase catches up once per beat.',
          'Вычтите меньшую частоту из большей. За одно биение разность фаз проходит полный оборот.',
          'Ziehe die kleinere Frequenz von der größeren ab. Pro Schwebung durchläuft die Phasendifferenz eine volle Umdrehung.',
        ),
        hertz(rate),
        hertz(rate / 2),
        t(
          'Both signs of the cosine give envelope peaks. Count both, so the rate is the full difference.',
          'Максимумы огибающей возникают при обоих знаках косинуса. Частота равна всей разности.',
          'Beide Vorzeichen des Kosinus liefern Spitzen der Hüllkurve. Es zählt die volle Differenz.',
        ),
      );
    case 1: {
      const peaks = 2 * rate + 1;
      return task(
        t(
          'From the first peak to the last in 2 s you see ' +
            peaks +
            ' peaks. What is the rate?',
          'Между первым и последним максимумами прошло 2 с. Всего максимумов ' +
            peaks +
            '. Какова частота биений?',
          'Vom ersten bis zum letzten Maximum vergehen 2 s. Insgesamt siehst du ' +
            peaks +
            ' Maxima. Wie hoch ist die Schwebungsfrequenz?',
        ),
        t(
          'Mark the starting peak as time zero.',
          'Отметьте начальную вершину как нулевой момент.',
          'Markiere den ersten Gipfel als Zeitpunkt null.',
        ),
        t(
          'There is one fewer gap than peaks. Divide the number of gaps by two seconds.',
          'Промежутков на один меньше, чем вершин. Разделите число промежутков на две секунды.',
          'Es gibt einen Abstand weniger als Gipfel. Teile die Zahl der Abstände durch zwei Sekunden.',
        ),
        hertz(rate),
        t(
          peaks / 2 + ' Hz',
          String(peaks / 2).replace('.', ',') + ' Гц',
          String(peaks / 2).replace('.', ',') + ' Hz',
        ),
        t(
          'The first peak opens the first gap. Count only complete gaps.',
          'Первая вершина начинает первый промежуток. Считайте только полные промежутки.',
          'Das erste Maximum eröffnet den ersten Abstand. Zähle nur vollständige Abstände.',
        ),
      );
    }
    case 2:
      return task(
        t(
          pair + ' Hz. What is the gap between the second harmonics?',
          pair + ' Гц. Какова разность частот вторых гармоник?',
          pair + ' Hz. Wie weit liegen die zweiten Teiltöne auseinander?',
        ),
        t(
          'Write down twice each frequency.',
          'Запишите удвоенную частоту каждого тона.',
          'Verdopple zuerst beide Frequenzen.',
        ),
        t(
          'Both frequencies double. Their absolute difference doubles too.',
          'Обе частоты удвоились. Модуль их разности тоже удвоился.',
          'Beide Frequenzen verdoppeln sich. Auch ihr Abstand verdoppelt sich.',
        ),
        hertz(2 * rate),
        hertz(rate),
        t(
          'That gap belongs to the fundamentals. Compare ' +
            2 * f +
            ' and ' +
            2 * g +
            ' Hz.',
          'Это разность основных частот. Сравните ' +
            2 * f +
            ' и ' +
            2 * g +
            ' Гц.',
          'Das ist der Abstand der Grundtöne. Vergleiche ' +
            2 * f +
            ' und ' +
            2 * g +
            ' Hz.',
        ),
      );
    case 3: {
      const slow = round % 2 === 1;
      const pulse = t(
        'Separately countable beats',
        'Отдельные различимые биения',
        'Einzeln zählbare Schwebungen',
      );
      const rough = t('Roughness', 'Шероховатость', 'Rauigkeit');
      const pulseRule = t(
        'Individual swells can be counted when each stands out in time.',
        'Можно сосчитать отдельные усиления звука, если они различимы во времени.',
        'Einzelne Lautstärkeschwankungen lassen sich zählen, wenn sie sich zeitlich abheben.',
      );
      const roughRule = t(
        'A continuous grainy buzz can describe roughness even when individual swells are hard to count.',
        'Слитное зернистое жужжание может описывать шероховатость, когда отдельные пульсации трудно сосчитать.',
        'Durchgehendes körniges Schwirren kann Rauigkeit beschreiben, auch wenn einzelne Schwankungen kaum zählbar sind.',
      );
      return task(
        slow
          ? t(
              'You can tap along with each rise in loudness. What describes that observation?',
              'Вы отмечаете рукой каждое усиление звука. Что описывает это наблюдение?',
              'Du kannst bei jedem Anschwellen mitklopfen. Was beschreibt diese Beobachtung?',
            )
          : t(
              'A listener reports a continuous grainy buzz and cannot count individual swells. Which term best fits?',
              'Слушатель описывает слитное зернистое жужжание и не может сосчитать отдельные пульсации. Какой термин подходит?',
              'Eine Person beschreibt ein anhaltendes körniges Schwirren ohne zählbare Einzelschwankungen. Welcher Ausdruck passt?',
            ),
        t(
          'Can the listener pick out individual pulses?',
          'Различает ли слушатель отдельные пульсации?',
          'Sind einzelne Schwankungen unterscheidbar?',
        ),
        slow ? pulseRule : roughRule,
        slow ? pulse : rough,
        slow ? rough : pulse,
        slow ? roughRule : pulseRule,
      );
    }
    case 4:
      return task(
        t(
          'Compare 440 + 472 Hz and 880 + 912 Hz. What must remain the same?',
          'Сравните 440 + 472 Гц и 880 + 912 Гц. Что обязательно совпадает?',
          'Vergleiche 440 + 472 Hz und 880 + 912 Hz. Was muss gleich bleiben?',
        ),
        t(
          'Separate a calculation from a listening report.',
          'Отделите вычисление от слухового впечатления.',
          'Trenne Rechnung und Höreindruck.',
        ),
        t(
          'Each difference is 32 Hz. The critical bandwidth can change with register.',
          'В обоих случаях разность равна 32 Гц. Ширина критической полосы может меняться с регистром.',
          'Beide Abstände betragen 32 Hz. Die Frequenzgruppenbreite kann sich mit der Lage ändern.',
        ),
        t('Frequency difference', 'Разность частот', 'Frequenzabstand'),
        t(
          'Perceived roughness',
          'Ощущение шероховатости',
          'Empfundene Rauigkeit',
        ),
        t(
          'A new register can change the impression. Only the frequency difference is fixed here.',
          'В другом регистре впечатление может измениться. Здесь задана лишь постоянная разность частот.',
          'Eine andere Lage kann den Eindruck ändern. Fest steht hier nur der Frequenzabstand.',
        ),
      );
    case 5: {
      const fourth = round % 2 === 0;
      const consonance = t('A consonance', 'Консонанс', 'Eine Konsonanz');
      const dissonance = t('A dissonance', 'Диссонанс', 'Eine Dissonanz');
      const rule = t(
        'In this model a simultaneous perfect fourth is dissonant and a perfect fifth consonant.',
        'В этой модели при совместном звучании чистая кварта — диссонанс, а чистая квинта — консонанс.',
        'In diesem Modell ist die reine Quarte als Zusammenklang dissonant und die reine Quinte konsonant.',
      );
      return task(
        fourth
          ? t(
              'In this strict two-voice exercise, how is C sounding with the F above it classified?',
              'Как в данном упражнении по строгому двухголосию оценивается одновременное звучание [[до]] и [[фа]] над ним?',
              'Wie zählt im strengen zweistimmigen Satz dieser Übung das C mit dem gleichzeitig klingenden F darüber?',
            )
          : t(
              'In this strict two-voice exercise, how is C sounding with the G above it classified?',
              'Как в данном упражнении по строгому двухголосию оценивается одновременное звучание [[до]] и [[соль]] над ним?',
              'Wie zählt im strengen zweistimmigen Satz dieser Übung das C mit dem gleichzeitig klingenden G darüber?',
            ),
        t(
          'Identify the harmonic interval, counting both ends.',
          'Определите гармонический интервал, считая обе крайние ступени.',
          'Bestimme das harmonische Intervall und zähle beide Enden mit.',
        ),
        rule,
        fourth ? dissonance : consonance,
        fourth ? consonance : dissonance,
        fourth
          ? t(
              'A melodic fourth is allowed here. The question asks about the two voices together.',
              'Мелодический ход на кварту здесь разрешён. Вопрос о двух одновременных голосах.',
              'Ein melodischer Quartsprung ist hier erlaubt. Gefragt ist der Zusammenklang.',
            )
          : t(
              'C–G is a perfect fifth. Restrictions on its use do not make it dissonant.',
              'Интервал [[до]] – [[соль]] — чистая квинта. Ограничения на её применение не делают её диссонансом.',
              'C–G ist eine reine Quinte. Einschränkungen ihrer Verwendung machen sie nicht dissonant.',
            ),
      );
    }
    case 6:
      return task(
        t(
          'Two listeners agree that a sound is rough. What can we infer about their preferences?',
          'Два слушателя согласны, что звук шероховат. Что можно заключить об их предпочтениях?',
          'Zwei Personen beschreiben einen Klang als rau. Was folgt für ihre Vorlieben?',
        ),
        t(
          'What did they actually report?',
          'Что именно сообщили слушатели?',
          'Was haben beide wirklich beschrieben?',
        ),
        t(
          'They described the texture. Ask them separately how much they like it.',
          'Они описали характер звучания. Спросите каждого отдельно, насколько звук ему нравится.',
          'Sie beschrieben den Klangeindruck. Frage beide gesondert nach ihrem Gefallen.',
        ),
        t(
          'Preference remains open',
          'Предпочтения пока неизвестны',
          'Die Vorliebe bleibt offen',
        ),
        t(
          'They must both dislike it',
          'Обоим он обязательно неприятен',
          'Beiden muss er missfallen',
        ),
        t(
          'An impression is compatible with different tastes. Group ratings cannot decide an individual response.',
          'Одно впечатление совместимо с разными вкусами. Групповые оценки не определяют ответ отдельного слушателя.',
          'Derselbe Eindruck lässt unterschiedliche Vorlieben zu. Gruppenurteile legen keine einzelne Antwort fest.',
        ),
      );
    default:
      return task(
        t(
          'Two equal sine waves start in phase at ' +
            f +
            ' Hz. What does their ideal envelope do?',
          'Две равные синусоиды одновременно начинаются в одной фазе на ' +
            f +
            ' Гц. Как ведёт себя идеальная огибающая?',
          'Zwei gleich starke Sinustöne beginnen gleichphasig bei ' +
            f +
            ' Hz. Wie verläuft die ideale Hüllkurve?',
        ),
        t(
          'Can one wave overtake the other?',
          'Может ли одна волна опередить другую?',
          'Kann eine Welle die andere überholen?',
        ),
        t(
          'The difference is zero. The waves stay aligned with no successive beat peaks.',
          'Разность нулевая. Волны остаются в одной фазе, отдельных максимумов биений нет.',
          'Der Abstand ist null. Die Wellen bleiben gleichphasig ohne einzelne Schwebungsmaxima.',
        ),
        t('It stays constant', 'Остаётся постоянной', 'Sie bleibt konstant'),
        t(
          'It pulses at ' + f + ' Hz',
          'Пульсирует с частотой ' + f + ' Гц',
          'Sie pulsiert mit ' + f + ' Hz',
        ),
        t(
          'That is the frequency of each tone. The envelope follows their relative phase, which stays fixed.',
          'Это частота каждого тона. Огибающая зависит от разности фаз, которая остаётся постоянной.',
          'Das ist die Frequenz jedes Tons. Die Hüllkurve hängt von der gleichbleibenden Phasendifferenz ab.',
        ),
      );
  }
}
