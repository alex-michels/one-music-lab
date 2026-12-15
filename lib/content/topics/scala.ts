import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'scala';
const shared = {
  version: 1,
  scopeId: 'tuning-systems',
  prerequisites: [],
  locales: ['en', 'ru', 'de'],
} satisfies Partial<Concept>;
const common = { ...shared, topicId };
function term(
  order: number,
  id: string,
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
    relatedTopics: ['tuning', 'temperaments'],
  };
}
const concepts = [
  term(
    341,
    'Octave division',
    t(
      'Equal division of the octave',
      'Равное деление октавы',
      'Gleiche Teilung der Oktave',
    ),
    t(
      'EDO, n-edo',
      'EDO, равномерное деление октавы',
      'EDO, gleichstufige Oktavteilung',
    ),
    t(
      'N-EDO divides the octave into N equal ratios. Each step is 1200/N cents. For example, 24-EDO contains two 50-cent steps per 12-EDO semitone. The number describes a grid. It does not specify which notes a musician uses.',
      'В N-EDO октава разделена на N шагов с одинаковым отношением частот. В каждом шаге 1200/N центов. В 24-EDO на полутон 12-EDO приходятся два шага по 50 центов. Число делений описывает сетку высот. Какие из них использует музыкант, решается отдельно.',
      'Bei N-EDO bilden N Schritte mit gleichem Frequenzverhältnis eine Oktave. Ein Schritt umfasst 1200/N Cent. Bei 24-EDO entsprechen zwei Schritte zu je 50 Cent einem Halbton in 12-EDO. Die Teilung beschreibt ein Raster. Die Auswahl der Töne bleibt offen.',
    ),
    'source-275',
    ['source-273', 'source-272'],
  ),
  term(
    342,
    'Tuning period',
    t('Period of a scale', 'Период шкалы', 'Skalenperiode'),
    t(
      'equave, formal octave',
      'интервал повторения, формальная октава',
      'Wiederholungsintervall, formale Oktave',
    ),
    t(
      'Ratio by which every frequency is multiplied to repeat the scale one cycle higher. A final Scala degree of 2/1 repeats at the octave. A final 3/1 repeats at triple the frequency. This period is an interval. A wave period is measured in time.',
      'Отношение, на которое умножают частоту каждой ступени при повторении шкалы на один цикл выше. В Scala последняя ступень 2/1 задаёт повтор через октаву, а 3/1 — при утроении частоты. Период шкалы — интервал. Период колебания измеряют во времени.',
      'Faktor, mit dem sich jede Frequenz bei der nächsten Wiederholung multipliziert. Die letzte Scala-Stufe 2/1 bewirkt eine Wiederholung in der Oktave, 3/1 bei der dreifachen Frequenz. Die Skalenperiode ist ein Intervall. Eine Schwingungsdauer misst man in Zeit.',
    ),
    'source-272',
  ),
  term(
    343,
    'Tritave',
    t('Tritave', 'Тритава', 'Tritave'),
    t('3:1, perfect twelfth', '3:1, чистая дуодецима', '3:1, reine Duodezime'),
    t(
      'An octave and a pure fifth together, with an ascending ratio of 3:1. In the equal-step Bohlen–Pierce scale thirteen equal steps span a tritave. Other versions of that scale may have unequal steps.',
      'Октава и чистая квинта вместе. При движении вверх отношение частот равно 3:1. В равномерном варианте строя Болена — Пирса тритаву делят на тринадцать равных шагов. В других вариантах шаги могут различаться.',
      'Eine Oktave und eine reine Quinte zusammen, aufwärts im Verhältnis 3:1. Die gleichstufige Bohlen-Pierce-Skala teilt die Tritave in dreizehn gleiche Schritte. Andere Fassungen der Skala können ungleiche Schritte haben.',
    ),
    'source-275',
    ['source-272'],
  ),
  term(
    344,
    'Scala scale file',
    t('Scala scale file', 'Файл шкалы Scala', 'Scala-Skalendatei'),
    t('.scl, tuning file', '.scl, файл строя', '.scl, Stimmungsdatei'),
    t(
      'Text file describing one scale. An initial ! marks a comment line. A description and a count precede the pitch rows. Each row gives a ratio or cents from implicit degree 0. For two cents type 2.0. A bare 2 means 2/1.',
      'Текстовый файл одной шкалы. Восклицательный знак в начале строки помечает комментарий. За описанием и числом записей следуют отношения или центы от подразумеваемой нулевой ступени. Для двух центов пишут 2.0. Число 2 без точки означает 2/1.',
      'Textdatei für eine Skala. Ein ! am Zeilenanfang kennzeichnet einen Kommentar. Nach Beschreibung und Anzahl folgen Verhältnisse oder Centwerte relativ zur vorgegebenen Stufe 0. Für zwei Cent schreibt man 2.0. Eine einzelne 2 bedeutet 2/1.',
    ),
    'source-271',
    ['source-272'],
  ),
  term(
    345,
    'Scala degree',
    t('Scale degree in Scala', 'Номер ступени в Scala', 'Skalenstufe in Scala'),
    t(
      'degree 0, Scala index',
      'ступень 0, индекс Scala',
      'Stufe 0, Scala-Index',
    ),
    t(
      'A position counted from the implicit 1/1 at degree 0. With N pitch rows, degree N is the period. Degree N + 1 repeats degree 1 one period higher. This is a file index, independent of tonal function.',
      'Позиция в шкале, где подразумеваемый унисон 1/1 имеет номер 0. Если строк с высотами N, ступень N задаёт период. Ступень N + 1 повторяет ступень 1 на период выше. Номер в файле не определяет ладовую функцию.',
      'Position ab dem vorgegebenen Einklang 1/1 auf Stufe 0. Bei N Tonhöhenzeilen gibt Stufe N die Periode an. Stufe N + 1 wiederholt Stufe 1 eine Periode höher. Die Dateiposition legt keine tonale Funktion fest.',
    ),
    'source-272',
    ['source-271'],
  ),
  term(
    346,
    'Scala keyboard mapping',
    t(
      'Scala keyboard mapping',
      'Карта клавиатуры Scala',
      'Scala-Tastaturbelegung',
    ),
    t(
      '.kbm, MIDI mapping',
      '.kbm, соответствие клавиш и ступеней MIDI',
      '.kbm, MIDI-Zuordnung',
    ),
    t(
      'A separate file assigning scale degrees to MIDI note numbers. It can skip a degree or assign it to several keys. A map size of zero indicates a linear mapping, one degree per consecutive key.',
      'Отдельный файл, который сопоставляет ступени с номерами нот MIDI. Можно пропустить ступень или назначить её нескольким клавишам. Размер карты 0 означает линейное распределение по одной последовательной ступени на клавишу.',
      'Eigene Datei zur Zuordnung von Skalenstufen zu MIDI-Notennummern. Stufen können ausgelassen oder mehreren Tasten zugeordnet werden. Die Größe null steht für eine lineare Belegung mit einer Stufe pro aufeinanderfolgender Taste.',
    ),
    'source-272',
    ['source-271'],
  ),
  term(
    347,
    'Mapping middle key',
    t(
      'Middle key of a map',
      'Начальная клавиша карты',
      'Mittlere Taste der Belegung',
    ),
    t(
      'middle note, pattern origin',
      'middle, начало шаблона',
      'Middle, Musteranfang',
    ),
    t(
      'The MIDI note number for the first entry in the pattern. It can lie inside the keyboard range. If the first entry is 2, this key plays degree 2.',
      'Номер ноты MIDI для первой позиции шаблона. Он может находиться внутри диапазона клавиатуры. Если первой записана 2, на этой клавише звучит вторая ступень Scala.',
      'MIDI-Notennummer des ersten Mustereintrags. Sie kann mitten im Tastenbereich liegen. Steht im ersten Eintrag eine 2, spielt diese Taste Stufe 2.',
    ),
    'source-272',
  ),
  term(
    348,
    'Mapping reference key',
    t('Frequency reference key', 'Опорная клавиша', 'Referenztaste'),
    t(
      'reference note, anchor',
      'reference, опорная частота',
      'Bezugston, Frequenzreferenz',
    ),
    t(
      'The mapped MIDI note number given a frequency in hertz. If it plays a 5/4 degree at 550 Hz, degree 0 must be 550 × 4/5 = 440 Hz.',
      'Номер ноты MIDI, которой назначена частота в герцах. Если эта клавиша даёт ступень 5/4 с частотой 550 Гц, то частота ступени 0 равна 550 × 4/5 = 440 Гц.',
      'Belegte MIDI-Notennummer, der eine Frequenz in Hertz zugewiesen wird. Spielt die Taste die Stufe 5/4 bei 550 Hz, hat Stufe 0 die Frequenz 550 × 4/5 = 440 Hz.',
    ),
    'source-272',
    ['source-273'],
  ),
  term(
    349,
    'Mapping repeat',
    t(
      'Mapping pattern and shift',
      'Повтор карты и сдвиг ступеней',
      'Tastenmuster und Stufenversatz',
    ),
    t(
      'map size, octave degree',
      'размер карты, сдвиг шаблона',
      'Mustergröße, Oktavstufe',
    ),
    t(
      'Map size counts keys in a repeating pattern. The seventh header field specifies how many degrees to add on each repeat. A zero there uses the final degree of the scale. Four keys can therefore cover a pattern that advances by three degrees.',
      'Размер карты задаёт число клавиш в повторяющемся шаблоне. Седьмое поле заголовка задаёт сдвиг в ступенях при повторе. Ноль в нём означает номер последней ступени шкалы. Например, через четыре клавиши шаблон может сдвигаться на три ступени.',
      'Die Mustergröße zählt die Tasten einer Wiederholung. Das siebte Kopffeld bestimmt den Versatz in Stufen je Wiederholung. Null in diesem Feld steht für die letzte Stufennummer der Skala. So kann das Muster nach vier Tasten um drei Stufen vorrücken.',
    ),
    'source-272',
  ),
  term(
    350,
    'Unmapped key',
    t('Unmapped key', 'Клавиша без назначения', 'Unbelegte Taste'),
    t(
      'x in a keyboard mapping',
      'x в карте клавиатуры',
      'x in der Tastenbelegung',
    ),
    t(
      'A position marked x has no assigned degree. It still occupies a place in the pattern. The reference key must have a degree. Hardware and software may handle unused positions differently.',
      'Позиции x не назначена ступень. Её место в шаблоне сохраняется. Опорной клавише обязательно нужна ступень. Поведение свободных клавиш может различаться у разных инструментов и программ.',
      'Eine mit x markierte Position hat keine Stufe. Sie zählt im Muster mit. Die Referenztaste muss belegt sein. Geräte und Programme können unbelegte Tasten verschieden behandeln.',
    ),
    'source-272',
  ),
  term(
    351,
    'Scale archive',
    t('Scale archive', 'Библиотека строёв', 'Skalenarchiv'),
    t(
      'Scala archive, collection of scales',
      'архив Scala, коллекция шкал',
      'Scala-Archiv, Skalensammlung',
    ),
    t(
      'A collection of scale files and a catalogue of descriptions. The Scala archive, for instance, lists version 94 for March 2026. Record the version and origin of each file. A file alone cannot document how a community performs a melody.',
      'Собрание файлов шкал с каталогом описаний. Например, версия 94 архива Scala датирована мартом 2026 года. Записывайте версию и происхождение каждого файла. Сам по себе файл не документирует исполнительскую практику сообщества.',
      'Sammlung von Skalendateien mit einem Verzeichnis der Beschreibungen. Das Scala-Archiv nennt etwa Version 94 vom März 2026. Halte die Version und Herkunft jeder Datei fest. Die Datei allein dokumentiert keine Aufführungspraxis einer Gemeinschaft.',
    ),
    'source-274',
    ['source-271'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'T03',
    prerequisites: ['tuning', 'timbre'],
    roadmapIds: ['091', '092'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-scala'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['temperaments', 'tuning'],
    title: t(
      'From a scale to a keyboard',
      'От шкалы к клавиатуре',
      'Von der Skala zur Tastatur',
    ),
    category: t(
      'Equal steps and Scala',
      'Равные деления и Scala',
      'Gleiche Schritte und Scala',
    ),
    summary: t(
      'Divide an octave or a tritave, then predict which key plays which frequency. Read the interval list and the keyboard map separately.',
      'Разделите октаву или тритаву, затем предскажите частоту на выбранной клавише. Научитесь отдельно читать список интервалов и карту клавиатуры.',
      'Teile eine Oktave oder Tritave und sage die Frequenz einer Taste voraus. Lies die Intervallliste und die Tastaturbelegung getrennt.',
    ),
    formula: t(
      'f(k) = f(0) × P^(k/N)',
      'f(k) = f(0) × P^(k/N)',
      'f(k) = f(0) × P^(k/N)',
    ),
    paragraphs: [
      t(
        'Begin at 440 Hz. An octave higher is 880 Hz. The ratio 880/440 = 2 is the period P of an octave scale. N-EDO means N equal divisions of the octave. Every step has the same frequency ratio. The difference in hertz grows as you move up.',
        'Начните с 440 Гц. На октаву выше будет 880 Гц. Отношение 880/440 = 2 — период P октавной шкалы. Обозначение N-EDO означает деление октавы на N равных шагов. У всех шагов одинаковое отношение частот. Разность в герцах при движении вверх растёт.',
        'Beginne bei 440 Hz. Eine Oktave höher sind es 880 Hz. Das Verhältnis 880/440 = 2 ist die Periode P einer Oktavskala. N-EDO bezeichnet N gleiche Teilungen der Oktave. Jeder Schritt hat dasselbe Frequenzverhältnis. Der Abstand in Hertz wächst nach oben.',
      ),
      t(
        'The octave has 1200 cents. Divide 1200 by N for one step. In 19-EDO it is about 63.16 cents, in 24-EDO exactly 50, in 31-EDO about 38.71 and in 53-EDO about 22.64. Two steps of 24-EDO make one 100-cent semitone. Try the same two steps in 19-EDO. They span about 126.32 cents.',
        'В октаве 1200 центов. Разделите 1200 на N, чтобы найти размер шага. В 19-EDO это около 63,16 цента, в 24-EDO ровно 50, в 31-EDO около 38,71, в 53-EDO около 22,64. Два шага 24-EDO дают полутон в 100 центов. Сделайте те же два шага в 19-EDO. Получится примерно 126,32 цента.',
        'Die Oktave umfasst 1200 Cent. Teile 1200 durch N für einen Schritt. In 19-EDO sind es rund 63,16 Cent, in 24-EDO genau 50, in 31-EDO rund 38,71 und in 53-EDO rund 22,64. Zwei Schritte in 24-EDO ergeben einen Halbton von 100 Cent. Dieselben zwei Schritte umfassen in 19-EDO etwa 126,32 Cent.',
      ),
      t(
        'For any equal division of a period P, start at frequency f(0) and count k steps. The symbol ^ means raising to a power. One step multiplies the frequency by the Nth root of P. After N steps those factors multiply to P. A negative k moves down. In 24-EDO, 440 × 2^(1/24) ≈ 452.89 Hz. After 24 steps you reach 880 Hz.',
        'При равном делении периода P начните с частоты f(0) и отсчитайте k шагов. Знак ^ означает возведение в степень. Один шаг умножает частоту на корень степени N из P. За N шагов произведение множителей даст P. Отрицательное k означает движение вниз. В 24-EDO после одного шага получим 440 × 2^(1/24) ≈ 452,89 Гц. Через 24 шага достигнем 880 Гц.',
        'Bei einer gleichmäßigen Teilung der Periode P beginne mit der Frequenz f(0) und zähle k Schritte. Das Zeichen ^ bedeutet Potenzieren. Ein Schritt multipliziert die Frequenz mit der N-ten Wurzel aus P. Nach N Schritten ergibt das Produkt P. Ein negatives k führt abwärts. In 24-EDO ist 440 × 2^(1/24) ≈ 452,89 Hz. Nach 24 Schritten erreichst du 880 Hz.',
      ),
      t(
        'Try a different period. In the equal-step Bohlen–Pierce scale thirteen steps span a tritave, an octave plus a pure fifth. The upward ratio is 2 × 3/2 = 3. This spans about 1901.96 cents, so one step is about 146.30 cents. From 440 Hz the thirteenth step reaches 1320 Hz. Calling this 13-EDO would change the period back to an octave.',
        'Смените период. В равномерном варианте строя Болена — Пирса тринадцать шагов образуют тритаву, то есть октаву плюс чистую квинту. Отношение при движении вверх равно 2 × 3/2 = 3. В тритаве около 1901,96 цента, в одном шаге около 146,30 цента. От 440 Гц тринадцатый шаг приведёт к 1320 Гц. Обозначение 13-EDO означало бы деление октавы.',
        'Wechsle die Periode. In der gleichstufigen Bohlen-Pierce-Skala bilden dreizehn Schritte eine Tritave, eine Oktave plus reine Quinte. Aufwärts ist das Verhältnis 2 × 3/2 = 3. Die Tritave umfasst rund 1901,96 Cent, ein Schritt also etwa 146,30 Cent. Von 440 Hz aus führt der dreizehnte Schritt zu 1320 Hz. Die Bezeichnung 13-EDO würde eine Oktavteilung bedeuten.',
      ),
      t(
        'A Scala .scl file stores one scale, which can have unequal steps. Ignore lines starting with !. Read one line of description, even if empty, then the number of pitch rows. Degree 0 is already 1/1. Each row measures from that origin. The final row sets the period. With rows 5/4, 3/2 and 2/1 the count is three. The second degree is 3/2 above the origin. Do not multiply 5/4 by 3/2.',
        'В файле Scala .scl хранится одна шкала. Её шаги могут быть неравными. Пропустите строки, начинающиеся с !. Прочитайте строку описания, даже если она пустая, затем число строк с высотами. Ступень 0 уже равна 1/1. Все интервалы отсчитывают от неё. Последняя строка задаёт период. Для записей 5/4, 3/2 и 2/1 укажите число 3. Ступень 2 находится в отношении 3/2 к исходной. Умножать 5/4 на 3/2 не нужно.',
        'Eine Scala-Datei .scl enthält eine Skala, auch mit ungleichen Schritten. Überspringe Zeilen, die mit ! beginnen. Lies eine Beschreibungszeile, auch wenn sie leer ist, dann die Anzahl der Tonhöhenzeilen. Stufe 0 ist bereits 1/1. Alle Intervalle beziehen sich darauf. Die letzte Zeile bestimmt die Periode. Für 5/4, 3/2 und 2/1 beträgt die Anzahl drei. Stufe 2 steht zum Ausgangston im Verhältnis 3/2. Multipliziere 5/4 und 3/2 nicht miteinander.',
      ),
      t(
        'A decimal point in a pitch value means cents. In the file write 100.0 for a 100-cent interval. The whole number 2 means 2/1. The value 2.0 means only two cents. For c cents the ratio is 2^(c/1200). In a scale archive first read the description, then check the actual values and period. Record the source and version. A list of intervals cannot tell you how to phrase a melody in a particular tradition.',
        'Десятичная точка в записи высоты означает центы. В файле интервал в 100 центов пишут 100.0. Целое число 2 означает 2/1, а 2.0 — всего два цента. Для c центов отношение равно 2^(c/1200). В библиотеке строёв сначала прочитайте описание, затем проверьте значения и период. Запишите источник и версию. Из списка интервалов нельзя узнать, как фразируют мелодию в конкретной традиции.',
        'Ein Dezimalpunkt im Tonhöhenwert bedeutet Cent. Schreibe für 100 Cent in die Datei 100.0. Die ganze Zahl 2 bedeutet 2/1, der Wert 2.0 nur zwei Cent. Für c Cent gilt das Verhältnis 2^(c/1200). Lies im Skalenarchiv zuerst die Beschreibung und prüfe dann die Werte und die Periode. Notiere Quelle und Version. Eine Intervallliste erklärt nicht, wie eine Melodie in einer bestimmten Tradition phrasiert wird.',
      ),
      t(
        'The separate .kbm file maps MIDI note numbers to scale degrees. Its seven header fields give the pattern size in keys, first and last keys in range, middle key where the pattern starts, reference key, reference frequency in Hz and degree shift per repeat. Read each on its own line. The first map entry belongs to the middle key. A number assigns a degree, x leaves the key unmapped.',
        'Отдельный файл .kbm сопоставляет номера нот MIDI со ступенями. В семи строках заголовка указаны размер шаблона в клавишах, первая и последняя клавиши диапазона, начало шаблона, опорная клавиша, её частота в герцах и сдвиг в ступенях при повторе. Первая запись карты относится к начальной клавише шаблона. Число назначает ступень, x оставляет клавишу свободной.',
        'Die eigene Datei .kbm ordnet MIDI-Notennummern den Skalenstufen zu. Die sieben Kopfzeilen nennen Mustergröße in Tasten, erste und letzte Taste im Bereich, mittlere Taste als Musteranfang, Referenztaste, deren Frequenz in Hz und Stufenversatz pro Wiederholung. Der erste Eintrag gehört zur mittleren Taste. Eine Zahl weist eine Stufe zu, x lässt die Taste frei.',
      ),
      t(
        'Two zeros have different jobs. A size of 0 means successive keys play successive degrees. For a repeating pattern, 0 in the shift field uses the final degree number of the scale. A key marked x still counts as a position. It cannot serve as the reference. For mapped keys divide the target degree ratio by the reference degree ratio, then multiply by the reference frequency.',
        'У двух нулей разные задачи. Размер карты 0 означает, что соседние клавиши играют последовательные ступени. В повторяющемся шаблоне ноль в поле сдвига означает номер последней ступени шкалы. Клавиша x занимает место в шаблоне. Опорной она быть не может. Чтобы найти частоту, разделите отношение нужной ступени на отношение опорной и умножьте на опорную частоту.',
        'Zwei Nullen haben verschiedene Aufgaben. Die Mustergröße 0 ordnet aufeinanderfolgenden Tasten aufeinanderfolgende Stufen zu. Bei einem wiederholten Muster steht 0 im Versatzfeld für die letzte Stufennummer der Skala. Eine Taste mit x zählt als Position. Sie kann keine Referenztaste sein. Teile das Verhältnis der Zielstufe durch das der Referenzstufe und multipliziere mit der Referenzfrequenz.',
      ),
    ],
    guide: {
      question: t(
        'How can key 60 play 440 Hz when the reference is key 62 at 550 Hz?',
        'Как на клавише 60 получить 440 Гц, если опорная клавиша 62 настроена на 550 Гц?',
        'Wie kann Taste 60 mit 440 Hz erklingen, wenn Taste 62 die Referenz mit 550 Hz ist?',
      ),
      example: [
        t(
          'Use the three .scl rows 5/4, 3/2, 2/1. Include the implicit 1/1 when counting degrees from 0. Their ratios are 1, 5/4, 3/2 and 2.',
          'Возьмите три строки .scl со значениями 5/4, 3/2, 2/1. При отсчёте ступеней от 0 учтите подразумеваемый унисон 1/1. Получится ряд отношений 1, 5/4, 3/2 и 2.',
          'Nimm die drei .scl-Zeilen 5/4, 3/2, 2/1. Zähle ab Stufe 0 den vorgegebenen Einklang 1/1 mit. Die Verhältnisse sind 1, 5/4, 3/2 und 2.',
        ),
        t(
          'Use the seven .kbm fields 4, 0, 127, 60, 62, 550, 3. Place the pattern 0, x, 1, 2 on keys 60 through 63. The commas here separate lines. Each entry goes on a separate line in the file.',
          'Задайте семь полей .kbm со значениями 4, 0, 127, 60, 62, 550, 3. Разместите шаблон 0, x, 1, 2 на клавишах с 60 по 63. Запятые здесь разделяют строки. В файле каждое значение пишется с новой строки.',
          'Verwende die sieben .kbm-Felder 4, 0, 127, 60, 62, 550, 3. Lege das Muster 0, x, 1, 2 auf die Tasten 60 bis 63. Die Kommas trennen hier Zeilen. In der Datei steht jeder Wert in einer eigenen Zeile.',
        ),
        t(
          'Reference key 62 plays degree 1, the ratio 5/4. Undo that ratio to find key 60 at degree 0. Calculate 550 × 4/5 = 440 Hz. Key 61 has no assignment.',
          'Опорная клавиша 62 играет ступень 1 с отношением 5/4. Для возврата к ступени 0 на клавише 60 возьмите обратное отношение. Получится 550 × 4/5 = 440 Гц. Клавиша 61 свободна.',
          'Referenztaste 62 spielt Stufe 1 mit dem Verhältnis 5/4. Gehe mit dem Kehrwert zu Stufe 0 auf Taste 60 zurück. Das ergibt 550 × 4/5 = 440 Hz. Taste 61 bleibt frei.',
        ),
        t(
          'Key 63 plays degree 2 at 440 × 3/2 = 660 Hz. Four keys after the start, key 64 begins the pattern three degrees higher. Its frequency is 440 × 2 = 880 Hz. Predict key 66 before checking it. It repeats key 62 one octave up at 1100 Hz.',
          'Клавиша 63 играет ступень 2 на частоте 440 × 3/2 = 660 Гц. Через четыре клавиши на номере 64 шаблон начинается на три ступени выше. Получаем 440 × 2 = 880 Гц. Предскажите частоту клавиши 66. Она повторит клавишу 62 на октаву выше, на частоте 1100 Гц.',
          'Taste 63 spielt Stufe 2 mit 440 × 3/2 = 660 Hz. Vier Tasten nach Beginn startet das Muster auf Taste 64 drei Stufen höher. Das ergibt 440 × 2 = 880 Hz. Sage die Frequenz von Taste 66 voraus. Sie wiederholt Taste 62 eine Oktave höher bei 1100 Hz.',
        ),
      ],
      listen: t(
        'Compare each pair of sine tones at low volume. The lower tone stays at 440 Hz. Predict the closest pair from the step sizes. Without sound, compare the upper frequencies printed on the buttons.',
        'Сравните пары синусоид на небольшой громкости. Нижняя частота везде равна 440 Гц. По размерам шагов предскажите, в какой паре звуки ближе всего. Без звука сравните верхние частоты, указанные на кнопках.',
        'Vergleiche die Paare von Sinustönen bei geringer Lautstärke. Der untere Ton bleibt bei 440 Hz. Sage anhand der Schrittgrößen voraus, welches Paar am engsten ist. Vergleiche ohne Ton die oberen Frequenzen auf den Tasten.',
      ),
      mistake: t(
        'Moving four keys need not mean four scale steps. Count every x as a key and read the shift from the seventh header field.',
        'Переход на четыре клавиши не всегда означает четыре ступени. Учтите каждую позицию x и прочитайте сдвиг в седьмом поле заголовка.',
        'Vier Tasten weiter bedeutet nicht zwingend vier Stufen weiter. Zähle jedes x als Taste und lies den Versatz im siebten Kopffeld ab.',
      ),
      takeaways: [
        t(
          'Specify the period before dividing it. N-EDO always divides 2:1.',
          'Сначала укажите период. Обозначение N-EDO всегда относится к делению 2:1.',
          'Bestimme zuerst die Periode. N-EDO teilt immer 2:1.',
        ),
        t(
          'Read every .scl pitch from degree 0. The final row gives the period.',
          'Отсчитывайте каждую высоту .scl от ступени 0. Последняя строка задаёт период.',
          'Lies jede .scl-Tonhöhe ab Stufe 0. Die letzte Zeile bestimmt die Periode.',
        ),
        t(
          'Map both keys to degrees before turning their ratio into a frequency.',
          'Сначала найдите ступени для обеих клавиш, затем переходите от отношений к частоте.',
          'Ordne beiden Tasten ihre Stufen zu, bevor du das Verhältnis in eine Frequenz umrechnest.',
        ),
      ],
    },
    sourceId: 'source-272',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Start with 24 equal steps to 2:1 and a reference of 440 Hz. Check one step and the full period. Then open the paired .scl and .kbm example and predict keys 61, 63 and 66. Check the numbers before listening.',
      'Начните с 24 равных делений 2:1 и опоры 440 Гц. Проверьте один шаг и целый период. Затем откройте парный пример .scl и .kbm и предскажите результат для клавиш 61, 63 и 66. Проверьте числа до прослушивания.',
      'Beginne mit 24 gleichen Schritten bis 2:1 und 440 Hz als Referenz. Prüfe einen Schritt und die ganze Periode. Öffne dann das Beispielpaar aus .scl und .kbm und sage die Ergebnisse für die Tasten 61, 63 und 66 voraus. Prüfe vor dem Anhören die Zahlen.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-scala',
      topicId: 'scala',
      kind: 'study',
      label: t(
        'Build a tuning and check the keys',
        'Постройте строй и проверьте клавиши',
        'Erstelle eine Stimmung und prüfe die Tasten',
      ),
      sourceIds: [
        'source-271',
        'source-272',
        'source-273',
        'source-274',
        'source-275',
      ],
    },
  ],
  concepts,
};
export default content;
