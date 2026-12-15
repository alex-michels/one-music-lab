import type { AcousticSample } from './audio';
import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';

export const synthRate = 12000;
const tau = 2 * Math.PI;
export const voices = [1, 2, 3, 4];
export const modulators = [110, 330, 3200];
export const indices = [0, 1, 3];
export const sizes = [8, 32, 128];
export const lengths = [10, 20, 40];
export const densities = [10, 25, 50, 100];
export const targets = [220, 330, 440];
export const returns = [0.96, 0.99, 0.999];
export type SynthPatch = { voices: number } & (
  | { kind: 'fm'; modulator: number; index: number }
  | { kind: 'table'; size: number; linear: boolean }
  | { kind: 'grain'; length: number; density: number; hann: boolean }
  | { kind: 'string'; target: number; gain: number }
);

export const reference = {
  fm: { kind: 'fm', voices: 1, modulator: 110, index: 0 },
  table: { kind: 'table', voices: 1, size: 8, linear: false },
  grain: { kind: 'grain', voices: 1, length: 40, density: 25, hann: false },
  string: { kind: 'string', voices: 1, target: 440, gain: 0.96 },
} satisfies Record<SynthPatch['kind'], SynthPatch>;

function tableValue(wave: number[], position: number, linear: boolean) {
  const lower = Math.floor(position);
  const x = wave[lower];
  return linear
    ? x + (position - lower) * (wave[(lower + 1) % wave.length] - x)
    : x;
}

/** One second, complete grains only. The optional error figure compares one
 * unwindowed voice to a unit sine before mixing, independent of voice count. */
export function patchPlan(patch: SynthPatch) {
  const n = patch.voices;
  if (!voices.includes(n)) throw new RangeError('Select one to four voices');
  const tones = [1, 1.25, 1.5, 2]
    .slice(0, n)
    .map((r) => r * (patch.kind === 'string' ? patch.target : 440));
  switch (patch.kind) {
    case 'fm': {
      const { modulator, index } = patch;
      if (!modulators.includes(modulator) || !indices.includes(index))
        throw new RangeError('Unknown FM setting');
      const upper = 440 + 2 * modulator;
      return {
        ...patch,
        tones,
        deviation: index * modulator,
        lower: 440 - modulator,
        upper: 440 + modulator,
        second: upper,
        folded: Math.min(upper, synthRate - upper),
        evaluations: 2 * n * synthRate,
      };
    }
    case 'table': {
      const { size, linear } = patch;
      if (!sizes.includes(size) || typeof linear !== 'boolean')
        throw new RangeError('Unknown wavetable setting');
      const wave = Array.from({ length: size }, (_, i) =>
        Math.sin((tau * i) / size),
      );
      const step = (440 * size) / synthRate;
      let squared = 0;
      // One full cycle of sampling positions, 11 periods at 440 Hz.
      for (let i = 0; i < 300; i++) {
        const error =
          tableValue(
            wave,
            (((i * 440) % synthRate) * size) / synthRate,
            linear,
          ) - Math.sin((tau * 440 * i) / synthRate);
        squared += error * error;
      }
      return {
        ...patch,
        tones,
        wave,
        step,
        error: Math.sqrt(squared / 300),
        reads: n * synthRate * (linear ? 2 : 1),
      };
    }
    case 'grain': {
      const { length, density, hann } = patch;
      if (
        !lengths.includes(length) ||
        !densities.includes(density) ||
        typeof hann !== 'boolean'
      )
        throw new RangeError('Unknown grain setting');
      const width = (length * synthRate) / 1000;
      const hop = synthRate / density;
      const count = 1 + Math.floor((synthRate - width) / hop);
      return {
        ...patch,
        tones,
        width,
        hop,
        count,
        overlap: Math.ceil(width / hop),
        contributions: n * count * width,
      };
    }
    case 'string': {
      const { target, gain } = patch;
      if (!targets.includes(target) || !returns.includes(gain))
        throw new RangeError('Unknown string setting');
      const delays = tones.map((f) => Math.round(synthRate / f - 0.5));
      return {
        ...patch,
        tones,
        delays,
        actual: delays.map((d) => synthRate / (d + 0.5)),
        updates: delays.reduce((sum, d) => sum + synthRate - d - 1, 0),
      };
    }
    default:
      throw new RangeError('Unknown synthesis method');
  }
}
export type PatchPlan = ReturnType<typeof patchPlan>;

// Repeatable broad-band excitation with a fundamental and no DC bias.
function pluck(delay: number, gain: number) {
  const voice = new Float64Array(synthRate);
  let seed = 23;
  let mean = 0;
  for (let i = 0; i <= delay; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    voice[i] =
      0.5 * Math.sin((tau * i) / (delay + 0.5)) + 0.5 * (seed / 2147483648 - 1);
    mean += voice[i];
  }
  for (let i = 0; i <= delay; i++)
    voice[i] = (voice[i] - mean / (delay + 1)) / 2;
  for (let i = delay + 1; i < synthRate; i++) {
    voice[i] = (gain * (voice[i - delay] + voice[i - delay - 1])) / 2;
  }
  return voice;
}

export function renderPatch(patch: SynthPatch): AcousticSample {
  const p = patchPlan(patch);
  const pcm = new Float32Array(synthRate);
  p.tones.forEach((f, v) => {
    const phase = (tau * f) / synthRate;
    switch (p.kind) {
      case 'fm':
        for (let i = 0; i < synthRate; i++)
          pcm[i] += Math.sin(
            phase * i + p.index * Math.sin((tau * p.modulator * i) / synthRate),
          );
        break;
      case 'table':
        for (let i = 0; i < synthRate; i++)
          pcm[i] += tableValue(
            p.wave,
            (((i * f) % synthRate) * p.size) / synthRate,
            p.linear,
          );
        break;
      case 'grain':
        for (let j = 0; j < p.count; j++) {
          for (let i = 0; i < p.width; i++) {
            const win = p.hann
              ? Math.sin((Math.PI * i) / (p.width - 1)) ** 2
              : 1;
            pcm[j * p.hop + i] += (win * Math.cos(phase * i)) / p.overlap;
          }
        }
        break;
      case 'string': {
        const voice = pluck(p.delays[v], p.gain);
        for (let i = 0; i < synthRate; i++) pcm[i] += voice[i];
      }
    }
  });
  // A 5 ms ramp protects the two outer edges without masking internal grain joins.
  for (let i = 0; i < synthRate; i++)
    pcm[i] *= (0.32 * Math.min(60, i, synthRate - 1 - i)) / (60 * p.voices);
  return { sampleRate: synthRate, pcm };
}

export const synthesisListening: readonly ListenStep[] = [
  {
    label: t('FM · 110 Hz', 'FM · 110 Гц', 'FM · 110 Hz'),
    synth: () => renderPatch({ ...reference.fm, index: 3 }),
  },
  {
    label: t('Short table', 'Короткая таблица', 'Kurze Tabelle'),
    synth: () => renderPatch(reference.table),
  },
  {
    label: t(
      'Overlapping grains',
      'Гранулы с перекрытием',
      'Überlappende Grains',
    ),
    synth: () => renderPatch({ ...reference.grain, hann: true, density: 50 }),
  },
  {
    label: t('Plucked string', 'Щипок струны', 'Gezupfte Saite'),
    synth: () => renderPatch({ ...reference.string, gain: 0.999 }),
  },
];

type Item = {
  prompt: LocalText;
  hint: LocalText;
  label: LocalText;
  feedback: LocalText;
};
const sets: { hint: LocalText; items: [Item, Item, Item] }[] = [
  {
    hint: t(
      'Keep spacing, depth and sampling separate.',
      'Разделите шаг, девиацию и дискретизацию.',
      'Trenne Abstand, Hub und Abtastung.',
    ),
    items: [
      {
        prompt: t(
          'A 550 Hz carrier is modulated at 110 Hz. Where is the first upper sideband?',
          'Несущую 550 Гц модулируют с частотой 110 Гц. Где первая верхняя боковая составляющая?',
          'Ein Träger mit 550 Hz wird mit 110 Hz moduliert. Wo liegt die erste obere Seitenfrequenz?',
        ),
        hint: t(
          'Add the modulator frequency to the carrier once.',
          'Один раз прибавьте частоту модулятора к несущей.',
          'Addiere die Modulationsfrequenz einmal zur Trägerfrequenz.',
        ),
        label: t('660 Hz', '660 Гц', '660 Hz'),
        feedback: t(
          'The first upper component is at C + M. For 550 and 110 Hz that gives 660 Hz. Its strength depends on the index.',
          'Первая верхняя составляющая лежит на C + M. При 550 и 110 Гц это 660 Гц. Её сила зависит от индекса.',
          'Die erste obere Komponente liegt bei C + M. Für 550 und 110 Hz sind das 660 Hz. Ihre Stärke hängt vom Index ab.',
        ),
      },
      {
        prompt: t(
          'The modulator runs at 110 Hz and the FM index is 3. What is the peak deviation?',
          'Частота модулятора 110 Гц, индекс FM равен 3. Чему равна пиковая девиация?',
          'Der Modulator läuft mit 110 Hz und der FM-Index beträgt 3. Wie groß ist der Spitzenhub?',
        ),
        hint: t(
          'Multiply the dimensionless index by M.',
          'Умножьте безразмерный индекс на M.',
          'Multipliziere den dimensionslosen Index mit M.',
        ),
        label: t('330 Hz', '330 Гц', '330 Hz'),
        feedback: t(
          'Peak deviation is I × M, so 3 × 110 Hz gives 330 Hz. This is a change around the carrier.',
          'Девиация равна I × M. Получаем 3 × 110 = 330 Гц. Столько составляет отклонение от несущей.',
          'Der Spitzenhub ist I × M. Aus 3 × 110 folgen 330 Hz Abweichung vom Träger.',
        ),
      },
      {
        prompt: t(
          'A 6840 Hz component is sampled at 12000 Hz without filtering. At what frequency does it reappear?',
          'Составляющую 6840 Гц оцифровали при 12000 Гц без фильтрации. На какой частоте она отразится?',
          'Eine Komponente von 6840 Hz wird bei 12000 Hz ungefiltert abgetastet. Bei welcher Frequenz erscheint sie wieder?',
        ),
        hint: t(
          'Reflect the frequency across 6000 Hz.',
          'Отразите частоту относительно 6000 Гц.',
          'Spiegele die Frequenz an 6000 Hz.',
        ),
        label: t('5160 Hz', '5160 Гц', '5160 Hz'),
        feedback: t(
          'The component exceeds the 6000 Hz limit by 840 Hz. Its alias is 840 Hz below that limit.',
          'Превышение границы 6000 Гц составляет 840 Гц. Ложная частота лежит на 840 Гц ниже границы.',
          'Die Frequenz liegt 840 Hz über der Grenze von 6000 Hz. Ihr Alias liegt 840 Hz darunter.',
        ),
      },
    ],
  },
  {
    hint: t(
      'Track how the table is read for each sample of each voice.',
      'Проследите, как читается таблица для каждого отсчёта каждого голоса.',
      'Verfolge die Tabellenzugriffe für jeden Abtastwert jeder Stimme.',
    ),
    items: [
      {
        prompt: t(
          'At position 7.5 in an eight-entry sine table, which operation blends the last entry and the first?',
          'Как при позиции 7,5 в таблице синуса из восьми точек смешать последнюю точку с первой?',
          'Welches Verfahren mischt an Position 7,5 der Sinustabelle mit acht Werten den letzten und den ersten Eintrag?',
        ),
        hint: t(
          'The fractional part gives the next entry half the weight.',
          'Дробная часть задаёт следующей точке половину веса.',
          'Der Nachkommaanteil gibt dem nächsten Wert das halbe Gewicht.',
        ),
        label: t(
          'Linear interpolation',
          'Линейная интерполяция',
          'Lineare Interpolation',
        ),
        feedback: t(
          'Interpolation reads both neighbours. At 7.5 their weights are equal and the next index wraps to 0.',
          'Интерполяция читает двух соседей. При 7,5 они равноправны, следующий индекс после 7 равен 0.',
          'Die Interpolation liest beide Nachbarn. Bei 7,5 haben beide gleiches Gewicht und auf 7 folgt wieder 0.',
        ),
      },
      {
        prompt: t(
          'You double the table size at the same pitch and sample rate. What must double to keep the period unchanged?',
          'Таблица стала вдвое длиннее при прежних высоте и частоте дискретизации. Что нужно удвоить для сохранения периода?',
          'Die Tabelle wird bei gleicher Tonhöhe und Abtastrate doppelt so lang. Was muss sich für die gleiche Periode verdoppeln?',
        ),
        hint: t(
          'Count entries advanced between two adjacent output samples.',
          'Считайте пройденные ячейки между соседними отсчётами.',
          'Zähle die Schritte zwischen zwei benachbarten Ausgangswerten.',
        ),
        label: t('Table step', 'Шаг по таблице', 'Tabellenschritt'),
        feedback: t(
          'The step in entries is fL/Fs. A table twice as long needs twice the step to complete the same cycles per second.',
          'Шаг в ячейках равен fL/Fs. Для того же числа оборотов в секунду с удвоением длины удваивают шаг.',
          'Der Schritt in Einträgen beträgt fL/Fs. Die doppelte Länge verlangt den doppelten Schritt für gleich viele Umläufe pro Sekunde.',
        ),
      },
      {
        prompt: t(
          'Keep the same lookup method, table and sample rate. Which control lets you play a second note and doubles the table reads?',
          'Сохраните способ чтения, таблицу и частоту дискретизации. Какой регулятор добавит вторую ноту и удвоит число чтений?',
          'Lass Verfahren, Tabelle und Abtastrate gleich. Welche Einstellung fügt einen zweiten Ton hinzu und verdoppelt die Lesezugriffe?',
        ),
        hint: t(
          'Each note needs a separate reading position.',
          'Каждой ноте нужна своя позиция чтения.',
          'Jeder Ton braucht eine eigene Leseposition.',
        ),
        label: t('Voice count', 'Число голосов', 'Stimmenzahl'),
        feedback: t(
          'Two active voices make two passes through the synthesis loop. This doubles the reads in this model, independent of CPU timing.',
          'Два голоса требуют двух проходов синтеза. Число чтений в модели удвоится. Время работы процессора оценивают отдельно.',
          'Zwei aktive Stimmen erfordern zwei Durchläufe. Das verdoppelt hier die Lesezugriffe. Die Rechenzeit wird gesondert beurteilt.',
        ),
      },
    ],
  },
  {
    hint: t(
      'Sketch the start, shape and end of two grains.',
      'Набросайте начало, форму и конец двух гранул.',
      'Zeichne Anfang, Form und Ende zweier Grains.',
    ),
    items: [
      {
        prompt: t(
          'A grain begins abruptly at full amplitude. Keep the timing. What softens the click?',
          'Гранула резко начинается на полной амплитуде. Как смягчить щелчок, сохранив моменты начала?',
          'Ein Grain setzt abrupt mit voller Amplitude ein. Was mildert den Klick bei unveränderten Startzeiten?',
        ),
        hint: t(
          'Make both ends of each grain approach zero.',
          'Плавно сведите оба края каждой гранулы к нулю.',
          'Lass an beiden Rändern die Amplitude gegen null gehen.',
        ),
        label: t(
          'Apply a Hann window',
          'Применить окно Ханна',
          'Hann-Fenster anwenden',
        ),
        feedback: t(
          'The Hann taper brings both edges to zero, reducing abrupt jumps even when phase restarts.',
          'Окно Ханна сводит оба края к нулю, смягчая скачки даже при перезапуске фазы.',
          'Das Hann-Fenster führt beide Ränder auf null und mildert Sprünge auch bei neu beginnender Phase.',
        ),
      },
      {
        prompt: t(
          'Keep each grain 20 ms long. What changes a 40 ms gap between starts to 20 ms?',
          'Каждая гранула длится 20 мс. Как сократить интервал между началами с 40 до 20 мс?',
          'Jedes Grain dauert 20 ms. Wie verkürzt du den Einsatzabstand von 40 auf 20 ms?',
        ),
        hint: t(
          'Starts per second equal 1000 divided by the onset spacing in ms.',
          'Частота запусков равна 1000, делённой на шаг начал в мс.',
          'Starts pro Sekunde ergeben sich aus 1000 geteilt durch den Abstand in ms.',
        ),
        label: t(
          'Double the start rate',
          'Удвоить частоту запусков',
          'Startrate verdoppeln',
        ),
        feedback: t(
          'Moving from 25 to 50 starts per second halves the spacing. The grains keep their duration.',
          'Переход с 25 на 50 запусков в секунду вдвое сокращает шаг. Длительность гранул прежняя.',
          'Der Wechsel von 25 auf 50 Starts pro Sekunde halbiert den Abstand. Die Dauer bleibt gleich.',
        ),
      },
      {
        prompt: t(
          'At one start every 10 ms four 40 ms grains overlap in the middle. How can you reduce this to two at the same rate?',
          'При старте каждые 10 мс в середине перекрываются четыре гранулы по 40 мс. Как оставить две при том же шаге?',
          'Alle 10 ms beginnt ein Grain von 40 ms. In der Mitte überlappen sich vier. Wie erreichst du zwei bei gleichem Abstand?',
        ),
        hint: t(
          'The required grain must span exactly two onset intervals.',
          'Длительность гранулы должна равняться двум шагам начала.',
          'Das Grain soll genau zwei Einsatzabstände umfassen.',
        ),
        label: t(
          'Halve grain duration',
          'Вдвое сократить гранулу',
          'Dauer halbieren',
        ),
        feedback: t(
          'A 20 ms grain with a 10 ms spacing covers two intervals. The maximum overlap falls from four to two.',
          'При шаге 10 мс гранула в 20 мс покрывает два шага. Максимальное перекрытие уменьшится с четырёх до двух.',
          'Ein 20-ms-Grain umfasst bei 10 ms Abstand zwei Schritte. Die maximale Überlappung sinkt von vier auf zwei.',
        ),
      },
    ],
  },
  {
    hint: t(
      'Separate the initial excitation, the loop length and the energy lost on each trip.',
      'Различайте начальное возбуждение, длину петли и потери на каждом обороте.',
      'Unterscheide Anregung, Schleifenlänge und Verluste pro Umlauf.',
    ),
    items: [
      {
        prompt: t(
          'The average of two neighbours adds half a sample. Which setting mainly explains the pitch offset from a requested 440 Hz?',
          'Усреднение соседей добавляет пол-отсчёта. Какая настройка прежде всего объясняет отклонение от заданных 440 Гц?',
          'Der Mittelwert zweier Nachbarn fügt einen halben Abtastschritt hinzu. Was erklärt vor allem die Abweichung von gewünschten 440 Hz?',
        ),
        hint: t(
          'The ideal period would be 12000/440 samples. The buffer takes whole samples.',
          'Идеальный период равен 12000/440 отсчёта. В буфере помещается целое число отсчётов.',
          'Ideal wären 12000/440 Abtastschritte. Der Puffer hat eine ganzzahlige Länge.',
        ),
        label: t('Integer delay', 'Целая задержка', 'Ganzzahlige Verzögerung'),
        feedback: t(
          'A delay of 27 and a half-sample filter delay give 12000/27.5 ≈ 436.36 Hz.',
          'Задержка 27 и ещё пол-отсчёта от фильтра дают 12000/27,5 ≈ 436,36 Гц.',
          '27 Schritte plus ein halber Schritt durch den Filter ergeben 12000/27,5 ≈ 436,36 Hz.',
        ),
      },
      {
        prompt: t(
          'Leave pitch and excitation fixed. Which setting below one can you raise to retain more signal on every trip?',
          'Оставьте высоту и возбуждение прежними. Какой коэффициент меньше единицы можно увеличить, чтобы сохранять больше сигнала на обороте?',
          'Tonhöhe und Anregung bleiben gleich. Welchen Faktor unter eins kannst du erhöhen, damit pro Umlauf mehr Signal bleibt?',
        ),
        hint: t(
          'It multiplies the average that returns to the loop.',
          'На него умножают среднее, возвращаемое в петлю.',
          'Er multipliziert den Mittelwert, der in die Schleife zurückkehrt.',
        ),
        label: t(
          'Feedback gain',
          'Коэффициент обратной связи',
          'Rückkopplungsfaktor',
        ),
        feedback: t(
          'A gain closer to one reduces the extra loss per trip. Averaging still damps higher frequencies.',
          'При коэффициенте ближе к единице дополнительные потери на обороте меньше. Усреднение продолжает ослаблять верхние частоты.',
          'Ein Faktor näher an eins verringert die zusätzlichen Verluste pro Umlauf. Die Mittelung dämpft weiterhin hohe Frequenzen.',
        ),
      },
      {
        prompt: t(
          'The entire loop is initially silent and has no input. What needs to be added for a pluck?',
          'Петля вначале пуста, входа нет. Что нужно добавить для щипка?',
          'Die Schleife ist anfangs still und hat keinen Eingang. Was braucht sie für einen Zupfklang?',
        ),
        hint: t(
          'Averaging zeros gives zero, whatever the delay.',
          'Среднее нулей равно нулю при любой задержке.',
          'Der Mittelwert von Nullen bleibt bei jeder Verzögerung null.',
        ),
        label: t(
          'Initial excitation',
          'Начальное возбуждение',
          'Anfangsanregung',
        ),
        feedback: t(
          'The initial burst provides energy to the loop. Changing delay or gain alone leaves a zero input silent.',
          'Начальный импульс передаёт петле энергию. Одна лишь смена задержки или коэффициента оставит петлю в тишине.',
          'Ein erster Impuls liefert Energie. Allein eine Änderung von Verzögerung oder Faktor lässt eine leere Schleife stumm.',
        ),
      },
    ],
  },
];
export function synthesisQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Choose a non-negative study index');
  const { hint, items } = sets[index % sets.length];
  const answer = Math.floor(index / sets.length) % items.length;
  const item = items[answer];
  return {
    prompt: item.prompt,
    hints: [hint, item.hint],
    answer,
    options: items.map(({ label, feedback }) => ({ label, feedback })),
  };
}
