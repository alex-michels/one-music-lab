import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const topicId = 'neumes';
const shared = {
  version: 1,
  scopeId: 'notation-traditions',
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const common = { ...shared, topicId };
function term(
  order: number,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
  sourceId: string,
  ...furtherSourceIds: string[]
): Concept {
  return {
    ...common,
    id: 'concept-' + order,
    order,
    title,
    aliases,
    body,
    reference: true,
    relatedTopics: ['staff', 'listening-context', 'clefs'],
    sourceId,
    furtherSourceIds,
  };
}
const concepts = [
  term(
    601,
    t('Neume', 'Невма', 'Neume'),
    t('chant sign', 'невменный знак', 'Neumenzeichen'),
    t(
      'A sign or group of signs linked to a sung syllable. Early systems could cue a remembered tune. Staff positions in later sources can also specify relative pitches.',
      'Знак или группа знаков над распеваемым слогом. Ранние системы могли напоминать выученную мелодию. В более поздних источниках положение на стане позволяет также восстановить относительную высоту.',
      'Zeichen oder Zeichengruppe für eine gesungene Silbe. Frühe Systeme konnten an eine gelernte Melodie erinnern. Spätere Linienpositionen können auch relative Tonhöhen angeben.',
    ),
    'source-533',
  ),
  term(
    602,
    t('Square chant notation', 'Квадратная нотация', 'Quadratnotation'),
    t('square notes', 'квадратные невмы', 'Quadratnoten'),
    t(
      'A family of chant scripts with conspicuous square note shapes. On the Florentine leaf the red lines and clef let us distinguish positions even where ink has worn away.',
      'Семейство систем записи хорала с характерными квадратными головками. На флорентийском листе красные линии и ключ помогают различить позиции даже там, где чернила выцвели.',
      'Familie von Choralschriften mit markanten quadratischen Köpfen. Auf dem Florentiner Blatt helfen rote Linien und Schlüssel auch bei verblasster Tinte.',
    ),
    'source-531',
    'source-532',
    'source-533',
  ),
  term(
    603,
    t('Clivis', 'Кливис', 'Clivis'),
    t(
      'descending neume',
      'нисходящая двухзвучная невма',
      'fallende Zweitonneume',
    ),
    t(
      'A descending group of two notes in the square notation used here. On the upper staff, trace the second pitch down to the third. The space in between is skipped.',
      'Нисходящая группа из двух звуков в рассматриваемой квадратной записи. На верхнем стане от второго звука перейдите вниз к третьему. Промежуток между линиями пропущен.',
      'Fallende Zweiergruppe in der hier gelesenen Quadratnotation. Gehe oben vom zweiten zum dritten Ton abwärts. Der Zwischenraum wird übersprungen.',
    ),
    'source-532',
    'source-531',
  ),
  term(
    604,
    t('Podatus', 'Податус', 'Podatus'),
    t('pes', 'пес, восходящая невма', 'Pes'),
    t(
      'Two notes rising on one syllable. In the stacked form here the lower square is read first. The shape records direction without specifying a modern metronome setting.',
      'Два восходящих звука на одном слоге. В этой форме квадраты стоят один над другим. Начинайте с нижнего. Форма показывает направление, численного темпа в ней нет.',
      'Zwei aufsteigende Töne auf einer Silbe. Bei der hier übereinanderstehenden Form liest man das untere Quadrat zuerst. Die Richtung lässt sich ablesen, ein Metronomwert bleibt offen.',
    ),
    'source-532',
    'source-531',
  ),
  term(
    605,
    t('Mensuration', 'Мензура', 'Mensur'),
    t('mensural notation', 'мензуральная нотация', 'Mensuralnotation'),
    t(
      'A system of relationships between written note values. In late medieval and Renaissance polyphony successive levels can divide by two or three. Particular contexts can change an individual value.',
      'Система соотношений записанных длительностей. В многоголосии позднего Средневековья и Возрождения на соседних уровнях возможно деление на два или три. Контекст может изменить длительность отдельного знака.',
      'System von Beziehungen zwischen Notenwerten. In spätmittelalterlicher und frühneuzeitlicher Mehrstimmigkeit ist auf jeder Ebene Zwei- oder Dreiteilung möglich. Der Zusammenhang kann einzelne Werte ändern.',
    ),
    'source-534',
    'source-535',
  ),
  term(
    606,
    t('Tempus', 'Темпус', 'Tempus'),
    t('breve division', 'деление бревиса', 'Teilung der Brevis'),
    t(
      'In the simple mensural model one breve contains three semibreves in perfect tempus and two in imperfect tempus. These historical labels name a division.',
      'В простой мензуральной модели бревис в совершенном темпусе содержит три семибревиса, в несовершенном — два. Эти исторические названия обозначают вид деления.',
      'Eine Brevis enthält im einfachen Modell bei perfektem Tempus drei, bei imperfektem zwei Semibreven. Diese historischen Bezeichnungen benennen eine Teilung.',
    ),
    'source-534',
    'source-535',
  ),
  term(
    607,
    t('Prolation', 'Пролация', 'Prolatio'),
    t('prolatio', 'деление семибревиса', 'Teilung der Semibrevis'),
    t(
      'The subdivision of the semibreve. Major prolation gives three minims, minor prolation two. A dot inside the basic mensuration sign here marks the first option.',
      'Деление семибревиса. При большой пролации семибревис делится на три минимы, при малой — на две. Точка внутри простого знака мензуры здесь указывает на первый случай.',
      'Unterteilung der Semibrevis. Bei großer Prolatio enthält sie drei Minimen, bei kleiner zwei. Ein Punkt im einfachen Mensurzeichen kennzeichnet hier den ersten Fall.',
    ),
    'source-534',
    'source-535',
  ),
  term(
    608,
    t('Chant final', 'Финалис', 'Finalis'),
    t('finalis', 'конечный тон хорала', 'Schlusston im Choral'),
    t(
      'The closing tone used in classifying a chant. In a common eight-mode scheme each authentic and plagal pair shares a final. An incomplete phrase may give no reliable final.',
      'Конечный тон, важный для определения лада хорала. В распространённой восьмиладовой системе он общий для пары автентического и плагального ладов. По обрывку фразы его не всегда можно установить.',
      'Schlusston zur Einordnung eines Chorals. Im verbreiteten Achtmodussystem teilt sich jedes authentische und plagale Paar eine Finalis. Ein Ausschnitt kann sie offenlassen.',
    ),
    'source-532',
    'source-538',
  ),
  term(
    609,
    t('Modal ambitus', 'Амбитус лада', 'Modusambitus'),
    t(
      'plagal and authentic range',
      'диапазон церковного лада',
      'authentischer und plagaler Umfang',
    ),
    t(
      'The extent of a melody in relation to its final. The model octave for mode I begins on D, while that for II reaches from the A below D to the A above. Check the actual tune.',
      'Диапазон напева относительно финалиса. В модели первый лад занимает октаву от ре вверх. Второй простирается от ля ниже ре до ля выше ре. Сверяйтесь с самим напевом.',
      'Umfang einer Melodie im Verhältnis zur Finalis. Die Musteroktave für Modus I beginnt auf d, für II reicht sie vom a darunter zum a darüber. Prüfe den tatsächlichen Gesang.',
    ),
    'source-532',
  ),
  term(
    610,
    t('Guidonian hexachord', 'Гвидонов гексахорд', 'Guidonisches Hexachord'),
    t('ut re mi fa sol la', 'гексахордная сольмизация', 'Hexachordsolmisation'),
    t(
      'A six-note pattern for singing. Its steps span two tones, a semitone and two tones. In the later system the three standard forms start on C, G and F.',
      'Шестизвучная модель для пения. Её шаги — два тона, полутон и два тона. В развитой системе три обычные формы начинаются от [[до]], [[соль]] и [[фа]].',
      'Muster aus sechs Tönen zum Singen. Die Schritte sind zwei Ganztöne, ein Halbton und zwei Ganztöne. Die drei regulären Formen des späteren Systems beginnen auf c, g und f.',
    ),
    'source-536',
  ),
  term(
    611,
    t('Hexachord mutation', 'Мутация гексахорда', 'Hexachordmutation'),
    t('mutation in solmization', 'смена гексахорда', 'Wechsel des Hexachords'),
    t(
      'Moving from one hexachord to another at a shared pitch. C can be ut in the natural hexachord and fa in the hard one. The syllable changes while the pitch stays fixed.',
      'Переход между гексахордами через общий звук. Одна и та же нота [[до]] поётся на ut в натуральном гексахорде и на fa в твёрдом. Высота сохраняется при смене слога.',
      'Wechsel zwischen Hexachorden auf einem gemeinsamen Ton. Dasselbe c kann im natürlichen Hexachord ut und im harten fa heißen. Die Silbe wechselt bei gleichbleibender Tonhöhe.',
    ),
    'source-536',
  ),
  term(
    612,
    t('Musica ficta', 'Musica ficta', 'Musica ficta'),
    t(
      'invented hexachords',
      'музика фикта, вымышленные гексахорды',
      'fingierte Hexachorde',
    ),
    t(
      'In one historical sense, sounds beyond the regular gamut. Modern discussion can also mean accidentals supplied in performance. An unwritten B flat may be part of the regular soft hexachord.',
      'В одном историческом смысле это звуки за пределами обычной системы гексахордов. В современной речи так могут называть и незаписанные изменения при исполнении. При этом незаписанное [[си-бемоль]] может входить в обычный мягкий гексахорд.',
      'Im historischen Sinn Töne jenseits des regulären Tonvorrats. Heute sind bisweilen auch ungeschriebene Veränderungen bei der Ausführung gemeint. Ein unnotiertes b kann zum regulären weichen Hexachord gehören.',
    ),
    'source-537',
    'source-536',
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'sign',
    module: 'N04',
    roadmapIds: ['133', '134', '135', '136', '137'],
    prerequisites: ['staff', 'listening-context'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-neumes'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['staff', 'listening-context', 'clefs'],
    title: t(
      'From a chant leaf to a reading',
      'От рукописи к прочтению хорала',
      'Vom Choralblatt zur Lesung',
    ),
    category: t(
      'Western European sources before 1600',
      'Западноевропейские источники до 1600 года',
      'Westeuropäische Quellen vor 1600',
    ),
    summary: t(
      'Read seven pitches on a Florentine leaf. Compare two rhythms, then investigate how singers could name, divide and alter notes in other contexts.',
      'Прочитайте семь звуков на флорентийском листе. Сравните два ритмических варианта и выясните, как в других условиях певцы называли звуки, делили длительности и меняли высоты.',
      'Lies sieben Töne auf einem Florentiner Blatt. Vergleiche zwei Rhythmen und untersuche dann, wie Sänger in anderen Zusammenhängen Töne benannten, Zeitwerte teilten und Tonhöhen änderten.',
    ),
    formula: t(
      'Hexachord · tone, tone, semitone, tone, tone',
      'Гексахорд · тон, тон, полутон, тон, тон',
      'Hexachord · Ganzton, Ganzton, Halbton, Ganzton, Ganzton',
    ),
    paragraphs: [
      t(
        'A neume connects a sung syllable with one or more sounds. In some early Western chant notation, signs helped recall a melody with no exact scale of heights. The spread of staff lines from the eleventh century gave singers another way to locate pitches. Signs vary by region and period. Begin by asking which system you have in front of you.',
        'Невма связывает слог с одним или несколькими звуками. В некоторых ранних западных записях хорала знаки напоминали выученный напев без точной шкалы высот. С XI века распространение нотных линий дало ещё один способ определять высоту. Начертания зависят от места и времени. Сначала выясните, какая система перед вами.',
        'Eine Neume verbindet eine Silbe mit einem oder mehreren Tönen. In manchen frühen westlichen Choralschriften halfen Zeichen ohne genaue Höhenskala beim Erinnern. Seit dem 11. Jahrhundert boten die zunehmend verwendeten Linien eine weitere Möglichkeit, Tonhöhen zu bestimmen. Zeichen variieren je nach Region und Zeit. Kläre zuerst, welche Schrift vorliegt.',
      ),
      t(
        'In the lab, open the whole leaf from a Florentine antiphonary, a book of chants for the office, made in the second half of the fifteenth century. Use the top staff above the red text. The C clef straddles the third of four red lines counting from below. Step up to the space for D. Follow the descending two-note group, a clivis, from C to A. Farther on, read the rising podatus from bottom to top.',
        'Откройте в лаборатории целый лист флорентийского антифонария, книги песнопений суточного круга, второй половины XV века. Найдите верхний стан над красным текстом. Ключ [[до]] охватывает третью снизу из четырёх красных линий. Выше в промежутке находится [[ре]]. Проследите нисходящую пару, кливис, от [[до]] к [[ля]]. Дальше прочитайте восходящую пару, податус, снизу вверх.',
        'Öffne im Labor das ganze Blatt eines Florentiner Antiphonars, eines Gesangbuchs für das Stundengebet aus der zweiten Hälfte des 15. Jahrhunderts. Suche das oberste System über dem roten Text. Der C-Schlüssel umschließt die dritte der vier roten Linien von unten. Im Raum darüber liegt d. Verfolge die fallende Zweiergruppe, die Clivis, von c nach a. Lies den aufsteigenden Podatus weiter rechts von unten nach oben.',
      ),
      t(
        'A clef fixes relations here. We chose the register and the pace of the modern score. Two editions can share the pitch contour while placing different weight on a note. Mark which choices come from the page. A reading can be defensible without claiming to recover a performance.',
        'Ключ здесь задаёт отношения высот. Регистр и темп современной записи мы выбрали сами. Две редакции могут сохранять контур мелодии и по-разному выделять звук. Отметьте, какие решения опираются на страницу. Обоснованная версия оставляет открытым вопрос о реальном исполнении.',
        'Der Schlüssel legt hier Tonhöhenbeziehungen fest. Register und Tempo der modernen Umschrift haben wir gewählt. Zwei Fassungen können denselben Tonverlauf unterschiedlich gewichten. Kennzeichne, was du auf dem Blatt belegen kannst. Eine begründete Lesung lässt die historische Ausführung offen.',
      ),
      t(
        'For a common eight-mode classification of chant, inspect the final note, the range around it and melodic formulas. The first and second modes both end on D. The model octave for the authentic first mode runs from D upwards, for the plagal second from the A below that D to the A above it. Seven opening pitches cannot settle that question.',
        'В распространённой восьмиладовой классификации хорала учитывают финалис, то есть конечный тон, диапазон относительно него и мелодические формулы. Первый и второй лады завершаются на [[ре]]. Модельная октава первого, автентического, идёт от [[ре]] вверх. У второго, плагального, она начинается на [[ля]] ниже этого [[ре]] и доходит до [[ля]] выше него. Семи начальных звуков для вывода недостаточно.',
        'Für die verbreitete Einordnung in acht Choralmodi untersuche den Schlusston, die Finalis, den Umfang um ihn und melodische Formeln. Der erste und zweite Modus enden beide auf d. Die Musteroktave des ersten, authentischen Modus geht von d aufwärts. Die des zweiten, plagalen Modus reicht vom a unter diesem d zum a darüber. Sieben Anfangstöne reichen für die Einordnung nicht.',
      ),
      t(
        'A large painted S below the red rubric starts a different passage, Sacerdos in aeternum Christus. Compare a catalogue record with that opening in a fourteenth-century book from Vorau. Cantus identifies mode 1 on folio 114r of manuscript 287. That entry describes the Vorau witness. To transfer its label to the Florentine page we would first need to compare the complete chants.',
        'Ниже красной рубрики с большой украшенной S начинается другой фрагмент, Sacerdos in aeternum Christus. Сопоставьте эту строку с карточкой напева с таким началом в книге XIV века из Форау. База Cantus указывает первый лад для листа 114r рукописи 287. Эта запись относится к источнику из Форау. Для переноса обозначения на флорентийский лист пришлось бы сначала сравнить напевы целиком.',
        'Unter der roten Rubrik beginnt mit dem großen verzierten S ein anderer Abschnitt, Sacerdos in aeternum Christus. Im Katalog steht ein Gesang mit diesem Anfang in einer Vorauer Handschrift des 14. Jahrhunderts. Cantus verzeichnet für Blatt 114r der Handschrift 287 den ersten Modus. Die Angabe gilt für den Vorauer Beleg. Für die Übertragung auf das Florentiner Blatt müsste man erst die ganzen Gesänge vergleichen.',
      ),
      t(
        'For a different task, move to white mensural notation for polyphony. In the simple signs used here a full circle divides a breve into three semibreves, an open circle into two. This level is tempus. A dot inside gives three minims per semibreve, its absence two. That is prolation. Multiply the two divisions before considering changes to individual values. This calculation does not time the chant.',
        'Теперь обратимся к белой мензуральной нотации многоголосия. В наших простых знаках полный круг делит бревис на три семибревиса, разомкнутый — на два. Это уровень темпуса. Точка внутри даёт три минимы в семибревисе, отсутствие точки — две. Это пролация. Перемножьте деления, пока без контекстных изменений отдельных длительностей. Такой расчёт не задаёт ритм предыдущего хорала.',
        'Wechsle nun zur weißen Mensuralnotation für Mehrstimmigkeit. Bei unseren einfachen Zeichen teilt der volle Kreis eine Brevis in drei Semibreven, der offene in zwei. Diese Ebene heißt Tempus. Ein Punkt im Innern ergibt drei Minimen pro Semibrevis, sein Fehlen zwei. Das ist die Prolatio. Multipliziere beide Teilungen zunächst ohne Änderungen einzelner Werte im Kontext. Diese Rechnung bestimmt nicht den Rhythmus des Chorals.',
      ),
      t(
        'To sing pitches, try the six syllables associated with Guido, ut re mi fa sol la. The semitone falls between mi and fa. In the developed system start on C for the natural hexachord, G for the hard one with B natural or F for the soft one with B flat. At a shared pitch you can change hexachords. C changes from ut to fa when you move from natural to hard. This is mutation.',
        'Для пения попробуйте шесть слогов, связанных с именем Гвидо, ut re mi fa sol la. Полутон приходится на mi и fa. В развитой системе натуральный гексахорд начинается от [[до]], твёрдый от [[соль]] с нотой [[си]], мягкий от [[фа]] и включает [[си-бемоль]]. На общем звуке можно сменить гексахорд. При переходе из натурального в твёрдый слог на [[до]] меняется с ut на fa. Это мутация.',
        'Probiere zum Singen die sechs mit Guido verbundenen Silben ut re mi fa sol la. Der Halbton liegt zwischen mi und fa. Im entwickelten System beginnt das natürliche Hexachord auf c, das harte mit h auf g und das weiche mit b auf f. Auf einem gemeinsamen Ton kannst du das Hexachord wechseln. Beim Wechsel vom natürlichen zum harten wird c von ut zu fa. Das heißt Mutation.',
      ),
      t(
        'One historical meaning of musica ficta concerns notes outside this regular system. A modern use concerns accidentals supplied by performers or editors. The two can differ, since B flat belongs to the soft hexachord. In a separate two-voice exercise let E fall to D and C rise to D. Raising C to C sharp makes the sixth major before the octave, a preference found in fourteenth-century counterpoint. Mark this as a proposal and check both voices.',
        'В одном историческом смысле musica ficta относится к звукам вне этой обычной системы. Сегодня термин также применяют к изменениям, которые вносит исполнитель или редактор. Смыслы расходятся, ведь [[си-бемоль]] входит в мягкий гексахорд. В отдельном двухголосии направьте [[ми]] вниз к [[ре]], а [[до]] вверх к [[ре]]. Замена [[до]] на [[до-диез]] даёт большую сексту перед октавой. Такое движение предпочитали в ряде случаев в контрапункте XIV века. Пометьте диез как предложение и проверьте оба голоса.',
        'Eine historische Bedeutung von musica ficta betrifft Töne außerhalb dieses regulären Systems. Heute kann der Begriff auch von Ausführenden oder Herausgebern ergänzte Vorzeichen meinen. Die Bedeutungen weichen voneinander ab, denn b gehört zum weichen Hexachord. Führe in einer eigenen zweistimmigen Übung e abwärts zum d und c aufwärts zum d. Mit cis ergibt sich vor der Oktave eine große Sexte, ein im Kontrapunkt des 14. Jahrhunderts bevorzugter Schritt. Kennzeichne das Kreuz als Vorschlag und prüfe beide Stimmen.',
      ),
    ],
    guide: {
      question: t(
        'How can you defend two rhythms for the same seven written pitches?',
        'Как обосновать два ритмических прочтения одних и тех же семи звуков?',
        'Wie kannst du zwei Rhythmen für dieselben sieben notierten Töne begründen?',
      ),
      example: [
        t(
          'Count from the bottom. Line three passes between the two parts of the C clef. The first square is one space higher, on D.',
          'Считайте снизу. Третья линия проходит между частями ключа [[до]]. Первый квадрат стоит на ступень выше, на [[ре]].',
          'Zähle von unten. Linie drei läuft zwischen den Teilen des C-Schlüssels. Das erste Quadrat steht einen Schritt höher auf d.',
        ),
        t(
          'Take the lower square of the last pair first. The modern reading gives D, C, A, B, C, D, E. The octave is chosen for the exercise.',
          'В последней паре начните с нижнего квадрата. Получается [[ре]], [[до]], [[ля]], [[си]], [[до]], [[ре]], [[ми]]. Октавы выбраны для упражнения.',
          'Beginne beim letzten Paar mit dem unteren Quadrat. Wir lesen d, c, a, h, c, d, e. Die Oktavlage wählen wir für die Übung.',
        ),
        t(
          'Give every pitch one pulse so the distances are easy to check. Then give the first and last two pulses each to frame the fragment.',
          'Дайте каждому звуку по одной доле, чтобы проверить интервалы. Затем отведите по две доли первому и последнему звукам, чтобы очертить фрагмент.',
          'Gib jedem Ton einen Schlag zur Intervallkontrolle. Gib dann dem ersten und letzten Ton je zwei Schläge, um den Ausschnitt abzugrenzen.',
        ),
        t(
          'Defend your version by pointing to what changed in the modern score. Keep the tempo and lengths in your list of editorial choices.',
          'Обоснуйте вариант, показав, что изменилось в современной записи. Отнесите темп и длительности к решениям редактора.',
          'Begründe deine Fassung mit den Änderungen in der modernen Umschrift. Ordne Tempo und Längen den redaktionellen Entscheidungen zu.',
        ),
      ],
      listen: t(
        'Compare “A · Equal lengths” and “B · Longer edges”. Trace the same up and down movements. For the two hexachords, locate the narrow step from mi to fa by eye or ear.',
        'Сравните «A · Ровные длительности» и «B · Длиннее по краям». Проследите одинаковые подъёмы и спуски. В двух гексахордах найдите полутон mi–fa по записи или на слух.',
        'Vergleiche „A · Gleiche Längen“ und „B · Längere Randtöne“. Verfolge denselben Auf- und Abstieg. Suche in beiden Hexachorden den Halbton mi–fa nach Noten oder Gehör.',
      ),
      mistake: t(
        'A circle and a dot can organize mensural polyphony. Importing that counting rule into the squares of the antiphonary mixes two uses of notation.',
        'Круг и точка задают деления в мензуральном многоголосии. Если применить их к квадратам антифонария, вы смешаете две системы записи.',
        'Kreis und Punkt können mehrstimmige Mensuralmusik gliedern. Wer diese Zählregel auf die Quadrate des Antiphonars überträgt, vermischt zwei Notationsweisen.',
      ),
      takeaways: [
        t(
          'Identify the staff and the clef before reading a contour.',
          'Перед чтением мелодии найдите стан и ключ.',
          'Bestimme vor dem Lesen das Liniensystem und den Schlüssel.',
        ),
        t(
          'The final and the melodic range work together in classifying a chant.',
          'Для определения лада хорала сопоставьте финалис и диапазон.',
          'Vergleiche zur Einordnung eines Chorals Finalis und Umfang.',
        ),
        t(
          'The same pitch can take a different syllable in a new hexachord.',
          'При смене гексахорда тот же звук может получить другой слог.',
          'Beim Hexachordwechsel kann derselbe Ton eine andere Silbe erhalten.',
        ),
        t(
          'Mark an added accidental and explain the voice leading that supports it.',
          'Отметьте добавленный знак и объясните его голосоведением.',
          'Kennzeichne ergänzte Vorzeichen und begründe sie mit der Stimmführung.',
        ),
      ],
    },
    sourceId: 'source-531',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 293.66, wave: 'triangle' },
    instructions: t(
      'Move the frame across the leaf. Compare two editions and justify either. Test the separate models of mensuration, syllables and a two-voice close.',
      'Перемещайте рамку по рукописи. Сравните две версии и обоснуйте любую. Затем проверьте отдельные модели мензуры, сольмизации и окончания на два голоса.',
      'Verschiebe den Rahmen auf dem Blatt. Vergleiche zwei Fassungen und begründe eine davon. Prüfe dann Mensur, Silben und einen zweistimmigen Schluss getrennt.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-neumes',
      label: t(
        'Distinguish source evidence and interpretation',
        'Отделите свидетельство источника от трактовки',
        'Quellenbefund und Deutung unterscheiden',
      ),
      sourceIds: [
        'source-531',
        'source-532',
        'source-533',
        'source-534',
        'source-535',
        'source-536',
        'source-537',
        'source-538',
      ],
    },
  ],
  concepts,
};
export default content;
