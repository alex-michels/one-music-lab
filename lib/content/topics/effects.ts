import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const topicId = 'effects';
const shared = {
  version: 1,
  scopeId: 'digital-audio',
  prerequisites: [],
  locales: ['en', 'ru', 'de'],
} satisfies Partial<Concept>;
const common = { ...shared, topicId };
function term(
  order: number,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
  sourceId: string,
  furtherSourceIds: string[] = [],
): Concept {
  return {
    ...common,
    id: 'concept-' + order,
    order,
    title,
    aliases,
    body,
    sourceId,
    furtherSourceIds,
    reference: true,
    relatedTopics: ['filters', 'sampling', 'acoustic-modes'],
  };
}
const concepts = [
  term(
    521,
    t('Peaking equalizer', 'Полосовой эквалайзер', 'Glockenfilter'),
    t('bell EQ', 'пиковый эквалайзер', 'Bell-EQ'),
    t(
      'A filter that boosts or cuts around a centre frequency. In this example the gain returns towards unity on either side. A gain of 0 dB leaves the band unchanged.',
      'Фильтр, который усиливает или ослабляет область вокруг центральной частоты. В этой модели по обе стороны от неё коэффициент передачи стремится к единице. При 0 дБ полоса не меняется.',
      'Ein Filter hebt den Bereich um eine Mittenfrequenz an oder senkt ihn ab. Auf beiden Seiten nähert sich der Verstärkungsfaktor hier wieder eins. Bei 0 dB bleibt das Band unverändert.',
    ),
    'source-451',
  ),
  term(
    522,
    t(
      'Dynamic range compressor',
      'Компрессор динамического диапазона',
      'Dynamikkompressor',
    ),
    t('downward compression', 'нисходящая компрессия', 'Abwärtskompression'),
    t(
      'A processor that can reduce level differences. Here its detector follows the magnitude of the input. The further the detected level exceeds a threshold, the more gain is removed.',
      'Устройство для уменьшения перепадов уровня. Здесь детектор следит за величиной входного сигнала. Чем дальше оценка уровня выходит за порог, тем сильнее уменьшается усиление.',
      'Ein Prozessor kann Pegelunterschiede verkleinern. Hier folgt sein Detektor dem Betrag des Eingangssignals. Je weiter der ermittelte Pegel die Schwelle übersteigt, desto stärker sinkt die Verstärkung.',
    ),
    'source-452',
  ),
  term(
    523,
    t('Compressor threshold', 'Порог компрессора', 'Kompressorschwelle'),
    t('threshold level', 'пороговый уровень', 'Schwellenpegel'),
    t(
      'Reference level on a compressor curve. With a hard knee the slope changes abruptly at this point. Below it the static gain here is one. Release can still affect a quiet note just after a loud one.',
      'Опорный уровень на характеристике компрессора. При резком изломе наклон меняется прямо на пороге. Ниже порога установившееся усиление здесь равно единице. Сразу после сильной ноты ещё может идти восстановление.',
      'Bezugspunkt auf der Kompressorkennlinie. Bei einem harten Knie wechselt hier die Steigung abrupt. Darunter ist der statische Verstärkungsfaktor in unserem Modell eins. Nach einem lauten Ton kann die Rückregelung noch andauern.',
    ),
    'source-452',
  ),
  term(
    524,
    t('Compression ratio', 'Степень компрессии', 'Kompressionsverhältnis'),
    t('compressor ratio', 'коэффициент компрессии', 'Ratio'),
    t(
      'Ratio of input change to output change in dB above the threshold on the static curve. For 4∶1, another 4 dB at the input gives just 1 dB more at the output.',
      'Отношение изменения входного уровня к изменению выходного в дБ выше порога на статической характеристике. При 4∶1 прибавка в 4 дБ на входе даёт 1 дБ на выходе.',
      'Verhältnis von Eingangsänderung zu Ausgangsänderung in dB oberhalb der Schwelle auf der statischen Kennlinie. Bei 4∶1 ergeben weitere 4 dB am Eingang 1 dB mehr am Ausgang.',
    ),
    'source-452',
  ),
  term(
    525,
    t(
      'Compressor timing',
      'Временные параметры компрессора',
      'Zeitverhalten des Kompressors',
    ),
    t(
      'attack and release',
      'атака и восстановление',
      'Ansprechzeit und Rücklaufzeit',
    ),
    t(
      'Attack affects how fast gain reduction builds, release how fast it subsides. Here the detector switches time constants depending on whether the magnitude is rising above or falling below its estimate.',
      'Атака влияет на скорость нарастания ослабления, восстановление — на скорость его спада. Здесь детектор меняет постоянную времени в зависимости от того, выше или ниже его текущей оценки модуль отсчёта.',
      'Die Ansprechzeit beeinflusst den Aufbau der Absenkung, die Rücklaufzeit ihren Abbau. Hier wechselt der Detektor die Zeitkonstante je nachdem, ob der Betrag des Samples über oder unter dem Schätzwert liegt.',
    ),
    'source-452',
  ),
  term(
    526,
    t('Single-tap delay', 'Однократная задержка', 'Einfaches Delay'),
    t('feedforward echo', 'задержка с одним повтором', 'Einzelecho'),
    t(
      'An effect that adds a delayed copy of a signal. At 12000 samples per second, 1200 samples give 100 ms. There is no feedback here, so one input event creates only one extra copy.',
      'Эффект, который добавляет к сигналу запаздывающую копию. При 12 000 отсчётов в секунду сдвиг на 1200 отсчётов даёт 100 мс. В опыте нет обратной связи, поэтому у каждого события только один дополнительный повтор.',
      'Ein Effekt ergänzt eine verzögerte Kopie des Signals. Bei 12 000 Samples pro Sekunde ergeben 1200 Samples 100 ms. Ohne Rückkopplung entsteht pro Ereignis nur eine zusätzliche Kopie.',
    ),
    'source-453',
  ),
  term(
    527,
    t(
      'Artificial reverberation',
      'Искусственная реверберация',
      'Künstlicher Nachhall',
    ),
    t('reverb effect', 'эффект реверберации', 'Halleffekt'),
    t(
      'Simulated reflected sound. A convolution processor can spread each sample into a scaled copy of a room response. Our response is constructed and has no measured venue behind it.',
      'Имитация отражённого звука. При свёртке каждый отсчёт даёт копию отклика помещения, умноженную на значение отсчёта. В этом опыте отклик создан расчётом, без измерений в реальном зале.',
      'Nachbildung von reflektiertem Schall. Bei der Faltung liefert jedes Sample eine mit seinem Wert multiplizierte Kopie der Raumantwort. Unsere Antwort ist berechnet und stammt aus keiner Saalmessung.',
    ),
    'source-336',
    ['source-455', 'source-337'],
  ),
  term(
    528,
    t('Root mean square', 'Среднеквадратичное значение', 'Effektivwert'),
    t('RMS level', 'уровень RMS', 'RMS-Wert'),
    t(
      'Square the samples, take their arithmetic mean, then its square root. A silent interval in the window lowers this value for a nonzero clip. Neither the largest peak nor perceived loudness can be read from it alone.',
      'Возведите отсчёты в квадрат, усредните квадраты и извлеките корень. Если к звучащему фрагменту добавить тишину, значение уменьшится. По нему одному нельзя определить ни наибольший пик, ни воспринимаемую громкость.',
      'Quadriere die Samples, bilde den Mittelwert der Quadrate und ziehe die Wurzel. Angehängte Stille verringert den Wert eines klingenden Ausschnitts. Daraus allein folgen weder Spitzenwert noch empfundene Lautheit.',
    ),
    'source-452',
    ['source-454'],
  ),
  term(
    529,
    t(
      'Level-matched comparison',
      'Сравнение с выравниванием уровней',
      'Pegelabgleich beim Vergleich',
    ),
    t('A/B listening', 'сравнение A/B', 'A/B-Vergleich'),
    t(
      'Two versions are adjusted to a common measure before comparison. Here both use the same unweighted RMS over an equal duration. Frequency weighting and gating in integrated loudness measurements serve a different purpose.',
      'Перед сравнением две версии приводят к одной величине по выбранной мере. Здесь совпадает RMS без частотной поправки за одинаковое время. При измерении интегральной громкости применяют частотную поправку и отбор блоков.',
      'Zwei Fassungen erhalten vor dem Vergleich denselben Messwert. Hier gleichen wir die ungewichteten Effektivwerte über die gleiche Dauer ab. Bei integrierter Lautheitsmessung kommen Frequenzgewichtung und eine Auswahl von Blöcken hinzu.',
    ),
    'source-454',
    ['source-452'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T12',
    roadmapIds: ['116'],
    prerequisites: ['timbre'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-effects'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sampling'],
    title: t(
      'Shaping a pair of notes',
      'Как обработать две ноты',
      'Zwei Töne bearbeiten',
    ),
    category: t(
      'Effects and dynamics',
      'Эффекты и динамика',
      'Effekte und Dynamik',
    ),
    summary: t(
      'Choose a filter, control the difference between attacks and add space. Compare the result at a matched level.',
      'Выберите фильтр, измените перепад между двумя вступлениями и добавьте отражения. Сравните результат при выровненном уровне.',
      'Wähle ein Filter, verändere den Pegelabstand zwischen den Einsätzen und ergänze Reflexionen. Vergleiche bei abgeglichenem Pegel.',
    ),
    formula: t(
      '12 dB above threshold ÷ 4 → 3 dB above threshold',
      '12 дБ сверх порога ÷ 4 → 3 дБ сверх порога',
      '12 dB über der Schwelle ÷ 4 → 3 dB darüber',
    ),
    paragraphs: [
      t(
        'Play two 220 Hz notes. The second starts 300 ms after the first with four times its amplitude. Both include the sixth harmonic at 1320 Hz. Suppose you want a smaller difference between notes but still want two distinct attacks. Start by deciding whether to change the spectrum, the dynamics or the timing.',
        'Возьмём две ноты частотой 220 Гц. Вторая вступает через 300 мс с амплитудой вчетверо больше первой. У обеих есть шестая гармоника на 1320 Гц. Нужно уменьшить перепад между нотами, сохранив два отчётливых вступления. Сначала определите, что стоит поменять — спектр, динамику или время.',
        'Nimm zwei Töne mit 220 Hz. Der zweite setzt nach 300 ms mit vierfacher Amplitude ein. Beide enthalten die sechste Harmonische bei 1320 Hz. Der Pegelabstand soll kleiner werden und beide Einsätze sollen klar bleiben. Entscheide zuerst, ob du das Spektrum, die Dynamik oder den zeitlichen Ablauf verändern willst.',
      ),
      t(
        'Our peaking equalizer changes a band around 1320 Hz. At the centre, +9 dB boosts that harmonic and −9 dB cuts it. Decibels compare amplitudes on a logarithmic scale. A change of 0 dB means a factor of one. Both notes pass through the same filter. Listen for brightness or trace the relative partial strengths in the filter lesson.',
        'Полосовой эквалайзер меняет область вокруг 1320 Гц. В центре полосы +9 дБ усиливают эту гармонику, а −9 дБ ослабляют. В децибелах отношение амплитуд выражается по логарифмической шкале. Изменение на 0 дБ соответствует множителю один. Обе ноты проходят через один фильтр. Сравните яркость на слух или вспомните соотношение гармоник в уроке о фильтрах.',
        'Das Glockenfilter verändert den Bereich um 1320 Hz. In der Mitte heben +9 dB diese Harmonische an und −9 dB senken sie ab. Dezibel drücken ein Amplitudenverhältnis auf einer logarithmischen Skala aus. Eine Änderung um 0 dB entspricht dem Faktor eins. Beide Töne durchlaufen dasselbe Filter. Achte auf die Helligkeit oder erinnere dich an die Teiltonverhältnisse aus der Filterlektion.',
      ),
      t(
        'The compressor follows the signal level. Its threshold here is −18 dB relative to a sample magnitude of one. With a ratio R∶1, divide just the excess in dB by R. At a steady −6 dB the excess is 12 dB. With 4∶1 the output is −18 + 3 = −15 dB before matching. Below threshold the settled level is unchanged.',
        'Компрессор отслеживает уровень сигнала. Порог здесь равен −18 дБ относительно единичной амплитуды отсчёта. При степени компрессии R∶1 делите на R лишь превышение в децибелах. При постоянном уровне −6 дБ превышение равно 12 дБ. Тогда при 4∶1 на выходе до выравнивания получится −18 + 3 = −15 дБ. Ниже порога установившийся уровень сохраняется.',
        'Der Kompressor verfolgt den Signalpegel. Die Schwelle beträgt hier −18 dB bezogen auf einen Samplebetrag von eins. Bei R∶1 teilst du nur den Überschuss in dB durch R. Bei konstanten −6 dB beträgt er 12 dB. Mit 4∶1 erhältst du vor dem Abgleich −18 + 3 = −15 dB. Unter der Schwelle bleibt der eingeschwungene Pegel erhalten.',
      ),
      t(
        'Real notes change during a phrase. In our detector the attack time constant is 2 ms and the release time constant is 50 ms. The detector follows a rising peak more quickly than a falling one. These times describe how quickly the estimate approaches the signal. The static calculation alone cannot predict the height of a short peak.',
        'Уровень нот во фразе меняется. В нашем детекторе постоянная времени атаки равна 2 мс, восстановления — 50 мс. Детектор быстрее реагирует на рост пика, медленнее на спад. Числа описывают скорость приближения оценки к текущему значению сигнала. Одного расчёта для постоянного уровня недостаточно, чтобы предсказать высоту короткого пика.',
        'Der Pegel der Töne ändert sich während einer Phrase. In unserem Detektor beträgt die Zeitkonstante beim Anstieg 2 ms und beim Abfall 50 ms. Der Detektor folgt einem steigenden Spitzenwert schneller als einem fallenden. Diese Zeiten beschreiben die Annäherung des Schätzwerts an das Signal. Die statische Rechnung allein sagt die Höhe einer kurzen Spitze nicht voraus.',
      ),
      t(
        'Next add a copy at half amplitude. At 12 kHz each millisecond contains 12 samples, so a delay of 200 ms shifts the two notes by 2400 samples. The room stage then adds many fading copies to everything it receives, including that repeat. Its RT60 describes the time for the late envelope to fall by 60 dB. Compare a short and a long tail after the last attack.',
        'Теперь добавьте копию с половинной амплитудой. При 12 кГц в миллисекунде 12 отсчётов, поэтому задержка в 200 мс сдвигает обе ноты на 2400 отсчётов. Затем модель помещения добавляет серию затухающих копий ко всему, что поступило на вход, включая повтор. RT60 обозначает время спада огибающей поздних отражений на 60 дБ. Сравните короткий и длинный хвост после последнего вступления.',
        'Ergänze eine Kopie mit halber Amplitude. Bei 12 kHz enthält eine Millisekunde 12 Samples. Eine Verzögerung von 200 ms verschiebt beide Töne um 2400 Samples. Die Raumstufe ergänzt viele abklingende Kopien des ganzen Signals, auch der Wiederholung. RT60 gibt an, in welcher Zeit die Hüllkurve der späten Reflexionen um 60 dB fällt. Vergleiche einen kurzen und einen langen Ausklang.',
      ),
      t(
        'Finally match the level. Square each sample, average over the full 1.4 seconds including silence and take the square root. This is the RMS. Multiply each clip by the target RMS divided by its measured RMS. The two versions now have equal mean square. Their peaks, tone colours and perceived loudness can still differ. The meter describes digital samples before the volume slider.',
        'В конце выровняйте уровень. Возведите каждый отсчёт в квадрат, усредните квадраты за все 1,4 с вместе с тишиной и извлеките корень. Это среднеквадратичное значение, или RMS. Умножьте каждый фрагмент на отношение целевого RMS к его измеренному RMS. Теперь совпадают средние квадраты. Пики, тембр и воспринимаемая громкость всё ещё могут различаться. Индикатор описывает цифровой сигнал до регулятора громкости.',
        'Gleiche zum Schluss den Pegel ab. Quadriere jedes Sample, bilde den Mittelwert über alle 1,4 Sekunden einschließlich Stille und ziehe die Wurzel. Das ist der Effektivwert, kurz RMS. Multipliziere jeden Ausschnitt mit dem Zielwert geteilt durch seinen gemessenen Effektivwert. Nun stimmen die mittleren Quadrate überein. Spitzen, Klangfarben und empfundene Lautheit können sich weiterhin unterscheiden. Die Anzeige beschreibt das Signal vor dem Lautstärkeregler.',
      ),
    ],
    guide: {
      question: t(
        'How can you soften a loud second note and add one repeat without letting an overall level change decide the comparison?',
        'Как смягчить сильную вторую ноту и добавить один повтор, исключив из сравнения общий перепад уровня?',
        'Wie kannst du den lauten zweiten Ton abschwächen und eine Wiederholung ergänzen, ohne den Vergleich durch einen allgemeinen Pegelsprung zu entscheiden?',
      ),
      example: [
        t(
          'Keep the equalizer at 0 dB. Compare the difference between the two attacks before adding any time effects.',
          'Оставьте эквалайзер на 0 дБ. Сравните два вступления до добавления задержки и отражений.',
          'Lass den EQ bei 0 dB. Vergleiche die beiden Einsätze vor dem Hinzufügen von Verzögerung und Reflexionen.',
        ),
        t(
          'Set compression to 4∶1. For a steady 12 dB above threshold, only 3 dB remain above it. A brief attack may behave differently.',
          'Выберите компрессию 4∶1. При постоянном превышении на 12 дБ останется 3 дБ сверх порога. Короткая атака может повести себя иначе.',
          'Stelle die Kompression auf 4∶1. Von konstanten 12 dB über der Schwelle bleiben 3 dB übrig. Ein kurzer Einsatz kann sich anders verhalten.',
        ),
        t(
          'Add a 200 ms delay. Expect starts at 0 and 300 ms, with copies at 200 and 500 ms. Leave the room off.',
          'Добавьте задержку в 200 мс. Ожидайте исходные вступления на 0 и 300 мс, копии на 200 и 500 мс. Оставьте реверберацию выключенной.',
          'Ergänze 200 ms Verzögerung. Erwarte Einsätze bei 0 und 300 ms und Kopien bei 200 und 500 ms. Lass den Hall aus.',
        ),
        t(
          'Check the two RMS readings. Look for an extra peak after 500 ms and compare the notes again without the repeat.',
          'Сверьте два показания RMS. Найдите дополнительный пик после 500 мс и снова сравните ноты, убрав повтор.',
          'Vergleiche die beiden Effektivwerte. Suche nach einer zusätzlichen Spitze nach 500 ms und vergleiche die Töne noch einmal ohne Wiederholung.',
        ),
      ],
      listen: t(
        'Compare “A · Original” with “B · Chain” at low volume. Follow the notes first and their repeats on a second pass. In the lab, the second task reconstructs B. You can also use the peak diagram.',
        'На небольшой громкости сравните «A · Оригинал» и «B · Цепь». Сначала следите за нотами, затем за повторами. Второе задание лаборатории позволяет воссоздать B. Можно работать по схеме пиков.',
        'Vergleiche „A · Original“ mit „B · Kette“ bei geringer Lautstärke. Folge zuerst den Tönen, beim zweiten Mal den Wiederholungen. Die zweite Laboraufgabe baut B nach. Du kannst auch die Spitzen im Bild vergleichen.',
      ),
      mistake: t(
        'A 4∶1 ratio applies to the excess in dB. Dividing the entire sample amplitude by four would simply turn down both notes.',
        'Степень 4∶1 относится к превышению порога в децибелах. Деление амплитуды каждого отсчёта на четыре просто ослабит обе ноты.',
        'Das Verhältnis 4∶1 gilt für den Überschuss in dB. Eine Teilung jeder Sampleamplitude durch vier würde beide Töne nur leiser machen.',
      ),
      takeaways: [
        t(
          'Choose EQ for a frequency region and compression for a level difference.',
          'Эквалайзер меняет частотную область, компрессор регулирует перепад уровней.',
          'Nutze den EQ für einen Frequenzbereich und den Kompressor für Pegelunterschiede.',
        ),
        t(
          'A single delayed copy and a series of room reflections leave different patterns in time.',
          'У одной задержанной копии и серии отражений различный рисунок во времени.',
          'Eine einzelne verzögerte Kopie und eine Folge von Reflexionen hinterlassen verschiedene zeitliche Muster.',
        ),
        t(
          'Equal RMS can accompany different peaks and different perceived loudness.',
          'При равных RMS могут различаться пики и воспринимаемая громкость.',
          'Trotz gleicher Effektivwerte können sich Spitzen und Lautheit unterscheiden.',
        ),
      ],
    },
    sourceId: 'source-452',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 220, wave: 'sine' },
    instructions: t(
      'Start with every stage off. Change one control at a time, compare the two rows of peaks and solve the four mixing tasks.',
      'Начните с отключённой обработки. Меняйте по одному параметру, сравните два ряда пиков и выполните четыре задания на сведение.',
      'Starte ohne Bearbeitung. Ändere je einen Regler, vergleiche die beiden Reihen der Spitzen und löse die vier Mischaufgaben.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-effects',
      label: t(
        'Predict the change before matching levels',
        'Предскажите результат до выравнивания уровней',
        'Sage die Änderung vor dem Pegelabgleich voraus',
      ),
      sourceIds: [
        'source-451',
        'source-452',
        'source-453',
        'source-454',
        'source-455',
        'source-335',
        'source-336',
        'source-337',
      ],
    },
  ],
  concepts,
};
export default content;
