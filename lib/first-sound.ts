import type { StudyQuestion } from './foundation-study';
import { localizedText as text, type LocalText } from './i18n';

const choice = (label: LocalText, feedback: LocalText) => ({ label, feedback });
const milliseconds = (value: number) =>
  text(`${value} ms`, `${value} мс`, `${value} ms`);
const hertz = (value: number) =>
  text(`${value} Hz`, `${value} Гц`, `${value} Hz`);

// Frequencies are chosen so the periods are exact whole milliseconds.
function readPeriod(hz: number): StudyQuestion {
  const ms = 1000 / hz;
  return {
    prompt: text(
      `How much time separates neighbouring peaks of a ${hz} Hz sine wave?`,
      `Сколько времени проходит между соседними вершинами синусоиды с частотой ${hz} Гц?`,
      `Wie viel Zeit liegt bei einer Sinusschwingung von ${hz} Hz zwischen zwei benachbarten Gipfeln?`,
    ),
    hints: [
      text(
        'From one peak to the next is one cycle.',
        'Между соседними вершинами проходит одно полное колебание.',
        'Von einem Gipfel zum nächsten vergeht eine ganze Schwingung.',
      ),
      text(
        'Divide 1000 ms by the frequency in hertz.',
        'Разделите 1000 мс на частоту в герцах.',
        'Teile 1000 ms durch die Frequenz in Hertz.',
      ),
    ],
    options: [
      choice(
        milliseconds(hz),
        text(
          'The number in hertz counts cycles in a second. Divide the second by that number to find the time for one cycle.',
          'Число в герцах показывает, сколько колебаний укладывается в секунду. Разделите секунду на это число, чтобы узнать время одного колебания.',
          'Der Hertz-Wert gibt an, wie viele Schwingungen in eine Sekunde passen. Teile die Sekunde durch diese Zahl, um die Dauer einer Schwingung zu erhalten.',
        ),
      ),
      choice(
        milliseconds(ms),
        text(
          `A second lasts 1000 ms. One cycle takes 1000 / ${hz} = ${ms} ms.`,
          `В секунде 1000 мс. Одно колебание занимает 1000 / ${hz} = ${ms} мс.`,
          `Eine Sekunde dauert 1000 ms. Eine Schwingung dauert 1000 / ${hz} = ${ms} ms.`,
        ),
      ),
      choice(
        milliseconds(2 * ms),
        text(
          'This covers two cycles. Stop at the next peak after the first.',
          'Это время двух колебаний. Остановитесь на первой же вершине после начальной.',
          'Das sind zwei Schwingungen. Halte schon beim ersten Gipfel nach dem Start an.',
        ),
      ),
    ],
    answer: 1,
  };
}

function octave(hz: number): StudyQuestion {
  return {
    prompt: text(
      `A quiet tone has a frequency of ${hz} Hz. Which frequency puts it one octave higher?`,
      `Частота тихого тона равна ${hz} Гц. Какая частота даст тон на октаву выше?`,
      `Ein leiser Ton hat eine Frequenz von ${hz} Hz. Welche Frequenz liegt eine Oktave höher?`,
    ),
    hints: [
      text(
        'An octave up means more cycles in the same time.',
        'На октаву выше за то же время проходит больше колебаний.',
        'Eine Oktave höher passen mehr Schwingungen in dieselbe Zeit.',
      ),
      text(
        'Use the same factor as in the move from 220 Hz to 440 Hz.',
        'Используйте тот же множитель, что и при переходе от 220 Гц к 440 Гц.',
        'Nimm denselben Faktor wie beim Schritt von 220 Hz auf 440 Hz.',
      ),
    ],
    options: [
      choice(
        hertz(2 * hz),
        text(
          `${hz} × 2 = ${hz * 2}. Doubling the frequency halves the period.`,
          `${hz} × 2 = ${hz * 2}. При удвоении частоты период уменьшается вдвое.`,
          `${hz} × 2 = ${hz * 2}. Die doppelte Frequenz halbiert die Periodendauer.`,
        ),
      ),
      choice(
        hertz(hz / 2),
        text(
          'Halving the frequency takes you an octave down. Double it to go up.',
          'Деление частоты на два даёт октаву вниз. Чтобы подняться на октаву, удвойте частоту.',
          'Halbierst du die Frequenz, gelangst du eine Oktave tiefer. Verdopple sie für die Oktave nach oben.',
        ),
      ),
      choice(
        hertz(hz + 220),
        text(
          'Adding 220 Hz worked for 220 Hz because that doubled the starting frequency. Use a factor of two each time.',
          'Прибавить 220 Гц к 220 Гц означало удвоить частоту. И для других тонов нужно умножать исходную частоту на два.',
          'Die Addition von 220 Hz ergab bei 220 Hz eine Verdopplung. Multipliziere auch hier die Ausgangsfrequenz mit zwei.',
        ),
      ),
    ],
    answer: 0,
  };
}

const signalLevel: StudyQuestion = {
  prompt: text(
    'You switch headphones. What does the unchanged volume slider tell you?',
    'Вы сменили наушники. Что можно узнать по неизменному положению ползунка громкости?',
    'Du wechselst den Kopfhörer. Was sagt dir der unveränderte Lautstärkeregler?',
  ),
  hints: [
    text(
      'Think about what the app controls directly.',
      'Вспомните, чем приложение управляет напрямую.',
      'Überlege, was die App direkt steuert.',
    ),
    text(
      'Is the lab measuring pressure at your ear?',
      'Измеряет ли лаборатория давление у вашего уха?',
      'Misst das Labor den Druck an deinem Ohr?',
    ),
  ],
  options: [
    choice(
      text(
        'Exactly the same level reaches my ear',
        'У уха точно тот же уровень звука',
        'Am Ohr kommt genau der gleiche Pegel an',
      ),
      text(
        'The lab cannot check the output of either pair of headphones at your ear. Lower the device volume before listening.',
        'Лаборатория не проверяет уровень звука у уха ни для одних наушников. Сначала убавьте громкость устройства.',
        'Das Labor kann bei keinem der beiden Kopfhörer den Pegel an deinem Ohr prüfen. Stelle das Gerät vor dem Hören leise.',
      ),
    ),
    choice(
      text(
        'The percentage gives the level in dB',
        'Процент показывает уровень в дБ',
        'Die Prozentzahl gibt den Pegel in dB an',
      ),
      text(
        'A slider percentage is a setting. To know the sound pressure level you would need a measurement at the ear.',
        'Процент — это настройка. Для определения уровня звукового давления нужно измерение у уха.',
        'Ein Prozentwert ist eine Einstellung. Den Schalldruckpegel müsstest du am Ohr messen.',
      ),
    ),
    choice(
      text(
        'Only the app setting is unchanged',
        'Известно только, что настройка приложения прежняя',
        'Nur die Einstellung der App ist sicher gleich geblieben',
      ),
      text(
        'The setting alone gives no ear-level measurement. Start with low device volume when you switch headphones.',
        'Настройка не даёт измерения у уха. При смене наушников сначала убавьте громкость устройства.',
        'Der Regler liefert keinen Messwert am Ohr. Beginne nach dem Wechsel mit niedriger Gerätelautstärke.',
      ),
    ),
  ],
  answer: 2,
};

const peaks: StudyQuestion = {
  prompt: text(
    'The peaks move twice as far from the centre line. The time between peaks stays the same. What doubled?',
    'Вершины удалились от средней линии вдвое. Время между ними не изменилось. Что удвоилось?',
    'Die Gipfel sind jetzt doppelt so weit von der Mittellinie entfernt. Der zeitliche Abstand bleibt gleich. Was hat sich verdoppelt?',
  ),
  hints: [
    text(
      'Trace one vertical distance and one horizontal distance.',
      'Проследите один отрезок по вертикали и один по горизонтали.',
      'Vergleiche eine senkrechte und eine waagerechte Strecke.',
    ),
    text(
      'Only the vertical distance changed.',
      'Изменилось только расстояние по вертикали.',
      'Nur die senkrechte Strecke hat sich geändert.',
    ),
  ],
  options: [
    choice(
      text('Frequency', 'Частота', 'Frequenz'),
      text(
        'With equal time between peaks, the same number of cycles fits in a second. Frequency is unchanged.',
        'При том же времени между вершинами в секунду умещается столько же колебаний. Частота прежняя.',
        'Bei gleichem zeitlichem Abstand passen gleich viele Schwingungen in eine Sekunde. Die Frequenz bleibt gleich.',
      ),
    ),
    choice(
      text(
        'Perceived loudness',
        'Воспринимаемая громкость',
        'Empfundene Lautstärke',
      ),
      text(
        'The tone may sound louder. The graph gives no exact multiplier for what you hear.',
        'Тон может казаться громче. По графику нельзя точно сказать, во сколько раз изменится ощущение громкости.',
        'Der Ton kann lauter wirken. Aus der Kurve lässt sich dafür kein genauer Faktor ablesen.',
      ),
    ),
    choice(
      text('Amplitude', 'Амплитуда', 'Amplitude'),
      text(
        'Amplitude measures the distance from the centre line to the peak. The period is unchanged.',
        'Амплитуда — расстояние от средней линии до вершины. Период остался прежним.',
        'Die Amplitude misst den Abstand von der Mittellinie zum Gipfel. Die Periodendauer bleibt gleich.',
      ),
    ),
  ],
  answer: 2,
};

const hearingRange: StudyQuestion = {
  prompt: text(
    'A very high tone is inaudible in the lab. What can you conclude?',
    'В лаборатории не слышно очень высокого тона. Какой вывод можно сделать?',
    'Ein sehr hoher Ton ist im Labor nicht zu hören. Was kannst du daraus schließen?',
  ),
  hints: [
    text(
      'Recall what the range from 20 to 20,000 Hz describes.',
      'Вспомните, что описывает диапазон от 20 до 20 000 Гц.',
      'Denke daran, was der Bereich von 20 bis 20 000 Hz beschreibt.',
    ),
    text(
      'Your device and your own hearing are both involved.',
      'На результат влияют и устройство, и особенности вашего слуха.',
      'Dein Gerät und dein eigenes Gehör spielen beide eine Rolle.',
    ),
  ],
  options: [
    choice(
      text(
        'This gives no reliable hearing test',
        'Так нельзя надёжно проверить слух',
        'Das erlaubt keinen verlässlichen Hörtest',
      ),
      text(
        'The range is approximate. Stop the sound and use the graph. Keep the volume low.',
        'Диапазон примерный. Остановите звук и воспользуйтесь графиком. Сохраняйте небольшую громкость.',
        'Der Bereich ist ein Richtwert. Stoppe den Ton und nutze die Grafik. Lass die Lautstärke niedrig.',
      ),
    ),
    choice(
      text(
        'I have found my exact upper limit',
        'Я нашёл точную верхнюю границу слуха',
        'Ich kenne jetzt meine genaue obere Hörgrenze',
      ),
      text(
        'The app cannot establish the sound level reaching your ear. One missing tone cannot identify your hearing limit.',
        'Приложение не определяет уровень звука у уха. По одному неслышному тону нельзя установить границу слуха.',
        'Die App kennt den Schallpegel am Ohr nicht. Ein einzelner unhörbarer Ton bestimmt deine Hörgrenze nicht.',
      ),
    ),
    choice(
      text(
        'Everyone can hear up to 20,000 Hz',
        'Все слышат до 20 000 Гц',
        'Alle hören bis 20 000 Hz',
      ),
      text(
        'Upper limits differ and often fall with age. Avoid turning up the volume to chase this number.',
        'Верхняя граница индивидуальна и с возрастом часто снижается. Не прибавляйте громкость ради этого числа.',
        'Die obere Grenze ist individuell und sinkt oft mit dem Alter. Erhöhe die Lautstärke nicht, um diesen Wert zu erreichen.',
      ),
    ),
  ],
  answer: 0,
};

const masking: StudyQuestion = {
  prompt: text(
    'On a noisy train, you cannot make out the two tones. What is a sensible way to continue?',
    'В шумном поезде вы не различаете два тона. Как лучше продолжить занятие?',
    'Im lauten Zug kannst du die beiden Töne kaum unterscheiden. Wie übst du sinnvoll weiter?',
  ),
  hints: [
    text(
      'Decide whether you need to listen right now.',
      'Подумайте, обязательно ли слушать именно сейчас.',
      'Überlege, ob du die Töne jetzt hören musst.',
    ),
    text(
      'A graph also shows the difference between the two frequencies.',
      'Разницу между двумя частотами видно и на графике.',
      'Die unterschiedlichen Frequenzen siehst du auch in der Grafik.',
    ),
  ],
  options: [
    choice(
      text(
        'Raise the volume above the noise',
        'Перекрыть шум громкостью',
        'Den Lärm mit lauterem Ton übertönen',
      ),
      text(
        'More volume increases exposure. Use the silent graph until you can listen quietly.',
        'С ростом громкости нагрузка возрастает. Используйте график, пока не сможете послушать в тишине.',
        'Mehr Lautstärke erhöht die Belastung. Nutze die Grafik, bis du in Ruhe hören kannst.',
      ),
    ),
    choice(
      text(
        'Use the graph and listen later in a quiet place',
        'Изучить график и послушать позже в тишине',
        'Die Grafik nutzen und später in Ruhe hören',
      ),
      text(
        'You can compare the peak spacing now and check the pitch later at low volume.',
        'Сейчас сравните расстояния между вершинами, а позже проверьте высоту тонов на небольшой громкости.',
        'Vergleiche jetzt den Abstand der Gipfel und prüfe die Tonhöhe später bei geringer Lautstärke.',
      ),
    ),
    choice(
      text(
        'Repeat a loud example for the rest of the ride',
        'Повторять громкий пример до конца поездки',
        'Bis zur Ankunft ein lautes Beispiel wiederholen',
      ),
      text(
        'Longer exposure to loud sound adds risk. A quiet break is a better choice.',
        'Чем дольше воздействует громкий звук, тем больше риск. Лучше сделать перерыв в тишине.',
        'Eine längere Belastung durch lauten Schall erhöht das Risiko. Gönne dir eine Hörpause.',
      ),
    ),
  ],
  answer: 1,
};

function readAmplitude(peak: number): StudyQuestion {
  const scale = (value: number) =>
    text(String(value), value.toLocaleString('ru'), value.toLocaleString('de'));
  const a = scale(peak);
  return {
    prompt: text(
      `A sine wave ranges from −${a.en} to +${a.en}. What is its amplitude A?`,
      `Синусоида меняется от −${a.ru} до +${a.ru}. Чему равна амплитуда A?`,
      `Eine Sinuskurve reicht von −${a.de} bis +${a.de}. Wie groß ist ihre Amplitude A?`,
    ),
    hints: [
      text(
        'Locate the middle of the vertical range.',
        'Найдите середину диапазона по вертикали.',
        'Finde die Mitte des senkrechten Bereichs.',
      ),
      text(
        'Here the centre line is zero. Measure from there to the positive peak.',
        'Здесь средняя линия проходит через ноль. Измерьте расстояние от неё до верхней вершины.',
        'Hier liegt die Mittellinie bei null. Miss von dort bis zum positiven Gipfel.',
      ),
    ],
    options: [
      choice(
        scale(2 * peak),
        text(
          'That is the full distance from the trough to the peak. Take half of it.',
          'Это полный размах от впадины до вершины. Возьмите его половину.',
          'Das ist die gesamte Strecke vom Tal zum Gipfel. Nimm die Hälfte davon.',
        ),
      ),
      choice(
        scale(0),
        text(
          'Zero is the centre line. The wave extends above and below it.',
          'Ноль — уровень средней линии. Волна отклоняется от неё вверх и вниз.',
          'Null ist die Mittellinie. Die Kurve schwingt darüber und darunter.',
        ),
      ),
      choice(
        a,
        text(
          'The distance from zero to the positive peak is the amplitude in this graph.',
          'На этом графике амплитуда равна расстоянию от нуля до положительной вершины.',
          'In dieser Grafik entspricht der Abstand von null zum positiven Gipfel der Amplitude.',
        ),
      ),
    ],
    answer: 2,
  };
}

const rehearsal: StudyQuestion = {
  prompt: text(
    'Your ensemble rehearses regularly beside loudspeakers at high volume. Which plan reduces the risk to your hearing?',
    'Ваш ансамбль регулярно репетирует у громко звучащих колонок. Как снизить риск для слуха?',
    'Dein Ensemble probt regelmäßig direkt neben lauten Lautsprechern. Welcher Plan senkt das Risiko für dein Gehör?',
  ),
  hints: [
    text(
      'Consider the level at your ear as well as time spent in the noise.',
      'Учитывайте и уровень звука у уха, и время в шуме.',
      'Berücksichtige den Pegel am Ohr und die Zeit im Lärm.',
    ),
    text(
      'Look for distance, protection and quiet breaks.',
      'Подумайте о расстоянии, защите и перерывах в тишине.',
      'Achte auf Abstand, Schutz und Pausen in Ruhe.',
    ),
  ],
  options: [
    choice(
      text(
        'Stay close and pause only when it hurts',
        'Остаться у колонок и прерваться только при боли',
        'In der Nähe bleiben und erst bei Schmerzen pausieren',
      ),
      text(
        'Repeated loud sound can cause damage that goes unnoticed at first. Plan protection before rehearsal.',
        'Вред от частого воздействия громких звуков поначалу можно не заметить. Продумайте защиту до репетиции.',
        'Wiederholte laute Schallbelastung kann zunächst unbemerkte Schäden verursachen. Plane den Schutz vor der Probe.',
      ),
    ),
    choice(
      text(
        'Move away, use earplugs and take quiet breaks',
        'Отойти от колонок, надеть беруши и отдыхать в тишине',
        'Abstand halten, Ohrstöpsel nutzen und in Ruhe pausieren',
      ),
      text(
        'Distance and earplugs can reduce the level at the ear. Quiet breaks reduce the time spent in loud sound.',
        'Расстояние и беруши помогают снизить уровень звука у уха. Перерывы в тишине сокращают время в шуме.',
        'Abstand und Ohrstöpsel können den Pegel am Ohr verringern. Pausen in Ruhe verkürzen die Zeit im Lärm.',
      ),
    ),
    choice(
      text(
        'Change the key of the music',
        'Сменить тональность',
        'Die Tonart wechseln',
      ),
      text(
        'Changing pitches does not control sound level or duration. Reduce the loud exposure itself.',
        'Смена высоты звуков не регулирует уровень и длительность воздействия. Снизьте саму нагрузку.',
        'Eine andere Tonhöhe regelt weder Pegel noch Dauer. Verringere die laute Belastung selbst.',
      ),
    ),
  ],
  answer: 1,
};

// Alternate reading the signal with applying the precautions in new settings.
// The next pass changes the quantities. The shared trainer rotates answers.
const sequence = [
  (pass: number) => readPeriod([250, 125, 500, 200][pass % 4]),
  () => signalLevel,
  () => peaks,
  () => hearingRange,
  (pass: number) => octave([330, 110, 440, 660][pass % 4]),
  () => masking,
  (pass: number) => readAmplitude([0.75, 0.25, 0.5, 1][pass % 4]),
  () => rehearsal,
];

export function soundQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative question number');
  const pass = Math.floor(index / sequence.length);
  return sequence[index % sequence.length](pass);
}
