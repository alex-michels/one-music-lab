import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const lengths = [0.5, 0.75, 1];
export const tensions = [160, 360, 640];
export const densities = [1, 2, 4];
export const coefficients = [0, 0.0002, 0.001, 0.003];

export type StringSettings = {
  length: number;
  tension: number;
  grams: number;
  b: number;
};
export const initialString: StringSettings = {
  length: 1,
  tension: 160,
  grams: 1,
  b: 0.001,
};
export type Adjustment = number | 'align';

// Dividing partial 2 by twice partial 1 cancels the flexible-string
// frequency. This is the excess over a 2:1 fundamental ratio, in cents.
function excess(b: number) {
  return 600 * Math.log2((1 + 4 * b) / (1 + b));
}

export function stringModel(
  { length, tension, grams, b }: StringSettings,
  adjustment: Adjustment = 0,
) {
  if (
    !lengths.includes(length) ||
    !tensions.includes(tension) ||
    !densities.includes(grams) ||
    !coefficients.includes(b)
  )
    throw new RangeError(
      'Choose a listed length, tension, linear density and B',
    );
  if (
    adjustment !== 'align' &&
    (!Number.isFinite(adjustment) || adjustment < 0 || adjustment > 8)
  )
    throw new RangeError('Adjust the upper tone by 0 to 8 cents');
  const density = grams / 1000;
  const speed = Math.sqrt(tension / density);
  const ideal = speed / (2 * length);
  const first = ideal * Math.sqrt(1 + b);
  const partials = [1, 2, 3, 4].map((n) => ({
    n,
    harmonic: n * first,
    frequency: n * ideal * Math.sqrt(1 + b * n * n),
  }));
  const second = partials[1].frequency;
  const target = excess(b);
  const shift = adjustment === 'align' ? target : adjustment;
  const upper =
    adjustment === 'align' ? second : 2 * first * 2 ** (shift / 1200);
  const error = shift - target;
  const gap = Math.abs(second - upper);
  // Diagnostic sine pairs only. Upper pitch is a proposed fundamental.
  const steps: ListenStep[] = [
    {
      label: t(
        'Flexible · first two partials',
        'Гибкая струна · первые два тона',
        'Biegsam · erste zwei Teiltöne',
      ),
      sineHertz: [ideal, 2 * ideal],
      level: 0.4,
    },
    {
      label: t(
        'Selected B · first two partials',
        'Выбранное B · первые два тона',
        'Gewähltes B · erste zwei Teiltöne',
      ),
      sineHertz: [first, second],
      level: 0.4,
    },
    {
      label: t(
        'Compare f₂ with the upper note',
        'Сравнить f₂ с верхним звуком',
        'f₂ mit dem oberen Ton vergleichen',
      ),
      sineHertz: [second, upper],
      level: 0.4,
    },
  ];
  return {
    density,
    speed,
    ideal,
    first,
    second,
    partials,
    target,
    shift,
    upper,
    error,
    gap,
    steps,
  };
}

const example = stringModel(initialString);
const aligned = stringModel(initialString, 'align');
export const stringsListening: readonly ListenStep[] = [
  ...example.steps,
  {
    ...aligned.steps[2],
    label: t(
      'Matched partials',
      'Совпадение частичных тонов',
      'Deckung der Teiltöne',
    ),
  },
];

// Adjacent octaves from A0 through A7. The seven multipliers are an
// original teaching example, never observations or a piano tuning table.
export const profileWeights = [3, 2, 1, 1, 1, 2, 3];
export function octaveCurve(b: number, variable: boolean) {
  if (!coefficients.includes(b)) throw new RangeError('Unknown coefficient');
  const stretches = profileWeights.map((weight) =>
    excess(variable ? weight * b : b),
  );
  return Array.from({ length: 8 }, (_, i) => {
    const octaves = i - 4;
    const between = stretches.slice(Math.min(i, 4), Math.max(i, 4));
    const cents =
      Math.sign(octaves) * between.reduce((sum, c) => sum + c, 0) || 0;
    const equal = 440 * 2 ** octaves;
    return { octaves, cents, equal, frequency: equal * 2 ** (cents / 1200) };
  });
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
export function stringsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 8);
  const f = [200, 220, 300, 440][round % 4];
  const start = hz(f);
  const higher = round % 2 === 0;
  switch (index % 8) {
    case 0:
      return task(
        t(
          'An ideal string sounds at ' +
            start.en +
            '. Halve the vibrating length at the same tension and mass per metre. Predict the new fundamental.',
          'Частота идеальной струны ' +
            start.ru +
            '. Укоротите звучащий участок вдвое при прежних натяжении и массе на метр. Какова новая основная частота?',
          'Eine ideale Saite klingt mit ' +
            start.de +
            '. Halbiere die schwingende Länge bei gleicher Spannung und Masse pro Meter. Wie hoch ist die neue Grundfrequenz?',
        ),
        t(
          'Which quantity is in the denominator?',
          'Какая величина в знаменателе?',
          'Welche Größe steht im Nenner?',
        ),
        t(
          'Wave speed stays the same. Half the length gives twice the frequency.',
          'Скорость волны прежняя. При половинной длине частота удваивается.',
          'Die Wellengeschwindigkeit bleibt gleich. Halbe Länge ergibt doppelte Frequenz.',
        ),
        hz(2 * f),
        hz(f / 2),
        t(
          'The frequency would halve if the vibrating length doubled.',
          'Частота упала бы вдвое при удвоении длины.',
          'Die Frequenz halbiert sich bei doppelter Saitenlänge.',
        ),
      );
    case 1:
      return task(
        t(
          'Only tension changes, from 160 N to 640 N. The ideal string starts at ' +
            start.en +
            '. Where does it end?',
          'Изменилось только натяжение, со 160 до 640 Н. Сначала идеальная струна давала ' +
            start.ru +
            '. Какова новая частота?',
          'Nur die Zugkraft ändert sich von 160 auf 640 N. Die ideale Saite beginnt bei ' +
            start.de +
            '. Wo endet sie?',
        ),
        t(
          'Take the square root of the tension ratio.',
          'Извлеките корень из отношения сил натяжения.',
          'Ziehe die Wurzel aus dem Verhältnis der Zugkräfte.',
        ),
        t(
          'The force ratio is four. Its square root is two, so the frequency doubles.',
          'Сила выросла вчетверо. Корень из четырёх равен двум, частота удваивается.',
          'Das Kraftverhältnis ist vier. Die Wurzel ist zwei, die Frequenz verdoppelt sich.',
        ),
        hz(2 * f),
        hz(4 * f),
        t(
          'That applies the force ratio directly. Tension occurs under the square root.',
          'Здесь отношение сил применено напрямую. Натяжение входит в формулу под корнем.',
          'Hier wurde direkt mit dem Kraftverhältnis multipliziert. Die Zugkraft steht unter der Wurzel.',
        ),
      );
    case 2:
      return task(
        t(
          'Keep length and tension fixed. An ideal string at ' +
            start.en +
            ' is replaced by one with four times the mass per metre. What follows?',
          'При тех же длине и натяжении вместо идеальной струны на ' +
            start.ru +
            ' взяли струну с вчетверо большей массой на метр. Что получится?',
          'Länge und Zugkraft bleiben gleich. Ersetze eine ideale Saite mit ' +
            start.de +
            ' durch eine mit vierfacher Masse pro Meter. Was folgt?',
        ),
        t(
          'Find μ under the fraction bar.',
          'Найдите μ в знаменателе.',
          'Suche μ im Nenner.',
        ),
        t(
          'Four times the linear density halves both speed and frequency.',
          'При увеличении линейной плотности вчетверо скорость и частота уменьшаются вдвое.',
          'Vierfache Längendichte halbiert Geschwindigkeit und Frequenz.',
        ),
        hz(f / 2),
        hz(2 * f),
        t(
          'Increasing mass per metre slows the wave. Higher tension would speed it up.',
          'Большая масса на метр замедляет волну. Ускорило бы её большее натяжение.',
          'Mehr Masse pro Meter verlangsamt die Welle. Mehr Zugkraft würde sie beschleunigen.',
        ),
      );
    case 3: {
      const n = higher ? 3 : 4;
      return task(
        t(
          'A flexible string has a fundamental of ' +
            start.en +
            '. Its mode number is ' +
            n +
            '. Which frequency is predicted?',
          'Основная частота гибкой струны ' +
            start.ru +
            '. Номер моды ' +
            n +
            '. Какова её частота?',
          'Die Grundfrequenz einer biegsamen Saite beträgt ' +
            start.de +
            '. Welche Frequenz hat ihre Mode mit der Nummer ' +
            n +
            '?',
        ),
        t(
          'Mode one is already the fundamental.',
          'Первая мода уже даёт основной тон.',
          'Die erste Mode ist bereits der Grundton.',
        ),
        t(
          'For an ideal string mode n has n half-waves and n times the fundamental frequency.',
          'Для идеальной струны мода n содержит n полуволн и даёт частоту в n раз выше основной.',
          'Bei der idealen Saite umfasst Mode n genau n Halbwellen und schwingt mit der n-fachen Grundfrequenz.',
        ),
        hz(n * f),
        hz((n + 1) * f),
        t(
          'You counted the overtone number. Count partials starting at the fundamental.',
          'Так получится номер обертона. Нумеруйте частичные тоны с основного.',
          'Das wäre die Zählung nach Obertönen. Zähle die Teiltöne vom Grundton an.',
        ),
      );
    }
    case 4:
      return task(
        t(
          'A string has f₁ = ' +
            start.en +
            '. Its second partial lies above ' +
            2 * f +
            ' Hz. Which model can explain this?',
          'У струны f₁ = ' +
            start.ru +
            '. Второй частичный тон выше ' +
            2 * f +
            ' Гц. Какая модель это допускает?',
          'Eine Saite hat f₁ = ' +
            start.de +
            '. Ihr zweiter Teilton liegt über ' +
            2 * f +
            ' Hz. Welches Modell erlaubt das?',
        ),
        t(
          'Compare f₂ with twice the actual f₁.',
          'Сравните f₂ с удвоенной фактической f₁.',
          'Vergleiche f₂ mit dem Doppelten des tatsächlichen f₁.',
        ),
        t(
          'With positive B the second partial rises proportionally more than the first.',
          'При положительном B второй частичный тон в относительном выражении повышается сильнее первого.',
          'Bei positivem B steigt der zweite Teilton im Verhältnis stärker als der erste.',
        ),
        t(
          'Bending stiffness, B > 0',
          'Жёсткость при изгибе, B > 0',
          'Biegesteifigkeit, B > 0',
        ),
        t(
          'Ideal flexibility, B = 0',
          'Идеальная гибкость, B = 0',
          'Ideale Biegsamkeit, B = 0',
        ),
        t(
          'At B = 0 the second partial is exactly twice the first.',
          'При B = 0 второй частичный тон ровно вдвое выше первого.',
          'Bei B = 0 liegt der zweite Teilton genau bei der doppelten Frequenz des ersten.',
        ),
      );
    case 5: {
      const partial = 2 * f + 1;
      return task(
        t(
          'The lower tone has partials at ' +
            f +
            ' and ' +
            partial +
            ' Hz. Which upper fundamental removes beating against the second partial?',
          'Частичные тоны нижнего звука равны ' +
            f +
            ' и ' +
            partial +
            ' Гц. При какой основной частоте верхнего звука исчезнут биения со вторым частичным тоном?',
          'Der untere Ton hat Teiltöne bei ' +
            f +
            ' und ' +
            partial +
            ' Hz. Welche obere Grundfrequenz vermeidet Schwebungen mit dem zweiten Teilton?',
        ),
        t(
          'Set the frequency difference of the chosen pair to zero.',
          'Приравняйте разность частот выбранной пары к нулю.',
          'Setze den Frequenzabstand des gewählten Paares auf null.',
        ),
        t(
          'The upper fundamental must coincide with the lower second partial for this test.',
          'В этой проверке основной тон верхнего звука должен совпасть со вторым частичным тоном нижнего.',
          'Hier soll der obere Grundton mit dem zweiten Teilton des unteren Tons zusammenfallen.',
        ),
        hz(partial),
        hz(2 * f),
        t(
          'Doubling the lower fundamental leaves a 1 Hz gap against its second partial.',
          'Удвоение основной частоты оставляет разность 1 Гц со вторым частичным тоном.',
          'Die Verdopplung der unteren Grundfrequenz lässt 1 Hz Abstand zum zweiten Teilton.',
        ),
      );
    }
    case 6: {
      const cents = higher ? 7 : -9;
      const above = t(
        'Above the reference for that key',
        'Выше ориентира для этой клавиши',
        'Über dem Bezugswert dieser Taste',
      );
      const below = t(
        'Below the reference for that key',
        'Ниже ориентира для этой клавиши',
        'Unter dem Bezugswert dieser Taste',
      );
      return task(
        t(
          'A tuning curve shows ' +
            cents +
            ' cents for one key. How is that key tuned relative to equal temperament?',
          'Кривая настройки показывает для клавиши отклонение в центах ' +
            cents +
            '. Как настроена клавиша относительно равномерной темперации?',
          'Die Stimmkurve zeigt bei einer Taste ' +
            cents +
            ' Cent. Wo liegt die Taste gegenüber der gleichstufigen Stimmung?',
        ),
        t(
          'Locate the zero line.',
          'Найдите нулевую линию.',
          'Suche die Nulllinie.',
        ),
        t(
          'Positive values lie above the reference frequency and negative values below it.',
          'Положительные значения соответствуют частоте выше ориентира, отрицательные — ниже.',
          'Positive Werte liegen über der Bezugsfrequenz, negative darunter.',
        ),
        higher ? above : below,
        higher ? below : above,
        t(
          'Read the sign of the deviation. Zero would mean the same frequency.',
          'Проверьте знак отклонения. Ноль означал бы совпадение частот.',
          'Prüfe das Vorzeichen der Abweichung. Null würde gleiche Frequenz bedeuten.',
        ),
      );
    }
    default:
      return task(
        t(
          'A grand piano differs from the historical Railsback curve. What can you conclude from that alone?',
          'Настройка рояля отличается от исторической кривой Рейлсбека. Какой вывод можно сделать только из этого факта?',
          'Ein Flügel weicht von der historischen Railsback-Kurve ab. Was lässt sich daraus allein schließen?',
        ),
        t(
          'What instruments were averaged?',
          'Данные каких инструментов усредняли?',
          'Über welche Instrumente wurde gemittelt?',
        ),
        t(
          'The historical average describes upright pianos. Check this instrument’s partials and tuning goals separately.',
          'Историческое среднее относится к пианино. Отдельно проверьте частичные тоны этого инструмента и цель настройки.',
          'Das historische Mittel beschreibt Klaviere in aufrechter Bauweise. Prüfe Teiltöne und Stimmziel dieses Instruments gesondert.',
        ),
        t(
          'A comparison needs more information',
          'Для оценки нужны дополнительные сведения',
          'Für eine Bewertung fehlen Angaben',
        ),
        t(
          'Every deviation is a tuning error',
          'Любое отличие означает ошибку настройки',
          'Jede Abweichung ist ein Stimmfehler',
        ),
        t(
          'Different pianos and choices of partials can produce different stretch curves.',
          'Разные инструменты и способы сопоставления частичных тонов дают разные кривые.',
          'Unterschiedliche Instrumente und Teiltonpaare können verschiedene Stimmkurven ergeben.',
        ),
      );
  }
}
