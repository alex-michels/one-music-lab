import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const rates = [1200, 1600, 2400, 4800];
export const sourceTones = [450, 750, 900, 1100, 1500, 1700];
export const depths = [3, 4, 8, 12, 16];
export const strengths = [0.05, 0.14, 0.36];
export const analysisRate = 4096;
export const frameLengths = [64, 128, 256];
export const probeTones = [512, 528, 640];
export const hop = 32;
export const previewRate = 12000;
const count = 7200;
export type Shape = 'rectangular' | 'hann';

export function foldedHz(f: number, fs: number) {
  if (
    !Number.isFinite(f) ||
    f < 0 ||
    f > 96000 ||
    !Number.isFinite(fs) ||
    fs < 1 ||
    fs > 192000
  )
    throw new RangeError('Outside the sampling model');
  const r = f % fs;
  return Math.min(r, fs - r);
}

export function samplingGrid(f: number, fs: number) {
  if (!sourceTones.includes(f) || !rates.includes(fs))
    throw new RangeError('Unsupported grid');
  const alias = foldedHz(f, fs);
  const value = (hz: number, s: number) => Math.cos(2 * Math.PI * hz * s);
  return {
    alias,
    // Sixteen points per cycle or more even for the highest source.
    curves: Array.from({ length: 321 }, (_, i) => ({
      source: value(f, i / 32000),
      fold: value(alias, i / 32000),
    })),
    samples: Array.from({ length: fs / 100 + 1 }, (_, i) => value(f, i / fs)),
  };
}

/** Signed integer PCM normalized by 2^(bits - 1). Half steps round towards +infinity. */
export function quantize(value: number, bits: number) {
  if (!Number.isFinite(value) || !depths.includes(bits))
    throw new RangeError('Invalid quantizer');
  const half = 2 ** (bits - 1);
  return (
    (Math.min(half - 1, Math.max(-half, Math.round(value * half))) || 0) / half
  );
}

/** Fixed seed for repeatable comparisons. Two new variates for each sample. */
export function quantization(bits: number, amplitude: number, dither: boolean) {
  if (
    !depths.includes(bits) ||
    !strengths.includes(amplitude) ||
    typeof dither !== 'boolean'
  )
    throw new RangeError('Unsupported quantization example');
  const levels = 2 ** bits,
    step = 2 / levels;
  let state = 1733;
  const random = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  const original = new Float64Array(count);
  const rounded = new Float64Array(count);
  let error = 0;
  const codes = new Set<number>();
  for (let i = 0; i < count; i++) {
    const x = amplitude * Math.sin((2 * Math.PI * 300 * i) / previewRate);
    const v = dither ? step * (random() - random()) : 0;
    const q = quantize(x + v, bits);
    original[i] = x;
    rounded[i] = q;
    codes.add(q);
    error += (q - x) ** 2;
  }
  return {
    original,
    rounded,
    levels,
    step,
    used: codes.size,
    rms: Math.sqrt(error / count),
  };
}

function preview(values: Float64Array) {
  const pcm = Float32Array.from(
    values,
    (v, i) => v * Math.min(1, i / 120, (values.length - 1 - i) / 120),
  );
  return { pcm, sampleRate: previewRate };
}

export function previewTone(hz: number) {
  if (!Number.isFinite(hz) || hz < 100 || hz > 1800)
    throw new RangeError('Unsupported preview frequency');
  return preview(
    Float64Array.from(
      { length: count },
      (_, i) => 0.2 * Math.cos((2 * Math.PI * hz * i) / previewRate),
    ),
  );
}

export function previewDepth(bits: number, amplitude: number, dither: boolean) {
  return preview(quantization(bits, amplitude, dither).rounded);
}

export function switchTone() {
  // Exact integer cycles on either side of the change at 1/8 second.
  return preview(
    Float64Array.from(
      { length: 3000 },
      (_, i) => 0.2 * transition(i / previewRate),
    ),
  );
}

function transition(time: number) {
  return Math.sin(2 * Math.PI * (time < 0.125 ? 512 : 768) * time);
}

function weights(size: number, shape: Shape) {
  if (
    !frameLengths.includes(size) ||
    (shape !== 'hann' && shape !== 'rectangular')
  )
    throw new RangeError('Unsupported analysis window');
  return Float64Array.from({ length: size }, (_, i) =>
    shape === 'hann' ? Math.sin((Math.PI * i) / size) ** 2 : 1,
  );
}

/** Iterative radix-2 butterflies, bit-reversed input order. */
export function spectrum(samples: Float64Array, shape: Shape) {
  const n = samples.length;
  const w = weights(n, shape);
  const re = new Float64Array(n),
    im = new Float64Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    if (!Number.isFinite(samples[i]) || Math.abs(samples[i]) > 1)
      throw new RangeError('Invalid analysis data');
    let dst = 0;
    for (let p = 1; p < n; p *= 2) dst = 2 * dst + Number((i & p) !== 0);
    re[dst] = w[i] * samples[i];
    sum += w[i];
  }
  for (let width = 2; width <= n; width *= 2) {
    for (let j = 0; j < width / 2; j++) {
      const a = (2 * Math.PI * j) / width;
      const c = Math.cos(a),
        s = Math.sin(a);
      for (let i = j; i < n; i += width) {
        const other = i + width / 2;
        const real = c * re[other] + s * im[other];
        const imag = c * im[other] - s * re[other];
        re[other] = re[i] - real;
        im[other] = im[i] - imag;
        re[i] += real;
        im[i] += imag;
      }
    }
  }
  // One-sided linear amplitude. DC and Nyquist have no separate mirror bin.
  return Float64Array.from(
    { length: n / 2 + 1 },
    (_, i) =>
      ((i === 0 || i === n / 2 ? 1 : 2) * Math.hypot(re[i], im[i])) / sum,
  );
}

export function inspectTone(f: number, size: number, shape: Shape) {
  if (!probeTones.includes(f) || !frameLengths.includes(size))
    throw new RangeError('Unsupported spectral example');
  const signal = Float64Array.from({ length: size }, (_, i) =>
    Math.cos((2 * Math.PI * f * i) / analysisRate),
  );
  const bins = spectrum(signal, shape);
  const grid = analysisRate / size;
  const strongest = bins.indexOf(Math.max(...bins));
  let remote = 0;
  for (let i = 0; i < bins.length; i++) {
    if (Math.abs(i * grid - f) >= 128) remote = Math.max(remote, bins[i]);
  }
  return { grid, bins, strongest, remote, cycles: f / grid };
}

export function spectrogram(size: number, shape: Shape) {
  if (!frameLengths.includes(size))
    throw new RangeError('Invalid frame length');
  const signal = Float64Array.from({ length: 1024 }, (_, i) =>
    transition(i / analysisRate),
  );
  return Array.from({ length: (signal.length - size) / hop + 1 }, (_, i) => {
    const start = i * hop;
    const bins = spectrum(signal.subarray(start, start + size), shape);
    return {
      from: (1000 * start) / analysisRate,
      to: (1000 * (start + size)) / analysisRate,
      bins,
      lower: bins[(512 * size) / analysisRate],
      upper: bins[(768 * size) / analysisRate],
    };
  });
}

export const samplingListening: readonly ListenStep[] = [
  {
    label: t('Source · 900 Hz', 'Источник · 900 Гц', 'Quelle · 900 Hz'),
    synth: () => previewTone(900),
  },
  {
    label: t(
      'Folded · 300 Hz',
      'После наложения · 300 Гц',
      'Gespiegelt · 300 Hz',
    ),
    synth: () => previewTone(300),
  },
  {
    label: t('4 bits', '4 бита', '4 Bit'),
    synth: () => previewDepth(4, 0.14, false),
  },
  {
    label: t('4 bits with dither', '4 бита с дизерингом', '4 Bit mit Dither'),
    synth: () => previewDepth(4, 0.14, true),
  },
];

function number(value: number) {
  const en = String(value),
    local = en.replace('.', ',');
  return t(en, local, local);
}

function choice(
  prompt: LocalText,
  hints: [LocalText, LocalText],
  options: [LocalText, LocalText][],
  answer: number,
): StudyQuestion {
  return {
    prompt,
    hints,
    options: options.map(([label, feedback]) => ({ label, feedback })),
    answer,
  };
}

function aliasTask(i: number) {
  const [fs, f] = [
    [1200, 750],
    [1600, 900],
    [2400, 1700],
    [1200, 1100],
  ][i];
  const folded = foldedHz(f, fs);
  return choice(
    t(
      `A ${f} Hz cosine is sampled ${fs} times per second without filtering. Which lower frequency in Hz gives the same samples?`,
      `Косинус ${f} Гц записан без фильтра при ${fs} отсчётах в секунду. Какая более низкая частота в герцах даст те же отсчёты?`,
      `Ein Kosinus mit ${f} Hz wird ungefiltert ${fs}-mal pro Sekunde abgetastet. Welche tiefere Frequenz in Hz liefert dieselben Werte?`,
    ),
    [
      t(
        'Find half the sample rate. The input is above this boundary.',
        'Найдите половину частоты дискретизации. Входной тон выше этой границы.',
        'Halbiere die Abtastrate. Der Eingangston liegt darüber.',
      ),
      t(
        'The source is below the sample rate. Reflect it across the halfway point.',
        'Тон ниже частоты дискретизации. Отразите его относительно границы.',
        'Der Ton liegt unter der Abtastrate. Spiegle ihn an der halben Abtastrate.',
      ),
    ],
    [
      [
        number(fs / 2),
        t(
          'That is the reflection axis. Continue the same distance below it.',
          'Это ось отражения. Отложите ещё такое же расстояние вниз.',
          'Das ist die Spiegelachse. Gehe noch dieselbe Strecke nach unten.',
        ),
      ],
      [
        number(folded),
        t(
          `${fs} − ${f} = ${folded} Hz. Both cosines coincide at the sample instants.`,
          `${fs} − ${f} = ${folded} Гц. Оба косинуса совпадают в моменты отсчётов.`,
          `${fs} − ${f} = ${folded} Hz. Beide Kosinuskurven stimmen an den Abtastpunkten überein.`,
        ),
      ],
      [
        number(f - fs / 2),
        t(
          'That is the distance above the boundary. Subtract it from the boundary.',
          'Это расстояние от границы до исходного тона. Вычтите его из граничной частоты.',
          'Das ist der Abstand zur Grenze. Ziehe ihn von der Grenzfrequenz ab.',
        ),
      ],
    ],
    1,
  );
}

function depthTask(i: number) {
  const bits = [3, 4, 8, 12][i];
  return choice(
    t(
      `How many distinct integer codes can one ${bits}-bit sample use?`,
      `Сколько разных целых кодов доступно для одного отсчёта разрядностью ${bits} бит?`,
      `Wie viele verschiedene ganzzahlige Codes hat ein Abtastwert mit ${bits} Bit?`,
    ),
    [
      t(
        'One bit can be zero or one.',
        'У одного бита два значения, ноль и единица.',
        'Ein Bit kann null oder eins sein.',
      ),
      t(
        'Double the number of codes for every added bit.',
        'Каждый новый бит удваивает число кодов.',
        'Jedes weitere Bit verdoppelt die Zahl der Codes.',
      ),
    ],
    [
      [
        number(2 ** bits),
        t(
          `2 to the power ${bits} gives ${2 ** bits} codes, including zero.`,
          `Два в степени ${bits} даёт ${2 ** bits} кодов, включая ноль.`,
          `2 hoch ${bits} ergibt ${2 ** bits} Codes einschließlich null.`,
        ),
      ],
      [
        number(2 ** bits - 1),
        t(
          'That is the largest unsigned code. Start counting at zero.',
          'Это самый большой беззнаковый код. Счёт начинается с нуля.',
          'Das ist der größte vorzeichenlose Code. Zähle ab null.',
        ),
      ],
      [
        number(2 ** (bits - 1)),
        t(
          'That many codes fit in one bit less. Include both signs of the signed range.',
          'Столько кодов доступно при разрядности на бит меньше. Учтите обе половины диапазона.',
          'So viele Codes gibt es mit einem Bit weniger. Berücksichtige beide Hälften des Bereichs.',
        ),
      ],
    ],
    0,
  );
}

function binTask(i: number) {
  const fs = [4096, 4096, 8000, 48000][i],
    n = [64, 256, 200, 1200][i];
  return choice(
    t(
      `A ${n}-point DFT analyses ${n} samples at ${fs} samples/s. What is the bin spacing in Hz?`,
      `ДПФ по ${n} отсчётам без дополнения нулями при ${fs} отсчётах в секунду. Каков шаг сетки в герцах?`,
      `Eine DFT mit ${n} Punkten untersucht ${n} Werte bei ${fs} Abtastungen pro Sekunde. Wie groß ist der Frequenzabstand in Hz?`,
    ),
    [
      t(
        'One extra cycle per frame separates adjacent frequencies.',
        'Соседние частоты различаются на один период за кадр.',
        'Benachbarte Frequenzen unterscheiden sich um eine Schwingung pro Abschnitt.',
      ),
      t(
        'Divide sample rate by frame length in samples.',
        'Разделите частоту дискретизации на число отсчётов в кадре.',
        'Teile die Abtastrate durch die Zahl der Abtastwerte im Abschnitt.',
      ),
    ],
    [
      [
        number(fs / 2),
        t(
          'That is the Nyquist boundary, well above the spacing.',
          'Это граница Найквиста, она намного выше шага сетки.',
          'Das ist die Nyquist-Grenze, deutlich größer als der Rasterabstand.',
        ),
      ],
      [
        number(fs / (2 * n)),
        t(
          'The full DFT already covers both signs. Halving the viewed range keeps the spacing.',
          'Полное ДПФ уже учитывает оба знака частоты. Показ половины диапазона сохраняет шаг.',
          'Die DFT enthält beide Frequenzvorzeichen. Eine einseitige Anzeige behält den Abstand bei.',
        ),
      ],
      [
        number(fs / n),
        t(
          `${fs} ÷ ${n} = ${fs / n} Hz. Nearby tones may still overlap under a wide window peak.`,
          `${fs} ÷ ${n} = ${fs / n} Гц. У близких тонов широкие пики могут перекрываться.`,
          `${fs} ÷ ${n} = ${fs / n} Hz. Breite Spitzen naher Töne können sich trotzdem überlappen.`,
        ),
      ],
    ],
    2,
  );
}

const interpretation = [
  choice(
    t(
      'One pure 528 Hz tone fills many bins in a 128-sample frame at 4096 samples/s. Why?',
      'Один чистый тон 528 Гц дал много линий в кадре из 128 отсчётов при 4096 отсчётах в секунду. Почему?',
      'Ein reiner Ton von 528 Hz belegt bei 4096 Abtastungen pro Sekunde und 128 Werten viele Linien. Warum?',
    ),
    [
      t(
        'Find the spacing and divide 528 by it.',
        'Найдите шаг сетки и разделите на него 528.',
        'Bestimme den Rasterabstand und teile 528 durch ihn.',
      ),
      t(
        'The frame holds 16.5 cycles. Try another length before adding more source tones.',
        'В кадре 16,5 периода. Проверьте другую длину, прежде чем предполагать другие тоны.',
        'Im Abschnitt liegen 16,5 Perioden. Prüfe eine andere Länge, bevor du weitere Töne annimmst.',
      ),
    ],
    [
      [
        t(
          'Every line is another harmonic.',
          'Каждая линия — новая гармоника.',
          'Jede Linie ist eine weitere Harmonische.',
        ),
        t(
          'A harmonic must have an integer frequency ratio to its fundamental. Neighbouring bins generally do not.',
          'Частота гармоники кратна основной. У соседних ячеек такого отношения обычно нет.',
          'Eine Harmonische hat ein ganzzahliges Verhältnis zur Grundfrequenz. Benachbarte Linien erfüllen das meist nicht.',
        ),
      ],
      [
        t(
          'The source is above Nyquist.',
          'Источник выше границы Найквиста.',
          'Die Quelle liegt über der Nyquist-Grenze.',
        ),
        t(
          'The boundary is 2048 Hz. The tone lies below it.',
          'Граница равна 2048 Гц. Тон ниже неё.',
          'Die Grenze liegt bei 2048 Hz. Der Ton liegt darunter.',
        ),
      ],
      [
        t(
          'Leakage from a tone between bins.',
          'Утечка от тона между ячейками.',
          'Leckeffekt bei einem Ton zwischen den Rasterpunkten.',
        ),
        t(
          'At 256 samples it fits 33 cycles. A rectangular frame now concentrates the tone on one positive bin.',
          'В 256 отсчётах укладываются 33 периода. С прямоугольным окном тон приходится на одну положительную частоту сетки.',
          'Bei 256 Werten passen 33 Perioden hinein. Mit Rechteckfenster liegt der Ton jetzt auf einem positiven Rasterpunkt.',
        ),
      ],
    ],
    2,
  ),
  choice(
    t(
      'A quiet fade sounds rough after rounding. Which change can make the error less tied to the tone?',
      'После округления тихое затухание звучит неровно. Как ослабить зависимость ошибки от тона?',
      'Ein leises Ausklingen wirkt nach der Rundung rau. Was kann die Bindung des Fehlers an den Ton verringern?',
    ),
    [
      t(
        'Focus on the moment when the code is chosen.',
        'Подумайте о моменте выбора кода.',
        'Denke an den Moment der Codewahl.',
      ),
      t(
        'A small random addition can change which code is reached.',
        'Малая случайная добавка влияет на выбор кода.',
        'Ein kleiner Zufallszusatz kann die Codewahl beeinflussen.',
      ),
    ],
    [
      [
        t(
          'Add triangular dither before rounding.',
          'Добавить треугольный дизер перед округлением.',
          'Dreiecksverteiltes Dither vor der Rundung addieren.',
        ),
        t(
          'The random addition changes rounding decisions. A noise floor remains.',
          'Случайная добавка влияет на округление. При этом остаётся шумовой фон.',
          'Der Zufallszusatz beeinflusst die Rundung. Ein Rauschpegel bleibt.',
        ),
      ],
      [
        t(
          'Add noise only after rounding.',
          'Добавить шум только после округления.',
          'Rauschen erst nach der Rundung addieren.',
        ),
        t(
          'The codes were already chosen. Added noise cannot change those decisions.',
          'Коды уже выбраны. Поздняя добавка не изменит принятые решения.',
          'Die Codes stehen bereits fest. Späteres Rauschen ändert diese Entscheidungen nicht.',
        ),
      ],
      [
        t(
          'Change the spectrum display.',
          'Сменить вид спектра.',
          'Die Spektrumanzeige ändern.',
        ),
        t(
          'The display changes the view. The stored codes stay the same.',
          'Изменится вид графика. Записанные коды останутся прежними.',
          'Die Darstellung ändert sich. Die gespeicherten Codes bleiben gleich.',
        ),
      ],
    ],
    0,
  ),
  choice(
    t(
      'A spectrogram mark moves up as you read to the right. Our axes use seconds and Hz. What increases?',
      'На спектрограмме след поднимается слева направо. На осях секунды и герцы. Что растёт?',
      'Eine Spur steigt im Spektrogramm von links nach rechts. Die Achsen zeigen Sekunden und Hz. Was steigt?',
    ),
    [
      t(
        'One column is the spectrum of one short frame.',
        'Один столбец — спектр короткого кадра.',
        'Eine Spalte zeigt das Spektrum eines kurzen Abschnitts.',
      ),
      t(
        'The vertical scale shows cycles per second.',
        'Вертикальная шкала показывает число циклов в секунду.',
        'Die senkrechte Skala zeigt Schwingungen pro Sekunde.',
      ),
    ],
    [
      [
        t(
          'Necessarily loudness.',
          'Обязательно громкость.',
          'Zwingend die Lautheit.',
        ),
        t(
          'Vertical position encodes frequency. Shading shows magnitude, with no direct loudness reading.',
          'Высота отметки кодирует частоту. Оттенок показывает величину спектра. Громкость напрямую не измеряется.',
          'Die Höhe codiert Frequenz. Die Schattierung zeigt den Betrag. Lautheit wird nicht direkt gemessen.',
        ),
      ],
      [
        t(
          'Frequency of that trace.',
          'Частота этого следа.',
          'Frequenz dieser Spur.',
        ),
        t(
          'Later columns have the mark at a higher frequency.',
          'В более поздних столбцах отметка стоит на более высокой частоте.',
          'In späteren Spalten liegt die Spur bei höheren Frequenzen.',
        ),
      ],
      [
        t('Bit depth.', 'Разрядность.', 'Bittiefe.'),
        t(
          'A spectrogram axis here gives no sample code length.',
          'Длина кода отсчёта здесь на осях не отложена.',
          'Keine Achse zeigt hier die Wortlänge eines Abtastwerts.',
        ),
      ],
    ],
    1,
  ),
  choice(
    t(
      'You must locate a very brief change in a note. Which trade-off helps?',
      'Нужно найти момент очень короткой смены звука. Какой компромисс поможет?',
      'Du suchst den Zeitpunkt eines sehr kurzen Tonwechsels. Welcher Kompromiss hilft?',
    ),
    [
      t(
        'A frame mixes all sounds inside its duration.',
        'Кадр включает звуки за всю свою длительность.',
        'Ein Abschnitt umfasst alle Klänge seiner Dauer.',
      ),
      t(
        'Keep the hop small enough to follow the change.',
        'Оставьте достаточно малый сдвиг между кадрами, чтобы следить за сменой.',
        'Wähle auch den Abstand der Abschnitte klein genug für den Wechsel.',
      ),
    ],
    [
      [
        t(
          'Longer frames for sharper timing.',
          'Удлинить кадр для точной привязки во времени.',
          'Längere Abschnitte für genauere Zeitangaben.',
        ),
        t(
          'A long frame can include more sound before and after the change.',
          'В длинный кадр может попасть больше звука до и после смены.',
          'Ein langer Abschnitt kann mehr Klang vor und nach dem Wechsel enthalten.',
        ),
      ],
      [
        t(
          'More bits guarantee faster timing.',
          'Повышение разрядности ускорит анализ во времени.',
          'Mehr Bit garantieren genauere Zeitangaben.',
        ),
        t(
          'Bit depth controls the amplitude grid. Window length and hop still matter.',
          'Разрядность задаёт сетку амплитуд. Время определяется также окном и сдвигом.',
          'Die Bittiefe bestimmt das Amplitudenraster. Fensterlänge und Schrittweite bleiben wichtig.',
        ),
      ],
      [
        t(
          'Shorter frames and coarser frequency spacing.',
          'Укоротить кадр ценой более редкой сетки частот.',
          'Kürzere Abschnitte mit gröberem Frequenzraster.',
        ),
        t(
          'At one sample rate, halving the frame halves its duration and doubles bin spacing for this DFT.',
          'При прежней частоте дискретизации вдвое более короткий кадр вдвое увеличит шаг сетки такого ДПФ.',
          'Bei gleicher Abtastrate halbiert sich die Dauer und der Rasterabstand dieser DFT verdoppelt sich.',
        ),
      ],
    ],
    2,
  ),
];

export function samplingQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Invalid question index');
  const i = Math.floor(index / 4) % 4;
  switch (index % 4) {
    case 0:
      return aliasTask(i);
    case 1:
      return depthTask(i);
    case 2:
      return binTask(i);
    default:
      return interpretation[i];
  }
}
