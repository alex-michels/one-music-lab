import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const topicId = 'tablature';
const shared = {
  version: 1,
  scopeId: 'notation-traditions',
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
    relatedTopics: ['staff', 'listening-context'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    621,
    'concept-621',
    t('Guitar TAB', 'Гитарная табулатура', 'Gitarren-TAB'),
    t(
      'Six-string guitar tablature',
      'Табулатура шестиструнной гитары',
      'Tabulatur für sechssaitige Gitarre',
    ),
    t(
      'In the six-line system here each line stands for a string. Read from left to right with the high E string at the top in standard tuning. A number on the line tells you where to stop that string.',
      'В этой системе шесть линий соответствуют шести струнам. Читайте слева направо. При стандартной настройке верхняя линия представляет высокую струну [[ми]]. Цифра на линии указывает лад на этой струне.',
      'In diesem System stehen sechs Linien für sechs Saiten. Lies von links nach rechts. Bei Standardstimmung steht die hohe E-Saite oben. Die Zahl auf der Linie gibt den Bund der Saite an.',
    ),
    'source-551',
  ),
  term(
    622,
    'concept-622',
    t('Guitar fret number', 'Номер лада на гитаре', 'Bundnummer der Gitarre'),
    t(
      'Open string and stopped notes',
      'Открытая и прижатая струна',
      'Leere und gegriffene Saite',
    ),
    t(
      'In our guitar TAB zero means play the open string. Each fret adds one semitone. The same 3 gives G on an E string and C on an A string. Check the string and its tuning first.',
      'В нашей гитарной табулатуре нуль означает открытую струну. Каждый лад добавляет полутон. Цифра 3 на струне [[ми]] даёт [[соль]], на струне [[ля]] даёт [[до]]. Сначала уточните струну и её настройку.',
      'Die Null bezeichnet hier die leere Gitarrensaite. Jeder Bund erhöht um einen Halbton. Die 3 ergibt auf einer E-Saite G und auf einer A-Saite C. Prüfe zuerst Saite und Stimmung.',
    ),
    'source-551',
    'source-552',
  ),
  term(
    623,
    'concept-623',
    t('Lute course', 'Хор лютни', 'Lautenchor'),
    t(
      'Strings played as one unit',
      'Струны, на которых играют как на одной',
      'Gemeinsam gespielte Saiten',
    ),
    t(
      'One playing unit on a lute. It can consist of paired strings. The six lines in our Renaissance example count courses, so six lines alone do not tell you how many individual strings are fitted.',
      'Одна игровая единица лютни. Хор может состоять из двух струн, на которых играют вместе. В нашем ренессансном примере шесть линий обозначают хоры. По ним одним нельзя сосчитать отдельные струны.',
      'Eine Spieleinheit der Laute. Sie kann aus zwei gemeinsam gespielten Saiten bestehen. Die sechs Linien im Renaissancebeispiel zählen Chöre. Wie viele einzelne Saiten aufgezogen sind, bleibt dabei offen.',
    ),
    'source-555',
    'source-553',
  ),
  term(
    624,
    'concept-624',
    t(
      'French lute tablature',
      'Французская лютневая табулатура',
      'Französische Lautentabulatur',
    ),
    t(
      'Fret letters on courses',
      'Буквы ладов на линиях хоров',
      'Bundbuchstaben auf Chorlinien',
    ),
    t(
      'In this Renaissance layout the highest course is on the top line. The letter a means open, b the first fret, c the second. On a first course tuned to G4 the letter c therefore sounds A4. The alphabet skips j.',
      'В этой ренессансной системе самый высокий хор помещён сверху. Буква a означает открытый хор, b первый лад, c второй. На первом хоре в [[соль]] первой октавы буква c даст [[ля]] той же октавы. Букву j пропускают.',
      'In dieser Renaissanceschrift steht der höchste Chor oben. Der Buchstabe a bedeutet leer, b den ersten Bund, c den zweiten. Auf einem ersten Chor in g′ ergibt c den Ton a′. Der Buchstabe j entfällt.',
    ),
    'source-553',
    'source-554',
  ),
  term(
    625,
    'concept-625',
    t(
      'Italian lute tablature',
      'Итальянская лютневая табулатура',
      'Italienische Lautentabulatur',
    ),
    t('Numbered lute frets', 'Цифры ладов лютни', 'Bundzahlen der Laute'),
    t(
      'The Italian system compared by Lundgren places the highest course on the lowest line. Numbers show fret positions. The 2 on that line gives the same action as c on the French top line.',
      'В итальянской системе из пособия Лундгрена самый высокий хор внизу. Лады записаны цифрами. Поставленная там 2 требует того же действия, что и c на верхней линии французской записи.',
      'In der von Lundgren vorgestellten italienischen Schrift steht der höchste Chor auf der untersten Linie. Zahlen geben die Bünde an. Die 2 auf dieser Linie verlangt denselben Griff wie c auf der obersten französischen Linie.',
    ),
    'source-553',
  ),
  term(
    626,
    'concept-626',
    t(
      'New German organ tablature',
      'Новая немецкая органная табулатура',
      'Neue deutsche Orgeltabulatur',
    ),
    t(
      'Letter rows for keyboard voices',
      'Буквенная запись голосов для клавишных',
      'Buchstabenreihen für Tasteninstrumente',
    ),
    t(
      'A keyboard notation developed in the sixteenth century. Letters give pitches in every voice, with parts stacked vertically and duration signs usually above letters. In this alphabet h gives B natural and b gives B flat.',
      'Запись для клавишных, сложившаяся в XVI веке. Буквы обозначают высоты во всех голосах. Партии расположены друг над другом, длительности обычно стоят над буквами. Здесь h означает [[си]], а b означает [[си-бемоль]].',
      'Eine im 16. Jahrhundert entstandene Schrift für Tasteninstrumente. Buchstaben geben die Tonhöhen aller Stimmen an. Die Stimmen stehen übereinander, Dauerzeichen meist über den Buchstaben. Dabei steht h für H, b für B.',
    ),
    'source-556',
  ),
  term(
    627,
    'concept-627',
    t(
      'Organ tablature octave line',
      'Октавная черта органной табулатуры',
      'Oktavstrich der Orgeltabulatur',
    ),
    t(
      'Register mark above a letter',
      'Знак регистра над буквой',
      'Registerzeichen über dem Buchstaben',
    ),
    t(
      'In a common New German convention a single horizontal stroke above a lower-case letter raises it from the small to the one-line octave. A plain g gives G3 and a marked g gives G4. Check octave boundaries in the particular manuscript.',
      'В одном распространённом варианте новой немецкой записи горизонтальная черта над строчной буквой переводит её из малой октавы в первую. Обычная g даёт [[соль]] малой октавы, с чертой — первой. Границы октав сверяют с рукописью.',
      'In einer verbreiteten Form der neuen deutschen Schrift versetzt ein waagerechter Strich über einem Kleinbuchstaben den Ton aus der kleinen in die eingestrichene Oktave. So wird g zu g′. Prüfe die Oktavgrenzen in der jeweiligen Handschrift.',
    ),
    'source-556',
  ),
  term(
    628,
    'concept-628',
    t(
      'Graphic score legend',
      'Легенда графической партитуры',
      'Legende einer grafischen Partitur',
    ),
    t(
      'Instructions for reading a drawing',
      'Указания к чтению рисунка',
      'Spielanweisung zur Zeichnung',
    ),
    t(
      'A key to the relationships chosen by a composer. In Feldman’s Projection I the space occupied by a shape gives duration. Our independent four-dot score gives each dot one beat, however far the dots lie apart vertically.',
      'Объяснение связей, выбранных композитором. В Projection I Фелдмана протяжённость фигуры указывает длительность. В нашем отдельном этюде из четырёх точек на каждую приходится одна доля при любом расстоянии по вертикали.',
      'Erklärung der vom Komponisten gewählten Zuordnungen. In Feldmans Projection I bestimmt die räumliche Ausdehnung einer Form die Dauer. In unserer eigenen Vier-Punkte-Studie dauert jeder Punkt unabhängig vom Höhenabstand einen Schlag.',
    ),
    'source-557',
    'source-558',
  ),
  term(
    629,
    'concept-629',
    t(
      'Relative register in a graphic score',
      'Относительный регистр в графике',
      'Relative Lage in der grafischen Partitur',
    ),
    t(
      'High, middle and low regions',
      'Высокая, средняя и низкая области',
      'Hohe, mittlere und tiefe Bereiche',
    ),
    t(
      'A pitch region defined in relation to others. In Projection I for solo cello the player sets the boundaries of three regions and can choose pitches within them. Our practice score narrows each region to one pitch for the whole bar.',
      'Высотная область, определяемая относительно других. В Projection I для виолончели соло исполнитель намечает границы трёх областей и выбирает в них звуки. В нашем этюде для каждой области выбирают одну высоту на весь такт.',
      'Ein Tonbereich im Verhältnis zu anderen. In Projection I für Cello solo bestimmt der Spieler die Grenzen dreier Bereiche und wählt darin Töne aus. Unsere Übung beschränkt jeden Bereich für den ganzen Takt auf einen Ton.',
    ),
    'source-557',
  ),
  term(
    630,
    'concept-630',
    t(
      'Performer choice in graphic scores',
      'Выбор исполнителя в графической партитуре',
      'Spielraum bei grafischen Partituren',
    ),
    t(
      'Open musical decisions',
      'Открытые исполнительские решения',
      'Offene Spielentscheidungen',
    ),
    t(
      'A decision left to performers within stated limits. Rūta Vitkauskaitė’s Kragraga moves from individual lines to a drawing for collective interpretation. The page timings still give the eight players a shared constraint.',
      'Решение, которое принимают исполнители в заданных пределах. В Kragraga Руты Виткаускайте отдельные линии сменяются рисунком для совместной интерпретации. Для восьми исполнителей остаётся общее ограничение по времени страницы.',
      'Eine Entscheidung innerhalb vorgegebener Grenzen. Rūta Vitkauskaitės Kragraga führt von einzelnen Linien zu einer gemeinsam zu deutenden Zeichnung. Die Zeitrahmen pro Seite bleiben eine gemeinsame Vorgabe für alle acht Mitwirkenden.',
    ),
    'source-559',
  ),
  term(
    631,
    'concept-631',
    t('Jianpu', 'Цзяньпу', 'Jianpu'),
    t(
      '简谱 · Chinese numbered notation',
      '简谱 · китайская цифровая нотация',
      '简谱 · chinesische Zahlennotation',
    ),
    t(
      'A numbered notation used by the ANU Chinese Classical Music Ensemble. The numbers 1 to 7 denote scale degrees. Lau describes editors adopting jianpu in some twentieth-century flute collections to reach more learners. Other collections used gongche.',
      'Цифровая запись, которой пользуется ансамбль китайской классической музыки ANU. Цифры от 1 до 7 обозначают ступени. По исследованию Лау, редакторы ряда сборников XX века для флейты выбрали цзяньпу ради более широкого круга учеников. В других сборниках встречалась запись гунчэ.',
      'Zahlennotation des ANU Chinese Classical Music Ensemble. Die Zahlen 1 bis 7 stehen für Tonstufen. Lau beschreibt, wie Herausgeber einiger Flötensammlungen im 20. Jahrhundert mit Jianpu mehr Lernende erreichen wollten. Andere Sammlungen nutzten Gongche.',
    ),
    'source-560',
    'source-561',
  ),
  term(
    632,
    'concept-632',
    t('Jianpu octave dot', 'Октавная точка в цзяньпу', 'Oktavpunkt in Jianpu'),
    t(
      'Dot above or below a number',
      'Точка над цифрой или под ней',
      'Punkt über oder unter einer Zahl',
    ),
    t(
      'In the ANU guide a dot above a degree raises it one octave. A dot below lowers it one octave. If plain 2 sounds D4, the same digit with a dot above sounds D5.',
      'По памятке ANU точка над цифрой поднимает ступень на октаву, точка под цифрой опускает на октаву. Если простая 2 звучит как [[ре]] первой октавы, то 2 с точкой сверху даст [[ре]] второй октавы.',
      'In der ANU-Anleitung versetzt ein Punkt über der Zahl den Ton eine Oktave nach oben, ein Punkt darunter eine nach unten. Klingt die einfache 2 als d′, ergibt die 2 mit Punkt darüber d″.',
    ),
    'source-560',
  ),
  term(
    633,
    'concept-633',
    t(
      'Jianpu key indication',
      'Обозначение тональности в цзяньпу',
      'Tonartangabe in Jianpu',
    ),
    t(
      'First degree in the heading',
      'Первая ступень в заголовке',
      'Erste Stufe in der Kopfzeile',
    ),
    t(
      'The heading tells you what pitch name belongs to 1. In our major example 1 = G gives G, A, B for 1, 2, 3. With 1 = C the same digits give C, D, E. The lab separately supplies a starting octave.',
      'Заголовок связывает 1 с названием звука. В нашем мажорном примере при 1 = G цифры 1, 2, 3 дают [[соль]], [[ля]], [[си]]. При 1 = C получим [[до]], [[ре]], [[ми]]. Начальная октава в опыте оговорена отдельно.',
      'Die Kopfzeile ordnet der 1 einen Tonnamen zu. In unserem Durbeispiel ergibt 1 = G für 1, 2, 3 die Töne G, A, H. Bei 1 = C erklingen C, D, E. Die Ausgangsoktave gibt das Labor zusätzlich vor.',
    ),
    'source-560',
  ),
  term(
    634,
    'concept-634',
    t(
      'Jianpu duration signs',
      'Знаки длительности в цзяньпу',
      'Dauerzeichen in Jianpu',
    ),
    t(
      'Underlines and extension dashes',
      'Подчёркивания и продлевающие штрихи',
      'Unterstreichung und Verlängerungsstrich',
    ),
    t(
      'In the ANU example a plain number lasts a quarter note. One underline halves this to an eighth. Each following dash adds a quarter. Two underlined digits and a plain digit followed by two dashes fill four quarter beats.',
      'В примере ANU простая цифра длится четверть. Одно подчёркивание даёт восьмую. Каждый следующий за цифрой штрих добавляет четверть. Две цифры с одним подчёркиванием и простая цифра с двумя штрихами заполнят четыре четверти.',
      'Im ANU-Beispiel dauert eine einfache Zahl eine Viertelnote. Ein Unterstrich macht daraus eine Achtel. Jeder folgende Strich fügt eine Viertel hinzu. Zwei einfach unterstrichene Zahlen und eine einfache Zahl mit zwei Strichen füllen vier Viertel.',
    ),
    'source-560',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'N05',
    prerequisites: ['staff', 'listening-context'],
    roadmapIds: ['138', '139', '140'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-tablature'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['staff', 'listening-context'],
    title: t(
      'One phrase, five ways to read it',
      'Одна фраза, пять способов чтения',
      'Eine Phrase, fünf Lesarten',
    ),
    category: t(
      'Tablatures, graphic scores and jianpu',
      'Табулатуры, графика и цзяньпу',
      'Tabulaturen, grafische Partituren und Jianpu',
    ),
    summary: t(
      'Read four attacks as finger positions, named pitches, scale degrees or a drawing. Decide what you still need to ask the players.',
      'Прочитайте четыре звука по позициям на струне, названиям высот, ступеням и рисунку. Определите, что ещё нужно уточнить у исполнителей.',
      'Lies vier Töne als Griffpositionen, Tonnamen, Stufen oder Zeichnung. Entscheide, was du noch bei den Spielenden erfragen musst.',
    ),
    formula: t(
      'Guitar 3 5 7 5 · lute a c e c · jianpu 1 2 3 2',
      'Гитара 3 5 7 5 · лютня a c e c · цзяньпу 1 2 3 2',
      'Gitarre 3 5 7 5 · Laute a c e c · Jianpu 1 2 3 2',
    ),
    paragraphs: [
      t(
        'Tap four equal beats. Imagine a melody that climbs twice and steps back once. Our reference is G4, A4, B4, A4. Read the strips from left to right. We supply a bar of 4/4 at 80 quarter notes per minute. The sine tones use twelve equal steps per octave and A4 at 440 Hz for comparison. These are our exercises, without historical instrument sounds.',
        'Отстучите четыре равные доли. Представьте два шага вверх и один обратно. Наш образец — [[соль]], [[ля]], [[си]], [[ля]] первой октавы. Читайте схемы слева направо. Для сравнения зададим такт 4/4, 80 четвертей в минуту, 12 равных полутонов в октаве и [[ля]] первой октавы 440 Гц. Это наши этюды. Синусоидальные звуки не воспроизводят тембры старинных инструментов.',
        'Klopfe vier gleiche Schläge. Stell dir zwei Schritte aufwärts und einen zurück vor. Unsere Vorlage lautet g′, a′, h′, a′. Lies die Streifen von links nach rechts. Wir geben einen 4/4-Takt mit 80 Vierteln pro Minute vor. Zum Vergleich verwenden wir Sinustöne mit zwölf gleichen Halbtonschritten je Oktave und a′ bei 440 Hz. Diese eigenen Übungen bilden keine historischen Instrumentenklänge nach.',
      ),
      t(
        'Guitar TAB uses six lines for six strings here. On the top line 0 would sound the open high E string, E4. Count up one semitone per fret. At 1 you reach F4, at 2 F sharp and at 3 G4. Continue by two frets twice, then return to 5. The line and fret tell you what to play. Our timing rule supplies the rhythm.',
        'В нашей гитарной табулатуре шесть линий соответствуют шести струнам. На верхней линии 0 даёт открытую [[ми]] первой октавы. Считайте по полутону на лад. На 1 получается [[фа]], на 2 — [[фа-диез]], на 3 — [[соль]]. Дважды прибавьте по два лада и вернитесь к 5. Струна и лад указывают, что сыграть. Ритм здесь дан отдельно.',
        'In unserer Gitarren-TAB stehen sechs Linien für sechs Saiten. Auf der obersten Linie ergibt 0 die leere hohe E-Saite, e′. Zähle pro Bund einen Halbton. Bei 1 erreichst du f′, bei 2 fis′ und bei 3 g′. Gehe zweimal zwei Bünde weiter und kehre zu 5 zurück. Saite und Bund bestimmen den Griff. Den Rhythmus geben wir hier gesondert an.',
      ),
      t(
        'On the Renaissance lute a course can be a pair of strings played together. In our French example the highest course is on top and tuned to G4. Read a as open, b as fret 1, c as 2, d as 3, e as 4. In the Italian layout in Lundgren’s method, put 0 2 4 2 on the bottom line for the same action. Lute tablature has rhythm signs. This strip keeps only course and fret.',
        'На ренессансной лютне хор может быть парой струн, на которых играют вместе. Во французском примере высокий хор сверху, настройка — [[соль]] первой октавы. Буква a означает открытый хор, b лад 1, c лад 2, d лад 3, e лад 4. В итальянской системе из пособия Лундгрена тот же ход записан как 0 2 4 2 на нижней линии. У лютневой табулатуры есть ритмические знаки. На схеме оставлены только хор и лад.',
        'Bei der Renaissancelaute kann ein Chor aus zwei gemeinsam gespielten Saiten bestehen. Im französischen Beispiel steht der höchste Chor oben und klingt leer als g′. Lies a als leer, b als Bund 1, c als 2, d als 3 und e als 4. Im italienischen System bei Lundgren ergibt 0 2 4 2 auf der untersten Linie dieselben Griffe. Lautentabulatur kennt Rhythmuszeichen. Unser Streifen zeigt nur Chor und Bund.',
      ),
      t(
        'New German organ tablature emerged around 1520. Each voice uses a row of pitch letters. Voices stack vertically. Duration signs usually appear above the letters. We isolate one voice, g a h a, with a horizontal stroke above each letter for the octave of middle C. Here h is B natural and b would be B flat. Manuscripts differ in where they divide octaves.',
        'Около 1520 года появилась новая немецкая органная табулатура. У каждого голоса свой ряд буквенных обозначений высоты. Голоса располагают друг над другом. Длительности обычно ставят над буквами. Возьмём один голос g a h a. Горизонтальная черта над каждой буквой указывает первую октаву. Здесь h означает [[си]], b означала бы [[си-бемоль]]. Границы октав в рукописях могут различаться.',
        'Um 1520 entstand die neue deutsche Orgeltabulatur. Jede Stimme erhält eine Reihe von Tonbuchstaben. Die Stimmen stehen übereinander. Dauerzeichen finden sich meist über den Buchstaben. Wir betrachten eine Stimme, g a h a, mit einem waagerechten Strich über jedem Buchstaben für die eingestrichene Oktave. Hier steht h für H, b wäre B. Die Oktavgrenzen variieren je nach Handschrift.',
      ),
      t(
        'Now read 1 2 3 2 using the guide of the ANU Chinese Classical Music Ensemble. In jianpu (简谱) numbers 1 to 7 name scale degrees. With 1 = G in our major example start at G4. A dot above a number raises it an octave, one below lowers it an octave. Each plain digit here takes a quarter. One underline halves it. A following dash adds one quarter.',
        'Теперь прочитайте 1 2 3 2 по памятке ансамбля китайской классической музыки ANU. В цзяньпу (简谱) цифры от 1 до 7 обозначают ступени. При 1 = G в нашем мажорном примере начните с [[соль]] первой октавы. Точка над цифрой поднимает звук на октаву, под цифрой опускает на октаву. Простая цифра здесь длится четверть, одно подчёркивание даёт восьмую. Штрих после цифры добавляет четверть.',
        'Lies jetzt 1 2 3 2 nach der Anleitung des ANU Chinese Classical Music Ensemble. In Jianpu (简谱) bezeichnen die Zahlen 1 bis 7 Tonstufen. Bei 1 = G beginne in unserem Durbeispiel auf g′. Ein Punkt über der Zahl erhöht um eine Oktave, einer darunter senkt um eine Oktave. Eine einfache Zahl dauert hier eine Viertel. Ein Unterstrich halbiert sie. Ein nachfolgender Strich fügt eine Viertel hinzu.',
      ),
      t(
        'The ensemble illustrates jianpu with eight parts of Yún qìng (云庆), including pipa and erhu. Players explain extra instrumental signs to newcomers. Frederick Lau describes editors choosing jianpu for some twentieth-century dizi flute collections to reach new readers. Other books used gongche. Ask which practice and which edition your signs belong to.',
        'Ансамбль показывает цзяньпу на примере восьми партий пьесы Yún qìng (云庆), среди них пипа и эрху. Новичкам объясняют дополнительные инструментальные знаки. Фредерик Лау описывает, как составители ряда сборников XX века для флейты ди выбрали цзяньпу ради новых читателей. В других книгах применяли гунчэ. Уточняйте традицию и издание, к которым относятся знаки.',
        'Das Ensemble zeigt Jianpu an acht Stimmen von Yún qìng (云庆), darunter Pipa und Erhu. Neuen Mitgliedern erklärt es zusätzliche Instrumentenzeichen. Frederick Lau beschreibt, wie Herausgeber einiger Sammlungen für die Dizi-Flöte im 20. Jahrhundert mit Jianpu neue Leser erreichen wollten. Andere Bücher verwendeten Gongche. Prüfe, zu welcher Praxis und Ausgabe die Zeichen gehören.',
      ),
      t(
        'In Morton Feldman’s Projection I for solo cello (1950), a shape’s extent in space indicates duration. The cellist can set the boundaries of high, middle and low and choose tones within them. Timbre has its own signs, for example for plucking. In Rūta Vitkauskaitė’s Kragraga (2016), eight players move from separate lines to interpreting a drawing together. Each page still has a time of 20 to 35 seconds.',
        'В Projection I Мортона Фелдмана для виолончели соло (1950) протяжённость фигуры указывает длительность. Виолончелист выбирает границы высокого, среднего и низкого регистров и звуки внутри них. Тембр имеет свои знаки, например для щипка. В Kragraga Руты Виткаускайте (2016) восемь музыкантов переходят от отдельных линий к совместному прочтению рисунка. На страницу отведено от 20 до 35 секунд.',
        'In Morton Feldmans Projection I für Cello solo (1950) gibt die räumliche Ausdehnung einer Form die Dauer an. Der Cellist wählt die Grenzen der hohen, mittleren und tiefen Lage und die Töne darin. Eigene Zeichen betreffen die Klangfarbe, etwa das Zupfen. In Rūta Vitkauskaitės Kragraga (2016) gehen acht Spieler von einzelnen Linien zur gemeinsamen Deutung einer Zeichnung über. Pro Seite bleiben 20 bis 35 Sekunden.',
      ),
      t(
        'Our own drawing uses one dot per beat. Pick three ascending pitches and keep one per level throughout the bar. Low, middle, high, middle can give G4, A4, B4, A4 or E4, A4, D5, A4. Both rise twice and return to the second pitch. A last note different from the second would break our rule. Agree on timbre before you play.',
        'В нашем рисунке на долю приходится точка. Выберите три звука по возрастанию и закрепите за каждым уровнем одну высоту на такт. Низкий, средний, высокий и средний дадут [[соль]], [[ля]], [[си]], [[ля]] первой октавы или [[ми]], [[ля]] первой, [[ре]] второй, [[ля]] первой. Оба варианта дважды поднимаются и возвращаются ко второму звуку. Иное окончание нарушит наше правило. До игры договоритесь о тембре.',
        'In unserer Zeichnung steht ein Punkt pro Schlag. Wähle drei aufsteigende Töne und behalte im ganzen Takt einen Ton je Höhe bei. Tief, mittel, hoch, mittel ergibt etwa g′, a′, h′, a′ oder e′, a′, d″, a′. Beide Fassungen steigen zweimal und kehren zum zweiten Ton zurück. Ein anderer Schlusston würde unsere Regel verletzen. Vereinbart vor dem Spiel eine Klangfarbe.',
      ),
    ],
    guide: {
      question: t(
        'How can a fret number, a letter, a degree and a dot lead to the same sounding A4?',
        'Как номер лада, буква, ступень и точка могут привести к одной и той же [[ля]] первой октавы?',
        'Wie führen eine Bundnummer, ein Buchstabe, eine Stufe und ein Punkt zum selben klingenden a′?',
      ),
      example: [
        t(
          'Count to beat two of the shared phrase. Add five semitones to the open E4 of the guitar. On the lute start at G4 and stop fret two, written c on the French top line.',
          'Досчитайте до второй доли общей фразы. Прибавьте пять полутонов к открытой [[ми]] первой октавы на гитаре. На лютне от [[соль]] первой октавы возьмите второй лад, обозначенный c на верхней линии французской записи.',
          'Zähle bis zum zweiten Schlag der gemeinsamen Phrase. Gehe auf der Gitarre vom leeren e′ fünf Halbtöne aufwärts. Greife auf der Laute von g′ aus den zweiten Bund, geschrieben als c auf der obersten französischen Linie.',
        ),
        t(
          'On beat two of the organ row find a with one stroke above it. In jianpu read 2 in G major. Here the exercise fixes the first degree at G4.',
          'На второй доле органной строки найдите a с одной чертой сверху. В цзяньпу прочитайте 2 в [[соль]] мажоре. В этом опыте первая ступень — [[соль]] первой октавы.',
          'Finde auf Schlag zwei der Orgelreihe das a mit einem Strich darüber. Lies in Jianpu die 2 in G-Dur. Die Übung legt die erste Stufe auf g′ fest.',
        ),
        t(
          'For the dot in the middle use A4. Let the third dot rise to B4, then try D5. Keep the final dot at A4 in both readings.',
          'Для точки посередине возьмите [[ля]] первой октавы. На третьей поднимитесь к [[си]] первой, затем попробуйте [[ре]] второй. В обоих прочтениях закончите на [[ля]] первой октавы.',
          'Nimm für den mittleren Punkt a′. Steige beim dritten Punkt bis h′, dann versuche d″. Beende beide Lesarten auf a′.',
        ),
        t(
          'Set 1 = C and start at middle C. The same 2 now sounds D4. Say what changed in the heading, then tap the four unchanged beats.',
          'Поставьте 1 = C и начните с [[до]] первой октавы. Та же 2 теперь звучит как [[ре]] первой октавы. Назовите изменение в заголовке и отстучите четыре прежние доли.',
          'Wähle 1 = C und beginne beim mittleren c′. Dieselbe 2 klingt jetzt als d′. Nenne die Änderung der Kopfzeile und klopfe die vier unveränderten Schläge.',
        ),
      ],
      listen: t(
        'Compare beats two and four. In “Shared phrase” and “Wider contour” both are A4. In “Jianpu with 1 = C” they are D4. Trace all three shapes silently by hand.',
        'Сравните вторую и четвёртую доли. В примерах «Общая фраза» и «Широкий рисунок» обе дают [[ля]] первой октавы. В примере «Цзяньпу с 1 = C» они дают [[ре]] первой октавы. Покажите все три рисунка рукой без звука.',
        'Vergleiche Schlag zwei und vier. Bei „Gemeinsame Phrase“ und „Weitere Kontur“ hörst du jeweils a′. Bei „Jianpu mit 1 = C“ ist es d′. Zeichne alle drei Verläufe stumm mit der Hand nach.',
      ),
      mistake: t(
        'A bare 3 can mean the third fret or the third degree. Identify the system, the line and the tuning or key before naming a pitch.',
        'Цифра 3 может означать третий лад или третью ступень. Прежде чем назвать звук, определите систему, линию и настройку или тональность.',
        'Eine 3 kann den dritten Bund oder die dritte Stufe bezeichnen. Kläre zuerst System, Linie und Stimmung oder Tonart, bevor du den Ton benennst.',
      ),
      takeaways: [
        t(
          'Separate the action on a string from the pitch it produces.',
          'Различайте действие на струне и его высотный результат.',
          'Unterscheide den Griff auf der Saite vom klingenden Ton.',
        ),
        t(
          'Check the register marks and the time rule of this score.',
          'Сверяйте знаки регистра и правила времени с данной партитурой.',
          'Prüfe Lagenzeichen und Zeitregel der jeweiligen Partitur.',
        ),
        t(
          'Name a choice a player can make and a detail to clarify with the ensemble.',
          'Назовите одно решение исполнителя и одну деталь для обсуждения с ансамблем.',
          'Nenne eine freie Spielentscheidung und eine Frage an das Ensemble.',
        ),
      ],
    },
    sourceId: 'source-551',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 392, wave: 'sine' },
    instructions: t(
      'Read a bar in five systems, test your pitches, then draw and interpret a new version.',
      'Прочитайте такт пятью способами, проверьте высоты, затем создайте и исполните свой рисунок.',
      'Lies einen Takt auf fünf Arten, prüfe die Töne und zeichne und spiele eine eigene Fassung.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-tablature',
      label: t(
        'Read the signs and justify a performance',
        'Прочитайте знаки и обоснуйте исполнение',
        'Lies die Zeichen und begründe die Ausführung',
      ),
      sourceIds: [
        'source-551',
        'source-552',
        'source-553',
        'source-554',
        'source-555',
        'source-556',
        'source-557',
        'source-558',
        'source-559',
        'source-560',
        'source-561',
      ],
    },
  ],
  concepts,
};
export default content;
