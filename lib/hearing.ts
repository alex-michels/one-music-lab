import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const bases = [180, 200, 220, 250];
const sets = [
  {
    label: t(
      'First four harmonics',
      'Первые четыре гармоники',
      'Erste vier Harmonische',
    ),
    ranks: [1, 2, 3, 4],
  },
  {
    label: t(
      'Harmonics 2 to 5',
      'Гармоники со 2-й по 5-ю',
      'Harmonische 2 bis 5',
    ),
    ranks: [2, 3, 4, 5],
  },
  {
    label: t(
      'Even harmonics only',
      'Только чётные гармоники',
      'Nur gerade Harmonische',
    ),
    ranks: [2, 4, 6, 8],
  },
];

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Integer frequencies only. Describes the steady part of the signal, never a listener’s reply. */
export function harmonicExamples(base: number) {
  if (!bases.includes(base))
    throw new RangeError('Select a reference from the hearing lab');
  return sets.map(({ label, ranks }) => {
    const sineHertz = ranks.map((n) => n * base);
    const rate = sineHertz.reduce(gcd);
    return {
      ranks,
      rate,
      periodMs: 1000 / rate,
      step: { label, sineHertz, level: 0.2 },
    };
  });
}
export const hearingListening: readonly ListenStep[] = harmonicExamples(
  220,
).map((e) => e.step);

const masks = {
  target: t('Probe alone', 'Только сигнал', 'Nur Testton'),
  'near-alone': t('Nearby tones alone', 'Только близкие тоны', 'Nur nahe Töne'),
  near: t(
    'Nearby tones with probe',
    'Близкие тоны и сигнал',
    'Nahe Töne mit Testton',
  ),
  'far-alone': t(
    'Distant tones alone',
    'Только далёкие тоны',
    'Nur entfernte Töne',
  ),
  far: t(
    'Distant tones with probe',
    'Далёкие тоны и сигнал',
    'Entfernte Töne mit Testton',
  ),
};
export type MaskingExample = keyof typeof masks;
export const probeHz = 1000;
const nearby = [940, 956, 972, 988, 1016, 1034, 1046, 1058];
export const maskFrequencies = {
  near: nearby,
  far: nearby.map((hz) => hz + 700),
};
export function maskSteps(distance: 'near' | 'far'): readonly ListenStep[] {
  const alone = distance === 'near' ? 'near-alone' : 'far-alone';
  return [
    { masking: 'target', label: masks.target },
    { masking: alone, label: masks[alone] },
    { masking: distance, label: masks[distance] },
  ];
}

const sampleRate = 12000;
const length = 14400;
// A raised cosine of 30 ms at both edges. End samples are exactly zero.
function windowGain(i: number, size: number) {
  const edge = Math.min(i, size - 1 - i);
  if (edge <= 0) return 0;
  if (edge >= 360) return 1;
  return 0.5 - 0.5 * Math.cos((Math.PI * edge) / 360);
}

/** Fixed phase offsets, no file input. Keep the two signals additive, without normalizing the mixture. */
export function renderMasking(example: MaskingExample): {
  pcm: Float32Array<ArrayBuffer>;
  sampleRate: number;
} {
  if (!Object.hasOwn(masks, example))
    throw new RangeError('Unknown masking example');
  const tones =
    example === 'target'
      ? []
      : maskFrequencies[example.startsWith('near') ? 'near' : 'far'];
  const hasProbe = !example.endsWith('-alone');
  const pcm = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const phase = (2 * Math.PI * i) / sampleRate;
    let background = 0;
    for (let k = 0; k < tones.length; k++) {
      background += 0.038 * Math.sin(phase * tones[k] + k * k * 1.7);
    }
    const probe = hasProbe
      ? 0.022 * Math.sin(phase * probeHz) * windowGain(i - 3600, 7200)
      : 0;
    pcm[i] = background * windowGain(i, length) + probe;
  }
  return { pcm, sampleRate };
}

function question(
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
const hz = (n: number) => t(n + ' Hz', n + ' Гц', n + ' Hz');

export function hearingQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 8);
  const base = bases[round % bases.length];
  const phon = [40, 60, 30, 50][round % 4];
  switch (index % 8) {
    case 0: {
      const target = base * 5;
      const a = target - 30,
        b = target + 600;
      return question(
        t(
          'A quiet ' +
            target +
            ' Hz tone overlaps a stronger tone. Which frequency of that stronger tone is more likely to mask it, all else equal?',
          'Слабый сигнал ' +
            target +
            ' Гц совпадает по времени с более сильным тоном. При какой частоте этого тона маскировка вероятнее при прочих равных?',
          'Ein leiser Ton von ' +
            target +
            ' Hz erklingt gleichzeitig mit einem stärkeren Ton. Bei welcher Frequenz dieses Tons ist eine Verdeckung unter sonst gleichen Bedingungen wahrscheinlicher?',
        ),
        t(
          'Compare the two gaps in hertz.',
          'Сравните два расстояния по частоте.',
          'Vergleiche die beiden Abstände in Hertz.',
        ),
        t(
          'A gap of 30 Hz puts more energy near the centre of a filter tuned to the probe.',
          'При разнице в 30 Гц больше энергии приходится на область вблизи центра фильтра, настроенного на сигнал.',
          'Bei 30 Hz Abstand fällt mehr Energie in die Nähe der Mitte des auf den Testton abgestimmten Filters.',
        ),
        hz(a),
        hz(b),
        t(
          'With a gap of 600 Hz the filter usually attenuates this tone more.',
          'При разнице в 600 Гц фильтр обычно сильнее ослабляет этот тон.',
          'Bei 600 Hz Abstand dämpft der Filter diesen Ton meist stärker.',
        ),
      );
    }
    case 1:
      return question(
        t(
          'You hear no clear change when the probe is added. Which conclusion is justified?',
          'При добавлении сигнала вы не заметили явного изменения. Какой вывод обоснован?',
          'Beim Hinzufügen des Testtons hörst du keine klare Änderung. Was kannst du schließen?',
        ),
        t(
          'Separate the signal from the listening conditions.',
          'Разделите состав сигнала и условия прослушивания.',
          'Trenne das Signal von den Hörbedingungen.',
        ),
        t(
          'The probe remains in the sum. Masking and playback conditions can affect detection.',
          'Сигнал остаётся в сумме. Его различимость зависит от маскировки и условий воспроизведения.',
          'Der Testton bleibt in der Summe. Verdeckung und Wiedergabe können die Erkennbarkeit beeinflussen.',
        ),
        t(
          'The comparison was inconclusive for me.',
          'По этому сравнению я не могу судить уверенно.',
          'Für mich war der Vergleich nicht eindeutig.',
        ),
        t(
          'The probe was removed from the signal.',
          'Из смеси удалили сигнал.',
          'Der Testton wurde aus der Mischung entfernt.',
        ),
        t(
          'The added waveform is still there even when hard to hear. Check the diagram at the same volume.',
          'Добавленная волна остаётся в смеси, даже если её трудно услышать. Сверьтесь со схемой, не меняя громкости.',
          'Die zusätzliche Welle bleibt enthalten, auch wenn sie schwer zu hören ist. Prüfe das Schaubild bei gleicher Lautstärke.',
        ),
      );
    case 2: {
      const freqs = harmonicExamples(base)[1].step.sineHertz.join(', ');
      return question(
        t(
          'Which absent frequency fits the harmonic pattern ' +
            freqs +
            ' Hz and could describe the pitch of the whole?',
          'Какая отсутствующая частота подходит к ряду ' +
            freqs +
            ' Гц и может соответствовать высоте всего звука?',
          'Welche fehlende Frequenz passt zur Reihe ' +
            freqs +
            ' Hz und könnte die Tonhöhe des ganzen Klangs beschreiben?',
        ),
        t(
          'Take the difference between adjacent lines.',
          'Найдите разность соседних частот.',
          'Bilde die Differenz benachbarter Frequenzen.',
        ),
        t(
          'These are multiples 2, 3, 4 and 5 of ' + base + ' Hz.',
          'Эти частоты получаются умножением ' + base + ' Гц на 2, 3, 4 и 5.',
          'Dies sind die Vielfachen 2, 3, 4 und 5 von ' + base + ' Hz.',
        ),
        hz(base),
        hz(2 * base),
        t(
          'The lowest line is present and does not divide the second frequency evenly.',
          'Нижняя частота уже есть в спектре. Вторая частота не делится на неё нацело.',
          'Die tiefste Linie ist vorhanden. Die zweite Frequenz ist kein ganzzahliges Vielfaches davon.',
        ),
      );
    }
    case 3: {
      const tones = harmonicExamples(base)[2].step.sineHertz.join(', ');
      return question(
        t(
          'Only ' +
            tones +
            ' Hz remain. How many times a second does the shortest steady cycle repeat?',
          'Остались только ' +
            tones +
            ' Гц. Сколько раз в секунду повторяется кратчайший цикл установившейся волны?',
          'Nur ' +
            tones +
            ' Hz bleiben. Wie oft pro Sekunde wiederholt sich der kürzeste Zyklus im gleichmäßigen Klang?',
        ),
        t(
          'Test the largest common divisor.',
          'Ищите наибольший общий делитель.',
          'Suche den größten gemeinsamen Teiler.',
        ),
        t(
          'These four frequencies are the first four multiples of ' +
            2 * base +
            ' Hz.',
          'Это первые четыре кратные частоты для ' + 2 * base + ' Гц.',
          'Dies sind die ersten vier Vielfachen von ' + 2 * base + ' Hz.',
        ),
        hz(2 * base),
        hz(base),
        t(
          'This smaller divisor counts pairs of cycles together. Every remaining rank is even.',
          'Этот меньший делитель объединяет циклы попарно. У всех оставшихся гармоник чётные номера.',
          'Dieser kleinere Teiler fasst je zwei Zyklen zusammen. Alle übrigen Ordnungszahlen sind gerade.',
        ),
      );
    }
    case 4:
      return question(
        t(
          'A bass tone lies on the ' +
            phon +
            '-phon contour. What do the ' +
            phon +
            ' units specify?',
          'Низкий тон лежит на кривой ' +
            phon +
            ' фон. Что означает число ' +
            phon +
            '?',
          'Ein Basston liegt auf der ' +
            phon +
            '-Phon-Kurve. Was gibt die Zahl ' +
            phon +
            ' an?',
        ),
        t(
          'Find the reference frequency.',
          'Найдите опорную частоту.',
          'Suche die Bezugsfrequenz.',
        ),
        t(
          'A 1000 Hz pure tone at ' +
            phon +
            ' dB SPL sounds equally loud under the reference conditions.',
          'В условиях сравнения чистый тон 1000 Гц при ' +
            phon +
            ' дБ SPL воспринимается столь же громким.',
          'Unter den Bezugsbedingungen klingt ein Sinuston von 1000 Hz bei ' +
            phon +
            ' dB SPL gleich laut.',
        ),
        t(
          'The matching level at 1000 Hz in dB SPL',
          'Уровень столь же громкого тона 1000 Гц в децибелах звукового давления',
          'Den passenden Pegel bei 1000 Hz in dB SPL',
        ),
        t(
          'The bass tone’s own level in dB SPL',
          'Уровень звукового давления самого низкого тона в децибелах',
          'Den Schalldruckpegel des Basstons in dB SPL',
        ),
        t(
          'Trace the line toward the bass. The sound pressure level usually rises there.',
          'Проследите кривую в сторону баса. Уровень звукового давления там обычно повышается.',
          'Folge der Kurve zum Bass hin. Dort steigt der Schalldruckpegel meist an.',
        ),
      );
    case 5:
      return question(
        t(
          'Which comparison describes the bass end of equal-loudness contours?',
          'Что происходит с низкочастотной частью кривых равной громкости?',
          'Wie verhalten sich Kurven gleicher Lautstärke im Bass?',
        ),
        t(
          'Compare each curve with its own 1000 Hz point.',
          'Сравните каждую кривую с её точкой на 1000 Гц.',
          'Vergleiche jede Kurve mit ihrem eigenen Punkt bei 1000 Hz.',
        ),
        t(
          'At lower loudness levels the required sound pressure level generally rises more toward the bass.',
          'При меньшем уровне громкости требуемый уровень звукового давления обычно сильнее растёт в сторону баса.',
          'Bei niedrigerem Lautstärkepegel steigt der erforderliche Schalldruckpegel zum Bass hin meist stärker an.',
        ),
        t(
          'A steeper rise on the quieter contour',
          'На более тихой кривой подъём круче',
          'Stärkerer Anstieg auf der leiseren Kurve',
        ),
        t(
          'A constant gap from 1000 Hz on every contour',
          'На всех кривых разница с 1000 Гц одинакова',
          'Auf allen Kurven gleicher Abstand zu 1000 Hz',
        ),
        t(
          'The curves change shape with level. A volume slider cannot supply a calibrated curve.',
          'Форма кривых зависит от уровня. По положению регулятора громкости кривую не измерить.',
          'Die Form hängt vom Pegel ab. Ein Lautstärkeregler liefert keine kalibrierte Kurve.',
        ),
      );
    case 6:
      return question(
        t(
          'Someone names a note after hearing a labelled reference and counting the interval. What does that show?',
          'Слушатель назвал ноту, зная название опорного звука и определив интервал от него. Что он показал?',
          'Jemand benennt einen Ton, indem er vom benannten Bezugston aus das Intervall bestimmt. Was zeigt das?',
        ),
        t(
          'Which information was available?',
          'Какая информация была доступна?',
          'Welche Information lag vor?',
        ),
        t(
          'The interval gives a relation to a known note. Testing absolute naming requires removing that cue.',
          'Интервал даёт связь с известной нотой. Для проверки абсолютного узнавания такую подсказку убирают.',
          'Das Intervall liefert eine Beziehung zu einem bekannten Ton. Beim absoluten Benennen entfällt diese Hilfe.',
        ),
        t(
          'Use of relative pitch',
          'Использование относительного слуха',
          'Einsatz des relativen Gehörs',
        ),
        t(
          'Proof of absolute pitch',
          'Доказательство абсолютного слуха',
          'Nachweis absoluten Gehörs',
        ),
        t(
          'A correct answer with a reference tells us little about performance without it.',
          'Верный ответ с опорой мало говорит о результате без неё.',
          'Eine richtige Antwort mit Bezugston sagt wenig über die Leistung ohne ihn aus.',
        ),
      );
    default:
      return question(
        t(
          'Wong and colleagues found smaller errors on an untrained timbre, without a statistically clear rise in exact hits there. Which claim fits?',
          'В исследовании Вонг и коллег на новом тембре уменьшилась ошибка, но статистически убедительного роста доли точных ответов не было. Какой вывод уместен?',
          'Bei Wong und Mitarbeitenden wurden die Fehler bei einer ungeübten Klangfarbe kleiner, ohne statistisch klaren Anstieg der Trefferquote. Was folgt daraus?',
        ),
        t(
          'Compare distance from the answer and number of hits.',
          'Различайте расстояние до ответа и число попаданий.',
          'Unterscheide Abstand zur Lösung und Trefferzahl.',
        ),
        t(
          'A two-semitone error can shrink to one semitone while remaining a miss.',
          'Ошибка может уменьшиться с двух полутонов до одного. Точного попадания по-прежнему нет.',
          'Ein Fehler von zwei Halbtönen kann auf einen schrumpfen und bleibt trotzdem ein Fehler.',
        ),
        t(
          'Transfer depended on the measure in this group.',
          'В этой группе перенос зависел от показателя.',
          'In dieser Gruppe hing der Transfer vom Messwert ab.',
        ),
        t(
          'The course guarantees exact naming on every instrument.',
          'Курс гарантирует точное узнавание на любом инструменте.',
          'Der Kurs garantiert exakte Treffer auf jedem Instrument.',
        ),
        t(
          'Only 12 of 48 starters entered the analysis. Selected results cannot guarantee outcomes for everyone.',
          'В анализ вошли 12 из 48 начавших. По такой выборке нельзя обещать всем один результат.',
          'Nur 12 von 48 Personen gingen in die Auswertung ein. Daraus lässt sich keine Garantie für alle ableiten.',
        ),
      );
  }
}
