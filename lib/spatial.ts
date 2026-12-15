import type { AcousticSample } from './audio';
import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';

type ChannelExample =
  | { kind: 'pan'; position: number; mono: boolean }
  | { kind: 'itd'; delayUs: number; mono: boolean }
  | { kind: 'hrtf'; azimuth: number; mono: boolean }
  | { kind: 'echo'; lead: 'left' | 'right'; lagMs: number; mono: boolean };
export type SpatialExample =
  | ChannelExample
  | { kind: 'scene'; fast: boolean; wide: boolean }
  | { kind: 'shepard'; start: number; direction: 1 | -1 }
  | { kind: 'tritone'; start: number };
export const spatialRate = 12000;
export const panSteps = [-100, -50, 0, 50, 100];
export const delaySteps = [-500, -250, 0, 250, 500];
export const bearings = [-90, -45, 0, 45, 90];
export const echoSteps = [0, 2, 10, 40, 100];
const samples = (ms: number) => Math.round((ms * spatialRate) / 1000);
const tau = 2 * Math.PI;

/** + means rightward pan or an earlier right channel (t_left − t_right). */
export function channelPlan(example: ChannelExample) {
  if (typeof example.mono !== 'boolean')
    throw new RangeError('Choose a stereo or mono comparison');
  switch (example.kind) {
    case 'pan': {
      if (!panSteps.includes(example.position))
        throw new RangeError('Choose a supported pan position');
      const angle = (Math.PI * (example.position + 100)) / 400;
      return [
        {
          left: example.position === 100 ? 0 : Math.cos(angle),
          right: Math.sin(angle),
          leftMs: 0,
          rightMs: 0,
        },
      ];
    }
    case 'itd': {
      if (!delaySteps.includes(example.delayUs))
        throw new RangeError('Choose a supported channel delay');
      return [
        {
          left: 1,
          right: 1,
          leftMs: Math.max(0, example.delayUs) / 1000,
          rightMs: Math.max(0, -example.delayUs) / 1000,
        },
      ];
    }
    case 'echo': {
      if (
        !echoSteps.includes(example.lagMs) ||
        !['left', 'right'].includes(example.lead)
      )
        throw new RangeError('Choose a lead side and a supported lag');
      const left = example.lead === 'left' ? 0.9 : 0.25;
      const right = 1.15 - left;
      return [
        { left, right, leftMs: 0, rightMs: 0 },
        {
          left: right,
          right: left,
          leftMs: example.lagMs,
          rightMs: example.lagMs,
        },
      ];
    }
    case 'hrtf':
      if (!bearings.includes(example.azimuth))
        throw new RangeError('Choose a supported azimuth');
      // The browser applies the directional response to a single input.
      return [{ left: 1, right: 1, leftMs: 0, rightMs: 0 }];
    default:
      throw new RangeError('Unknown spatial example');
  }
}

/** Repeated, deterministic, softly windowed noise. No device input or recording. */
function renderChannels(example: ChannelExample): AcousticSample {
  const plan = channelPlan(example);
  const pcm = new Float32Array(samples(1200));
  const stereo = new Float32Array(pcm.length);
  const size = samples(example.kind === 'echo' ? 8 : 65);
  let seed = 127;
  for (let i = 0; i < size; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const level =
      0.24 *
      (seed / 2147483648 - 1) *
      Math.sin((Math.PI * i) / (size - 1)) ** 2;
    for (const ms of [50, 450, 850]) {
      for (const p of plan) {
        pcm[samples(ms + p.leftMs) + i] += p.left * level;
        stereo[samples(ms + p.rightMs) + i] += p.right * level;
      }
    }
  }
  const result = { spatial: true, pcm, sampleRate: spatialRate } as const;
  if (example.mono) {
    for (let i = 0; i < pcm.length; i++) pcm[i] = (pcm[i] + stereo[i]) / 2;
    return result;
  }
  if (example.kind === 'hrtf') return { ...result, azimuth: example.azimuth };
  return { ...result, stereo };
}

export function scenePlan({
  wide,
  fast,
}: Extract<SpatialExample, { kind: 'scene' }>) {
  if (typeof wide !== 'boolean' || typeof fast !== 'boolean')
    throw new RangeError('Choose a separation and rate');
  return { low: 440, high: wide ? 880 : 494, slotMs: fast ? 120 : 300 };
}

/** Pitch class 0 is the 440 Hz class. A stationary cosine envelope spans 55–3520 Hz.
 * The top and bottom have zero weight, so six octave positions suffice per note. */
export function shepardComponents(pitchClass: number) {
  if (!Number.isInteger(pitchClass) || pitchClass < 0 || pitchClass > 11)
    throw new RangeError('Expected pitch class 0–11');
  return [-3, -2, -1, 0, 1, 2].map((octave) => {
    const x = octave + pitchClass / 12;
    return { hz: 440 * 2 ** x, weight: (1 + Math.cos((Math.PI * x) / 3)) / 6 };
  });
}
export function classSequence(
  example: Extract<SpatialExample, { kind: 'shepard' | 'tritone' }>,
) {
  const { start } = example;
  if (!Number.isInteger(start) || start < 0 || start > 11)
    throw new RangeError('Choose a starting class from 0 to 11');
  if (example.kind === 'tritone') return [start, (start + 6) % 12];
  if (![1, -1].includes(example.direction))
    throw new RangeError('Choose the ascending or descending cycle');
  return Array.from(
    { length: 13 },
    (_, i) => (start + 12 + i * example.direction) % 12,
  );
}

function tone(
  pcm: Float32Array,
  offsetMs: number,
  durationMs: number,
  parts: { hz: number; weight: number }[],
) {
  const start = samples(offsetMs);
  const length = samples(durationMs);
  const edge = samples(14);
  for (let i = 0; i < length; i++) {
    const ramp = Math.min(i, length - 1 - i, edge) / edge;
    let value = 0;
    for (const { hz, weight } of parts)
      value += weight * Math.sin((tau * hz * i) / spatialRate);
    pcm[start + i] = 0.28 * value * Math.sin((ramp * Math.PI) / 2) ** 2;
  }
}

/** Generated on explicit playback only. Max duration 13 × 340 ms, no unbounded loop. */
export function renderSpatial(example: SpatialExample): AcousticSample {
  if (example.kind === 'scene') {
    const { low, high, slotMs } = scenePlan(example);
    const pcm = new Float32Array(samples(12 * slotMs));
    for (let i = 0; i < 12; i++)
      tone(pcm, i * slotMs, 90, [{ hz: i % 2 === 0 ? low : high, weight: 1 }]);
    return { spatial: true, pcm, sampleRate: spatialRate };
  }
  if (example.kind === 'shepard' || example.kind === 'tritone') {
    const notes = classSequence(example);
    const slotMs = example.kind === 'shepard' ? 340 : 550;
    const pcm = new Float32Array(samples(notes.length * slotMs));
    notes.forEach((pc, i) =>
      tone(pcm, i * slotMs, slotMs - 40, shepardComponents(pc)),
    );
    return { spatial: true, pcm, sampleRate: spatialRate };
  }
  return renderChannels(example);
}

export const spatialListening: readonly ListenStep[] = [
  {
    label: t('Left emphasis', 'Левый канал сильнее', 'Links stärker'),
    spatial: { kind: 'pan', position: -50, mono: false },
  },
  {
    label: t('Right first', 'Справа раньше', 'Rechts früher'),
    spatial: { kind: 'itd', delayUs: 500, mono: false },
  },
  {
    label: t('Shepard cycle', 'Цикл Шепарда', 'Shepard-Zyklus'),
    spatial: { kind: 'shepard', start: 0, direction: 1 },
  },
  {
    label: t('Tritone pair', 'Пара на тритон', 'Tritonuspaar'),
    spatial: { kind: 'tritone', start: 0 },
  },
];

/** Grade what is known about the stimulus, never the listener's impression. */
const option = (label: LocalText, feedback: LocalText) => ({ label, feedback });
type Group = {
  hints: StudyQuestion['hints'];
  options: StudyQuestion['options'];
  questions: [LocalText, LocalText, LocalText];
};
const groups: Group[] = [
  {
    hints: [
      t(
        'Compare the two waveforms. Check the starting times first.',
        'Сравните обе волны. Сначала проверьте моменты начала.',
        'Vergleiche die beiden Signale. Prüfe zuerst die Startzeiten.',
      ),
      t(
        'A level control scales the waveform. A delay moves it. A directional filter can change its shape.',
        'Регулятор уровня меняет амплитуду, задержка сдвигает сигнал, а направленный фильтр может изменить его форму.',
        'Ein Pegelregler skaliert das Signal. Eine Verzögerung verschiebt es. Ein Richtungsfilter kann seine Form verändern.',
      ),
    ],
    questions: [
      t(
        'Both channels start together and carry the same shape. Only the right amplitude is larger. Which control made this example?',
        'Оба канала включаются одновременно, форма волн одинакова. Отличается только амплитуда справа, она больше. Какой регулятор использован?',
        'Beide Kanäle beginnen gleichzeitig mit gleicher Wellenform. Nur die Amplitude rechts ist größer. Welcher Regler erzeugt dieses Beispiel?',
      ),
      t(
        'Two identical bursts have equal peaks. At 12 samples per millisecond the left copy begins six samples later. What changed?',
        'Пики двух одинаковых импульсов равны. При 12 отсчётах в миллисекунду левая копия начинается на шесть отсчётов позже. Что изменилось?',
        'Zwei gleiche Impulse haben gleich hohe Spitzen. Bei zwölf Abtastwerten pro Millisekunde beginnt die linke Kopie sechs Werte später. Was änderte sich?',
      ),
      t(
        'The browser chooses different impulse responses for each ear from a requested direction. Which model is active?',
        'По заданному направлению браузер выбирает разные импульсные характеристики для двух ушей. Какая модель работает?',
        'Der Browser wählt für die gewünschte Richtung unterschiedliche Impulsantworten pro Ohr. Welches Modell ist aktiv?',
      ),
    ],
    options: [
      option(
        t('Amplitude pan', 'Панорама по уровню', 'Pegelpanorama'),
        t(
          'This pan sets different multipliers for one waveform and leaves the timing unchanged.',
          'Такой регулятор задаёт для одной волны разные множители амплитуды, сохраняя время начала.',
          'Dieser Regler verwendet verschiedene Faktoren für dieselbe Welle bei unverändertem Beginn.',
        ),
      ),
      option(
        t('Channel delay', 'Задержка канала', 'Kanalverzögerung'),
        t(
          'A delay changes the start time. Six samples at 12 kHz correspond to half a millisecond.',
          'Задержка меняет время начала. Шесть отсчётов при 12 кГц соответствуют половине миллисекунды.',
          'Eine Verzögerung ändert den Beginn. Sechs Abtastwerte bei 12 kHz entsprechen einer halben Millisekunde.',
        ),
      ),
      option(
        t('HRTF filtering', 'Фильтрация HRTF', 'HRTF-Filterung'),
        t(
          'HRTF rendering uses a direction-dependent filter for each ear, including spectral changes.',
          'При обработке HRTF каждому уху соответствует зависящий от направления фильтр, меняющий в том числе спектр.',
          'Die HRTF-Wiedergabe verwendet je Ohr einen richtungsabhängigen Filter und verändert auch das Spektrum.',
        ),
      ),
    ],
  },
  {
    hints: [
      t(
        'Separate the channel signal from what reaches the ear and what you perceive.',
        'Разделите сигнал канала, звук у уха и слуховое впечатление.',
        'Trenne das Kanalsignal, den Schall am Ohr und den Höreindruck.',
      ),
      t(
        'Check the number of output channels, the route to each ear and whether the filters were measured for this listener.',
        'Проверьте число выходных каналов, путь к каждому уху и то, измерялись ли фильтры для этого слушателя.',
        'Prüfe die Kanalzahl, den Weg zu jedem Ohr und ob die Filter für diese Person gemessen wurden.',
      ),
    ],
    questions: [
      t(
        'Each loudspeaker is audible at both ears. What complicates delivering one channel to each ear?',
        'Оба уха слышат каждую колонку. Что мешает передать каждому уху только его канал?',
        'Beide Ohren hören jeden Lautsprecher. Was erschwert die getrennte Übertragung je Ohr?',
      ),
      t(
        'An HRTF example sounds slightly behind you although the source is set in front. Which limitation is specific to the model?',
        'В опыте HRTF звук кажется немного сзади, хотя источник установлен спереди. Какое ограничение самой модели важно учесть?',
        'Ein HRTF-Beispiel klingt eher von hinten, obwohl die Quelle vorn steht. Welche Grenze des Modells ist wichtig?',
      ),
      t(
        'Both outputs now carry exactly (L + R)/2. Why can you no longer compare the original left and right onsets by ear?',
        'На оба выхода подаётся одна и та же полусумма (Л + П)/2. Почему больше нельзя на слух сравнить исходные моменты начала слева и справа?',
        'Beide Ausgänge geben genau (L + R)/2 wieder. Warum lassen sich die ursprünglichen Einsatzzeiten links und rechts nicht mehr getrennt hören?',
      ),
    ],
    options: [
      option(
        t(
          'Loudspeaker crosstalk',
          'Перекрёстное проникновение',
          'Übersprechen der Lautsprecher',
        ),
        t(
          'Each ear receives sound from both loudspeakers and also room reflections.',
          'В каждое ухо попадает звук обеих колонок и отражения от поверхностей комнаты.',
          'Jedes Ohr erhält Schall von beiden Lautsprechern und Raumreflexionen.',
        ),
      ),
      option(
        t(
          'Generic ear filters',
          'Общие фильтры для разных слушателей',
          'Nicht individuelle Ohrfilter',
        ),
        t(
          'The filters may not fit your anatomy. The requested angle does not guarantee a particular perception.',
          'Фильтры могут не соответствовать вашей анатомии. Заданный угол не гарантирует определённого ощущения.',
          'Die Filter passen möglicherweise nicht zu deiner Anatomie. Der gewählte Winkel garantiert keinen bestimmten Eindruck.',
        ),
      ),
      option(
        t('Mono fold-down', 'Сведение в моно', 'Monomischung'),
        t(
          'A single mixed waveform keeps the timing inside the mixture but removes independent channel cues.',
          'Единая смешанная волна сохраняет временные отношения внутри смеси. Раздельных признаков каналов уже нет.',
          'Die Mischung erhält die zeitliche Struktur innerhalb eines Signals. Getrennte Kanalhinweise entfallen.',
        ),
      ),
    ],
  },
  {
    hints: [
      t(
        'Distinguish the number of events, the apparent direction and the organization of a longer sequence.',
        'Различайте число событий, кажущееся направление и группировку длинной последовательности.',
        'Unterscheide die Zahl der Ereignisse, die wahrgenommene Richtung und die Gruppierung einer längeren Folge.',
      ),
      t(
        'Ask whether the report answers “how many?”, “where?” or “which notes belong together?”.',
        'Что описывает ответ — сколько звуков, откуда они доносятся или какие ноты объединяются?',
        'Beschreibt die Antwort die Zahl der Klänge, ihren Ort oder welche Töne zusammengehören?',
      ),
    ],
    questions: [
      t(
        'A listener reports a single event for a burst and a short delayed copy. Which aspect of precedence did you ask about?',
        'Слушатель сообщает об одном событии при импульсе и его слегка задержанной копии. Какую сторону эффекта предшествования вы проверяли?',
        'Eine Person meldet ein einziges Ereignis bei einem Impuls und seiner kurz verzögerten Kopie. Welchen Aspekt des Präzedenzeffekts hast du erfragt?',
      ),
      t(
        'A listener points toward the first source even while noticing its delayed copy. What does the pointing response describe?',
        'Слушатель указывает на первый источник, хотя замечает и запоздалую копию. Что описывает указание направления?',
        'Eine Person zeigt zur ersten Quelle, obwohl sie auch die spätere Kopie bemerkt. Was beschreibt diese Richtungsangabe?',
      ),
      t(
        'A rapid high–low alternation sounds like two separate melodic lines. Which process is this an example of?',
        'Быстрое чередование высоких и низких звуков воспринимается как две мелодические линии. Как называется такой процесс?',
        'Ein schneller Wechsel hoher und tiefer Töne wirkt wie zwei Melodielinien. Für welchen Prozess ist das ein Beispiel?',
      ),
    ],
    options: [
      option(
        t('Fusion', 'Слияние', 'Verschmelzung'),
        t(
          'Fusion concerns hearing the lead and its copy as one event. A report of direction alone cannot establish that.',
          'Слияние означает восприятие первого звука и его копии как одного события. По одному направлению об этом не судят.',
          'Bei Verschmelzung erscheinen erster Schall und Kopie als ein Ereignis. Eine Richtungsangabe allein belegt das nicht.',
        ),
      ),
      option(
        t(
          'Localization dominance',
          'Преобладание первого направления',
          'Lokalisationsdominanz',
        ),
        t(
          'This describes the influence of the first arrival on perceived direction. A later sound can still be noticed.',
          'Речь о влиянии первого прихода на воспринимаемое направление. Более поздний звук при этом можно заметить.',
          'Hier geht es um den Einfluss des ersten Schalls auf die wahrgenommene Richtung. Der spätere kann dennoch auffallen.',
        ),
      ),
      option(
        t(
          'Stream segregation',
          'Разделение слуховых потоков',
          'Trennung von Hörströmen',
        ),
        t(
          'Notes across time can group into separate high and low streams. Rate and pitch separation can influence that grouping.',
          'Последовательность может разделиться на высокий и низкий потоки. На группировку влияют темп и расстояние по высоте.',
          'Eine Folge kann sich in hohe und tiefe Ströme gliedern. Tempo und Tonabstand können die Gruppierung beeinflussen.',
        ),
      ),
    ],
  },
  {
    hints: [
      t(
        'Count semitones on a circle with twelve positions. Separate a signal property from a personal report.',
        'Считайте полутоны по кругу из двенадцати позиций. Отделяйте свойство сигнала от впечатления слушателя.',
        'Zähle Halbtöne auf einem Kreis mit zwölf Positionen. Trenne Signaleigenschaft und persönlichen Eindruck.',
      ),
      t(
        'Twelve steps return to the start. Six steps in either direction reach the same opposite point.',
        'Двенадцать шагов возвращают к началу. Шесть в любом направлении приводят в одну противоположную точку.',
        'Zwölf Schritte führen zurück. Sechs Schritte in jeder Richtung erreichen denselben Gegenpunkt.',
      ),
    ],
    questions: [
      t(
        'A rising Shepard sequence takes twelve semitone steps. What guarantees that the last generated tone matches the first?',
        'Восходящая последовательность Шепарда прошла двенадцать полутонов. Почему последний синтезированный звук совпал с первым?',
        'Eine aufsteigende Shepard-Folge macht zwölf Halbtonschritte. Warum gleicht ihr letzter erzeugter Ton dem ersten?',
      ),
      t(
        'For two Shepard tones a tritone apart, why does choosing the shorter path around the pitch-class circle fail to decide direction?',
        'Почему для двух тонов Шепарда на расстоянии тритона нельзя определить направление по кратчайшему пути на круге высотных классов?',
        'Warum entscheidet beim Tritonus zwischen Shepard-Tönen der kürzere Weg auf dem Tonklassenkreis nicht über die Richtung?',
      ),
      t(
        'Two listeners disagree on the direction of the same ambiguous pair. What can you conclude from these reports alone?',
        'Два слушателя расходятся в оценке направления одной неоднозначной пары. Какой вывод можно сделать только из этих ответов?',
        'Zwei Personen hören dieselbe mehrdeutige Folge in verschiedenen Richtungen. Was lässt sich aus diesen Angaben allein schließen?',
      ),
    ],
    options: [
      option(
        t(
          'A full cycle under a fixed envelope',
          'Полный оборот при неизменной огибающей',
          'Voller Umlauf bei fester Hüllkurve',
        ),
        t(
          'After twelve steps the octave components occupy the original frequencies with the same weights.',
          'После двенадцати шагов октавные составляющие занимают исходные частоты с теми же весами.',
          'Nach zwölf Schritten liegen die Oktavkomponenten wieder bei denselben Frequenzen und Gewichten.',
        ),
      ),
      option(
        t(
          'Six steps on both paths',
          'По шесть шагов в обе стороны',
          'Sechs Schritte in beide Richtungen',
        ),
        t(
          'Opposite pitch classes have equal distances in both directions. That alone cannot choose a shorter path.',
          'Расстояния между противоположными классами равны в обоих направлениях. Короткого пути здесь нет.',
          'Gegenüberliegende Tonklassen haben in beiden Richtungen gleichen Abstand. Ein kürzerer Weg fehlt.',
        ),
      ),
      option(
        t(
          'Their impressions differ',
          'Их впечатления различаются',
          'Ihre Eindrücke unterscheiden sich',
        ),
        t(
          'These reports describe the listeners’ experiences. They establish neither hearing ability nor the cause of the difference.',
          'Ответы описывают впечатления. По ним нельзя оценить слух или установить причину различия.',
          'Die Angaben beschreiben Eindrücke. Sie bestimmen weder das Hörvermögen noch die Ursache des Unterschieds.',
        ),
      ),
    ],
  },
];

export function spatialQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const { questions, hints, options } = groups[index % groups.length];
  const answer = Math.floor(index / groups.length) % 3;
  return { prompt: questions[answer], hints, options, answer };
}
