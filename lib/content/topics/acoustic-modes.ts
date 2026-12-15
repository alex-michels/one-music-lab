import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'acoustics',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'acoustic-modes';
const common = { ...shared, topicId };

function term(
  order: number,
  id: string,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
  sourceId: string,
  ...furtherSourceIds: string[]
): Concept {
  return {
    ...common,
    id,
    order,
    title,
    aliases,
    body,
    reference: true,
    relatedTopics: ['timbre', 'strings', 'beats'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    401,
    'concept-401',
    t('Membrane mode', 'Мода мембраны', 'Membranmode'),
    t(
      'Standing wave on a stretched skin',
      'Стоячая волна на натянутой перепонке',
      'Stehende Welle auf einem gespannten Fell',
    ),
    t(
      'A pattern in which a stretched surface can vibrate at one natural frequency. For our square fixed along all edges, (2,1) has two lobes across and one row. The two halves move in opposite directions.',
      'Форма колебаний натянутой перепонки на одной из собственных частот. У квадрата с закреплёнными краями мода (2,1) даёт две области по горизонтали в один ряд. Половины движутся в противоположных направлениях.',
      'Schwingungsform einer gespannten Haut bei einer Eigenfrequenz. Beim ringsum fixierten Quadrat hat (2,1) zwei Felder in einer Reihe. Die Hälften bewegen sich gegensinnig.',
    ),
    'source-331',
  ),
  term(
    402,
    'concept-402',
    t('Plate bending mode', 'Изгибная мода пластины', 'Biegemode einer Platte'),
    t('Flexural vibration', 'Изгибные колебания', 'Biegeschwingung'),
    t(
      'A pattern of bending of an elastic plate. With a hinge support along every edge, the ideal thin square has a (2,1) mode at 2.5 times the frequency of (1,1). A different support changes the problem.',
      'Форма колебаний, при которой упругая пластина изгибается. У идеального тонкого квадрата с шарнирным опиранием вдоль всех сторон частота (2,1) в 2,5 раза выше частоты (1,1). При других опорах нужен другой расчёт.',
      'Form, in der sich eine elastische Platte biegt. Beim idealen dünnen Quadrat mit vier gelenkig gelagerten Seiten beträgt die Frequenz von (2,1) das 2,5-Fache der Frequenz von (1,1). Eine andere Lagerung erfordert eine neue Rechnung.',
    ),
    'source-332',
  ),
  term(
    403,
    'concept-403',
    t('Nodal line', 'Узловая линия', 'Knotenlinie'),
    t(
      'Line of zero motion',
      'Линия нулевого смещения',
      'Linie ohne Auslenkung',
    ),
    t(
      'A line where displacement stays zero throughout a vibration cycle of one mode. In our (3,2) diagram, two vertical lines and one horizontal line divide the interior into six regions.',
      'Линия, смещение на которой остаётся нулевым весь период колебания данной моды. На схеме (3,2) две вертикали и одна горизонталь делят внутреннюю часть квадрата на шесть областей.',
      'Linie, an der die Auslenkung während einer ganzen Schwingungsperiode der Mode null bleibt. Im Bild (3,2) teilen zwei senkrechte und eine waagerechte Linie das Innere in sechs Felder.',
    ),
    'source-331',
    'source-332',
  ),
  term(
    404,
    'concept-404',
    t('Chladni figure', 'Фигура Хладни', 'Chladnische Klangfigur'),
    t(
      'Sand pattern on a plate',
      'Песочный рисунок на пластине',
      'Sandmuster auf einer Platte',
    ),
    t(
      'A visible pattern formed when grains migrate towards nodes of a vibrating plate. The historical bow experiment reveals the quiet lines. Predicting their exact shape requires the plate geometry and supports.',
      'Узор из крупинок, собирающихся у узлов колеблющейся пластины. В историческом опыте со смычком так обнаруживали неподвижные линии. Для расчёта их формы нужно знать геометрию пластины и расположение опор.',
      'Sichtbares Muster aus Körnern, die zu den Knoten einer schwingenden Platte wandern. Im historischen Versuch mit dem Bogen erkennt man so die ruhenden Linien. Für ihre Berechnung braucht man Plattengeometrie und Lagerung.',
    ),
    'source-333',
    'source-332',
  ),
  term(
    405,
    'concept-405',
    t('Modal frequency', 'Собственная частота моды', 'Modenfrequenz'),
    t(
      'Natural frequency of a mode',
      'Резонансная частота в идеальной модели',
      'Eigenfrequenz einer Mode',
    ),
    t(
      'The frequency of one free vibration pattern. A harmonic must be an integer multiple of a chosen fundamental. On our square membrane (2,2) meets that condition and (2,1) does not.',
      'Частота свободного колебания данной формы. Для совпадения с гармоникой она должна быть кратна выбранной основной частоте. У квадратной мембраны (2,2) удовлетворяет этому условию, а (2,1) нет.',
      'Frequenz einer freien Schwingungsform. Eine Harmonische liegt bei einem ganzzahligen Vielfachen der Grundfrequenz. Bei unserer quadratischen Membran trifft das auf (2,2) zu, bei (2,1) dagegen nicht.',
    ),
    'source-331',
  ),
  term(
    406,
    'concept-406',
    t('Mode degeneracy', 'Вырождение мод', 'Entartung von Moden'),
    t(
      'Distinct shapes at one frequency',
      'Разные формы на одной частоте',
      'Verschiedene Formen gleicher Frequenz',
    ),
    t(
      'Two or more independent patterns share a natural frequency. On a square, (2,1) and (1,2) can combine at that frequency. Measuring frequency alone leaves the orientation open.',
      'Одна собственная частота соответствует нескольким независимым формам. На квадрате (2,1) и (1,2) могут сочетаться на общей частоте. По одной частоте ориентацию узлов не определить.',
      'Mehrere unabhängige Formen haben dieselbe Eigenfrequenz. Auf dem Quadrat können sich (2,1) und (1,2) bei dieser Frequenz überlagern. Die Frequenz allein verrät die Ausrichtung der Knoten nicht.',
    ),
    'source-331',
    'source-332',
  ),
  term(
    407,
    'concept-407',
    t('Axial room mode', 'Осевая мода помещения', 'Axiale Raummode'),
    t(
      'Standing wave between parallel walls',
      'Стоячая волна между параллельными стенами',
      'Stehende Welle zwischen parallelen Wänden',
    ),
    t(
      'A room mode whose pressure varies along one axis only. Between two rigid walls the first mode has maximum pressure amplitude at each wall and a node at the centre. It fits half a wavelength.',
      'Мода, в которой давление меняется в пространстве только вдоль одной оси. У первой моды амплитуда давления максимальна у обеих жёстких стен, а посередине находится узел. Между стенами укладывается половина длины волны.',
      'Raummode, bei der sich der Druck räumlich nur entlang einer Achse ändert. Bei der ersten Mode ist die Druckamplitude an beiden starren Wänden maximal, in der Mitte liegt ein Knoten. Dazwischen passt eine halbe Wellenlänge.',
    ),
    'source-334',
  ),
  term(
    408,
    'concept-408',
    t('Early reflection', 'Раннее отражение', 'Frühe Reflexion'),
    t('Delayed arrival', 'Задержанный приход звука', 'Verzögerte Ankunft'),
    t(
      'A reflected arrival soon after the direct sound, often individually visible near the start of an impulse response. Its delay gives the extra travel time relative to the direct path.',
      'Звук, пришедший после отражения вскоре за прямым звуком. В начале импульсной характеристики отдельные отражения часто различимы. Задержка показывает, сколько времени прибавил обходной путь.',
      'Reflektierter Schall, der kurz nach dem Direktschall eintrifft und am Anfang einer Impulsantwort oft einzeln erkennbar ist. Seine Verzögerung zeigt die zusätzliche Laufzeit des Umwegs.',
    ),
    'source-336',
  ),
  term(
    409,
    'concept-409',
    t('Reverberation', 'Реверберация', 'Nachhall'),
    t(
      'Reflected sound decay',
      'Затухание отражённого звука',
      'Abklingen des reflektierten Schalls',
    ),
    t(
      'Sound persists through many reflections after a source stops. On a room response, the later reflections often crowd together into a dense tail.',
      'После остановки источника звук ещё некоторое время сохраняется благодаря множеству отражений. На графике отклика комнаты поздние отражения часто сливаются в плотный затухающий участок.',
      'Nach dem Verstummen einer Quelle klingt der Schall durch viele Reflexionen nach. In der Raumantwort rücken spätere Reflexionen häufig zu einem dichten Ausklang zusammen.',
    ),
    'source-336',
    'source-335',
  ),
  term(
    410,
    'concept-410',
    t('Reverberation time', 'Время реверберации', 'Nachhallzeit'),
    t(
      'RT60, T60, decay by 60 dB',
      'RT60, T60, спад на 60 дБ',
      'RT60, T60, Abfall um 60 dB',
    ),
    t(
      'Time for the sound pressure level to fall by 60 dB after the source stops. Specify the frequency band. An amplitude envelope of 1 falling to 0.001 shows the same level change in the model.',
      'Время спада уровня звукового давления на 60 дБ после выключения источника. Указывайте полосу частот. В модели такому спаду соответствует уменьшение амплитудной огибающей с 1 до 0,001.',
      'Zeit, in der der Schalldruckpegel nach Abschalten der Quelle um 60 dB fällt. Gib das Frequenzband an. Im Modell entspricht das einem Abfall der Amplitudenhüllkurve von 1 auf 0,001.',
    ),
    'source-335',
    'source-336',
    'source-211',
  ),
  term(
    411,
    'concept-411',
    t(
      'Room impulse response',
      'Импульсная характеристика помещения',
      'Raumimpulsantwort',
    ),
    t(
      'Room IR, RIR',
      'Отклик комнаты на единичный импульс',
      'Antwort auf einen Einheitsimpuls',
    ),
    t(
      'Response at a given receiver to a unit impulse at a particular source position. The time and size of each peak describe an arrival. Our synthetic sequence sets the direct arrival to time zero.',
      'Отклик в выбранной точке при единичном импульсе в месте источника. Время и величина пика описывают приход звука. В нашей синтетической последовательности отсчёт времени начинается с прямого звука.',
      'Antwort an einem bestimmten Empfangsort auf einen Einheitsimpuls am Quellort. Zeitpunkt und Höhe einer Spitze beschreiben eine Schallankunft. Bei unserer synthetischen Folge beginnt die Zeit beim Direktschall.',
    ),
    'source-336',
    'source-337',
  ),
  term(
    412,
    'concept-412',
    t('Convolution reverb', 'Свёрточная реверберация', 'Faltungshall'),
    t(
      'Convolving with an impulse response',
      'Свёртка с импульсной характеристикой',
      'Faltung mit einer Impulsantwort',
    ),
    t(
      'In a linear system with fixed properties, each nonzero sample of the impulse response scales and delays one copy of the input. Adding those copies gives the output. A single unit sample at time zero returns the original sound.',
      'В линейной системе с неизменными свойствами каждый ненулевой отсчёт отклика задаёт множитель и задержку копии входного сигнала. Сумма копий даёт результат. Один единичный отсчёт в нулевой момент возвращает исходный звук.',
      'Bei einem linearen System mit konstanten Eigenschaften gibt jeder von null verschiedene Abtastwert der Impulsantwort Faktor und Verzögerung einer Eingangskopie vor. Ihre Summe ergibt das Ausgangssignal. Eine einzelne Eins zur Zeit null lässt den Klang unverändert.',
    ),
    'source-337',
    'source-336',
  ),
  term(
    413,
    'concept-413',
    t('Circular membrane', 'Круглая мембрана', 'Kreisförmige Membran'),
    t(
      'Drumhead mode',
      'Мода мембраны барабана',
      'Schwingungsform eines Trommelfells',
    ),
    t(
      'A stretched round surface such as a drumhead. In the convention (d,c), count nodal diameters and nodal circles including the fixed rim. The lowest mode (0,1) has no nodal diameter. For (1,1) the two halves move oppositely.',
      'Натянутая круглая поверхность, например кожа барабана. В записи (d,c) считают узловые диаметры и окружности, включая закреплённый край. У низшей моды (0,1) узловых диаметров нет. В моде (1,1) половины движутся в разные стороны.',
      'Gespannte runde Fläche wie ein Trommelfell. Bei der Schreibweise (d,c) zählt man Knotendurchmesser und Knotenkreise einschließlich des festen Rands. Die tiefste Mode (0,1) hat keinen Knotendurchmesser. Bei (1,1) schwingen die Hälften gegensinnig.',
    ),
    'source-338',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T06',
    roadmapIds: ['098', '099'],
    prerequisites: ['timbre', 'beats'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-acoustic-modes'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['timbre', 'strings'],
    title: t(
      'From a vibrating square to a room',
      'От колебаний квадрата к акустике комнаты',
      'Vom schwingenden Quadrat zum Raumklang',
    ),
    category: t(
      'Membranes, plates and rooms',
      'Мембраны, пластины и комнаты',
      'Membranen, Platten und Räume',
    ),
    summary: t(
      'Trace the still lines on two surfaces, find a quiet spot for one bass mode and give a short strike a longer decay.',
      'Найдите неподвижные линии на двух поверхностях и узел одной басовой моды в комнате. Затем продлите звучание короткого удара.',
      'Finde die ruhenden Linien auf zwei Flächen und den Knoten einer tiefen Raummode. Verlängere dann den Ausklang eines kurzen Anschlags.',
    ),
    formula: t(
      'Q = (m² + n²)/2 · membrane √Q · plate Q · room f = kc/(2L)',
      'Q = (m² + n²)/2 · мембрана √Q · пластина Q · комната f = kc/(2L)',
      'Q = (m² + n²)/2 · Membran √Q · Platte Q · Raum f = kc/(2L)',
    ),
    paragraphs: [
      t(
        'Imagine sand on a metal plate. Ernst Chladni drew a bow along the edge to set the plate vibrating. Grains bounced away from moving areas and collected along still lines. Such a line is a node that stays put throughout the cycle. The pattern it reveals depends on the shape of the plate and how it is held.',
        'Представьте песок на металлической пластине. Эрнст Хладни проводил смычком по краю пластины. От колебаний песчинки отскакивали и собирались вдоль неподвижных линий. Такая узловая линия остаётся на месте весь период. Рисунок зависит от формы пластины и того, как она закреплена.',
        'Stell dir Sand auf einer Metallplatte vor. Ernst Chladni strich mit einem Bogen über den Rand. Die Körner sprangen von bewegten Flächen weg und sammelten sich an ruhenden Linien. Eine solche Knotenlinie bleibt während der ganzen Schwingung in Ruhe. Das Muster hängt von der Plattenform und ihrer Lagerung ab.',
      ),
      t(
        'A mode pairs a vibration pattern with a natural frequency. Compare two ideal squares. A uniform membrane is stretched with its edges fixed. A thin uniform plate bends and rests on hinged supports along all four sides. The edges of both stay at zero displacement. In these examples m counts lobes across and n counts rows. Neighbouring lobes move in opposite directions.',
        'У каждой моды своя форма колебания и собственная частота. Сравним два идеальных квадрата. Однородная мембрана натянута, края закреплены. Тонкая однородная пластина изгибается и опирается на шарниры вдоль всех сторон. В обоих случаях смещение краёв равно нулю. Здесь m показывает число областей по горизонтали, n — число рядов. Соседние области движутся в противоположных направлениях.',
        'Eine Mode verbindet eine Schwingungsform mit einer Eigenfrequenz. Vergleiche zwei ideale Quadrate. Die gleichmäßig gespannte Membran ist am Rand befestigt. Die dünne homogene Platte biegt sich und ist an allen vier Seiten gelenkig gelagert. Beide Ränder bleiben auf Höhe null. Dabei zählt m die Felder nebeneinander und n die Reihen. Benachbarte Felder schwingen gegensinnig.',
      ),
      t(
        'Set the lowest mode (1,1) of each square to 160 Hz for comparison. Add the squares of the two indices and halve the sum to get Q. Multiply 160 by √Q for the membrane or by Q for the plate. Swapping the indices preserves frequency. The shapes (2,1) and (1,2) can even combine, so our separated diagrams show just two possibilities.',
        'Для сравнения зададим обоим квадратам одну и ту же частоту низшей моды (1,1) — 160 Гц. Сложите квадраты индексов и разделите сумму пополам, чтобы получить Q. Умножьте 160 на √Q для мембраны или на Q для пластины. Перестановка индексов сохраняет частоту. Формы (2,1) и (1,2) могут даже сочетаться. Схема показывает их по отдельности.',
        'Zum Vergleich setzen wir die tiefste Mode (1,1) beider Quadrate auf 160 Hz. Addiere die Quadrate der Indizes und halbiere die Summe. Das ergibt Q. Multipliziere 160 bei der Membran mit √Q, bei der Platte mit Q. Ein Vertauschen der Indizes erhält die Frequenz. Die Formen (2,1) und (1,2) können sich überlagern. Unsere Skizze zeigt sie einzeln.',
      ),
      t(
        'A harmonic is an integer multiple of the fundamental. On the membrane (2,2) gives 320 Hz, the second harmonic. Try (2,1) and the multiplier is about 1.58. A drum can excite several modes at once. The short tones here isolate one frequency so you can test the ratio.',
        'Частота гармоники кратна основной. У мембраны мода (2,2) даёт 320 Гц, вторую гармонику. Для (2,1) множитель равен примерно 1,58. При ударе по барабану может возникнуть сразу несколько мод. В наших коротких сигналах выделена одна частота, чтобы вы могли проверить отношение.',
        'Die Frequenz einer Harmonischen ist ein ganzzahliges Vielfaches der Grundfrequenz. Bei der Membran liefert (2,2) mit 320 Hz die zweite Harmonische. Bei (2,1) ist der Faktor etwa 1,58. Ein Trommelschlag kann mehrere Moden zugleich anregen. Unsere kurzen Töne isolieren jeweils eine Frequenz für den Vergleich.',
      ),
      t(
        'What if the drumhead is round? Count nodal diameters and circles, including the fixed rim. The lowest mode is now (0, 1). The two halves of (1, 1) move oppositely. On a timpani head, striking away from the centre can bring out that longer ringing mode. The square formula no longer applies.',
        'А если мембрана барабана круглая? Считайте узловые диаметры и окружности, включая закреплённый край. Теперь низшая мода — (0, 1). В моде (1, 1) половины движутся противоположно. При ударе по литавре в стороне от центра можно выделить эту более долгую моду. Формула квадрата здесь уже неприменима.',
        'Was ändert sich bei einem runden Fell? Zähle Knotendurchmesser und Knotenkreise einschließlich des festen Rands. Die tiefste Mode ist nun (0, 1). Bei (1, 1) schwingen die Hälften gegensinnig. Ein Schlag abseits der Paukenmitte kann diese länger klingende Mode hervorheben. Die Quadratformel gilt hier nicht.',
      ),
      t(
        'In the room switch from surface displacement to sound pressure. Between rigid parallel walls a distance L apart, k half wavelengths fit along the axis. At speed c = 340 m/s and L = 3.4 m, k = 1 gives 340 ÷ 6.8 = 50 Hz. The pressure amplitude of this mode peaks at both walls and falls to zero halfway across. Other frequencies can still be heard there.',
        'В комнате следите уже за звуковым давлением. Между жёсткими параллельными стенами на расстоянии L укладывается k полуволн. При скорости c = 340 м/с и L = 3,4 м первая осевая мода с k = 1 даёт 340 ÷ 6,8 = 50 Гц. Амплитуда давления этой моды максимальна у обеих стен и равна нулю посередине. Другие частоты там могут быть слышны.',
        'Im Raum betrachten wir den Schalldruck. Zwischen zwei starren parallelen Wänden im Abstand L passen k halbe Wellenlängen auf die Achse. Bei c = 340 m/s und L = 3,4 m ergibt k = 1 die Frequenz 340 ÷ 6,8 = 50 Hz. Die Druckamplitude dieser Mode ist an beiden Wänden maximal und in der Mitte null. Andere Frequenzen können dort hörbar bleiben.',
      ),
      t(
        'Now clap once in an imaginary room. Direct sound arrives first, reflections follow. An impulse response describes these arrivals for one source and receiver. In a linear, unchanging model, each nonzero sample tells us when and by what factor to copy the clap. Summing all the copies is convolution. One extra copy at 45 ms with factor 0.48 adds a weaker reflection.',
        'Мысленно хлопните в ладоши. За прямым звуком приходят отражения. Их описывает импульсная характеристика для выбранных точек источника и приёма. В линейной неизменной модели каждый ненулевой отсчёт отклика задаёт задержку и множитель копии хлопка. Сложение всех таких копий — свёртка. Копия с задержкой 45 мс и множителем 0,48 добавляет более слабое отражение.',
        'Klatsche gedanklich einmal in die Hände. Auf den Direktschall folgen Reflexionen. Eine Impulsantwort beschreibt diese Ankünfte für einen Quell- und Empfangsort. Im linearen, zeitlich unveränderten Modell legt jeder von null verschiedene Abtastwert die Verzögerung und den Faktor einer Kopie fest. Das Aufsummieren heißt Faltung. Eine Kopie nach 45 ms mit Faktor 0,48 ergänzt eine schwächere Reflexion.',
      ),
      t(
        'Later reflections often blend into reverberation. RT60 is the time for the sound pressure level to drop 60 dB after the source stops. It can differ by frequency band. Our synthetic response uses one decay rate. After one RT60 the tail envelope is a thousandth of its starting amplitude, since 20 log₁₀(0.001) = −60. The room length exercise and this decay model are independent.',
        'Поздние отражения часто сливаются в затухающий звук. Время реверберации RT60 показывает, за сколько после остановки источника уровень звукового давления упадёт на 60 дБ. В разных полосах частот оно может различаться. В опыте скорость затухания одна. За время RT60 амплитудная огибающая поздних отражений уменьшается в тысячу раз, ведь 20 log₁₀(0,001) = −60. Длина комнаты из предыдущего опыта на эту модель не влияет.',
        'Späte Reflexionen verschmelzen oft zum Nachhall. Die Nachhallzeit RT60 gibt an, wie lange der Schalldruckpegel nach dem Verstummen der Quelle für einen Abfall um 60 dB braucht. Sie kann je nach Frequenzband variieren. Unser Modell hat eine einzige Abklingrate. Nach einer RT60 beträgt die Hüllkurve des Nachhalls ein Tausendstel ihres Anfangswerts, denn 20 log₁₀(0,001) = −60. Die Raumlänge im vorigen Versuch ist davon unabhängig.',
      ),
    ],
    guide: {
      question: t(
        'How can the same pair of still and moving regions give two different pitches?',
        'Почему при одном и том же расположении узлов звук может быть разной высоты?',
        'Wie können bei gleicher Lage der Knoten zwei verschiedene Tonhöhen entstehen?',
      ),
      example: [
        t(
          'Draw a vertical line through the centre of a square. The two halves move in opposite directions. That gives two lobes across and one row, so the indices are (2, 1).',
          'Проведите вертикаль через центр квадрата. Половины движутся в противоположных направлениях. Получились две области в один ряд, значит, индексы равны (2, 1).',
          'Ziehe eine senkrechte Linie durch die Quadratmitte. Die Hälften bewegen sich gegensinnig. Zwei Felder in einer Reihe ergeben die Indizes (2, 1).',
        ),
        t(
          'Calculate Q by halving 4 + 1. For the membrane multiply 160 Hz by √2.5. You get about 253 Hz.',
          'Вычислите Q, разделив сумму 4 + 1 пополам. Для мембраны умножьте 160 Гц на √2,5. Получится примерно 253 Гц.',
          'Halbiere die Summe 4 + 1 für Q. Multipliziere bei der Membran 160 Hz mit √2,5. Du erhältst rund 253 Hz.',
        ),
        t(
          'For the plate use 2.5 directly. Its 400 Hz is higher even though the nodal line stays put.',
          'Для пластины возьмите множитель 2,5 сразу. Получились 400 Гц. Звук выше, хотя узловая линия на том же месте.',
          'Nimm bei der Platte direkt den Faktor 2,5. Mit 400 Hz liegt der Ton höher, obwohl die Knotenlinie am selben Ort bleibt.',
        ),
        t(
          'Return to the membrane and keep its frequency fixed. Change the late decay from 0.3 to 1.2 seconds. It now takes four times as long for the tail envelope to fall by 60 dB.',
          'Вернитесь к мембране и оставьте её частоту прежней. Увеличьте время затухания поздних отражений с 0,3 до 1,2 с. Теперь спад огибающей на 60 дБ длится вчетверо дольше.',
          'Kehre zur Membran zurück und halte die Frequenz fest. Ändere die Nachhallzeit von 0,3 auf 1,2 Sekunden. Die Hüllkurve braucht nun viermal so lange für einen Abfall um 60 dB.',
        ),
      ],
      listen: t(
        'Compare the pitches of the first two dry strikes. The last two examples use the first strike with the same 45 ms reflection. Follow how long the sound lingers or compare the decay marks in the lab.',
        'Сравните высоту двух первых ударов без отражений. В последних двух примерах к первому удару добавлено одинаковое отражение через 45 мс. Проследите, как долго тянется звук, или сравните отметки затухания в опыте.',
        'Vergleiche die Tonhöhe der ersten beiden trockenen Anschläge. Die letzten beiden Beispiele verwenden den ersten Anschlag mit derselben Reflexion nach 45 ms. Achte auf die Dauer des Nachklangs oder vergleiche die Zeitmarken im Versuch.',
      ),
      mistake: t(
        'One mode at twice the fundamental does not make the entire spectrum harmonic. Check another pair of indices before drawing that conclusion.',
        'Из совпадения одной моды со второй гармоникой нельзя заключить, что весь спектр гармонический. Проверьте ещё одну пару индексов.',
        'Eine Mode mit doppelter Grundfrequenz garantiert kein vollständig harmonisches Spektrum. Prüfe dafür noch ein weiteres Indexpaar.',
      ),
      takeaways: [
        t(
          'Count moving regions and check the supports before interpreting a sand pattern.',
          'Прежде чем объяснять песочный узор, сосчитайте движущиеся области и проверьте опоры.',
          'Zähle die bewegten Felder und prüfe die Lagerung, bevor du ein Sandmuster deutest.',
        ),
        t(
          'A quiet spot for one axial mode can still carry other frequencies.',
          'В узле одной осевой моды могут звучать другие частоты.',
          'Am Knoten einer Raummode können andere Frequenzen hörbar bleiben.',
        ),
        t(
          'Separate the delay of an early reflection from the rate of the later decay.',
          'Различайте задержку раннего отражения и скорость позднего затухания.',
          'Unterscheide die Verzögerung einer frühen Reflexion von der späteren Abklingrate.',
        ),
      ],
    },
    sourceId: 'source-331',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 160, wave: 'sine' },
    instructions: t(
      'Swap two mode indices, move the receiver between two walls and compare a strike before and after convolution.',
      'Поменяйте индексы моды местами, передвиньте приёмник между стенами и сравните удар до и после свёртки.',
      'Vertausche die Modenindizes, verschiebe den Empfänger zwischen den Wänden und vergleiche einen Anschlag vor und nach der Faltung.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-acoustic-modes',
      label: t(
        'Check the mode and the room response',
        'Проверьте моду и отклик помещения',
        'Prüfe Mode und Raumantwort',
      ),
      sourceIds: [
        'source-331',
        'source-332',
        'source-333',
        'source-334',
        'source-335',
        'source-336',
        'source-337',
        'source-338',
        'source-211',
      ],
    },
  ],
  concepts,
};
export default content;
