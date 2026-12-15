import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';

const hz = (n: number) => t(n + ' Hz', n + ' Гц', n + ' Hz');
const open = t('Open at both ends', 'Оба конца открыты', 'Beide Enden offen');
const stopped = t(
  'Closed on the left',
  'Левый конец закрыт',
  'Links geschlossen',
);
export const lengths = [34, 42.5, 50, 68, 85];
export const soundSpeed = 340;

/** Centimetres refer to effective, not measured, length. Air motion has complementary nodes. */
export function cylinder(length: number, closed: boolean, mode: number) {
  if (
    !lengths.includes(length) ||
    !Number.isInteger(mode) ||
    mode < 1 ||
    mode > 4
  )
    throw new RangeError('Choose an effective length and a mode from 1 to 4');
  const fundamental = (soundSpeed * 100) / ((closed ? 4 : 2) * length);
  const harmonics = closed ? [1, 3, 5, 7] : [1, 2, 3, 4];
  const frequencies = harmonics.map((k) => k * fundamental);
  const order = harmonics[mode - 1];
  const quarters = closed ? order : order * 2;
  const segments = quarters * 12;
  // Magnitudes of pressure oscillations, not the displacement or pressure at an instant.
  const pressure = Array.from({ length: segments + 1 }, (_, i) => {
    const x = i / segments;
    const phase = (x * quarters * Math.PI) / 2;
    return {
      x,
      amplitude: Math.abs(closed ? Math.cos(phase) : Math.sin(phase)),
    };
  });
  const positions = Array.from({ length: quarters + 1 }, (_, i) => i);
  const nodes = positions.filter((i) => i % 2 === Number(closed));
  const antinodes = positions.filter((i) => i % 2 !== Number(closed));
  const step: ListenStep = {
    label: closed ? stopped : open,
    sineHertz: frequencies,
    level: 0.4,
  };
  return {
    fundamental,
    frequencies,
    order,
    quarters,
    nodes,
    antinodes,
    pressure,
    step,
  };
}

export const sourceFrequencies = [220, 440];
export const lowerBands = [440, 660];
export const upperBands = [1100, 1320, 1760];
const raw = t('Source alone', 'Источник', 'Quelle allein');
const shaped = t('After filtering', 'После фильтра', 'Nach dem Filter');
const tent = (hz: number, centre: number, width: number) =>
  Math.max(0, 1 - Math.abs(hz - centre) / width);
const normalized = (weights: number[]) => {
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => w / sum);
};

/** A deliberately simple gain curve, sampled only at the five harmonic frequencies.
 * The two bands are independent controls. They are not estimated vowel formants. */
export function filterStudy(f0: number, low: number, high: number) {
  if (
    !sourceFrequencies.includes(f0) ||
    !lowerBands.includes(low) ||
    !upperBands.includes(high)
  )
    throw new RangeError(
      'Select a supported source frequency and two filter centres',
    );
  const gainAt = (f: number) =>
    1 + 5 * tent(f, low, 200) + 7 * tent(f, high, 220);
  const curve = [
    0,
    low - 200,
    low,
    low + 200,
    high - 220,
    high,
    high + 220,
    2200,
  ].map((f) => ({ f, gain: gainAt(f) }));
  const frequencies = [1, 2, 3, 4, 5].map((k) => k * f0);
  const gains = frequencies.map(gainAt);
  const source = normalized([1, 1 / 2, 1 / 3, 1 / 4, 1 / 5]);
  const output = normalized(source.map((amp, i) => amp * gains[i]));
  const step = (label: LocalText, amplitudes: number[]): ListenStep => ({
    label,
    midis: [f0 === 220 ? 57 : 69],
    wave: 'sine',
    together: true,
    envelope: {
      amplitudes,
      attack: 0.1,
      decay: 0.2,
      sustain: 0.8,
      hold: 0.6,
      release: 0.4,
    },
  });
  return {
    curve,
    frequencies,
    gains,
    source,
    output,
    steps: [step(raw, source), step(shaped, output)],
  };
}

export const bases = [110, 165, 220];
export function brassPair(base: number, n: number) {
  if (!bases.includes(base) || !Number.isInteger(n) || n < 2 || n > 8)
    throw new RangeError(
      'Choose a reference and consecutive harmonics from 2 to 9',
    );
  const lower = n * base;
  const upper = lower + base;
  const cents = 1200 * Math.log2(upper / lower);
  const step: ListenStep = {
    label: t(
      'Neighbouring harmonics',
      'Соседние гармоники',
      'Benachbarte Harmonische',
    ),
    sineHertz: [lower, upper],
    level: 0.4,
  };
  return { lower, upper, cents, step };
}

export const resonanceListening: readonly ListenStep[] = [
  cylinder(50, false, 1).step,
  cylinder(50, true, 1).step,
  ...filterStudy(220, 440, 1100).steps,
];

function option(label: LocalText, feedback: LocalText) {
  return { label, feedback };
}
const pipeHints: StudyQuestion['hints'] = [
  t(
    'Decide whether the longest wavelength fits two or four lengths of the tube.',
    'Определите, во сколько раз самая длинная волна длиннее трубы — в два или четыре.',
    'Ist die längste Wellenlänge zweimal oder viermal so groß wie die Rohrlänge?',
  ),
  t(
    'Divide 340 m/s by the wavelength in metres. The next mode uses twice the lowest frequency with two open ends, three times with one closed end.',
    'Разделите 340 м/с на длину волны в метрах. Для следующей моды удвойте первую частоту при двух открытых концах или утройте при одном закрытом.',
    'Teile 340 m/s durch die Wellenlänge in Metern. Für die nächste Mode verdopple die erste Frequenz bei zwei offenen Enden oder verdreifache sie bei einem geschlossenen Ende.',
  ),
];
function nextMode(length: number, closed: boolean): StudyQuestion {
  const model = cylinder(length, closed, 2);
  const kind = closed ? stopped : open;
  const [first, second] = model.frequencies;
  return {
    prompt: t(
      `${kind.en}. The effective length is ${length} cm. At 340 m/s, what is the second resonance of this ideal cylinder?`,
      `${kind.ru}. Эффективная длина ${length} см. Какова вторая резонансная частота идеального цилиндра при 340 м/с?`,
      `${kind.de}. Die wirksame Länge beträgt ${length} cm. Wie groß ist die zweite Resonanzfrequenz dieses idealen Zylinders bei 340 m/s?`,
    ),
    hints: pipeHints,
    options: [
      option(
        hz(first),
        t(
          'That is the lowest mode. Find the next one allowed by both ends.',
          'Это частота первой моды. Найдите следующую, допустимую при таких концах трубы.',
          'Das ist die tiefste Mode. Finde die nächste, die zu beiden Enden passt.',
        ),
      ),
      option(
        hz(second),
        t(
          `Mode two uses harmonic ${model.order}. Multiply ${first} Hz by ${model.order} to get ${second} Hz.`,
          `Вторая мода соответствует гармонике №${model.order}. Умножьте ${first} Гц на ${model.order} и получите ${second} Гц.`,
          `Die zweite Mode entspricht der ${model.order}. Harmonischen. ${first} Hz mal ${model.order} ergibt ${second} Hz.`,
        ),
      ),
      option(
        hz(first * (closed ? 2 : 3)),
        closed
          ? t(
              'The second harmonic does not fit the closed end. Use the first odd multiple above the fundamental.',
              'Вторая гармоника не удовлетворяет условию на закрытом конце. Найдите первое нечётное кратное выше основной частоты.',
              'Die zweite Harmonische passt nicht zum geschlossenen Ende. Suche das erste ungerade Vielfache über der Grundfrequenz.',
            )
          : t(
              'This skips the second harmonic. Both ends are open, so the second harmonic fits.',
              'Вы пропустили вторую гармонику. При двух открытых концах она допускается.',
              'Du hast die zweite Harmonische übersprungen. Bei zwei offenen Enden ist sie möglich.',
            ),
      ),
    ],
    answer: 1,
  };
}

const sourceHints: StudyQuestion['hints'] = [
  t(
    'First compare the frequencies of the lines, then compare their heights.',
    'Сначала сравните частоты линий, затем их высоту.',
    'Vergleiche erst die Frequenzen der Linien, dann ihre Höhen.',
  ),
  t(
    'In the simple model the periodic source sets the spacing. The filter changes the strength of the lines available to it.',
    'В простой модели периодический источник задаёт расстояние между линиями. Фильтр меняет силу имеющихся линий.',
    'Im einfachen Modell bestimmt die periodische Quelle den Abstand. Der Filter verändert die Stärke vorhandener Linien.',
  ),
];
const cases: StudyQuestion[] = [
  {
    prompt: t(
      'Both spectra have lines at 220, 440, 660, 880 and 1100 Hz. A falls steadily. B has its strongest line at 440 Hz. Which change can explain this in our source–filter model?',
      'В обоих спектрах есть линии 220, 440, 660, 880 и 1100 Гц. В A их высота убывает. В B самая сильная линия на 440 Гц. Чем это объяснить в нашей модели?',
      'Beide Spektren haben Linien bei 220, 440, 660, 880 und 1100 Hz. In A fallen die Höhen stetig. In B ist 440 Hz am stärksten. Was kann das im Quelle-Filter-Modell erklären?',
    ),
    hints: sourceHints,
    options: [
      option(
        t(
          'Emphasize a band near 440 Hz',
          'Выделить полосу около 440 Гц',
          'Bereich um 440 Hz betonen',
        ),
        t(
          'A filter can make harmonic two strongest while keeping the spacing at 220 Hz.',
          'Фильтр может вывести вторую гармонику на первое место, сохранив шаг 220 Гц.',
          'Ein Filter kann die zweite Harmonische hervorheben. Der Abstand bleibt 220 Hz.',
        ),
      ),
      option(
        t(
          'Double the source frequency',
          'Удвоить частоту источника',
          'Quellfrequenz verdoppeln',
        ),
        t(
          'That would remove the lines at 220 and 660 Hz in our model.',
          'Тогда в нашей модели исчезли бы линии 220 и 660 Гц.',
          'Dann entfielen in unserem Modell die Linien bei 220 und 660 Hz.',
        ),
      ),
      option(
        t(
          'Multiply all amplitudes by two',
          'Удвоить все амплитуды',
          'Alle Amplituden verdoppeln',
        ),
        t(
          'Changing every amplitude by the same factor preserves their order.',
          'Общий множитель сохраняет соотношения амплитуд.',
          'Ein gemeinsamer Faktor erhält die Verhältnisse der Amplituden.',
        ),
      ),
    ],
    answer: 0,
  },
  {
    prompt: t(
      'The source has lines at 440, 880, 1320, 1760 and 2200 Hz. The filter has a peak at 1100 Hz. What will a linear filter do at exactly 1100 Hz?',
      'Источник даёт линии 440, 880, 1320, 1760 и 2200 Гц. У фильтра пик на 1100 Гц. Что произойдёт точно на 1100 Гц в линейной модели?',
      'Die Quelle hat Linien bei 440, 880, 1320, 1760 und 2200 Hz. Der Filter hat eine Spitze bei 1100 Hz. Was passiert in einem linearen Modell bei genau 1100 Hz?',
    ),
    hints: sourceHints,
    options: [
      option(
        t(
          'Add a new line',
          'Возникнет новая линия',
          'Eine neue Linie entsteht',
        ),
        t(
          'A gain peak is not an oscillator. Check which lines the source supplies.',
          'Пик усиления сам не создаёт колебание. Проверьте набор частот источника.',
          'Eine Verstärkungsspitze erzeugt keine eigene Schwingung. Prüfe die Quellfrequenzen.',
        ),
      ),
      option(
        t(
          'Move 880 Hz to 1100 Hz',
          'Линия 880 Гц сдвинется к 1100 Гц',
          '880 Hz verschiebt sich auf 1100 Hz',
        ),
        t(
          'Each input component keeps its own frequency in this fixed filter.',
          'В этом неизменном фильтре каждая составляющая сохраняет свою частоту.',
          'Jede Komponente behält bei diesem festen Filter ihre Frequenz.',
        ),
      ),
      option(
        t(
          'No line at 1100 Hz',
          'Линии 1100 Гц не будет',
          'Keine Linie bei 1100 Hz',
        ),
        t(
          '1100 Hz lies between harmonics two and three. There is no component there to strengthen.',
          '1100 Гц лежит между второй и третьей гармониками. Усиливать там нечего.',
          '1100 Hz liegt zwischen der zweiten und dritten Harmonischen. Dort fehlt eine Komponente zum Verstärken.',
        ),
      ),
    ],
    answer: 2,
  },
  {
    prompt: t(
      'Two adjacent brass targets move from 220 and 330 Hz to 440 and 550 Hz. What happens to the musical interval?',
      'Сравните соседние звуки натурального ряда медных. Сначала 220 и 330 Гц, затем 440 и 550 Гц. Что происходит с музыкальным интервалом?',
      'Vergleiche benachbarte Naturtöne. Zuerst 220 und 330 Hz, dann 440 und 550 Hz. Was passiert mit dem musikalischen Intervall?',
    ),
    hints: [
      t(
        'Compare the ratios as well as the gaps in hertz.',
        'Сравните отношения частот и разности в герцах.',
        'Vergleiche die Verhältnisse und die Abstände in Hertz.',
      ),
      t(
        'Reduce 330/220 and 550/440.',
        'Сократите дроби 330/220 и 550/440.',
        'Kürze die Brüche 330/220 und 550/440.',
      ),
    ],
    options: [
      option(
        t('It narrows', 'Сужается', 'Es wird kleiner'),
        t(
          'The ratio falls from 3/2 to 5/4 with the same 110 Hz gap.',
          'При той же разности 110 Гц отношение уменьшается с 3/2 до 5/4.',
          'Bei gleichem Abstand von 110 Hz fällt das Verhältnis von 3/2 auf 5/4.',
        ),
      ),
      option(
        t('It stays the same', 'Не меняется', 'Es bleibt gleich'),
        t(
          'Equal differences in hertz do not guarantee equal frequency ratios.',
          'Одинаковая разность в герцах не гарантирует равных отношений частот.',
          'Gleiche Differenzen in Hertz garantieren keine gleichen Frequenzverhältnisse.',
        ),
      ),
      option(
        t('It widens', 'Расширяется', 'Es wird größer'),
        t(
          'Both frequencies rise, but 110 Hz becomes a smaller fraction of the lower one.',
          'Обе частоты растут, но 110 Гц составляют всё меньшую долю нижней частоты.',
          'Beide Frequenzen steigen. 110 Hz werden zu einem kleineren Anteil der unteren Frequenz.',
        ),
      ),
    ],
    answer: 0,
  },
  {
    prompt: t(
      'A trumpet has several resonances near 2f, 3f and 4f. Its lowest resonance misses f. What can you conclude?',
      'У трубы несколько резонансов близки к 2f, 3f и 4f. Самый низкий резонанс не совпал с f. Как это объяснить?',
      'Eine Trompete hat Resonanzen nahe 2f, 3f und 4f. Die tiefste Resonanz liegt nicht bei f. Was folgt daraus?',
    ),
    hints: [
      t(
        'Compare the shape of the bore with a uniform cylinder.',
        'Сравните форму канала с простым цилиндром.',
        'Vergleiche die Bohrung mit einem gleichförmigen Zylinder.',
      ),
      t(
        'The bell and mouthpiece affect different resonances unequally.',
        'Раструб и мундштук неодинаково влияют на разные резонансы.',
        'Schallbecher und Mundstück beeinflussen die Resonanzen unterschiedlich.',
      ),
    ],
    options: [
      option(
        t(
          'Only odd harmonics can sound',
          'Возможны только нечётные гармоники',
          'Nur ungerade Harmonische sind möglich',
        ),
        t(
          'That prediction is for modes of a uniform cylinder closed at one end. A trumpet flares.',
          'Таковы моды однородного цилиндра с одним закрытым концом. У трубы канал расширяется.',
          'Das gilt für Moden eines einseitig geschlossenen Zylinders. Die Trompete weitet sich.',
        ),
      ),
      option(
        t(
          'All the resonances must be exact multiples',
          'Все резонансы обязаны быть точными кратными',
          'Alle Resonanzen müssen genaue Vielfache sein',
        ),
        t(
          'This confuses the harmonics of a periodic note with the bore’s natural frequencies.',
          'Здесь смешаны гармоники периодического звука и собственные частоты канала.',
          'Hier werden Harmonische eines periodischen Tons mit Eigenfrequenzen der Bohrung verwechselt.',
        ),
      ),
      option(
        t(
          'The ideal series is an approximation',
          'Идеальный ряд даёт приближение',
          'Die ideale Reihe ist eine Näherung',
        ),
        t(
          'Several resonances can approach the series while the lowest lies off it. A pedal tone can still be possible.',
          'Ряд может хорошо описывать несколько резонансов, хотя нижний отклоняется. Педальный звук при этом возможен.',
          'Mehrere Resonanzen können nahe an der Reihe liegen, die tiefste aber daneben. Ein Pedalton kann dennoch möglich sein.',
        ),
      ),
    ],
    answer: 2,
  },
];

export function resonanceQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 3) % cases.length;
  if (index % 3 === 2) return cases[round];
  return nextMode([50, 34, 68, 85][round], index % 3 === 1);
}
