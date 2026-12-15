import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import { acousticRate, roomImpulse, convolve } from './modes';

export const effectControls = {
  eq: [-9, 0, 9],
  ratio: [1, 2, 4],
  delay: [0, 100, 200],
  tail: [0, 300, 600],
};
export type Effects = Record<keyof typeof effectControls, number>;
export const bypass: Effects = { eq: 0, ratio: 1, delay: 0, tail: 0 };
export const stages = Object.keys(effectControls) as (keyof Effects)[];
export const recipes = [
  {
    title: t(
      'Reduce the 1320 Hz band. Keep the two original attacks and leave the dynamics alone.',
      'Ослабьте полосу около 1320 Гц. Оставьте два исходных вступления без динамической обработки.',
      'Senke den Bereich um 1320 Hz ab. Behalte beide Einsätze ohne Dynamikbearbeitung.',
    ),
    target: { ...bypass, eq: -9 },
  },
  {
    title: t(
      'Make 12 dB above the threshold become 3 dB in steady state. Add a single copy 2400 samples later. Keep the EQ flat.',
      'Превратите превышение порога на 12 дБ в 3 дБ в установившемся режиме. Добавьте одну копию через 2400 отсчётов. Оставьте эквалайзер ровным.',
      'Mache im eingeschwungenen Zustand aus 12 dB über der Schwelle 3 dB. Ergänze eine einzige Kopie 2400 Samples später. Lass den EQ neutral.',
    ),
    target: { ...bypass, ratio: 4, delay: 200 },
  },
  {
    title: t(
      'Boost the band, halve any excess in dB and choose the shorter reverberation time. Omit the separate echo.',
      'Поднимите полосу, сократите превышение в децибелах вдвое и выберите короткую реверберацию. Отдельный повтор не нужен.',
      'Hebe das Band an, halbiere den Überschuss in dB und wähle die kürzere Nachhallzeit. Lass das separate Echo weg.',
    ),
    target: { ...bypass, eq: 9, ratio: 2, tail: 300 },
  },
  {
    title: t(
      'Keep the original EQ and dynamics. Repeat after a tenth of a second and add the longer room tail.',
      'Сохраните исходные спектральный баланс и динамику. Добавьте повтор через десятую долю секунды и длинный хвост помещения.',
      'Lass EQ und Dynamik neutral. Wiederhole nach einer Zehntelsekunde und ergänze den längeren Nachhall.',
    ),
    target: { ...bypass, delay: 100, tail: 600 },
  },
];
export const corrections = {
  eq: t(
    'Look at the sign of the band gain. Zero leaves the spectrum alone.',
    'Проверьте знак усиления полосы. При нуле спектр не меняется.',
    'Prüfe das Vorzeichen der Bandverstärkung. Bei null bleibt das Spektrum gleich.',
  ),
  ratio: t(
    'Divide only the excess in dB by the ratio. At 1∶1 it stays unchanged.',
    'Делите только превышение порога в дБ. При 1∶1 оно сохраняется.',
    'Teile nur den Überschuss in dB. Bei 1∶1 bleibt er gleich.',
  ),
  delay: t(
    'One millisecond is 12 samples. This stage adds only one copy. Zero turns it off.',
    'В миллисекунде 12 отсчётов. Эта ступень добавляет одну копию. Ноль отключает её.',
    'Eine Millisekunde hat 12 Samples. Diese Stufe ergänzt nur eine Kopie. Null schaltet sie aus.',
  ),
  tail: t(
    'A series of decaying reflections belongs to the room. Zero removes the entire series.',
    'Серия затухающих отражений относится к помещению. Ноль удаляет всю серию.',
    'Abklingende Reflexionen gehören zum Raum. Null entfernt die ganze Folge.',
  ),
};
const level = 0.036;
const rate = acousticRate;

// A pair of 180 ms notes with 20 ms of padding for the IIR decay.
// 500 + 200 + 20 + 12 + 600 ms fits in both 1.4 s comparison windows.
function pair() {
  const out = new Float32Array(rate / 2);
  for (let i = 0; i < 2160; i++) {
    const phase = (2 * Math.PI * 220 * i) / rate;
    const fade = Math.min(i / 72, 1, (2159 - i) / 180);
    const sound = fade * (0.41 * Math.sin(phase) + 0.16 * Math.sin(6 * phase));
    out[i] = sound / 4;
    out[i + 3600] = sound;
  }
  return out;
}

// Bristow-Johnson's peaking EQ with f0 = 1320 Hz and Q = 2.
function equalize(input: Float32Array, db: number) {
  const a = 10 ** (db / 40);
  const omega = (2 * Math.PI * 1320) / rate;
  const alpha = Math.sin(omega) / 4;
  const b1 = -2 * Math.cos(omega);
  const out = new Float32Array(input.length);
  let x1 = 0,
    x2 = 0,
    y1 = 0,
    y2 = 0;
  for (let i = 0; i < input.length; i++) {
    const x = input[i];
    const y =
      ((1 + alpha * a) * x +
        b1 * (x1 - y1) +
        (1 - alpha * a) * x2 -
        (1 - alpha / a) * y2) /
      (1 + alpha / a);
    out[i] = y;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
  }
  return out;
}

// A feed-forward hard knee. One pole follows the rectified signal.
// Time constants, not countdowns to a fully settled gain.
function compress(input: Float32Array, ratio: number) {
  const attack = Math.exp(-1 / (0.002 * rate));
  const release = Math.exp(-1 / (0.05 * rate));
  let peak = 0;
  const threshold = 10 ** (-18 / 20);
  return input.map((x) => {
    const magnitude = Math.abs(x);
    const alpha = magnitude > peak ? attack : release;
    peak = alpha * peak + (1 - alpha) * magnitude;
    return peak <= threshold ? x : x * (peak / threshold) ** (1 / ratio - 1);
  });
}

function rms(x: Float32Array) {
  return Math.sqrt(x.reduce((energy, v) => energy + v * v, 0) / x.length);
}

function match(x: Float32Array) {
  const window = new Float32Array(16800);
  window.set(x);
  const gain = level / rms(window);
  const pcm = window.map((v) => gain * v);
  // One shared vertical scale. Each point is a 20 ms peak.
  const peaks = Array.from({ length: 70 }, (_, i) =>
    pcm
      .subarray(i * 240, (i + 1) * 240)
      .reduce((p, v) => Math.max(p, Math.abs(v)), 0),
  );
  return { sample: { pcm, sampleRate: rate }, gain, peaks, rms: rms(pcm) };
}

export function compareEffects(settings: Effects) {
  if (stages.some((key) => !effectControls[key].includes(settings[key])))
    throw new RangeError('Outside the effect presets');
  const original = pair();
  const filtered =
    settings.eq === 0 ? original : equalize(original, settings.eq);
  const compressed =
    settings.ratio === 1 ? filtered : compress(filtered, settings.ratio);
  let output = compressed;
  if (settings.delay) {
    const impulse = new Float32Array(1 + 12 * settings.delay);
    impulse[0] = 1;
    impulse[impulse.length - 1] = 0.5;
    output = convolve(output, impulse);
  }
  if (settings.tail) {
    output = convolve(
      output,
      roomImpulse({
        hz: 220,
        wet: true,
        delayMs: 20,
        rt60: settings.tail === 300 ? 0.3 : 0.6,
      }),
    );
  }
  return { dry: match(original), wet: match(output) };
}

const dry = t('A · Original', 'A · Оригинал', 'A · Original');
const wet = t('B · Chain', 'B · Цепь', 'B · Kette');
export function effectSteps(settings: Effects): readonly ListenStep[] {
  const config = { ...settings };
  return [
    { label: dry, synth: () => compareEffects(bypass).dry.sample },
    { label: wet, synth: () => compareEffects(config).wet.sample },
  ];
}
export const effectsListening = effectSteps(recipes[1].target);

function choice(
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

export function effectsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a nonnegative question number');
  const variant = Math.floor(index / 4) % 2;
  switch (index % 4) {
    case 0: {
      const r = variant ? 2 : 4;
      const out = 12 / r;
      const db = (v: number) => t(v + ' dB', v + ' дБ', v + ' dB');
      return choice(
        t(
          'A steady input is 12 dB above threshold. At ' +
            r +
            '∶1, how far above threshold is the output before matching?',
          'На входе превышение порога на 12 дБ. Какое превышение будет на выходе при ' +
            r +
            '∶1 в установившемся режиме до выравнивания?',
          'Der Eingang liegt 12 dB über der Schwelle. Wie weit liegt der eingeschwungene Ausgang bei ' +
            r +
            '∶1 vor dem Abgleich darüber?',
        ),
        corrections.ratio,
        t(
          '12 ÷ ' + r + ' = ' + out + ' dB remain.',
          'Останется 12 ÷ ' + r + ' = ' + out + ' дБ.',
          '12 ÷ ' + r + ' = ' + out + ' dB bleiben übrig.',
        ),
        db(out),
        db(12 * r),
        t(
          'Multiplying would expand the difference.',
          'Умножение увеличило бы различие.',
          'Multiplikation würde den Unterschied vergrößern.',
        ),
      );
    }
    case 1: {
      const ms = variant ? 200 : 100;
      const label = (n: number) => t(n + ' ms', n + ' мс', n + ' ms');
      return choice(
        t(
          'At 12 kHz choose one copy ' +
            ms * 12 +
            ' samples later. Which delay?',
          'При 12 кГц нужна копия через ' +
            ms * 12 +
            ' отсчётов. Какова задержка?',
          'Bei 12 kHz soll eine Kopie ' +
            ms * 12 +
            ' Samples später einsetzen. Welche Verzögerung?',
        ),
        corrections.delay,
        t(
          'Divide ' + ms * 12 + ' by 12 samples per ms.',
          'Разделите ' + ms * 12 + ' на 12 отсчётов в миллисекунде.',
          'Teile ' + ms * 12 + ' durch 12 Samples pro ms.',
        ),
        label(ms),
        label(ms * 10),
        t(
          'This would require ten times as many samples.',
          'Для этого нужно в десять раз больше отсчётов.',
          'Dafür bräuchtest du zehnmal so viele Samples.',
        ),
      );
    }
    case 2:
      return choice(
        variant
          ? t(
              'Which stage adds many fading copies?',
              'Какая ступень добавит множество затухающих копий?',
              'Welche Stufe erzeugt viele abklingende Kopien?',
            )
          : t(
              'Which stage lowers the band around 1320 Hz while leaving distant bands nearly unchanged?',
              'Что ослабит полосу около 1320 Гц и почти не изменит далёкие от неё частоты?',
              'Welche Stufe senkt das Band um 1320 Hz ab und lässt weit entfernte Frequenzen fast unverändert?',
            ),
        t(
          'Is the goal a spectral change or a tail?',
          'Что вы хотите изменить — спектр или длину хвоста?',
          'Geht es um das Spektrum oder den Nachklang?',
        ),
        variant ? corrections.tail : corrections.eq,
        variant
          ? t('Reverb', 'Ревербератор', 'Hall')
          : t('EQ at −9 dB', 'Эквалайзер на −9 дБ', 'EQ bei −9 dB'),
        t('Compressor', 'Компрессор', 'Kompressor'),
        t(
          'Here one gain acts on the whole signal. The compressor does not create copies or select a frequency band.',
          'Здесь компрессор меняет усиление всего сигнала. Он не добавляет копий и не выбирает полосу частот.',
          'Hier ändert der Kompressor den Pegel des gesamten Signals. Er erzeugt keine Kopien und wählt kein Frequenzband aus.',
        ),
      );
    default:
      return choice(
        t(
          'A and B have equal RMS over the whole clip. What else must agree?',
          'У сигналов A и B одинаковое RMS за весь фрагмент. Что ещё обязательно совпадает?',
          'A und B haben über den ganzen Ausschnitt denselben Effektivwert. Was stimmt ebenfalls zwingend überein?',
        ),
        t(
          'Square the RMS value.',
          'Возведите RMS в квадрат.',
          'Quadriere den Effektivwert.',
        ),
        t(
          'The square root reverses when squared. Equal RMS implies equal mean squares over these windows.',
          'Квадрат корня возвращает исходное число. При одинаковом RMS совпадают средние квадраты за эти отрезки.',
          'Das Quadrieren hebt die Wurzel auf. Bei gleichem Effektivwert sind die Mittelwerte der Quadrate in diesen Fenstern gleich.',
        ),
        t(
          'Mean square of the samples',
          'Средний квадрат отсчётов',
          'Mittelwert der Samplequadrate',
        ),
        variant
          ? t('Peak amplitude', 'Пиковая амплитуда', 'Spitzenamplitude')
          : t(
              'Perceived loudness',
              'Воспринимаемая громкость',
              'Empfundene Lautheit',
            ),
        variant
          ? t(
              'The energy can be concentrated in a brief attack.',
              'Энергия может сосредоточиться в короткой атаке.',
              'Die Energie kann sich auf einen kurzen Einsatz konzentrieren.',
            )
          : t(
              'An unweighted average ignores differences in sensitivity across frequency.',
              'Расчёт без частотной поправки не учитывает разную чувствительность слуха к частотам.',
              'Eine ungewichtete Rechnung berücksichtigt die unterschiedliche Empfindlichkeit je nach Frequenz nicht.',
            ),
      );
  }
}
