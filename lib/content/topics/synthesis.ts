import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'synthesis';
const shared = {
  version: 1,
  scopeId: 'digital-audio',
  prerequisites: [],
  locales: ['en', 'ru', 'de'],
} satisfies Partial<Concept>;
const common = { ...shared, topicId };
function term(
  order: number,
  id: `concept-${number}`,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
  sourceId: string,
  furtherSourceIds: string[] = [],
): Concept {
  return {
    ...common,
    id,
    order,
    title,
    aliases,
    body,
    sourceId,
    furtherSourceIds,
    reference: true,
    relatedTopics: ['filters', 'sampling', 'timbre'],
  };
}
const concepts = [
  term(
    501,
    'concept-501',
    t('Synthesis patch', 'Патч синтезатора', 'Synthesizer-Patch'),
    t(
      'sound settings, preset',
      'набор настроек, пресет',
      'Klangeinstellung, Preset',
    ),
    t(
      'A configuration of sound generators, signal paths and settings. In this lab the method determines the signal path. Changing the number of voices keeps the same configuration for each note.',
      'Набор генераторов, связей и параметров, задающих звук. В опыте способ синтеза задаёт путь сигнала. При добавлении голосов каждая нота получает те же настройки.',
      'Eine Zusammenstellung von Klangerzeugern, Signalwegen und Einstellungen. Hier legt das Verfahren den Signalweg fest. Zusätzliche Stimmen nutzen dieselben Einstellungen pro Ton.',
    ),
    'source-442',
    ['source-441', 'source-435'],
  ),
  term(
    502,
    'concept-502',
    t(
      'Synthesizer polyphony',
      'Полифония синтезатора',
      'Synthesizer-Polyphonie',
    ),
    t('voice limit', 'лимит голосов', 'Stimmenbegrenzung'),
    t(
      'The number of independent notes a synthesizer can sound at once. One note may use several oscillators or many grains. The cap here is four active notes.',
      'Число независимых нот, которые синтезатор может воспроизводить одновременно. В одной ноте возможны несколько генераторов или множество гранул. Здесь предел равен четырём нотам.',
      'Zahl der unabhängigen Töne, die ein Synthesizer gleichzeitig erzeugen kann. Zu einem Ton können mehrere Oszillatoren oder viele Grains gehören. Hier liegt die Grenze bei vier Tönen.',
    ),
    'source-441',
    ['source-437'],
  ),
  term(
    503,
    'concept-503',
    t('FM synthesis', 'Частотно-модуляционный синтез', 'FM-Synthese'),
    t(
      'frequency modulation',
      'частотная модуляция, FM, ЧМ',
      'Frequenzmodulation',
    ),
    t(
      'A technique that varies instantaneous frequency to shape a spectrum. John Chowning described musical uses in 1973. With steady sinusoidal modulation one can compute a sinusoid whose phase contains a second sinusoid.',
      'Способ формировать спектр изменением мгновенной частоты. Джон Чоунинг описал музыкальные применения в 1973 году. При постоянных параметрах синусоидальной модуляции можно вычислять синус, в фазу которого входит другая синусоида.',
      'Ein Verfahren, das die momentane Frequenz verändert und so das Spektrum formt. John Chowning beschrieb 1973 musikalische Anwendungen. Bei konstanter sinusförmiger Modulation kann eine zweite Sinusschwingung in der Phase der ersten stehen.',
    ),
    'source-431',
    ['source-432'],
  ),
  term(
    504,
    'concept-504',
    t('FM carrier', 'Несущая FM', 'FM-Träger'),
    t('carrier frequency', 'несущая частота', 'Trägerfrequenz'),
    t(
      'The oscillator being modulated. Its unmodulated frequency C is the centre of the variation in this model. It need not be the lowest or strongest spectral line.',
      'Генератор, который модулируют. Его исходная частота C в этой модели служит центром отклонений. В спектре возможны и более низкие, и более сильные линии.',
      'Der modulierte Oszillator. Seine Ausgangsfrequenz C bildet hier die Mitte der Schwankung. Andere Spektrallinien können tiefer oder stärker sein.',
    ),
    'source-431',
    ['source-433'],
  ),
  term(
    505,
    'concept-505',
    t('FM modulator', 'Модулятор FM', 'FM-Modulator'),
    t('modulating frequency', 'модулирующая частота', 'Modulationsfrequenz'),
    t(
      'A signal that controls the carrier. With a single sinusoidal modulator its frequency M sets the separation of successive orders on each side before reflection.',
      'Сигнал, управляющий несущей. При одном синусоидальном модуляторе его частота M задаёт шаг соседних порядков по каждую сторону несущей до отражения.',
      'Ein Signal, das den Träger steuert. Bei einem sinusförmigen Modulator bestimmt seine Frequenz M den Abstand benachbarter Ordnungen auf jeder Seite vor der Spiegelung.',
    ),
    'source-431',
    ['source-433'],
  ),
  term(
    506,
    'concept-506',
    t('FM index', 'Индекс частотной модуляции', 'FM-Index'),
    t(
      'peak deviation, modulation depth',
      'девиация частоты, глубина FM',
      'Frequenzhub, Modulationstiefe',
    ),
    t(
      'Peak deviation D in hertz is the largest change from the carrier frequency. For this sinusoidal model the index I = D/M has no units. It affects how much each order contributes.',
      'Пиковая девиация D в герцах — наибольшее отклонение от частоты несущей. При синусоидальной модуляции индекс I = D/M безразмерен. Он влияет на вклад каждого порядка.',
      'Der Spitzenhub D in Hertz ist die größte Abweichung von der Trägerfrequenz. Bei sinusförmiger Modulation ist der Index I = D/M dimensionslos. Er beeinflusst die Beiträge der einzelnen Ordnungen.',
    ),
    'source-431',
    ['source-432'],
  ),
  term(
    507,
    'concept-507',
    t('FM sideband', 'Боковая составляющая FM', 'FM-Seitenfrequenz'),
    t(
      'side frequencies, spectral order',
      'боковые частоты, порядок',
      'Seitenband, Ordnung',
    ),
    t(
      'A component at C + kM or C − kM for a positive integer k. A negative result corresponds to a positive frequency with a phase change. Contributions at the same frequency combine and can cancel.',
      'Составляющая на C + kM или C − kM для целого положительного k. Отрицательному результату соответствует положительная частота с изменённой фазой. Вклады на одной частоте складываются и могут погасить друг друга.',
      'Komponente bei C + kM oder C − kM für eine positive ganze Zahl k. Ein negatives Ergebnis entspricht einer positiven Frequenz mit Phasenänderung. Beiträge gleicher Frequenz addieren sich und können sich auslöschen.',
    ),
    'source-433',
    ['source-431', 'source-434'],
  ),
  term(
    508,
    'concept-508',
    t('Wavetable synthesis', 'Таблично-волновой синтез', 'Wavetable-Synthese'),
    t(
      'wave table, lookup oscillator',
      'волновая таблица, табличный генератор',
      'Wellenformtabelle, Tabellenoszillator',
    ),
    t(
      'Here the oscillator repeatedly reads one stored cycle. The table holds the shape. The rate of cycling determines the frequency. We use a single sine table to isolate reading errors.',
      'Здесь генератор многократно читает сохранённый период. Таблица хранит форму волны, скорость обхода задаёт частоту. Для изучения ошибок чтения взята одна таблица синуса.',
      'Hier liest ein Oszillator eine gespeicherte Periode immer wieder aus. Die Tabelle enthält die Form, die Umlaufgeschwindigkeit bestimmt die Frequenz. Eine einzelne Sinustabelle macht Lesefehler erkennbar.',
    ),
    'source-435',
    ['source-436'],
  ),
  term(
    509,
    'concept-509',
    t(
      'Wavetable phase increment',
      'Шаг по волновой таблице',
      'Phasenschritt in der Wavetable',
    ),
    t('phase step', 'приращение фазы', 'Phasenzuwachs'),
    t(
      'The distance in table entries advanced per output sample. For frequency f, length L and sample rate Fs, the step is fL/Fs. The position wraps from the end back to the start.',
      'Расстояние в ячейках таблицы между соседними выходными отсчётами. Для частоты f, длины L и частоты дискретизации Fs шаг равен fL/Fs. После конца таблицы чтение продолжается с начала.',
      'Abstand in Tabelleneinträgen zwischen benachbarten Ausgabewerten. Für Frequenz f, Länge L und Abtastrate Fs ist der Schritt fL/Fs. Nach dem Ende geht es am Anfang weiter.',
    ),
    'source-435',
  ),
  term(
    510,
    'concept-510',
    t(
      'Linear table interpolation',
      'Линейная интерполяция таблицы',
      'Lineare Tabelleninterpolation',
    ),
    t(
      'weighted lookup',
      'взвешенное чтение, интерполяция',
      'gewichtete Abfrage',
    ),
    t(
      'For a fractional position i + a, blend entry i with weight 1 − a and the next with weight a. The last entry neighbours the first. Linear interpolation still approximates a curved wave.',
      'Для дробной позиции i + a берут значение ячейки i с весом 1 − a и следующей с весом a. Последняя ячейка соседствует с первой. Кривую волну отрезки воспроизводят лишь приближённо.',
      'An Position i + a erhält Eintrag i das Gewicht 1 − a und der nächste das Gewicht a. Auf den letzten folgt der erste. Geraden nähern eine gekrümmte Welle nur an.',
    ),
    'source-435',
    ['source-436'],
  ),
  term(
    511,
    'concept-511',
    t('Granular synthesis', 'Гранулярный синтез', 'Granularsynthese'),
    t('grain synthesis', 'грануляция, синтез из зёрен', 'Granulation'),
    t(
      'Building sound from many short events. Their contents can be generated or taken from recordings. Barry Truax implemented real-time synthesis in 1986. Our example uses regular starts and generated cosines.',
      'Создание звука из множества коротких событий. Их содержимое можно синтезировать или взять из записи. В 1986 году Барри Труакс реализовал синтез в реальном времени. Здесь начала регулярны, а содержимое вычисляется по косинусу.',
      'Klangerzeugung aus vielen kurzen Ereignissen. Ihr Inhalt kann synthetisch entstehen oder aus Aufnahmen stammen. Barry Truax realisierte 1986 eine Echtzeitsynthese. Hier starten erzeugte Kosinusschwingungen in regelmäßigen Abständen.',
    ),
    'source-437',
    ['source-438'],
  ),
  term(
    512,
    'concept-512',
    t('Sound grain', 'Звуковая гранула', 'Klangkorn'),
    t(
      'grain duration and density',
      'зерно, длительность и плотность гранул',
      'Grain, Korndauer und Dichte',
    ),
    t(
      'A short sound with a start, a duration and an amplitude shape. Here density means the number of scheduled starts per second in a continuing stream. How many grains overlap also depends on duration.',
      'Короткий звук с началом, длительностью и огибающей амплитуды. Здесь плотность — число запусков в секунду в непрерывном потоке. Сколько гранул перекрывается, зависит и от длительности.',
      'Ein kurzer Klang mit Einsatz, Dauer und Hüllkurve. Dichte meint hier die Zahl geplanter Starts pro Sekunde in einem fortlaufenden Strom. Wie viele Grains überlappen, hängt auch von ihrer Dauer ab.',
    ),
    'source-437',
    ['source-438'],
  ),
  term(
    513,
    'concept-513',
    t('Hann grain window', 'Окно Ханна для гранулы', 'Hann-Fenster für Grains'),
    t('smooth taper', 'сглаживание краёв', 'Randglättung'),
    t(
      'A raised cosine shape multiplying each sample of a grain. Our symmetric version fades both ends to zero. A rectangular window keeps the samples unchanged within the grain and can leave abrupt edges.',
      'Весовая функция на основе приподнятого косинуса. Ею умножают каждый отсчёт гранулы. В нашем симметричном варианте края плавно уходят в нуль. Прямоугольное окно сохраняет отсчёты и может оставить скачки на границах.',
      'Eine angehobene Kosinuskurve, die jeden Wert eines Grains gewichtet. Unsere symmetrische Variante läuft an beiden Enden auf null aus. Ein Rechteckfenster lässt die Werte unverändert und kann abrupte Ränder hinterlassen.',
    ),
    'source-438',
  ),
  term(
    514,
    'concept-514',
    t(
      'Physical modelling synthesis',
      'Синтез физическим моделированием',
      'Physikalische Klangsynthese',
    ),
    t('physical model', 'физическая модель', 'Physical Modeling'),
    t(
      'A way to synthesize sound by representing parts of a physical process. Excitation, travel time and damping can stand for aspects of a plucked string. The body of the instrument needs its own model.',
      'Получение звука по модели физического процесса. Для струны можно представить возбуждение, время пробега и затухание. Для корпуса инструмента понадобится отдельная модель.',
      'Klangerzeugung über ein Modell physikalischer Vorgänge. Anregung, Laufzeit und Dämpfung können eine gezupfte Saite beschreiben. Der Korpus erfordert ein eigenes Modell.',
    ),
    'source-440',
    ['source-439'],
  ),
  term(
    515,
    'concept-515',
    t(
      'Karplus–Strong algorithm',
      'Алгоритм Карплуса — Стронга',
      'Karplus-Strong-Algorithmus',
    ),
    t('plucked string synthesis', 'синтез щипка струны', 'Zupfklangsynthese'),
    t(
      'In the 1983 plucked-string algorithm a short excitation circulates through a delay and an averaging filter. The average of two neighbours adds half a sample of delay. Different harmonics decay at different rates.',
      'В описании щипка 1983 года короткое возбуждение проходит по кругу через задержку и усредняющий фильтр. Среднее двух соседей добавляет пол-отсчёта задержки. Разные гармоники затухают с разной скоростью.',
      'Beim 1983 beschriebenen Zupfalgorithmus durchläuft eine kurze Anregung wiederholt eine Verzögerung und einen Mittelwertfilter. Die Mittelung zweier Nachbarn fügt einen halben Abtastschritt hinzu. Verschiedene Teiltöne klingen unterschiedlich schnell ab.',
    ),
    'source-439',
    ['source-440'],
  ),
  term(
    516,
    'concept-516',
    t(
      'String loop gain',
      'Коэффициент обратной связи струны',
      'Rückkopplungsfaktor der Saite',
    ),
    t('loop damping', 'потери в петле', 'Schleifendämpfung'),
    t(
      'A multiplier g on the signal returned after each trip. In our example 0 < g < 1. Smaller values let the sound die away sooner at a fixed delay. The averaging filter also shapes the decay.',
      'Множитель g для сигнала, возвращаемого на каждом обороте. В опыте 0 < g < 1. Чем он меньше, тем быстрее угасает звук при той же задержке. Усредняющий фильтр тоже влияет на спад.',
      'Faktor g für das nach jedem Umlauf zurückkehrende Signal. Hier gilt 0 < g < 1. Kleinere Werte lassen den Ton bei gleicher Verzögerung schneller abklingen. Auch die Mittelung beeinflusst den Verlauf.',
    ),
    'source-440',
    ['source-439'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'T11',
    prerequisites: ['timbre'],
    roadmapIds: ['113', '114', '115'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-synthesis'],
    conceptIds: concepts.map((c) => c.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['filters'],
    title: t(
      'Four ways to build a sound',
      'Четыре способа создать звук',
      'Vier Wege zu einem Klang',
    ),
    category: t(
      'Digital synthesis',
      'Цифровой синтез',
      'Digitale Klangsynthese',
    ),
    summary: t(
      'Build a sound by changing frequency, reading a table, layering grains or modelling a string. Trace a rough edge to its cause and estimate the extra work of a second voice.',
      'Создайте звук модуляцией частоты, чтением таблицы, наложением гранул или моделью струны. Найдите причину искажения и оцените, сколько работы добавит второй голос.',
      'Erzeuge einen Klang durch Frequenzmodulation, Auslesen einer Tabelle, Überlagern von Grains oder ein Saitenmodell. Finde die Ursache eines Störgeräuschs und schätze den Aufwand einer zweiten Stimme.',
    ),
    formula: t('FM index I = D/M', 'Индекс FM I = D/M', 'FM-Index I = D/M'),
    paragraphs: [
      t(
        'A patch is a set of sound settings. Think of one voice as one note with its own generator. Start with one voice and compare the fixed patch A with the editable B. Keep their pitch settings the same until you can explain a change of timbre. All examples last one second at 12000 samples per second.',
        'Патч — набор настроек звука. Представьте голос как одну ноту со своим генератором. Начните с одного голоса. Сравните неизменный образец A с редактируемым патчем B. Сохраняйте настройку высоты, пока не сможете объяснить перемену тембра. Все примеры длятся одну секунду при 12000 отсчётах в секунду.',
        'Ein Patch fasst Klangeinstellungen zusammen. Stell dir eine Stimme als Ton mit eigenem Generator vor. Beginne mit einer Stimme und vergleiche die feste Referenz A mit dem veränderbaren Klang B. Behalte die Tonhöheneinstellung bei, bis du eine Klangfarbenänderung erklären kannst. Alle Beispiele dauern eine Sekunde bei 12000 Abtastwerten pro Sekunde.',
      ),
      t(
        'In frequency modulation (FM) a modulator changes the instantaneous frequency of a carrier. A slow change can sound like vibrato. A fast change can give the impression of a new timbre. With carrier C = 440 Hz, modulator M = 110 Hz and index I = 3, the peak deviation D = I × M is 330 Hz. The instantaneous frequency swings between 110 and 770 Hz.',
        'При частотной модуляции (FM) модулятор меняет мгновенную частоту несущей. Медленное изменение может звучать как вибрато, быстрое — как новая окраска звука. При несущей C = 440 Гц, модуляторе M = 110 Гц и индексе I = 3 пиковая девиация D = I × M равна 330 Гц. Мгновенная частота колеблется от 110 до 770 Гц.',
        'Bei Frequenzmodulation (FM) verändert der Modulator die Augenblicksfrequenz des Trägers. Langsame Änderungen können wie Vibrato wirken, schnelle wie eine neue Klangfarbe. Bei Träger C = 440 Hz, Modulator M = 110 Hz und Index I = 3 beträgt der Spitzenhub D = I × M genau 330 Hz. Die momentane Frequenz schwankt zwischen 110 und 770 Hz.',
      ),
      t(
        'For steady sinusoidal FM the sample at time t in seconds follows sin(2πCt + I sin(2πMt)). At I = 0 only the carrier remains. Otherwise look for sidebands at C ± M, C ± 2M and so on. The first pair is at 330 and 550 Hz. Their weights depend on the index. Negative frequencies return with a phase change. Coincident contributions can reinforce or cancel. The instantaneous range does not bound the spectrum.',
        'Для синусоидальной FM с постоянными параметрами значение в момент t в секундах равно sin(2πCt + I sin(2πMt)). При I = 0 остаётся одна несущая. Иначе ищите боковые составляющие на C ± M, C ± 2M и далее. Первая пара лежит на 330 и 550 Гц. Веса зависят от индекса. Отрицательные частоты отражаются с переменой фазы. Совпадающие вклады могут усиливать или гасить друг друга. Спектр может выходить за диапазон мгновенных частот.',
        'Für sinusförmige FM mit festen Parametern gilt zur Zeit t in Sekunden sin(2πCt + I sin(2πMt)). Bei I = 0 bleibt der Träger allein. Sonst suche Seitenfrequenzen bei C ± M, C ± 2M und so weiter. Das erste Paar liegt bei 330 und 550 Hz. Die Gewichte hängen vom Index ab. Negative Frequenzen werden mit Phasenänderung gespiegelt. Zusammenfallende Beiträge können sich verstärken oder auslöschen. Das Spektrum kann über den momentanen Schwankungsbereich hinausreichen.',
      ),
      t(
        'Sampling creates a second kind of reflection. At M = 3200 Hz, C + 2M = 6840 Hz exceeds the 6000 Hz Nyquist frequency. It folds to 12000 − 6840 = 5160 Hz. This alias is intentional here. A lower modulator frequency and smaller index can reduce aliasing. Checking two orders cannot rule out higher ones. Another strategy is to synthesize at a higher rate, filter and then downsample.',
        'При дискретизации возможен другой вид отражения. При M = 3200 Гц частота C + 2M = 6840 Гц выше границы Найквиста 6000 Гц. Она отразится на 12000 − 6840 = 5160 Гц. Здесь такая ложная составляющая оставлена специально. Уменьшение частоты модулятора и индекса может ослабить наложение спектров. Проверка двух порядков не исключает высших. Можно также синтезировать с большей частотой дискретизации, отфильтровать сигнал и затем снизить частоту дискретизации.',
        'Beim Abtasten entsteht eine weitere Spiegelung. Für M = 3200 Hz überschreitet C + 2M = 6840 Hz die Nyquist-Grenze von 6000 Hz. Die Komponente erscheint bei 12000 − 6840 = 5160 Hz. Dieses Alias ist hier beabsichtigt. Kleinere Modulationsfrequenz und kleinerer Index können Aliasing verringern. Die Kontrolle zweier Ordnungen schließt höhere nicht aus. Man kann auch mit höherer Rate synthetisieren, filtern und dann die Abtastrate senken.',
      ),
      t(
        'A wavetable stores one cycle in L entries. For frequency f and sample rate Fs move by fL/Fs entries per sample and wrap to the start. In an eight-entry sine table a position of 7.5 lies midway between entry 7 and entry 0. Dropping the fraction causes steps. Linear interpolation takes the average here. A longer table stores more points. Interpolation reads two per sample in this model.',
        'Волновая таблица хранит один период в L ячейках. При частоте f и частоте дискретизации Fs шаг равен fL/Fs ячейки на отсчёт. После конца вернитесь к началу. В таблице синуса из восьми точек позиция 7,5 лежит посередине между ячейками 7 и 0. Отбрасывание дроби даёт ступеньки. Линейная интерполяция здесь берёт среднее. Длинная таблица хранит больше точек. При интерполяции в нашей модели на отсчёт читаются две.',
        'Eine Wavetable speichert eine Periode in L Einträgen. Gehe für Frequenz f und Abtastrate Fs pro Abtastwert um fL/Fs Einträge vor und kehre nach dem Ende zum Anfang zurück. In einer Sinustabelle mit acht Werten liegt Position 7,5 zwischen Eintrag 7 und 0. Das Abschneiden der Nachkommastellen erzeugt Stufen. Lineare Interpolation nimmt hier den Mittelwert. Eine längere Tabelle speichert mehr Punkte. Beim Interpolieren lesen wir zwei pro Ausgabewert.',
      ),
      t(
        'Granular synthesis layers short events. Our grains start a cosine afresh. Abrupt cuts can click. A Hann window fades each edge to zero. At 50 starts per second the gap between starts is 1000/50 = 20 ms. A 40 ms grain spans two gaps. Two grains can overlap within one voice. Increasing duration or density can increase the work. Real textures can also use irregular timing or fragments of recordings.',
        'Гранулярный синтез накладывает короткие события. Каждая наша гранула заново начинает косинус. Резкие срезы могут щёлкать. Окно Ханна плавно сводит края к нулю. При 50 запусках в секунду шаг начал равен 1000/50 = 20 мс. Гранула длиной 40 мс покрывает два шага. Две гранулы могут перекрываться внутри одного голоса. Увеличение длительности или плотности может добавить работы. В музыке применяют также нерегулярные запуски и фрагменты записей.',
        'Die Granularsynthese überlagert kurze Ereignisse. Jedes unserer Grains startet einen Kosinus neu. Harte Schnitte können klicken. Ein Hann-Fenster führt beide Ränder sanft auf null. Bei 50 Starts pro Sekunde beträgt der Abstand 1000/50 = 20 ms. Ein Grain von 40 ms umfasst zwei Abstände. Innerhalb einer Stimme können zwei Grains überlappen. Längere oder dichtere Grains können mehr Arbeit verursachen. Auch unregelmäßige Einsätze oder Aufnahmeausschnitte sind möglich.',
      ),
      t(
        'To model a pluck, excite a delay loop with a short noisy signal. The Karplus–Strong loop returns the average of two neighbouring samples, which damps high frequencies faster. Our extra factor g below one removes more energy each trip. The filter adds half a sample to the integer delay N. For N = 27 the predicted frequency is 12000/27.5 ≈ 436.36 Hz. Quantizing the delay explains the offset from 440 Hz. The model omits the body and room.',
        'Для модели щипка возбудите петлю задержки коротким шумовым сигналом. В алгоритме Карплуса — Стронга в петлю возвращается среднее двух соседних отсчётов. Верхние частоты затухают быстрее. Дополнительный множитель g меньше единицы усиливает потери на каждом обороте. К целой задержке N фильтр добавляет пол-отсчёта. При N = 27 оценка частоты равна 12000/27,5 ≈ 436,36 Гц. Отклонение от 440 Гц объясняет округление задержки. Корпус и помещение в модель не входят.',
        'Ein kurzes verrauschtes Signal regt die Schleife einer gezupften Modellsaite an. Beim Karplus-Strong-Verfahren kehrt der Mittelwert zweier Nachbarwerte zurück. Hohe Frequenzen klingen schneller ab. Unser zusätzlicher Faktor g unter eins verstärkt die Verluste pro Umlauf. Zur ganzzahligen Verzögerung N kommt ein halber Schritt durch den Filter hinzu. Für N = 27 ergibt sich 12000/27,5 ≈ 436,36 Hz. Die Rundung erklärt die Abweichung von 440 Hz. Korpus und Raum bleiben unberücksichtigt.',
      ),
      t(
        'Try the four-voice limit. Our nominal pitches follow the ratio 4 to 5 to 6 to 8. We average the voices for headroom. Two interpolated voices read 2 × 2 × 12000 table entries per second. Processing time also depends on the device and the operations. Describe one audible or visible change and one cost before choosing the patch you prefer.',
        'Проверьте предел в четыре голоса. Целевые частоты относятся как 4, 5, 6 и 8. Для запаса по уровню голоса усредняются. Два голоса с интерполяцией читают 2 × 2 × 12000 ячеек в секунду. Время вычислений зависит также от устройства и вида операций. Прежде чем выбрать понравившийся патч, назовите одно слышимое или видимое изменение и связанные с ним затраты.',
        'Probiere die Grenze von vier Stimmen aus. Die Zielfrequenzen stehen im Verhältnis 4 zu 5 zu 6 zu 8. Wir mitteln die Stimmen für Pegelreserve. Zwei interpolierte Stimmen lesen 2 × 2 × 12000 Einträge pro Sekunde. Die Rechenzeit hängt auch vom Gerät und den Operationen ab. Beschreibe eine hörbare oder sichtbare Änderung und ihren Aufwand, bevor du deinen bevorzugten Klang wählst.',
      ),
    ],
    guide: {
      question: t(
        'How can a smoother wave take more work at the same pitch?',
        'Почему более гладкая волна той же высоты может потребовать больше вычислений?',
        'Warum kann eine glattere Welle bei gleicher Tonhöhe mehr Arbeit erfordern?',
      ),
      example: [
        t(
          'Select the wavetable. Patch A repeats eight points at 440 Hz. Look for steps in the lower graph.',
          'Выберите волновую таблицу. Образец A повторяет восемь точек с частотой 440 Гц. Найдите ступеньки на нижнем графике.',
          'Wähle die Wavetable. Klang A wiederholt acht Punkte bei 440 Hz. Suche im unteren Diagramm die Stufen.',
        ),
        t(
          'Switch B to linear interpolation. Keep one voice. Compare its error with A and count the reads.',
          'В патче B включите линейную интерполяцию. Оставьте один голос. Сравните ошибку с A и число чтений.',
          'Schalte B auf lineare Interpolation. Behalte eine Stimme. Vergleiche Fehler und Lesezugriffe mit A.',
        ),
        t(
          'Add a second voice. Each of the 12000 output samples now needs two neighbours for each voice. You get 48000 reads in a second.',
          'Добавьте второй голос. На каждый из 12000 отсчётов теперь нужны два соседа для каждого голоса. За секунду получится 48000 чтений.',
          'Füge eine zweite Stimme hinzu. Jeder der 12000 Ausgabewerte braucht nun zwei Nachbarn für jede Stimme. Das ergibt 48000 Zugriffe pro Sekunde.',
        ),
      ],
      listen: t(
        'Compare the short table with the FM sound. Then follow the grain onsets and the decay of the string. The lab shows each waveform if you work silently.',
        'Сопоставьте короткую таблицу со звуком FM. Затем проследите за началами гранул и угасанием струны. В лаборатории каждую волну можно изучить без звука.',
        'Vergleiche die kurze Tabelle mit dem FM-Klang. Verfolge dann die Einsätze der Grains und das Abklingen der Saite. Im Labor kannst du jede Welle ohne Ton untersuchen.',
      ),
      mistake: t(
        'A smoother waveform may still have the same period. Check the number of cycles per second separately from the table size.',
        'У более гладкой волны может быть тот же период. Проверяйте число оборотов в секунду отдельно от длины таблицы.',
        'Auch eine glattere Welle kann dieselbe Periode haben. Prüfe die Umläufe pro Sekunde getrennt von der Tabellenlänge.',
      ),
      takeaways: [
        t(
          'In FM the modulator sets the spacing and the index changes the sideband weights.',
          'В FM модулятор задаёт шаг, индекс меняет веса боковых составляющих.',
          'Bei FM legt der Modulator den Abstand fest. Der Index ändert die Gewichte.',
        ),
        t(
          'Interpolation smooths table lookup. A window softens grain edges.',
          'Интерполяция сглаживает чтение таблицы. Окно смягчает края гранулы.',
          'Interpolation glättet die Tabellenabfrage. Ein Fenster mildert die Ränder der Grains.',
        ),
        t(
          'The string model connects delay to pitch and loop loss to decay.',
          'В модели струны задержка связана с высотой, потери в петле — с затуханием.',
          'Das Saitenmodell verbindet Laufzeit mit Tonhöhe und Verluste mit Abklingen.',
        ),
        t(
          'Count active voices and work per voice before comparing two settings.',
          'Сравнивая настройки, посчитайте активные голоса и работу на один голос.',
          'Zähle aktive Stimmen und den Aufwand pro Stimme beim Vergleich zweier Einstellungen.',
        ),
      ],
    },
    sourceId: 'source-431',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Change one setting in B. Compare its shape and operation count with A, then check the target in each of the four methods.',
      'Измените один параметр B. Сравните форму волны и число операций с A. Выполните задание для каждого из четырёх методов.',
      'Ändere eine Einstellung in B. Vergleiche Wellenform und Aufwand mit A. Erreiche das Ziel für jedes der vier Verfahren.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-synthesis',
      topicId: 'synthesis',
      kind: 'study',
      label: t(
        'Explain a patch',
        'Объясните устройство патча',
        'Einen Klang erklären',
      ),
      sourceIds: [
        'source-431',
        'source-432',
        'source-433',
        'source-434',
        'source-435',
        'source-436',
        'source-437',
        'source-438',
        'source-439',
        'source-440',
        'source-441',
        'source-442',
      ],
    },
  ],
  concepts,
};
export default content;
