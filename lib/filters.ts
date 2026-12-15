import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const filterRate = 12000;
export const fundamentals = [250, 500, 750];
export const levels = [0, 1, 2, 3, 4];
export const delays = [0, 1, 2];
export const filterNames = {
  flat: t('Flat', 'Без фильтра', 'Ungefiltert'),
  low: t('Low-pass', 'ФНЧ', 'Tiefpass'),
  high: t('High-pass', 'ФВЧ', 'Hochpass'),
  band: t('Band-pass', 'Полосовой', 'Bandpass'),
};
export type FilterKind = keyof typeof filterNames;
export const kinds = Object.keys(filterNames) as FilterKind[];
export type Patch = {
  base: number;
  weights: readonly number[];
  kind: FilterKind;
  delay: number;
};
export const initialPatch: Patch = {
  base: 500,
  weights: [3, 3, 3, 3, 3, 3],
  kind: 'flat',
  delay: 0,
};

function validate(p: Patch) {
  if (
    !fundamentals.includes(p.base) ||
    !kinds.includes(p.kind) ||
    !delays.includes(p.delay) ||
    p.weights.length !== 6 ||
    Array.from(p.weights).some((a) => !levels.includes(a))
  )
    throw new RangeError(
      'Choose six supported partial levels, base, filter and delay',
    );
}

/** Non-negative magnitude and continuous phase in degrees. A spectral null has no phase. */
export function response(kind: FilterKind, delay: number, hz: number) {
  if (
    !kinds.includes(kind) ||
    !delays.includes(delay) ||
    !Number.isFinite(hz) ||
    hz < 0 ||
    hz > filterRate / 2
  )
    throw new RangeError(
      'Frequency outside the response plot or invalid filter',
    );
  const angle = (Math.PI * hz) / filterRate;
  let gain = 1;
  let phase = (-360 * delay * hz) / filterRate;
  switch (kind) {
    case 'low':
      gain = Math.cos(angle);
      phase -= (180 * hz) / filterRate;
      break;
    case 'high':
      gain = Math.sin(angle);
      phase += 90 - (180 * hz) / filterRate;
      break;
    case 'band':
      gain = Math.sin(2 * angle);
      phase += 90 - (360 * hz) / filterRate;
      break;
  }
  if (
    (hz === 0 && (kind === 'high' || kind === 'band')) ||
    (hz === filterRate / 2 && (kind === 'low' || kind === 'band'))
  )
    return { gain: 0, phase: null };
  return { gain, phase: phase === 0 ? 0 : phase };
}

export function spectrum(p: Patch) {
  validate(p);
  return p.weights.map((input, i) => {
    const hz = p.base * (i + 1);
    const { gain, phase } = response(p.kind, p.delay, hz);
    return { hz, input, gain, phase, output: input * gain };
  });
}

/** Run the short causal filter on a periodic source, including its prehistory. Fade after filtering. */
export function renderPatch(p: Patch) {
  validate(p);
  const pcm = new Float32Array(14400);
  const signal = (n: number) => {
    const angle = (2 * Math.PI * p.base * n) / filterRate;
    let x = 0;
    for (let k = 0; k < 6; k++) x += p.weights[k] * Math.sin(angle * (k + 1));
    return x * 0.025;
  };
  let two = signal(-p.delay - 2);
  let one = signal(-p.delay - 1);
  for (let n = 0; n < pcm.length; n++) {
    const current = signal(n - p.delay);
    let sample = current;
    switch (p.kind) {
      case 'low':
        sample = (current + one) / 2;
        break;
      case 'high':
        sample = (current - one) / 2;
        break;
      case 'band':
        sample = (current - two) / 2;
        break;
    }
    const edge = Math.min(n, pcm.length - n - 1, 360);
    pcm[n] = sample * (0.5 - 0.5 * Math.cos((Math.PI * edge) / 360));
    two = one;
    one = current;
  }
  return { sampleRate: filterRate, pcm };
}

const source = t('Source', 'Источник', 'Quelle');
function preview(input: Patch, label: LocalText): ListenStep {
  const fixed = { ...input, weights: [...input.weights] };
  return { label, synth: () => renderPatch(fixed) };
}
export function filterSteps(p: Patch): readonly ListenStep[] {
  validate(p);
  if (!p.weights.some(Boolean)) return [];
  const dry = preview({ ...p, kind: 'flat', delay: 0 }, source);
  if (p.kind === 'flat' && p.delay === 0) return [dry];
  return [dry, preview(p, t('Output', 'Выход', 'Ausgang'))];
}
export const filtersListening: readonly ListenStep[] = [
  preview(initialPatch, source),
  preview({ ...initialPatch, kind: 'low' }, filterNames.low),
  preview({ ...initialPatch, kind: 'high' }, filterNames.high),
];

export const reasons = {
  band: t(
    'The middle passes best.',
    'Середина проходит лучше.',
    'Die Mitte kommt am besten durch.',
  ),
  flat: t(
    'Only phase changes.',
    'Меняется только фаза.',
    'Nur die Phase ändert sich.',
  ),
  high: t(
    'The low end loses more.',
    'Низ ослаблен сильнее.',
    'Die Tiefen verlieren mehr.',
  ),
  low: t(
    'The high end loses more.',
    'Верх ослаблен сильнее.',
    'Die Höhen verlieren mehr.',
  ),
};

type Challenge = Patch & {
  goal: LocalText;
  hint: LocalText;
  explanation: LocalText;
};
export const challenges: readonly Challenge[] = [
  {
    base: 500,
    weights: [4, 3, 2, 1, 0, 0],
    kind: 'low',
    delay: 0,
    goal: t(
      'At 500 Hz use the first four harmonics only. Start at 4 and drop one unit per rank. Soften the upper harmonics more. No extra delay.',
      'При 500 Гц оставьте первые четыре гармоники. Начните с 4 и убавляйте по единице с каждым номером. Сильнее ослабьте верхние гармоники. Без дополнительной задержки.',
      'Nutze bei 500 Hz nur die ersten vier Harmonischen. Beginne mit 4 und gehe je Ordnung eine Stufe tiefer. Dämpfe die oberen Harmonischen stärker. Keine zusätzliche Verzögerung.',
    ),
    hint: t(
      'The last active line is at 2000 Hz. Look for a falling gain curve.',
      'Последняя активная линия на 2000 Гц. Ищите нисходящую кривую усиления.',
      'Die letzte aktive Linie liegt bei 2000 Hz. Suche eine fallende Verstärkungskurve.',
    ),
    explanation: t(
      'The low-pass has a smaller gain at 2000 Hz than at 500 Hz. The descending source becomes steeper.',
      'У ФНЧ коэффициент передачи на 2000 Гц меньше, чем на 500 Гц. Спад спектра источника стал круче.',
      'Der Tiefpass verstärkt 2000 Hz weniger als 500 Hz. Das fallende Ausgangsspektrum wird steiler.',
    ),
  },
  {
    base: 750,
    weights: [4, 0, 3, 0, 2, 0],
    kind: 'high',
    delay: 0,
    goal: t(
      'At 750 Hz use only odd ranks, with levels 4, 3 and 2 in order. Use a gain that rises over the whole frequency range. No extra delay.',
      'При 750 Гц оставьте только нечётные номера с уровнями 4, 3 и 2 по порядку. Коэффициент передачи должен расти во всём диапазоне. Без дополнительной задержки.',
      'Nutze bei 750 Hz nur ungerade Ordnungen mit den Stufen 4, 3 und 2. Die Verstärkung soll durchgehend steigen. Keine zusätzliche Verzögerung.',
    ),
    hint: t(
      'Leave 1500, 3000 and 4500 Hz empty. Look for a curve rising all the way to 6000 Hz.',
      'Оставьте пустыми 1500, 3000 и 4500 Гц. Ищите кривую, растущую до 6000 Гц.',
      'Lass 1500, 3000 und 4500 Hz frei. Suche eine Kurve, die bis 6000 Hz steigt.',
    ),
    explanation: t(
      'The high-pass has increasing gain. Gaps at even ranks stay empty.',
      'Коэффициент передачи ФВЧ растёт с частотой. Пробелы на чётных номерах сохранились.',
      'Die Verstärkung des Hochpasses steigt mit der Frequenz. Die Lücken bei geraden Ordnungen bleiben.',
    ),
  },
  {
    base: 750,
    weights: [0, 3, 0, 3, 0, 3],
    kind: 'band',
    delay: 0,
    goal: t(
      'At 750 Hz set only 1500, 3000 and 4500 Hz to 3. Preserve the middle line and attenuate both neighbours. No extra delay.',
      'При 750 Гц задайте уровень 3 только на 1500, 3000 и 4500 Гц. Сохраните среднюю линию и ослабьте обе соседние. Без дополнительной задержки.',
      'Setze bei 750 Hz nur 1500, 3000 und 4500 Hz auf 3. Erhalte die mittlere Linie und dämpfe beide Nachbarn. Keine zusätzliche Verzögerung.',
    ),
    hint: t(
      'Divide each listed frequency by 750. The gain must peak at 3000 Hz.',
      'Разделите каждую заданную частоту на 750. Максимум передачи нужен на 3000 Гц.',
      'Teile jede genannte Frequenz durch 750. Das Maximum der Verstärkung muss bei 3000 Hz liegen.',
    ),
    explanation: t(
      'The band-pass preserves the level 3 at 3000 Hz. The other two lines both fall to about 2.12.',
      'Полосовой фильтр сохраняет уровень 3 на 3000 Гц. Обе соседние линии снижаются примерно до 2,12.',
      'Der Bandpass erhält Stufe 3 bei 3000 Hz. Die Nachbarn sinken beide auf etwa 2,12.',
    ),
  },
  {
    base: 500,
    weights: [0, 4, 0, 0, 0, 2],
    kind: 'flat',
    delay: 1,
    goal: t(
      'At 500 Hz use only 1000 Hz at level 4 and 3000 Hz at level 2. Keep every amplitude and shift the 3000 Hz phase by −90°.',
      'При 500 Гц оставьте только 1000 Гц на уровне 4 и 3000 Гц на уровне 2. Сохраните все амплитуды и сдвиньте фазу на 3000 Гц на −90°.',
      'Nutze bei 500 Hz nur 1000 Hz auf Stufe 4 und 3000 Hz auf Stufe 2. Erhalte alle Amplituden und verschiebe die Phase bei 3000 Hz um −90°.',
    ),
    hint: t(
      'Keep gain at one. A cycle at 3000 Hz takes four samples here.',
      'Оставьте коэффициент передачи равным единице. На 3000 Гц здесь четыре отсчёта за период.',
      'Halte die Verstärkung bei eins. Bei 3000 Hz umfasst eine Periode hier vier Abtastschritte.',
    ),
    explanation: t(
      'One extra sample delays 3000 Hz by a quarter cycle and 1000 Hz by a twelfth. Both amplitudes stay fixed.',
      'Один отсчёт задерживает тон 3000 Гц на четверть периода, а тон 1000 Гц — на двенадцатую часть. Амплитуды сохранились.',
      'Ein Abtastschritt verzögert 3000 Hz um eine Viertelperiode und 1000 Hz um eine Zwölftelperiode. Beide Amplituden bleiben gleich.',
    ),
  },
];

export function assessPatch(goal: Challenge, p: Patch, reason: string) {
  validate(p);
  const retry = (feedback: LocalText) => ({ correct: false, feedback });
  if (goal.base !== p.base)
    return retry(
      t(
        'Set the reference to ' +
          goal.base +
          ' Hz first. Every line moves with it.',
        'Сначала установите опору ' +
          goal.base +
          ' Гц. За ней сдвинутся все линии.',
        'Stelle zuerst den Bezug auf ' +
          goal.base +
          ' Hz. Alle Linien verschieben sich mit ihm.',
      ),
    );
  const i = p.weights.findIndex((a, k) => a !== goal.weights[k]);
  if (i >= 0) {
    const freq = (i + 1) * p.base,
      target = goal.weights[i];
    return retry(
      t(
        'Check the input at ' +
          freq +
          ' Hz. Harmonic ' +
          (i + 1) +
          ' needs level ' +
          target +
          ' before filtering.',
        'Проверьте вход на ' +
          freq +
          ' Гц. Гармонике № ' +
          (i + 1) +
          ' нужен уровень ' +
          target +
          ' до фильтра.',
        'Prüfe den Eingang bei ' +
          freq +
          ' Hz. Die Harmonische Nr. ' +
          (i + 1) +
          ' braucht vor dem Filter Stufe ' +
          target +
          '.',
      ),
    );
  }
  if (goal.kind !== p.kind)
    return retry(
      t(
        'The source matches. ' + goal.hint.en,
        'Источник совпал. ' + goal.hint.ru,
        'Die Quelle stimmt. ' + goal.hint.de,
      ),
    );
  if (goal.delay !== p.delay)
    return retry(
      t(
        'The magnitudes match. Check the extra delay. Each sample shifts 3000 Hz by −90°.',
        'Амплитуды совпали. Проверьте дополнительную задержку. Каждый отсчёт сдвигает фазу на 3000 Гц на −90°.',
        'Die Beträge stimmen. Prüfe die zusätzliche Verzögerung. Jeder Schritt verschiebt die Phase bei 3000 Hz um −90°.',
      ),
    );
  if (reason !== p.kind)
    return retry(
      t(
        'The signal matches. Explain it using the gain across the whole frequency range and the phase curve.',
        'Сигнал совпал. Обоснуйте ответ по коэффициенту передачи во всём диапазоне частот и по фазовой кривой.',
        'Das Signal stimmt. Begründe es mit der Verstärkung über den gesamten Frequenzbereich und dem Phasengang.',
      ),
    );
  return { correct: true, feedback: goal.explanation };
}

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
const hz = (n: number) => t(n + ' Hz', n + ' Гц', n + ' Hz');
export function filtersQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 8);
  const base = fundamentals[round % 3],
    rank = 3 + (round % 4);
  const amount = 2 + 2 * (round % 2);
  switch (index % 8) {
    case 0:
      return task(
        t(
          'An additive bank starts at ' +
            base +
            ' Hz. Which line is harmonic ' +
            rank +
            '?',
          'Опорная частота ' +
            base +
            ' Гц. Где гармоника № ' +
            rank +
            ' при аддитивном синтезе?',
          'Eine additive Bank beginnt bei ' +
            base +
            ' Hz. Wo liegt die Harmonische Nr. ' +
            rank +
            '?',
        ),
        t('Start counting at one.', 'Считайте от единицы.', 'Zähle ab eins.'),
        t(
          'Multiply the reference by the harmonic number.',
          'Умножьте опорную частоту на номер гармоники.',
          'Multipliziere die Bezugsfrequenz mit der Ordnungszahl.',
        ),
        hz(base * rank),
        hz(base * (rank - 1)),
        t(
          'That gives the preceding harmonic. The fundamental is harmonic 1.',
          'Это предыдущая гармоника. Основной тон имеет номер 1.',
          'Das ergibt die vorherige Harmonische. Der Grundton trägt die Nummer 1.',
        ),
      );
    case 1:
      return task(
        t(
          'The input amplitude is ' +
            amount +
            ' and the gain is 0.5. What is the output amplitude?',
          'Амплитуда на входе ' +
            amount +
            ', коэффициент передачи 0,5. Какова амплитуда на выходе?',
          'Die Eingangsamplitude beträgt ' +
            amount +
            ', die Verstärkung 0,5. Wie groß ist die Ausgangsamplitude?',
        ),
        t(
          'A gain of one leaves the amplitude alone.',
          'При единичном коэффициенте амплитуда сохраняется.',
          'Bei Verstärkung eins bleibt die Amplitude gleich.',
        ),
        t(
          'Multiply by one half.',
          'Умножьте на одну вторую.',
          'Multipliziere mit einem Halb.',
        ),
        t(String(amount / 2), String(amount / 2), String(amount / 2)),
        t(String(amount * 2), String(amount * 2), String(amount * 2)),
        t(
          'Dividing by the gain would reconstruct the input from an output.',
          'Делением на коэффициент восстанавливают вход по выходу.',
          'Durch Division erhält man aus dem Ausgang den Eingang.',
        ),
      );
    case 2:
      return task(
        t(
          'Two harmonics start equally strong. Which filter makes the lower one stronger than the higher one?',
          'Две гармоники одинаково сильны на входе. После какого фильтра нижняя будет сильнее верхней?',
          'Zwei Harmonische sind anfangs gleich stark. Bei welchem Filter bleibt die tiefere stärker als die höhere?',
        ),
        t(
          'Read the gain curve from left to right.',
          'Читайте кривую передачи слева направо.',
          'Lies die Verstärkung von links nach rechts.',
        ),
        t(
          'The averaging filter increasingly attenuates higher frequencies.',
          'Фильтр усреднения сильнее ослабляет высокие частоты.',
          'Der Mittelwertfilter dämpft höhere Frequenzen stärker.',
        ),
        filterNames.low,
        filterNames.high,
        t(
          'The high-pass favours faster changes.',
          'ФВЧ лучше пропускает быстрые изменения.',
          'Der Hochpass lässt schnelle Änderungen besser durch.',
        ),
      );
    case 3:
      return task(
        t(
          'Keep 3000 Hz but reduce 1500 and 4500 Hz. Which lab filter fits?',
          'Нужно сохранить 3000 Гц и ослабить 1500 и 4500 Гц. Какой фильтр лаборатории подходит?',
          'Erhalte 3000 Hz und dämpfe 1500 und 4500 Hz. Welches Laborfilter passt?',
        ),
        t('Find the peak.', 'Найдите вершину кривой.', 'Suche das Maximum.'),
        t(
          'Our band-pass reaches unity at 3000 Hz and drops on both sides.',
          'У полосового фильтра здесь единица на 3000 Гц и спад по обе стороны.',
          'Unser Bandpass erreicht bei 3000 Hz eins und fällt auf beiden Seiten ab.',
        ),
        filterNames.band,
        filterNames.high,
        t(
          'The high-pass would pass 4500 Hz more strongly than 3000 Hz.',
          'ФВЧ пропустил бы 4500 Гц сильнее, чем 3000 Гц.',
          'Der Hochpass würde 4500 Hz stärker durchlassen als 3000 Hz.',
        ),
      );
    case 4: {
      const count = 1 + (round % 2),
        phase = 90 * count;
      return task(
        t(
          'At 12000 samples per second, delay a 3000 Hz sine by ' +
            count +
            (count === 1 ? ' sample interval' : ' sample intervals') +
            '. What is its unwrapped phase shift?',
          'При 12000 отсчётах в секунду синусоида 3000 Гц задержана на ' +
            count +
            (count === 1 ? ' интервал' : ' интервала') +
            ' дискретизации. Каков сдвиг развёрнутой фазы?',
          'Bei 12000 Abtastungen pro Sekunde wird ein Sinus von 3000 Hz um ' +
            count +
            (count === 1 ? ' Abtastschritt' : ' Abtastschritte') +
            ' verzögert. Wie groß ist die entfaltete Phasenverschiebung?',
        ),
        t(
          'How many samples fit in one period?',
          'Сколько отсчётов в одном периоде?',
          'Wie viele Abtastwerte passen in eine Periode?',
        ),
        t(
          'Four samples make 360°. A delay subtracts 90° per sample.',
          'Четыре отсчёта дают 360°. Задержка вычитает по 90° за отсчёт.',
          'Vier Schritte ergeben 360°. Eine Verzögerung zieht pro Schritt 90° ab.',
        ),
        t('−' + phase + '°', '−' + phase + '°', '−' + phase + '°'),
        t('−' + phase / 2 + '°', '−' + phase / 2 + '°', '−' + phase / 2 + '°'),
        t(
          'That angle would fit a tone at half this frequency.',
          'Такой угол получился бы для вдвое меньшей частоты.',
          'Dieser Winkel ergäbe sich bei halber Frequenz.',
        ),
      );
    }
    case 5:
      return task(
        t(
          'A fixed linear filter acts on a steady harmonic sound. The input has no line at ' +
            base * 2 +
            ' Hz. What happens there?',
          'Постоянный линейный фильтр обрабатывает установившийся гармонический звук. На входе нет линии ' +
            base * 2 +
            ' Гц. Что будет на этой частоте?',
          'Ein festes lineares Filter verarbeitet einen eingeschwungenen Klang. Am Eingang fehlt ' +
            base * 2 +
            ' Hz. Was geschieht dort?',
        ),
        t(
          'Start with its amplitude of zero.',
          'Начните с нулевой амплитуды.',
          'Beginne mit Amplitude null.',
        ),
        t(
          'Zero times any finite gain stays zero.',
          'Ноль при умножении на конечный коэффициент остаётся нулём.',
          'Null mal eine endliche Verstärkung bleibt null.',
        ),
        t('The gap remains.', 'Пробел сохранится.', 'Die Lücke bleibt.'),
        t(
          'A new partial appears.',
          'Появится новый частичный тон.',
          'Ein neuer Teilton entsteht.',
        ),
        t(
          'A resonant peak can favour a present component. To add this missing line, edit the source.',
          'Резонансный пик может выделить имеющийся тон. Для добавления линии измените источник.',
          'Eine Resonanz kann einen vorhandenen Teilton betonen. Ergänze die fehlende Linie an der Quelle.',
        ),
      );
    case 6:
      return task(
        t(
          'An oscillator bank feeds a filter. Which stage uses subtractive synthesis?',
          'Группа генераторов подаёт звук на фильтр. На каком этапе используется субтрактивный синтез?',
          'Eine Oszillatorbank speist ein Filter. Welcher Schritt nutzt subtraktive Synthese?',
        ),
        t(
          'Follow the signal from the source.',
          'Проследите путь от источника.',
          'Folge dem Signal ab der Quelle.',
        ),
        t(
          'The filter reshapes a spectrum that is already present.',
          'Фильтр меняет форму уже существующего спектра.',
          'Das Filter formt ein bereits vorhandenes Spektrum.',
        ),
        t('Filtering the mixture', 'Фильтрация смеси', 'Filtern der Mischung'),
        t(
          'Summing oscillator outputs',
          'Сложение сигналов генераторов',
          'Addieren der Oszillatorsignale',
        ),
        t(
          'Summing weighted sinusoids is additive synthesis.',
          'Сложение синусоид с заданными весами — аддитивный синтез.',
          'Gewichtete Sinustöne zu addieren ist additive Synthese.',
        ),
      );
    default:
      return task(
        t(
          'An adjacent-sample average has gain about 0.707 at 3000 Hz. A one-sample delay follows it. What changes there?',
          'У среднего соседних отсчётов на 3000 Гц коэффициент около 0,707. После него добавлена задержка в один отсчёт. Что изменится на этой частоте?',
          'Die Mittelung benachbarter Werte ergibt bei 3000 Hz etwa 0,707. Eine Verzögerung um einen Schritt folgt. Was ändert sich dort?',
        ),
        t(
          'Read the two plots separately.',
          'Прочтите два графика по отдельности.',
          'Lies die beiden Diagramme getrennt.',
        ),
        t(
          'Delay keeps the gain and moves phase from −45° to −135° at this sample rate.',
          'Задержка сохраняет коэффициент и при нашей частоте дискретизации меняет фазу с −45° до −135°.',
          'Die Verzögerung erhält die Verstärkung und verschiebt hier die Phase von −45° auf −135°.',
        ),
        reasons.flat,
        t(
          'Only the amplitude changes.',
          'Меняется только амплитуда.',
          'Nur die Amplitude ändert sich.',
        ),
        t(
          'A pure delay shifts the waveform in time without reducing its height.',
          'Чистая задержка сдвигает волну во времени, сохраняя её размах.',
          'Eine reine Verzögerung verschiebt die Welle zeitlich, ihre Höhe bleibt erhalten.',
        ),
      );
  }
}
