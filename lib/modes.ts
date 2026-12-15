import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const reverberationTimes = [0.3, 0.6, 1.2] as const;
export const reflectionDelays = [20, 45, 75] as const;
export type AcousticExample = {
  hz: number;
  rt60: (typeof reverberationTimes)[number];
  delayMs: (typeof reflectionDelays)[number];
  wet: boolean;
};

export const acousticRate = 12000;
const strikeLength = 864; // 72 ms
export const tailOffsetMs = 12;
export const floorLevel = 0.001;

function validateExample(example: AcousticExample) {
  if (
    !Number.isFinite(example.hz) ||
    example.hz < 100 ||
    example.hz > 1800 ||
    !reverberationTimes.includes(example.rt60) ||
    !reflectionDelays.includes(example.delayMs) ||
    typeof example.wet !== 'boolean'
  )
    throw new RangeError('Invalid acoustic preview');
}

export function decayAmplitude(seconds: number, rt60: number) {
  if (
    !Number.isFinite(seconds) ||
    seconds < 0 ||
    !Number.isFinite(rt60) ||
    rt60 <= 0
  )
    throw new RangeError(
      'Expected non-negative elapsed time and a positive decay time',
    );
  return floorLevel ** (seconds / rt60);
}

/** A sparse, original impulse response. No measured hall or instrument.
 * Direct sound, one reflection, then an irregular train of signed copies.
 * Times are integer sample indices. Tail time starts after the first echo. */
export function roomImpulse(example: AcousticExample) {
  validateExample(example);
  if (!example.wet) return Float32Array.of(1);
  const first = example.delayMs * 12;
  const start = first + tailOffsetMs * 12;
  const duration = Math.round(example.rt60 * acousticRate);
  const impulse = new Float32Array(start + duration + 1);
  impulse[0] = 1;
  impulse[first] = 0.48;
  let state = 47;
  for (let elapsed = 0; elapsed < duration;) {
    // Deterministic offsets, 8 to just under 12 ms apart.
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const sign = state >= 2147483648 ? -1 : 1;
    impulse[start + elapsed] =
      sign * 0.16 * decayAmplitude(elapsed / acousticRate, example.rt60);
    elapsed += 96 + (state % 48);
  }
  impulse[start + duration] = 0.16 * floorLevel;
  return impulse;
}

/** Causal linear convolution. Only nonzero taps need a shifted copy.
 * The two arrays are generated here, independently of the audio backend. */
export function convolve(strike: Float32Array, impulse: Float32Array) {
  const pcm = new Float32Array(strike.length + impulse.length - 1);
  for (let i = 0; i < impulse.length; i++) {
    const gain = impulse[i];
    if (gain === 0) continue;
    for (let j = 0; j < strike.length; j++) pcm[i + j] += gain * strike[j];
  }
  return pcm;
}

export function renderAcoustic(example: AcousticExample): {
  pcm: Float32Array<ArrayBuffer>;
  sampleRate: number;
} {
  const impulse = roomImpulse(example);
  const strike = new Float32Array(strikeLength);
  for (let i = 0; i < strike.length; i++) {
    const seconds = i / acousticRate;
    const fade = Math.min(1, i / 48, (strike.length - 1 - i) / 120);
    strike[i] =
      0.2 *
      fade *
      Math.exp(-42 * seconds) *
      Math.sin(2 * Math.PI * example.hz * seconds);
  }
  return { pcm: convolve(strike, impulse), sampleRate: acousticRate };
}

export const surfaces = [
  t('Membrane', 'Мембрана', 'Membran'),
  t('Plate', 'Пластина', 'Platte'),
];
export type Surface = 'membrane' | 'plate';
export function squareMode(surface: Surface, m: number, n: number) {
  if (
    (surface !== 'membrane' && surface !== 'plate') ||
    ![1, 2, 3].includes(m) ||
    ![1, 2, 3].includes(n)
  )
    throw new RangeError('Unknown square mode');
  const q = (m * m + n * n) / 2;
  const ratio = surface === 'membrane' ? Math.sqrt(q) : q;
  return {
    ratio,
    hz: 160 * ratio,
    vertical: m - 1,
    horizontal: n - 1,
    regions: m * n,
    harmonic: Number.isInteger(ratio),
  };
}

/** Coordinates are fractions of a side. Pure separated modes are shown,
 * including cases where more than one shape has the same frequency. */
export function displacement(m: number, n: number, x: number, y: number) {
  if (
    ![1, 2, 3].includes(m) ||
    ![1, 2, 3].includes(n) ||
    ![x, y].every((v) => v >= 0 && v <= 1)
  )
    throw new RangeError('Outside the square');
  const value = Math.sin(m * Math.PI * x) * Math.sin(n * Math.PI * y);
  return Math.abs(value) < 1e-12 ? 0 : value;
}

export const lengths = [3.4, 5, 6.8, 8.5] as const;
export function axialMode(length: number, order: number) {
  if (
    !Number.isFinite(length) ||
    length < 3 ||
    length > 12 ||
    ![1, 2, 3].includes(order)
  )
    throw new RangeError('Unknown room axis');
  return {
    hz: (340 * order) / (2 * length),
    nodes: Array.from(
      { length: order },
      (_, i) => ((2 * i + 1) * length) / (2 * order),
    ),
  };
}

export function axialPressure(order: number, position: number) {
  if (
    ![1, 2, 3].includes(order) ||
    !Number.isFinite(position) ||
    position < 0 ||
    position > 1
  )
    throw new RangeError('Outside the room');
  const p = Math.cos(order * Math.PI * position);
  return Math.abs(p) < 1e-12 ? 0 : p;
}

const membrane = squareMode('membrane', 2, 1);
const plate = squareMode('plate', 2, 1);
export const modesListening: readonly ListenStep[] = [
  {
    label: t('Membrane (2,1)', 'Мембрана (2,1)', 'Membran (2,1)'),
    acoustic: { hz: membrane.hz, rt60: 0.3, delayMs: 45, wet: false },
  },
  {
    label: t('Plate (2,1)', 'Пластина (2,1)', 'Platte (2,1)'),
    acoustic: { hz: plate.hz, rt60: 0.3, delayMs: 45, wet: false },
  },
  {
    label: t(
      'Membrane · short tail',
      'Мембрана · короткое затухание',
      'Membran · kurzer Nachhall',
    ),
    acoustic: { hz: membrane.hz, rt60: 0.3, delayMs: 45, wet: true },
  },
  {
    label: t(
      'Membrane · long tail',
      'Мембрана · долгое затухание',
      'Membran · langer Nachhall',
    ),
    acoustic: { hz: membrane.hz, rt60: 1.2, delayMs: 45, wet: true },
  },
];

function scalar(value: number) {
  const en = String(Number(value.toFixed(2)));
  const local = en.replace('.', ',');
  return t(en, local, local);
}

function surfaceQuestion(round: number): StudyQuestion {
  const [m, n] = [
    [2, 1],
    [2, 2],
    [3, 1],
    [3, 2],
  ][round];
  const target = round % 2 === 0 ? 'membrane' : 'plate';
  const model = squareMode(target, m, n);
  const surface = surfaces[round % 2];
  const formula =
    target === 'membrane' ? '160 × √((m² + n²)/2)' : '160 × (m² + n²)/2';
  const other = squareMode(target === 'membrane' ? 'plate' : 'membrane', m, n);
  const exact = scalar(model.hz);
  const correct = t(
    `${formula} ≈ ${exact.en} Hz. This uses the selected surface.`,
    `${formula} ≈ ${exact.ru} Гц. Здесь учтён вид поверхности.`,
    `${formula} ≈ ${exact.de} Hz. Hier ist die gewählte Fläche berücksichtigt.`,
  );
  return {
    prompt: t(
      `${surface.en} (${m},${n}). Mode (1,1) is 160 Hz. Which frequency in Hz fits this square?`,
      `${surface.ru} (${m},${n}). Частота моды (1,1) равна 160 Гц. Какая частота в герцах получится для этого квадрата?`,
      `${surface.de} (${m},${n}). Modus (1,1) hat 160 Hz. Welche Frequenz in Hz passt zu diesem Quadrat?`,
    ),
    hints: [
      t(
        'Square both indices, add the results and divide by two.',
        'Возведите оба индекса в квадрат, сложите и разделите сумму на два.',
        'Quadriere beide Indizes, addiere die Werte und halbiere die Summe.',
      ),
      t(
        'Only the membrane takes a square root of that number.',
        'Квадратный корень из этого числа нужен только для мембраны.',
        'Nur bei der Membran ziehst du daraus die Quadratwurzel.',
      ),
    ],
    options: [
      { label: exact, feedback: correct },
      {
        label: scalar(other.hz),
        feedback: t(
          'That is the other surface with the same indices. ' + correct.en,
          'Это другая поверхность с теми же индексами. ' + correct.ru,
          'Das ist die andere Fläche mit den gleichen Indizes. ' + correct.de,
        ),
      },
      {
        label: scalar(160),
        feedback: t(
          '160 Hz belongs to (1,1). ' + correct.en,
          'Частота 160 Гц относится к (1,1). ' + correct.ru,
          '160 Hz gehört zu (1,1). ' + correct.de,
        ),
      },
    ],
    answer: 0,
  };
}

function lengthQuestion(round: number): StudyQuestion {
  const length = lengths[round],
    size = scalar(length);
  const hz = axialMode(length, 1).hz;
  return {
    prompt: t(
      `Two rigid parallel walls are ${size.en} m apart. At 340 m/s what is the first axial frequency in Hz?`,
      `Расстояние между параллельными жёсткими стенами ${size.ru} м. Какова частота первой осевой моды в герцах при 340 м/с?`,
      `Zwei parallele starre Wände stehen ${size.de} m auseinander. Wie hoch ist bei 340 m/s die erste axiale Frequenz in Hz?`,
    ),
    hints: [
      t(
        'A half wavelength fits between the walls.',
        'Между стенами укладывается половина длины волны.',
        'Eine halbe Wellenlänge passt zwischen die Wände.',
      ),
      t(
        'Divide 340 by twice the distance.',
        'Разделите 340 на удвоенное расстояние.',
        'Teile 340 durch den doppelten Abstand.',
      ),
    ],
    options: [
      {
        label: scalar(2 * hz),
        feedback: t(
          'That is the second axial mode. Halve it for the first.',
          'Это вторая осевая мода. Для первой разделите ответ на два.',
          'Das ist die zweite axiale Mode. Halbiere den Wert für die erste.',
        ),
      },
      {
        label: scalar(hz),
        feedback: t(
          `340 ÷ (2 × ${size.en}) = ${hz} Hz. Pressure has a node halfway across.`,
          `340 ÷ (2 × ${size.ru}) = ${hz} Гц. Узел давления находится посередине.`,
          `340 ÷ (2 × ${size.de}) = ${hz} Hz. Der Druck hat in der Mitte einen Knoten.`,
        ),
      },
      {
        label: scalar(hz / 2),
        feedback: t(
          'This assumes twice the actual wall spacing.',
          'Этот результат соответствует вдвое большему расстоянию между стенами.',
          'Dieser Wert setzt den doppelten Wandabstand voraus.',
        ),
      },
    ],
    answer: 1,
  };
}

function reasoning(
  prompt: LocalText,
  hints: [LocalText, LocalText],
  choices: [LocalText, LocalText][],
  answer: number,
): StudyQuestion {
  return {
    prompt,
    hints,
    options: choices.map(([label, feedback]) => ({ label, feedback })),
    answer,
  };
}

const reasoningTasks = [
  reasoning(
    t(
      'Mode (2,2) of a square membrane is twice its lowest frequency. What follows?',
      'У квадратной мембраны частота (2,2) вдвое выше основной. Что из этого следует?',
      'Bei einer quadratischen Membran hat (2,2) die doppelte Grundfrequenz. Was folgt daraus?',
    ),
    [
      t(
        'Check another pair of indices before generalizing.',
        'Проверьте ещё одну пару индексов перед обобщением.',
        'Prüfe vor der Verallgemeinerung ein anderes Indexpaar.',
      ),
      t(
        'For (2,1) the multiplier is √2.5.',
        'У (2,1) множитель равен √2,5.',
        'Für (2,1) ist der Faktor √2,5.',
      ),
    ],
    [
      [
        t(
          'Every mode is harmonic.',
          'Все моды гармонические.',
          'Alle Moden sind harmonisch.',
        ),
        t(
          'Mode (2,1) gives about 1.58 times the fundamental.',
          'Частота (2,1) составляет около 1,58 основной частоты.',
          'Bei (2,1) ist der Faktor etwa 1,58.',
        ),
      ],
      [
        t(
          'The two indices must always match.',
          'Оба индекса всегда должны совпадать.',
          'Die beiden Indizes müssen immer gleich sein.',
        ),
        t(
          'A mode can have different numbers of regions along the two sides.',
          'По сторонам квадрата может быть разное число участков.',
          'Entlang beider Seiten können unterschiedlich viele Bereiche liegen.',
        ),
      ],
      [
        t(
          'One mode coincides with a harmonic.',
          'Одна из мод совпала с гармоникой.',
          'Eine Mode fällt mit einer Harmonischen zusammen.',
        ),
        t(
          'The ratio is 2 here. Other modes can have non-integer ratios.',
          'Здесь отношение равно 2. У других мод оно может быть нецелым.',
          'Hier beträgt das Verhältnis 2. Andere Moden können nichtganzzahlige Verhältnisse haben.',
        ),
      ],
    ],
    2,
  ),
  reasoning(
    t(
      'A measured plate has curved nodal lines. Our diagram has straight ones. What should you check?',
      'У реальной пластины изогнутые узловые линии, а в схеме прямые. Что стоит проверить?',
      'Eine echte Platte zeigt gekrümmte Knotenlinien, die Zeichnung gerade. Was solltest du prüfen?',
    ),
    [
      t(
        'Recall how the model is supported.',
        'Вспомните, как опирается пластина в модели.',
        'Überlege, wie die Platte im Modell gelagert ist.',
      ),
      t(
        'Different shapes can also share one frequency.',
        'Кроме того, одной частоте могут отвечать разные формы.',
        'Verschiedene Formen können außerdem dieselbe Frequenz haben.',
      ),
    ],
    [
      [
        t(
          'Supports, geometry and possible mixtures of modes.',
          'Опоры, геометрию и возможное сочетание мод.',
          'Lagerung, Geometrie und mögliche Überlagerung von Moden.',
        ),
        t(
          'The model shows one separated shape for a thin square with four simply supported edges.',
          'Модель даёт одну форму тонкого квадрата с шарнирным опиранием по четырём сторонам.',
          'Das Modell zeigt eine einzelne Form eines dünnen Quadrats mit vier gelenkig gelagerten Seiten.',
        ),
      ],
      [
        t(
          'Only the colour of the sand.',
          'Только цвет песка.',
          'Nur die Sandfarbe.',
        ),
        t(
          'The mechanical boundary conditions affect the shapes.',
          'На форму влияют механические условия на границе.',
          'Die mechanischen Randbedingungen beeinflussen die Form.',
        ),
      ],
      [
        t(
          'The decay of the room alone.',
          'Только затухание в комнате.',
          'Nur den Nachhall des Raums.',
        ),
        t(
          'A room decay time cannot specify a plate’s support.',
          'По времени затухания в комнате нельзя узнать, как опирается пластина.',
          'Eine Nachhallzeit legt keine Plattenlagerung fest.',
        ),
      ],
    ],
    0,
  ),
  reasoning(
    t(
      'Only the first reflection delay changes from 20 to 75 ms. The synthetic tail keeps the same slope. What changes?',
      'Задержка первого отражения изменилась с 20 до 75 мс. Наклон затухания прежний. Что изменилось?',
      'Die erste Reflexion kommt nach 75 statt 20 ms. Die Abklingkurve behält ihre Steigung. Was ändert sich?',
    ),
    [
      t(
        'Time is measured from the direct arrival.',
        'Время отсчитывается от прямого звука.',
        'Die Zeit wird vom Direktschall an gerechnet.',
      ),
      t(
        'Subtract the earlier delay from the later delay.',
        'Вычтите меньшую задержку из большей.',
        'Ziehe die kleinere Verzögerung von der größeren ab.',
      ),
    ],
    [
      [
        t('The pitch rises.', 'Высота растёт.', 'Die Tonhöhe steigt.'),
        t(
          'The same strike is copied with a delay. Its oscillator keeps its frequency.',
          'Копируется тот же удар с задержкой. Частота генератора прежняя.',
          'Derselbe Anschlag wird verzögert kopiert. Die Frequenz des Oszillators bleibt gleich.',
        ),
      ],
      [
        t(
          'The first reflection arrives 55 ms later.',
          'Первое отражение приходит на 55 мс позже.',
          'Die erste Reflexion trifft 55 ms später ein.',
        ),
        t(
          '75 − 20 = 55 ms. In this example the whole reflected part moves later.',
          '75 − 20 = 55 мс. В этом опыте вся отражённая часть сдвигается позже.',
          '75 − 20 = 55 ms. Hier verschiebt sich der gesamte reflektierte Anteil.',
        ),
      ],
      [
        t(
          'RT60 must increase by 55 ms.',
          'RT60 обязательно растёт на 55 мс.',
          'RT60 muss um 55 ms steigen.',
        ),
        t(
          'The delay to the first copy and the decay rate are separate controls.',
          'Задержка первой копии и скорость затухания регулируются отдельно.',
          'Verzögerung der ersten Kopie und Abklingrate werden getrennt geregelt.',
        ),
      ],
    ],
    1,
  ),
  reasoning(
    t(
      'Two rooms have the same RT60 in one band. Can you infer identical impulse responses?',
      'У двух комнат совпало RT60 в одной полосе частот. Следует ли из этого, что импульсные характеристики одинаковы?',
      'Zwei Räume haben in einem Frequenzband dieselbe RT60. Sind ihre Impulsantworten damit identisch?',
    ),
    [
      t(
        'Think about the first reflection and the late decay separately.',
        'Рассмотрите по отдельности первое отражение и позднее затухание.',
        'Betrachte erste Reflexion und spätes Abklingen getrennt.',
      ),
      t(
        'One decay time gives no individual arrival times.',
        'Время затухания не сообщает моменты прихода отдельных отражений.',
        'Die Nachhallzeit liefert keine einzelnen Ankunftszeiten.',
      ),
    ],
    [
      [
        t(
          'Yes, RT60 determines every reflection.',
          'Да, RT60 определяет каждое отражение.',
          'Ja, RT60 bestimmt jede Reflexion.',
        ),
        t(
          'A decay time summarizes one aspect of the response.',
          'Время затухания описывает лишь одно свойство отклика.',
          'Eine Nachhallzeit beschreibt nur eine Eigenschaft der Antwort.',
        ),
      ],
      [
        t(
          'Yes, the same room length is guaranteed.',
          'Да, длина комнат точно одинакова.',
          'Ja, gleiche Raumlänge ist garantiert.',
        ),
        t(
          'Length is not encoded by that single number.',
          'По одному этому числу длину определить нельзя.',
          'Eine einzelne Zeitangabe bestimmt die Länge nicht.',
        ),
      ],
      [
        t(
          'No. Reflection times and other bands may differ.',
          'Нет. Время отражений и затухание в других полосах могут отличаться.',
          'Nein. Reflexionszeiten und andere Bänder können abweichen.',
        ),
        t(
          'You need a response for the given source and receiver, including its early arrivals.',
          'Нужен отклик для выбранных точек источника и приёма с указанием ранних отражений.',
          'Du brauchst die Antwort für die gewählten Quell- und Empfangsorte mit den frühen Reflexionen.',
        ),
      ],
    ],
    2,
  ),
];

export function modesQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 3) % 4;
  if (index % 3 === 0) return surfaceQuestion(round);
  if (index % 3 === 1) return lengthQuestion(round);
  return reasoningTasks[round];
}
