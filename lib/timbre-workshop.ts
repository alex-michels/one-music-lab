import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { envelopeDuration, type PreviewEnvelope } from './preview-envelope';

export type Tone = Pick<
  PreviewEnvelope,
  'attack' | 'decay' | 'sustain' | 'release'
> & { weights: readonly number[] };
export const referenceTone: Tone = {
  weights: [10, 0, 0, 0, 0],
  attack: 0.1,
  decay: 0.2,
  sustain: 0.5,
  release: 0.4,
};

/** Linear amplitude ratios. Scaling every weight equally preserves the mix. */
export function toneShape({ weights, ...adsr }: Tone) {
  if (
    weights.length !== 5 ||
    Array.from(weights).some(
      (n, i) => !Number.isInteger(n) || n < (i === 0 ? 1 : 0) || n > 10,
    )
  )
    throw new RangeError(
      'Choose five integer weights up to 10 and keep the fundamental positive.',
    );
  const sum = weights.reduce((a, b) => a + b, 0);
  const envelope = {
    ...adsr,
    hold: 0.6,
    amplitudes: weights.map((n) => n / sum),
  };
  const duration = envelopeDuration(envelope);
  const { attack, decay, sustain, hold } = envelope;
  const points = [
    [0, 0],
    [attack, 1],
    [attack + decay, sustain],
    [attack + decay + hold, sustain],
    [duration, 0],
  ] as const;
  return { envelope, points, sum };
}

export function toneStep(label: LocalText, tone: Tone): ListenStep {
  return {
    label,
    midis: [57],
    together: true,
    wave: 'sine',
    envelope: toneShape(tone).envelope,
  };
}

/** Sample-peak arithmetic for a hypothetical signal with full scale 1. */
export function digitalLevel(peak: number, gain: number) {
  if ([peak, gain].some((n) => !Number.isFinite(n) || n < 0 || n > 1))
    throw new RangeError('Peak and gain must be between zero and one.');
  const output = peak * gain;
  return {
    output,
    dbfs: 20 * Math.log10(output),
    change: 20 * Math.log10(gain),
  };
}

/** A different input, in pascals. No audio, no hardware or listening-level estimate. */
export function pressureModel(
  pressureAtOne: number,
  distance: number,
  scene: 'free' | 'near' | 'room' | 'headphones',
) {
  if (
    ![0.002, 0.02].includes(pressureAtOne) ||
    ![1, 2, 3, 4, 8].includes(distance)
  )
    throw new RangeError(
      'Select a reference pressure and distance from the model.',
    );
  if (scene !== 'free') return null;
  const pressure = pressureAtOne / distance;
  return {
    pressure,
    intensityRatio: 1 / distance ** 2,
    spl: 20 * Math.log10(pressure / 0.00002),
    change: 20 * Math.log10(1 / distance),
  };
}

/** Each comparison varies one control family only. */
export const comparisons = [
  {
    label: t('Spectrum', 'Спектр', 'Spektrum'),
    tone: { ...referenceTone, weights: [6, 0, 3, 0, 1] },
    why: t(
      'The original 220 Hz tone gains components at 660 and 1100 Hz. The envelope stays the same.',
      'К основному тону 220 Гц добавились составляющие 660 и 1100 Гц. Огибающая прежняя.',
      'Zum Grundton mit 220 Hz kommen 660 und 1100 Hz hinzu. Die Hüllkurve bleibt gleich.',
    ),
  },
  {
    label: t('A · Attack', 'A · Атака', 'A · Anstieg'),
    tone: { ...referenceTone, attack: 0.6 },
    why: t(
      'The rise to the peak takes 600 ms instead of 100 ms. Each later stage starts 500 ms later.',
      'Подъём до пика занимает 600 мс вместо 100 мс. Все последующие участки начинаются на 500 мс позже.',
      'Der Anstieg zum Maximum dauert 600 statt 100 ms. Alle späteren Phasen beginnen 500 ms später.',
    ),
  },
  {
    label: t('D · Decay', 'D · Спад', 'D · Abfall'),
    tone: { ...referenceTone, decay: 0.4 },
    why: t(
      'After the peak the level takes 400 ms instead of 200 ms to reach the same 50% plateau.',
      'После пика уровень за 400 мс вместо 200 мс опускается до прежних 50 %.',
      'Nach dem Maximum dauert der Abfall zum gleichen Haltepegel von 50 % jetzt 400 statt 200 ms.',
    ),
  },
  {
    label: t('S · Sustain', 'S · Поддержка', 'S · Haltepegel'),
    tone: { ...referenceTone, sustain: 0.2 },
    why: t(
      'The plateau drops from 50% to 20%. Both tones hold for 600 ms.',
      'Уровень поддержки снизился с 50 % до 20 %. В обоих примерах он держится 600 мс.',
      'Der Haltepegel sinkt von 50 % auf 20 %. Beide Töne halten diesen Pegel 600 ms lang.',
    ),
  },
  {
    label: t('R · Release', 'R · Затухание', 'R · Ausklingen'),
    tone: { ...referenceTone, release: 0.8 },
    why: t(
      'The sound fades after key-up in 800 ms instead of 400 ms. Both plateaus end at 900 ms.',
      'После отпускания клавиши звук исчезает за 800 мс вместо 400 мс. Поддержка в обоих случаях заканчивается на отметке 900 мс.',
      'Nach dem Loslassen verklingt der Ton in 800 statt 400 ms. Beide Haltephasen enden bei 900 ms.',
    ),
  },
];

const register = t('Register', 'Регистр', 'Register');
const texture = t('Texture', 'Фактура', 'Satzstruktur');
const dynamics = t('Dynamics', 'Динамика', 'Dynamik');
const colour = t('Timbre', 'Тембр', 'Klangfarbe');
const unknown = t(
  'Insufficient data',
  'Недостаточно данных',
  'Angaben reichen nicht aus',
);
export const applications = [
  {
    question: t(
      'A point source radiates uniformly in a lossless free field. From 2 m to 6 m, what fraction of the intensity remains?',
      'Точечный источник равномерно излучает в свободном поле без потерь. Какая доля интенсивности останется при удалении с 2 м до 6 м?',
      'Eine Punktquelle strahlt im verlustfreien Freifeld gleichmäßig ab. Welcher Anteil der Intensität bleibt beim Wechsel von 2 m auf 6 m?',
    ),
    choices: [t('1/3', '1/3', '1/3'), t('1/9', '1/9', '1/9'), unknown],
    answer: 1,
    why: t(
      'Distance triples. The same power spreads over nine times the area. In the far field the pressure drops to a third.',
      'Расстояние утроилось. Та же мощность распределяется по площади в девять раз больше. В дальней зоне давление составит треть исходного.',
      'Der Abstand verdreifacht sich. Die gleiche Leistung verteilt sich auf die neunfache Fläche. Im Fernfeld sinkt der Druck auf ein Drittel.',
    ),
  },
  {
    question: t(
      'In a hall with strong reflections you move twice as far from the stage. How much does the pressure level change?',
      'В зале с сильными отражениями вы сели вдвое дальше от сцены. Как изменится уровень звукового давления?',
      'In einem Saal mit starken Reflexionen sitzt du doppelt so weit von der Bühne entfernt. Wie ändert sich der Schalldruckpegel?',
    ),
    choices: [
      t('−6 dB', '−6 дБ', '−6 dB'),
      t('−3 dB', '−3 дБ', '−3 dB'),
      unknown,
    ],
    answer: 2,
    why: t(
      'The direct sound combines with reflections. Distance alone cannot predict the total level.',
      'К прямому звуку добавляются отражения. По одному расстоянию суммарный уровень не предсказать.',
      'Zum Direktschall kommen Reflexionen. Der Abstand allein bestimmt den Gesamtpegel nicht.',
    ),
  },
  {
    question: t(
      'A file peaks at −20 dBFS. What is the sound pressure level at your ear?',
      'Пик в файле равен −20 dBFS. Каков уровень звукового давления у уха?',
      'Die Spitze einer Datei liegt bei −20 dBFS. Wie hoch ist der Schalldruckpegel am Ohr?',
    ),
    choices: [
      unknown,
      t('20 dB SPL', '20 дБ SPL', '20 dB SPL'),
      t('−20 dB SPL', '−20 дБ SPL', '−20 dB SPL'),
    ],
    answer: 0,
    why: t(
      'The peak is one tenth of digital full scale. Playback gain, equipment and acoustics are unknown.',
      'Пик составляет десятую часть полной цифровой шкалы. Неизвестны усиление, аппаратура и акустика.',
      'Die Spitze beträgt ein Zehntel der digitalen Vollaussteuerung. Verstärkung, Geräte und Akustik sind unbekannt.',
    ),
  },
  {
    question: t(
      'The same flute line moves up one octave. Which feature necessarily changes?',
      'Ту же мелодию флейты перенесли на октаву вверх. Что обязательно изменилось?',
      'Dieselbe Flötenmelodie wird um eine Oktave nach oben versetzt. Was ändert sich zwangsläufig?',
    ),
    choices: [texture, register, dynamics],
    answer: 1,
    why: t(
      'Every note moves to a higher pitch region. The voice count and dynamic marks can stay the same.',
      'Все звуки перешли в более высокую область. Число голосов и динамические обозначения могли сохраниться.',
      'Alle Töne liegen höher. Stimmenzahl und dynamische Zeichen können gleich bleiben.',
    ),
  },
  {
    question: t(
      'A second independent line enters under the tune. Which term describes the relation between the two parts?',
      'Под мелодией вступил второй самостоятельный голос. Как называется организация голосов?',
      'Unter der Melodie setzt eine zweite selbstständige Stimme ein. Welcher Begriff beschreibt das Verhältnis der Stimmen?',
    ),
    choices: [colour, dynamics, texture],
    answer: 2,
    why: t(
      'The new voice changes the texture. A partial of a single tone is a different kind of layer.',
      'Новый голос меняет фактуру. Частичный тон внутри одного звука — составляющая иного рода.',
      'Die neue Stimme verändert die Satzstruktur. Ein Teilton eines einzelnen Klangs ist eine andere Art von Schicht.',
    ),
  },
  {
    question: t(
      'The score asks a soloist for a gradual crescendo on one note. Which feature does that mark direct?',
      'Солисту выписано крещендо на одной ноте. К чему относится это указание?',
      'Für einen Soloton steht ein Crescendo in der Partitur. Welches Merkmal betrifft die Anweisung?',
    ),
    choices: [dynamics, texture, register],
    answer: 0,
    why: t(
      'The note should grow louder. Its colour may also change, but the marking asks for a dynamic change.',
      'Нужно постепенно усилить звучание. Тембр тоже может измениться, но указание относится к динамике.',
      'Der Ton soll allmählich lauter werden. Auch die Klangfarbe kann sich ändern, die Anweisung betrifft die Dynamik.',
    ),
  },
  {
    question: t(
      'A clarinet takes over a flute note at the same pitch and perceived loudness. What helps you tell them apart?',
      'Кларнет подхватывает звук флейты на той же высоте и с той же воспринимаемой громкостью. Что помогает их различить?',
      'Eine Klarinette übernimmt einen Flötenton bei gleicher Tonhöhe und Lautheit. Was hilft, sie zu unterscheiden?',
    ),
    choices: [register, colour, dynamics],
    answer: 1,
    why: t(
      'Listen for the onset and the relative strengths of the partials. Both contribute to timbre.',
      'Обратите внимание на начало звука и соотношение частичных тонов. Оба признака влияют на тембр.',
      'Achte auf den Einsatz und die relative Stärke der Teiltöne. Beide prägen die Klangfarbe.',
    ),
  },
];
