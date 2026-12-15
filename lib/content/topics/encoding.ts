import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  version: 1,
  scopeId: 'notation-traditions',
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'encoding';
const common = { ...shared, topicId };
function term(
  order: number,
  id: string,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
  sourceId: string,
  furtherSourceIds: string[],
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
    relatedTopics: ['staff', 'durations', 'ensemble'],
  };
}
const concepts = [
  term(
    641,
    'concept-641',
    t('Music encoding', 'Кодирование музыки', 'Musikkodierung'),
    t(
      'Symbolic representation, digital score',
      'Символьное представление, цифровая партитура',
      'Symbolische Darstellung, digitale Partitur',
    ),
    t(
      'A set of conventions for recording musical information as data. A symbolic note can specify a letter, octave and duration. An audio sample alone does not tell a reader how to spell the pitch. The conventions depend on the notation being represented.',
      'Способ представить музыкальные сведения как данные по условленным правилам. Можно задать ступень, октаву и длительность ноты. По одному отсчёту аудиосигнала написание ноты узнать нельзя. Правила зависят от того, какую систему записи мы передаём.',
      'Vereinbarte Regeln zur Darstellung musikalischer Informationen als Daten. Eine symbolische Note kann Stammton, Oktave und Dauer angeben. Ein einzelner Audiowert verrät die Schreibweise nicht. Die Regeln hängen von der jeweiligen Notation ab.',
    ),
    'source-580',
    ['source-583', 'source-572'],
  ),
  term(
    642,
    'concept-642',
    t('MusicXML', 'Формат MusicXML', 'MusicXML'),
    t(
      'Sheet music interchange, score-partwise',
      'Обмен нотными данными, score-partwise',
      'Notenaustausch, score-partwise',
    ),
    t(
      'An XML format for exchanging and archiving digital sheet music. In the partwise form of version 4.0, look inside a part for its measures. The part list identifies the parts. Our reader expects a single part with the identifier P1.',
      'Формат XML для обмена нотами и их хранения. В варианте score-partwise версии 4.0 такты вложены в партию. Перечень партий задаёт их идентификаторы. В учебной записи одна партия с идентификатором P1.',
      'XML-Format für Austausch und Archivierung digitaler Noten. In der Partwise-Form der Version 4.0 liegen die Takte innerhalb der Stimme. Das Stimmenverzeichnis führt ihre Kennungen auf. Hier gibt es eine Stimme mit der Kennung P1.',
    ),
    'source-580',
    ['source-571', 'source-572'],
  ),
  term(
    643,
    'concept-643',
    t('MEI', 'Формат MEI', 'MEI'),
    t(
      'Music Encoding Initiative, meiHead',
      'Music Encoding Initiative, заголовок meiHead',
      'Music Encoding Initiative, MEI-Kopf',
    ),
    t(
      'The Music Encoding Initiative provides guidelines for representing music in XML. A document rooted in mei has a header and music. In our common notation example, staff identifies the staff and layer contains the sequence of notes. MEI can cover other notations as well.',
      'Music Encoding Initiative разрабатывает правила представления музыки в XML. Документ с корнем mei содержит заголовок и музыку. В нашем образце пятилинейной записи staff задаёт стан, а layer содержит ноты голоса. MEI охватывает и другие системы записи.',
      'Die Music Encoding Initiative entwickelt Richtlinien zur Darstellung von Musik in XML. Ein Dokument mit der Wurzel mei enthält Kopf und Musik. Im Beispiel heutiger Notenschrift bezeichnet staff das System, layer enthält die Noten der Stimme. MEI erfasst auch andere Notationen.',
    ),
    'source-581',
    ['source-582', 'source-583', 'source-587'],
  ),
  term(
    644,
    'concept-644',
    t(
      'Divisions per quarter',
      'Единицы длительности на четверть',
      'Einheiten je Viertel',
    ),
    t(
      'MusicXML divisions, duration units',
      'Деления четверти, divisions',
      'MusicXML divisions, Zeiteinheiten',
    ),
    t(
      'In MusicXML, divisions sets the scale for duration. At eight units per quarter, six units span three quarters of a beat in 2/4. The graphic value here is an eighth with one dot. A different scale changes the numbers needed for the same music.',
      'В MusicXML поле divisions задаёт масштаб для duration. Если на четверть приходится восемь единиц, шесть занимают три четверти доли в 2/4. Здесь это восьмая с точкой. В другом масштабе той же музыке соответствуют другие числа.',
      'In MusicXML legt divisions den Maßstab für duration fest. Bei acht Einheiten je Viertel ergeben sechs Einheiten im 2/4-Takt drei Viertel eines Schlags. Hier ist das eine punktierte Achtel. Ein anderer Maßstab verlangt für dieselbe Musik andere Zahlen.',
    ),
    'source-574',
    ['source-576', 'source-577', 'source-579'],
  ),
  term(
    645,
    'concept-645',
    t('Round-trip check', 'Проверка обратного преобразования', 'Rückvergleich'),
    t(
      'Re-import, round trip',
      'Повторный импорт, круговая проверка',
      'Erneuter Import, Roundtrip',
    ),
    t(
      'Write the data, read them back and compare the selected properties in order. This lab checks spelling and duration for one line. An exact match does not establish that a full score would retain its layout, editorial notes or other voices.',
      'Данные записывают, читают заново и сравнивают по выбранным признакам с учётом порядка. Здесь проверяются написание и длительности в одном голосе. Совпадение не доказывает, что в полной партитуре сохранятся вёрстка, редакторские пояснения или другие голоса.',
      'Schreibe die Daten, lies sie erneut und vergleiche die gewählten Merkmale in der ursprünglichen Reihenfolge. Hier geht es um Schreibweise und Dauer einer Stimme. Ein Treffer belegt keine Erhaltung von Layout, Anmerkungen oder weiteren Stimmen einer ganzen Partitur.',
    ),
    'source-580',
    ['source-572', 'source-584', 'source-589'],
  ),
  term(
    646,
    'concept-646',
    t('Music engraving', 'Нотная гравировка', 'Notenstich'),
    t(
      'Music typesetting, score layout',
      'Нотный набор, вёрстка нот',
      'Notensatz, Notenbild',
    ),
    t(
      'The craft of placing music symbols for reading. The term comes from cutting or stamping plates for printing. Even on a screen, check that the accidental belongs unmistakably to one head and that a dot clears a staff line.',
      'Искусство располагать нотные знаки так, чтобы их было удобно читать. Название напоминает о вырезании и выштамповке знаков на печатных пластинах. На экране тоже проверьте, к какой головке относится знак и не попала ли точка на линейку.',
      'Gestaltung eines gut lesbaren Notenbildes. Die Bezeichnung geht auf das Stechen oder Einschlagen von Zeichen in Druckplatten zurück. Prüfe auch am Bildschirm die eindeutige Zuordnung der Vorzeichen und den Abstand der Punkte zu den Linien.',
    ),
    'source-588',
    ['source-018', 'source-024'],
  ),
  term(
    647,
    'concept-647',
    t(
      'Optical spacing',
      'Оптическая расстановка нот',
      'Optischer Notenabstand',
    ),
    t(
      'Horizontal spacing, optical correction',
      'Горизонтальные интервалы, оптическая коррекция',
      'Horizontale Abstände, optischer Ausgleich',
    ),
    t(
      'Adjusting horizontal positions for how the reader sees the rhythm. Stem directions and neighbouring signs can make equal gaps look unequal. Compare the same notes at uniform spacing and with extra room for longer values and signs.',
      'Уточнение горизонтальных расстояний для ясного восприятия ритма. Из-за направления штилей и соседних знаков равные промежутки могут казаться разными. Сравните равную расстановку с вариантом, где для долгих нот и знаков оставлено больше места.',
      'Anpassung der horizontalen Positionen für einen gut lesbaren Rhythmus. Halsrichtungen und benachbarte Zeichen können gleiche Abstände ungleich erscheinen lassen. Vergleiche gleichmäßige Abstände mit zusätzlichem Platz für längere Werte und Zeichen.',
    ),
    'source-588',
    ['source-018', 'source-024'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'N06',
    prerequisites: ['staff', 'listening-context'],
    roadmapIds: ['141', '142'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-encoding'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['ensemble', 'durations'],
    title: t(
      'From a score to data and back',
      'От нот к данным и обратно',
      'Vom Notenbild zu Daten und zurück',
    ),
    category: t(
      'MusicXML, MEI and engraving',
      'MusicXML, MEI и нотный набор',
      'MusicXML, MEI und Notensatz',
    ),
    summary: t(
      'Read one line from a score, preserve its spelling and rhythm through an exchange and make the result easier to read.',
      'Прочитайте одну партию, сохраните написание и ритм при обмене данными и сделайте запись удобнее для чтения.',
      'Lies eine Stimme, erhalte Schreibweise und Rhythmus beim Austausch und verbessere die Lesbarkeit.',
    ),
    formula: t(
      '2/4 · 2 × 8 units = 6 + 2 + 8',
      '2/4 · 2 × 8 единиц = 6 + 2 + 8',
      '2/4 · 2 × 8 Einheiten = 6 + 2 + 8',
    ),
    paragraphs: [
      t(
        'Take one bar from an imaginary ensemble part. Can another player recover the same notes? Separate three checks. What is written? When does each note start? Is the spacing readable? In this lesson the notation is a single modern five-line staff with a treble clef and no key accidentals.',
        'Возьмём один такт из воображаемой партии ансамбля. Сможет ли другой исполнитель восстановить те же ноты? Проверьте по отдельности, что написано, когда начинается каждый звук и удобно ли читать ноты. Здесь один современный пятилинейный стан, скрипичный ключ и нет знаков при ключе.',
        'Nimm einen Takt aus einer gedachten Ensemblestimme. Kann jemand anderes dieselben Noten wiederherstellen? Prüfe getrennt, was geschrieben steht, wann jeder Ton beginnt und wie gut man die Noten lesen kann. Hier nutzen wir ein modernes System mit fünf Linien, Violinschlüssel und ohne Generalvorzeichen.',
      ),
      t(
        'XML organises information in nested elements. A start tag such as <note> opens an element, </note> closes it. A short empty element ends in />. An attribute is a named value inside a tag. Follow one note through the examples. Keep the surrounding structure intact.',
        'В XML элементы вложены друг в друга. Тег <note> открывает элемент, </note> его закрывает. Краткая запись пустого элемента завершается символами />. Атрибут задаёт именованное значение внутри тега. Проследите в примерах за одной нотой. Оставьте окружающую структуру без изменений.',
        'XML ordnet Daten in verschachtelten Elementen. <note> öffnet ein Element, </note> schließt es. Die Kurzform eines leeren Elements endet auf />. Ein Attribut ist ein benannter Wert im Tag. Verfolge in den Beispielen eine Note. Lass den Rahmen unverändert.',
      ),
      t(
        'MusicXML 4.0 supports exchanging scores. In score-partwise, follow part → measure → note. In pitch, step names the letter, octave 4 starts at middle C, and alter raises or lowers it in semitones. An accidental names the visible sign. In this profile a change is shown once in that octave until the bar ends or the pitch is altered again.',
        'MusicXML 4.0 служит для обмена партитурами. В score-partwise идите от партии part через такт measure к ноте note. Внутри pitch поле step задаёт ступень, код октавы 4 начинается с [[до]] первой октавы, alter задаёт изменение в полутонах. Поле accidental указывает видимый знак. Здесь знак действует в той же октаве до конца такта или до следующего изменения этой ступени.',
        'MusicXML 4.0 dient dem Austausch von Partituren. Folge in score-partwise dem Weg part → measure → note. In pitch gibt step den Stammton an. Oktave 4 beginnt mit c′. alter ändert die Höhe in Halbtonschritten. accidental bezeichnet das sichtbare Zeichen. Hier gilt es in derselben Oktave bis zum Taktende oder zur nächsten Änderung dieses Stammtons.',
      ),
      t(
        'At divisions = 8, duration counts units of one eighth of a quarter. The graphic type gives the base note, then each dot element adds half the previous contribution. A double-dotted quarter uses 8 + 4 + 2 = 14. MusicXML distinguishes intended and written duration. For these straight rhythms we require them to agree.',
        'При divisions = 8 поле duration считает единицы величиной в одну восьмую четверти. Поле type задаёт основную длительность, каждый элемент dot добавляет половину предыдущего слагаемого. У четверти с двумя точками 8 + 4 + 2 = 14. MusicXML различает предполагаемую и записанную длительности. В этих примерах требуем их совпадения.',
        'Bei divisions = 8 zählt duration in Achteln einer Viertelnote. type gibt den notierten Grundwert an. Jedes Element dot ergänzt die Hälfte des vorigen Beitrags. Eine doppelt punktierte Viertel hat 8 + 4 + 2 = 14 Einheiten. MusicXML unterscheidet beabsichtigte und notierte Dauer. Hier verlangen wir Übereinstimmung.',
      ),

      t(
        'In MEI 5.1, the header describes the file. In music, follow the score to measure → staff → layer. A note uses pname for the letter, oct for octave, dur for the base value (2, 4, 8, 16) and dots for the dot count. accid gives a visible sharp (s), flat (f) or natural (n). Here a repeated altered pitch without another sign carries accid.ges for performance.',
        'В MEI 5.1 заголовок описывает файл. Внутри music найдите партитуру и пройдите путь от такта measure через стан staff к голосу layer. У ноты pname задаёт ступень, oct октаву, dur основную длительность (2, 4, 8, 16), dots число точек. Поле accid задаёт видимый диез (s), бемоль (f) или бекар (n). Для повторной изменённой ноты без нового знака здесь указываем высоту для исполнения через accid.ges.',
        'In MEI 5.1 beschreibt der Kopf die Datei. Folge in music der Partitur bis zu measure → staff → layer. Die Note trägt pname für den Stammton, oct für die Oktave, dur für den Grundwert (2, 4, 8, 16) und dots für die Punktzahl. accid bezeichnet das sichtbare Kreuz (s), Be (f) oder Auflösungszeichen (n). Eine wiederholte Alteration ohne neues Zeichen erhält hier accid.ges für die Ausführung.',
      ),
      t(
        'For a round trip, read the exported data back. Compare the letter, alteration and value of each note. In example D the two spellings share one piano key in our twelve-tone equal temperament. Replacing either spelling with the other changes the staff position even when playback sounds the same.',
        'Для обратной проверки прочитайте записанные данные заново. По порядку сравните ступени, альтерацию и длительности. В примере Г у [[до-диез]] и [[ре-бемоль]] одна клавиша в нашей двенадцатиступенной равномерной темперации. Замена одного написания другим сдвинет головку даже при одинаковом звучании.',
        'Lies die ausgegebenen Daten für den Rückvergleich erneut ein. Vergleiche bei jeder Note Stammton, Alteration und Wert. Im Beispiel D teilen sich cis′ und des′ bei unserer gleichstufigen Stimmung mit zwölf Tönen eine Taste. Die Umdeutung ändert die Position des Kopfes bei gleichem Klang.',
      ),
      t(
        'The term engraving recalls the plates once used to print music. In our preview, switch from equal head spacing to spacing that allows room for duration, dots and signs. Check the stem direction, the sign to the left and the dot just above a line. Each short note has its own flag or flags for inspection. This is a reading aid for one bar. In an edition also check beams, line breaks and the other parts.',
        'Слово «гравировка» напоминает о пластинах для печатания нот. Переключите равную расстановку головок на вариант с учётом длительностей, точек и знаков. Проверьте наклон штрихов знака слева, направление штиля и точку чуть выше линейки. У коротких нот видны отдельные флажки для разбора одного такта. В издании нужно также сверить группировку под рёбрами, переносы строк и другие партии.',
        'Der Begriff Notenstich erinnert an Druckplatten. Wechsle von gleichmäßigen Kopfabständen zu Abständen mit Platz für Dauer, Punkte und Zeichen. Prüfe Halsrichtung, Zeichen links und Punkte knapp über einer Linie. Die kurzen Noten haben zur Kontrolle eigene Fähnchen. In einer Ausgabe sind zusätzlich Balkengruppen, Zeilenumbrüche und weitere Stimmen zu prüfen.',
      ),
      t(
        'Keep the original. This reader deliberately accepts only its one-bar template. A refusal may reflect that limit. It does not settle whether a different application can read the file. To transfer the skill, write a new bar of your own, predict its unit sum, export and reopen both copies.',
        'Сохраните оригинал. Учебный редактор читает только свой однотактовый шаблон. Отказ может означать выход за его границы. Из него нельзя заключить, откроет ли файл другая программа. Затем составьте свой такт, предскажите сумму единиц, сохраните и заново откройте обе копии.',
        'Bewahre das Original auf. Dieser Leser akzeptiert nur seine Vorlage für einen Takt. Eine Ablehnung kann an dieser Grenze liegen. Sie entscheidet nicht, ob eine andere Anwendung die Datei lesen kann. Schreibe einen eigenen Takt, berechne vorab seine Summe und öffne beide exportierten Kopien erneut.',
      ),
    ],
    guide: {
      question: t(
        'How can one note keep its sound but lose its spelling?',
        'Как нота может сохранить звучание и потерять написание?',
        'Wie kann eine Note ihren Klang behalten und ihre Schreibweise verlieren?',
      ),
      example: [
        t(
          'Clap the first beat of A as a dotted eighth and a sixteenth, then hold the second beat.',
          'Прохлопайте первую долю примера А как восьмую с точкой и шестнадцатую, вторую долю выдержите целиком.',
          'Klatsche auf den ersten Schlag von A eine punktierte Achtel und eine Sechzehntel. Halte den zweiten Schlag aus.',
        ),
        t(
          'Find duration 6, type eighth and one dot. Check the total 6 + 2 + 8.',
          'Найдите duration 6, type eighth и один dot. Сверьте сумму 6 + 2 + 8.',
          'Finde duration 6, type eighth und ein dot. Prüfe die Summe 6 + 2 + 8.',
        ),
        t(
          'Replace the draft with MEI. Find dur="8" and dots="1". Check the final natural in both the text and the score.',
          'Замените черновик на MEI. Найдите значение 8 у атрибута dur и 1 у dots. Проверьте последний бекар в тексте и нотах.',
          'Ersetze den Entwurf durch MEI. Suche den Wert 8 bei dur und 1 bei dots. Prüfe das letzte Auflösungszeichen im Text und im Notenbild.',
        ),
        t(
          'Repair a broken example and switch the spacing. Read the exported file back and compare the note table.',
          'Исправьте пример с ошибкой и измените расстановку. Откройте сохранённый файл и сравните таблицу нот.',
          'Repariere ein fehlerhaftes Beispiel und ändere die Abstände. Öffne die exportierte Datei und vergleiche die Notentabelle.',
        ),
      ],
      listen: t(
        'In D compare the two attacks or read their two names and staff positions. Both values last a quarter.',
        'В примере Г сравните две атаки на слух или прочитайте два названия и проверьте позиции на стане. Обе ноты длятся по четверти.',
        'Vergleiche in D beide Einsätze oder lies die beiden Tonnamen und ihre Positionen. Beide Werte dauern eine Viertel.',
      ),
      mistake: t(
        'MEI dur="8" means an eighth. MusicXML duration 8 at divisions 8 means a quarter.',
        'В MEI значение 8 у dur означает восьмую. В MusicXML значение 8 у duration при divisions 8 означает четверть.',
        'In MEI bezeichnet der Wert 8 bei dur eine Achtel. In MusicXML ist duration 8 bei divisions 8 eine Viertel.',
      ),
      takeaways: [
        t(
          'Check spelling separately from sound.',
          'Сверяйте написание отдельно от звучания.',
          'Prüfe die Schreibweise getrennt vom Klang.',
        ),
        t(
          'Check the dots and the bar total.',
          'Проверьте точки и сумму такта.',
          'Prüfe Punkte und Taktsumme.',
        ),
        t(
          'Inspect the engraving after re-import.',
          'После повторного импорта проверьте набор.',
          'Kontrolliere nach dem Einlesen den Notensatz.',
        ),
      ],
    },
    sourceId: 'source-571',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Trace one note through MusicXML and MEI. Repair a broken bar, switch spacing and re-import your copy.',
      'Проследите за нотой в MusicXML и MEI. Исправьте такт с ошибкой, смените расстановку и заново откройте свою копию.',
      'Verfolge eine Note in MusicXML und MEI. Repariere einen Takt, ändere die Abstände und lies deine Kopie erneut ein.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-encoding',
      label: t(
        'Check the score after exchange',
        'Сверьте ноты после обмена',
        'Prüfe die Noten nach dem Austausch',
      ),
      sourceIds: [
        'source-002',
        'source-018',
        'source-024',
        'source-062',
        'source-571',
        'source-572',
        'source-573',
        'source-574',
        'source-575',
        'source-576',
        'source-577',
        'source-578',
        'source-579',
        'source-580',
        'source-581',
        'source-582',
        'source-583',
        'source-584',
        'source-585',
        'source-586',
        'source-587',
        'source-588',
        'source-589',
      ],
    },
  ],
  concepts,
};
export default content;
