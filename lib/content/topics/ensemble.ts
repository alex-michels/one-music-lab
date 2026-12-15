import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'ensemble';
const shared = {
  version: 1,
  scopeId: 'western-notation',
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
    relatedTopics: ['clefs', 'intervals', 'chords'],
  };
}
const concepts = [
  term(
    581,
    'concept-581',
    t('Written pitch', 'Написанная высота', 'Notierte Tonhöhe'),
    t('notated pitch', 'записанная нота', 'geschriebener Ton'),
    t(
      'The pitch named by a note on a staff with its clef and accidentals. On a transposing instrument this can differ from the sound. Always read the instrument label as well.',
      'Высота, которую обозначает нота с учётом ключа и знаков альтерации. У транспонирующего инструмента она может отличаться от звучания. Читайте и подпись инструмента.',
      'Tonhöhe nach Notenbild, Schlüssel und Vorzeichen. Bei transponierenden Instrumenten kann der Klang davon abweichen. Lies auch den Instrumentennamen.',
    ),
    'source-511',
  ),
  term(
    582,
    'concept-582',
    t('Concert pitch in a score', 'Звучащая высота', 'Klingende Tonhöhe'),
    t('sounding note', 'реальное звучание', 'Klangnotation'),
    t(
      'The pitch a listener hears, expressed here as the matching piano note. In this context the term distinguishes the sounding pitch from the written one. Reference tuning is a separate choice.',
      'Высота, которую слышит слушатель. Здесь её называют по соответствующей ноте фортепиано и сопоставляют с написанной высотой. Настройку опорной частоты выбирают отдельно.',
      'Die gehörte Tonhöhe, hier als entsprechende Klaviertaste angegeben. In der Partitur wird sie der notierten Höhe gegenübergestellt. Die Wahl des Kammertons ist eine eigene Frage.',
    ),
    'source-511',
  ),
  term(
    583,
    'concept-583',
    t(
      'Transposing instrument',
      'Транспонирующий инструмент',
      'Transponierendes Instrument',
    ),
    t(
      'instrument transposition',
      'строй инструмента',
      'Instrumententransposition',
    ),
    t(
      'An instrument whose standard part uses a consistent interval between notation and sound. This lets members of a family share written patterns. Check the instrument variant and octave convention.',
      'Инструмент, в партии которого написанная и звучащая высота обычно разделены постоянным интервалом. Так у родственных инструментов можно сохранить знакомую запись. Сверяйте разновидность инструмента и октаву.',
      'Instrument mit festem Abstand zwischen Notation und Klang in der üblichen Stimme. Verwandte Instrumente können so vertraute Notenbilder teilen. Prüfe Variante und Oktavregel.',
    ),
    'source-511',
  ),
  term(
    584,
    'concept-584',
    t('B♭ clarinet', 'Кларнет строя [[си-бемоль]]', 'Klarinette in B'),
    t('clarinet in B-flat', 'кларнет in B', 'B-Klarinette'),
    t(
      'For the ordinary soprano clarinet in B♭ a written C4 sounds B♭3, a major second below. Write a major second higher than the desired sound. The bass clarinet can add an octave shift.',
      'На обычном сопрановом кларнете строя [[си-бемоль]] написанное [[до]] первой октавы звучит как [[си-бемоль]] малой, большой секундой ниже. Записывайте на большую секунду выше желаемого звука. У бас-кларнета возможна дополнительная октава.',
      'Bei der üblichen Sopranklarinette in B klingt ein notiertes c′ als b, eine große Sekunde tiefer. Schreibe eine große Sekunde über dem gewünschten Ton. Bei der Bassklarinette kann eine weitere Oktave hinzukommen.',
    ),
    'source-511',
    ['source-514'],
  ),
  term(
    585,
    'concept-585',
    t('Horn in F', 'Валторна строя [[фа]]', 'Horn in F'),
    t('F horn', 'валторна in F', 'F-Horn'),
    t(
      'In modern notation a written C5 sounds F4, a perfect fifth below. Some older bass-clef parts instead sound a fourth above. Our written examples use treble clef and the modern convention.',
      'По современному правилу написанное [[до]] второй октавы звучит как [[фа]] первой, чистой квинтой ниже. В некоторых старых партиях в басовом ключе звучание на кварту выше записи. Здесь в скрипичном ключе действует современное правило.',
      'In heutiger Notation klingt ein geschriebenes c″ als f′, eine reine Quinte tiefer. Manche älteren Bassschlüsselstimmen klingen eine Quarte höher. Unsere Beispiele im Violinschlüssel folgen der modernen Regel.',
    ),
    'source-516',
    ['source-511'],
  ),
  term(
    586,
    'concept-586',
    t(
      'Non-transposing part',
      'Нетранспонирующая партия',
      'Nicht transponierende Stimme',
    ),
    t('concert-pitch instrument', 'запись по звучанию', 'klingend notiert'),
    t(
      'Written and sounding pitches agree in the octave used. Examples here are the modern concert flute in treble clef and the cello in bass clef. A clef change alone does not impose a transposition.',
      'Написанная нота совпадает со звучащей и по октаве. Здесь так записаны современная флейта в скрипичном ключе и виолончель в басовом. Одна перемена ключа сама по себе транспозиции не требует.',
      'Notierte und klingende Höhe stimmen einschließlich der Oktave überein. Hier gilt das für Querflöte im Violin- und Cello im Bassschlüssel. Ein Schlüsselwechsel allein verlangt keine Transposition.',
    ),
    'source-515',
    ['source-517'],
  ),
  term(
    587,
    'concept-587',
    t(
      'Instrumental range',
      'Диапазон инструмента',
      'Tonumfang eines Instruments',
    ),
    t('playing limits', 'нижняя и верхняя границы', 'Tonbereich'),
    t(
      'The span from a low to a high note under stated conditions. Check whether a table gives sounding or written limits. Its extremes can vary with instrument, player and technique.',
      'Промежуток от нижней до верхней ноты при оговорённых условиях. Сначала уточните, даны звучащие границы или написанные. Крайние ноты зависят от инструмента, исполнителя и техники.',
      'Bereich vom tiefsten bis zum höchsten Ton unter bestimmten Bedingungen. Prüfe, ob die Tabelle klingende oder notierte Grenzen nennt. Die Grenzen hängen auch von Bauart, Können und Spieltechnik ab.',
    ),
    'source-511',
    ['source-514', 'source-515', 'source-517'],
  ),
  term(
    588,
    'concept-588',
    t('Instrumental register', 'Регистр инструмента', 'Instrumentenregister'),
    t(
      'low, middle and high register',
      'низкий, средний и высокий регистр',
      'tiefe, mittlere und hohe Lage',
    ),
    t(
      'A region within a range. A phrase may lie high for one instrument and in a middle register for another. Use instrument-specific information before judging ease of playing.',
      'Часть диапазона. Одна и та же линия может лежать высоко у одного инструмента и в среднем регистре у другого. Прежде чем судить об удобстве, учтите особенности инструмента.',
      'Teil des Tonumfangs. Dieselbe Linie kann für ein Instrument hoch und für ein anderes in der Mittellage liegen. Beurteile die Spielbarkeit mit Blick auf das jeweilige Instrument.',
    ),
    'source-511',
    ['source-516'],
  ),
  term(
    589,
    'concept-589',
    t('Full score', 'Партитура', 'Partitur'),
    t('orchestral score', 'полная партитура', 'Orchesterpartitur'),
    t(
      'A view of the ensemble with parts placed one above another. Read across to follow a line and vertically to find simultaneous events. Check whether transpositions are shown.',
      'Запись ансамбля, где партии расположены одна над другой. По горизонтали прослеживайте линию, по вертикали — одновременные события. Уточните, показаны ли партии с транспозицией.',
      'Darstellung des Ensembles mit übereinanderstehenden Stimmen. Lies waagerecht den Verlauf und senkrecht die Gleichzeitigkeit. Prüfe, wie Transpositionen dargestellt sind.',
    ),
    'source-513',
    ['source-512', 'source-511'],
  ),
  term(
    590,
    'concept-590',
    t('Score order', 'Порядок инструментов в партитуре', 'Partituranordnung'),
    t('order of staves', 'расположение станов', 'Instrumentenfolge'),
    t(
      'The order of parts from top to bottom. In the orchestral convention used here, woodwinds precede brass, then percussion and harp if present, with strings below. Follow the actual labels in an unfamiliar score.',
      'Расположение партий сверху вниз. В принятом здесь оркестровом порядке за деревянными духовыми идут медные, при наличии — ударные и арфа, ниже — струнные. В незнакомой партитуре сверяйтесь с подписями.',
      'Reihenfolge der Stimmen von oben nach unten. Hier folgen auf Holzbläser die Blechbläser, gegebenenfalls Schlagwerk und Harfe, unten die Streicher. Prüfe in unbekannten Partituren die Bezeichnungen.',
    ),
    'source-512',
  ),
  term(
    591,
    'concept-591',
    t('Individual part', 'Оркестровая партия', 'Einzelstimme'),
    t('player’s part', 'отдельная партия', 'Instrumentalstimme'),
    t(
      'Music for one instrument or voice, extracted for the player. A clarinettist normally expects the notation for that instrument even when the conductor reads a concert score.',
      'Отдельная запись для одного инструмента или голоса. Кларнетист обычно получает запись для своего строя, даже если у дирижёра партитура в [[до]].',
      'Noten für ein einzelnes Instrument oder eine Stimme. Für die Klarinette wird üblicherweise die passende transponierte Stimme benötigt, auch bei einer klingenden Dirigierpartitur.',
    ),
    'source-513',
    ['source-511', 'source-516'],
  ),
  term(
    592,
    'concept-592',
    t('Concert score', 'Партитура в [[до]]', 'Klingende Partitur'),
    t('score in C', 'партитура по звучанию', 'Partitur in C'),
    t(
      'In this display every note gives its sounding pitch, including the octave. A score in C can show music in any key. Changing this display keeps the music at the same sounding pitch.',
      'В нашем виде записи все ноты показывают звучащие высоты с учётом октавы. В партитуре в [[до]] возможна любая тональность. Переключение вида сохраняет звучащие высоты.',
      'In dieser Ansicht erscheinen alle Töne in klingender Höhe samt Oktave. Eine Partitur in C kann Stücke in jeder Tonart enthalten. Beim Ansichtswechsel bleibt die klingende Höhe erhalten.',
    ),
    'source-516',
    ['source-511'],
  ),
  term(
    593,
    'concept-593',
    t('Piano reduction', 'Клавирное переложение', 'Klavierauszug'),
    t('keyboard score', 'клавир, редукция партитуры', 'Klavierfassung'),
    t(
      'An arrangement of ensemble music for keyboard. A reduction can redistribute inner voices between the hands. Even with every note preserved, the original instrumental colours change.',
      'Переложение ансамблевой музыки для клавишного инструмента. Средние голоса можно перераспределять между руками. Даже при сохранении всех нот исходные тембры меняются.',
      'Bearbeitung von Ensemblemusik für ein Tasteninstrument. Mittelstimmen können zwischen den Händen verteilt werden. Auch wenn alle Töne erhalten bleiben, ändern sich die Klangfarben.',
    ),
    'source-513',
    ['source-519'],
  ),
  term(
    594,
    'concept-594',
    t(
      'Keyboard transposition',
      'Транспозиция за клавиатурой',
      'Transponieren am Klavier',
    ),
    t('moving a melody', 'перенос мелодии', 'Melodie versetzen'),
    t(
      'Moving each note by the same directed interval while keeping rhythm. In our examples a major second moves one letter step and two semitones. Preserve the octave relationships when crossing C.',
      'Перенос каждой ноты на один и тот же направленный интервал с сохранением ритма. На большую секунду идём на одну ступень и два полутона. При переходе через [[до]] учитывайте смену октавы.',
      'Versetzen aller Töne um dasselbe gerichtete Intervall bei gleichem Rhythmus. Eine große Sekunde führt eine Stufe und zwei Halbtöne weiter. Beachte beim Überschreiten von C den Oktavwechsel.',
    ),
    'source-521',
    ['source-518', 'source-511'],
  ),
  term(
    595,
    'concept-595',
    t('Sight-reading a part', 'Чтение партии с листа', 'Vom-Blatt-Spiel'),
    t('first reading, prima vista', 'первое чтение', 'Blattspiel, Prima vista'),
    t(
      'Playing unfamiliar notation after a brief preview. Check instrument, clef, meter and signs, choose a steady pulse, then review errors after one pass. A repeated excerpt becomes practice.',
      'Исполнение незнакомой записи после краткого просмотра. Проверьте инструмент, ключ, размер и знаки, выберите ровный пульс. После первого прохода разберите ошибки. Повтор знакомого отрывка уже служит тренировкой.',
      'Unbekannte Noten nach kurzem Überblick spielen. Prüfe Instrument, Schlüssel, Takt und Vorzeichen. Wähle einen gleichmäßigen Puls und besprich Fehler nach einem Durchlauf. Die Wiederholung ist Übung.',
    ),
    'source-518',
    ['source-520', 'source-511'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'N03',
    prerequisites: ['beat-division', 'chords'],
    roadmapIds: ['128', '129', '130', '131', '132'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-ensemble'],
    conceptIds: concepts.map((c) => c.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['chords', 'clefs'],
    title: t(
      'Read an ensemble at the keyboard',
      'Читаем партитуру за клавиатурой',
      'Partiturlesen am Klavier',
    ),
    category: t(
      'Instrumental transposition',
      'Транспозиция инструментов',
      'Instrumententransposition',
    ),
    summary: t(
      'Read a transposing part, write it back and combine four lines into a keyboard score. Distinguish a change of notation from a change of sounding key.',
      'Прочитайте транспонирующую партию, запишите её по звучанию и соберите четыре линии в клавир. Различайте смену записи и смену звучащей тональности.',
      'Lies eine transponierende Stimme, schreibe sie klingend auf und fasse vier Linien für Klavier zusammen. Unterscheide einen Wechsel der Notation von einem Wechsel der klingenden Tonart.',
    ),
    formula: t(
      'B♭ clarinet · written − 2 semitones = sounding',
      'Кларнет строя [[си-бемоль]] · запись − 2 полутона = звучание',
      'Klarinette in B · notiert − 2 Halbtöne = klingend',
    ),
    paragraphs: [
      t(
        'Start with the names at the left of a score. A common orchestral order places woodwinds first, then brass, percussion and harp where present, and strings below. In our quartet the staves from the top are flute, clarinet, horn and cello. Read across one staff for the part. Read down the same beat to see the ensemble. The top staff need not carry the tune.',
        'Начните с названий у станов. В распространённом оркестровом порядке сначала идут деревянные духовые, затем медные, при наличии — ударные и арфа, ниже — струнные. У нашего квартета сверху вниз стоят флейта, кларнет, валторна, виолончель. Для чтения партии идите вдоль стана. Для чтения ансамбля пройдите по одной доле сверху вниз. Мелодия может оказаться и на другом стане.',
        'Beginne mit den Instrumentennamen. In einer üblichen Orchesteranordnung folgen auf Holzbläser die Blechbläser, gegebenenfalls Schlagwerk und Harfe, unten die Streicher. Hier stehen von oben nach unten Flöte, Klarinette, Horn und Cello. Lies für eine Stimme quer und für das Zusammenspiel einen Schlag von oben nach unten. Die Melodie kann auch weiter unten liegen.',
      ),
      t(
        'First check the view. In our concert score the notes already have their sounding pitches. In the written parts they show what each player reads. Concert flute in treble clef and cello in bass clef keep the same notes. On B♭ clarinet a written C4 sounds B♭3. On the modern F horn a written C4 sounds F3. The instrument name indicates what you hear for written C. The octave depends on the instrument.',
        'Сначала проверьте вид записи. В нашей партитуре в [[до]] звучащие высоты показаны сразу. В партиях записано то, что читает исполнитель. У флейты в скрипичном ключе и виолончели в басовом ноты останутся прежними. Написанное [[до]] первой октавы у кларнета строя [[си-бемоль]] звучит как [[си-бемоль]] малой октавы. У современной валторны строя [[фа]] оно звучит как [[фа]] малой. Строй подсказывает, что прозвучит при записанном [[до]]. Октаву уточняйте по инструменту.',
        'Prüfe zuerst die Ansicht. Die klingende Partitur zeigt hier direkt die Tonhöhen des Zusammenklangs. Die Einzelstimmen zeigen die Noten für die Spielenden. Querflöte im Violin- und Cello im Bassschlüssel behalten dieselben Töne. Bei der Klarinette in B klingt ein geschriebenes c′ als b. Beim modernen Horn in F klingt es als f. Der Instrumentenzusatz verrät den Ton für ein notiertes C. Die Oktavlage hängt vom Instrument ab.',
      ),
      t(
        'To read the B♭ clarinet on the piano go down a major second. Move one letter and two semitones. A written C♯5 sounds B4. To prepare a part for the player go up instead. Concert B4 becomes C♯5. D♭5 uses the same piano key but spells a third from B. For the F horn use a perfect fifth, four letter steps and seven semitones. Some older bass-clef horn parts sound a fourth higher. Check the edition.',
        'Чтобы сыграть партию такого кларнета на фортепиано, идите вниз на большую секунду. Это одна ступень и два полутона. Написанное [[до-диез]] второй октавы звучит как [[си]] первой. Для записи партии идите вверх. Из звучащего [[си]] первой октавы получится [[до-диез]] второй. Та же клавиша под именем [[ре-бемоль]] образовала бы с [[си]] терцию по записи. Для валторны нужна чистая квинта, четыре ступени и семь полутонов. Некоторые старые партии в басовом ключе звучат квартой выше. Сверяйтесь с изданием.',
        'Spiele die B-Klarinette am Klavier eine große Sekunde tiefer, eine Stufe und zwei Halbtöne. Ein notiertes cis″ klingt als h′. Für die Stimme gehe umgekehrt aufwärts. Aus klingendem h′ wird cis″. Des″ liegt auf derselben Taste, wäre aber von h′ aus eine Terz. Beim F-Horn brauchst du eine reine Quinte, vier Stufen und sieben Halbtöne. Manche älteren Hornstimmen im Bassschlüssel klingen eine Quarte höher. Prüfe die Ausgabe.',
      ),
      t(
        'In the concert C major example read the first beat from the bass upwards. Cello C3, horn G4, clarinet C5 and flute E5 form a C major chord. The written horn and clarinet both show D5, yet they sound different pitches. On beat two the clarinet moves to written C♯5, sounding B4. The three sounding chords are C major, G major and C major.',
        'В примере в [[до]] мажоре прочитайте первую долю от баса. У виолончели [[до]] малой октавы, у валторны [[соль]] первой, у кларнета [[до]] второй, у флейты [[ми]] второй. Вместе получается мажорное трезвучие от [[до]]. В партиях валторны и кларнета стоит одинаковое [[ре]] второй октавы, хотя звуки разные. На второй доле у кларнета написано [[до-диез]] второй, звучит [[си]] первой. Последовательность трезвучий в звучании — [[до]] мажор, [[соль]] мажор, [[до]] мажор.',
        'Lies im klingenden C-Dur-Beispiel den ersten Schlag vom Bass aufwärts. Cello c, Horn g′, Klarinette c″ und Flöte e″ bilden C-Dur. In den Stimmen von Horn und Klarinette steht jeweils d″, doch sie klingen verschieden. Beim zweiten Schlag wechselt die Klarinette zu notiertem cis″, klingend h′. Die klingenden Dreiklänge sind C-Dur, G-Dur und C-Dur.',
      ),
      t(
        'Make a piano reduction from the sounding pitches. Play the bass first and then add the top line. On the first beat G4 is more than an octave above C3, so put the horn with the two upper notes in the right hand. Try each vertical group slowly. This voicing keeps every pitch. A denser score may require a different distribution. A keyboard loses the colour of the separate instruments.',
        'Для клавира возьмите звучащие высоты. Сыграйте бас, затем добавьте верхнюю линию. На первой доле [[соль]] первой октавы дальше октавы от [[до]] малой, поэтому передайте валторну правой руке вместе с двумя верхними нотами. Медленно соберите каждую вертикаль. Здесь удалось сохранить все высоты. При более плотной фактуре может понадобиться другое распределение. На клавишах теряются отдельные тембры инструментов.',
        'Nimm für den Klavierauszug die klingenden Töne. Spiele zuerst den Bass, dann dazu die Oberstimme. Auf dem ersten Schlag liegt g′ mehr als eine Oktave über c. Nimm das Horn daher zu den beiden höheren Tönen in die rechte Hand. Setze jeden Zusammenklang langsam zusammen. Hier bleiben alle Töne erhalten. Bei dichterem Satz kann eine andere Verteilung nötig sein. Am Klavier entfallen die einzelnen Instrumentalfarben.',
      ),
      t(
        'Now move the music itself. Change the concert key from C major to D major. Every note goes up a major second. The flute line E5–D5–C5 becomes F♯5–E5–D5. Play the new first note, then preserve the two descending whole steps. In a fully notated part the key signature can change too. Our short examples show accidentals beside the notes. Horn parts often omit a key signature.',
        'Теперь перенесите саму музыку из [[до]] мажора в [[ре]] мажор. Каждая нота поднимется на большую секунду. У флейты вместо [[ми]]–[[ре]]–[[до]] второй октавы будет [[фа-диез]]–[[ми]]–[[ре]] второй. Возьмите новую первую клавишу и сохраните два хода вниз по целому тону. В развёрнутой записи могут измениться и знаки при ключе. В наших коротких примерах знаки стоят при нотах. Партии валторны часто обходятся без ключевых знаков.',
        'Versetze nun die Musik selbst von C-Dur nach D-Dur. Jeder Ton steigt um eine große Sekunde. Die Flötenlinie e″–d″–c″ wird zu fis″–e″–d″. Spiele die neue erste Taste und behalte die beiden absteigenden Ganztonschritte bei. In vollständigen Stimmen kann sich auch die Tonartvorzeichnung ändern. Unsere kurzen Beispiele setzen Vorzeichen an die Noten. Hornstimmen verzichten oft auf eine Tonartvorzeichnung.',
      ),
      t(
        'Compare the lowest and highest sounds with the reference range. Our sounding limits follow one table, HyperPhysics. Flute C4–C7, B♭ clarinet D3–B♭6, horn B1–F5 and cello C2–E5. These are working bounds. Other references extend the cello to A5. A register is one region within a range. Being inside the range says little about comfort at an extreme.',
        'Сопоставьте нижний и верхний звуки с диапазоном. В опыте взяты звучащие границы таблицы HyperPhysics. Флейта от [[до]] первой до [[до]] четвёртой октавы, кларнет от [[ре]] малой до [[си-бемоль]] третьей, валторна от [[си]] контроктавы до [[фа]] второй, виолончель от [[до]] большой до [[ми]] второй. Эти границы условны. В другом справочнике верх виолончели доходит до [[ля]] второй октавы. Регистр — часть диапазона. Внутри границ крайние ноты могут быть неудобны.',
        'Vergleiche tiefsten und höchsten Klang mit dem Tonumfang. Hier gelten die klingenden Grenzen aus der HyperPhysics-Tabelle. Flöte c′–c⁗, B-Klarinette d–b‴, Horn H₁–f″ und Cello C–e″. Die Werte sind Richtwerte. Andere Quellen reichen beim Cello bis a″. Ein Register ist ein Teilbereich. Auch innerhalb des Umfangs können Randtöne unbequem sein.',
      ),
      t(
        'For a first reading check instrument, clef, meter and accidentals before playing. Tap three even beats and find the starting note. Read through without stopping, then enter the result and check the range. If a note lies outside the table, try the whole phrase an octave nearer the middle and describe what changes in the ensemble. The app checks your choices. Timing and fluency need your own review.',
        'Для чтения с листа проверьте инструмент, ключ, размер и знаки до начала игры. Простучите три ровные доли и найдите первую ноту. Пройдите строку без остановки, затем введите результат и сверьте диапазон. Если звук выходит за границы таблицы, перенесите всю фразу на октаву ближе к середине и объясните, как изменится расположение голосов. Программа проверяет выбранные ответы. Пульс и беглость оцените самостоятельно.',
        'Prüfe für das Blattspiel Instrument, Schlüssel, Takt und Vorzeichen. Klopfe drei gleichmäßige Schläge und finde den Anfangston. Lies die Zeile ohne Unterbrechung, gib dann das Ergebnis ein und prüfe den Umfang. Liegt ein Ton außerhalb, versetze die ganze Phrase um eine Oktave zur Mitte und beschreibe die neue Lage im Ensemble. Die App prüft deine Auswahl. Puls und Spielfluss beurteilst du selbst.',
      ),
    ],
    guide: {
      question: t(
        'How can two players read D5 and sound different notes?',
        'Как два исполнителя могут прочитать [[ре]] второй октавы и сыграть разные звуки?',
        'Wie können zwei Personen d″ lesen und unterschiedliche Töne spielen?',
      ),
      example: [
        t(
          'Open the written parts in concert C major. Find the first beat of the clarinet and horn. Both read D5.',
          'Откройте партии в звучащем [[до]] мажоре. На первой доле и у кларнета, и у валторны записано [[ре]] второй октавы.',
          'Öffne die transponierenden Stimmen in klingendem C-Dur. Klarinette und Horn lesen auf dem ersten Schlag beide d″.',
        ),
        t(
          'Take the clarinet down a major second to C5. Take the horn down a perfect fifth to G4.',
          'От кларнетовой ноты спуститесь на большую секунду к [[до]] второй октавы. От валторновой на чистую квинту к [[соль]] первой октавы.',
          'Gehe für die Klarinette eine große Sekunde zum c″ abwärts. Gehe für das Horn eine reine Quinte zum g′ abwärts.',
        ),
        t(
          'Switch to concert notation to check both pitches. Find them together in the right hand of the reduction.',
          'Включите партитуру в [[до]] для проверки обоих звуков. Найдите их вместе в правой руке клавира.',
          'Prüfe beide Töne in der klingenden Ansicht. Finde sie in der rechten Hand des Klavierauszugs wieder.',
        ),
      ],
      listen: t(
        'Compare the first clarinet and horn sounds with the first chord. Then trace the cello bass through all three beats.',
        'Сопоставьте первые звуки кларнета и валторны с первым аккордом. Проследите за басом виолончели на всех трёх долях.',
        'Vergleiche die ersten Töne von Klarinette und Horn mit dem ersten Akkord. Verfolge den Cellobass über alle drei Schläge.',
      ),
      mistake: t(
        'A concert score may be in D major. The display changes what you read. Only a change of concert key moves these sounding chords.',
        'Партитура в [[до]] возможна и в [[ре]] мажоре. Вид записи меняет то, что вы читаете. Здесь аккорды в звучании переносит только смена тональности.',
        'Auch ein Stück in D-Dur kann in einer Partitur in C stehen. Die Ansicht ändert das Notenbild. Erst die Wahl einer anderen klingenden Tonart versetzt die Akkorde.',
      ),
      takeaways: [
        t(
          'Read downward by the instrument interval. Reverse the direction to prepare these parts.',
          'Для этих инструментов читайте вниз на интервал строя, а записывайте в обратном направлении.',
          'Lies diese Instrumente um ihr Intervall abwärts. Schreibe ihre Stimmen in Gegenrichtung.',
        ),
        t(
          'Check the sounding range and the octave before moving an inner voice to another hand.',
          'Проверьте звучащий диапазон и октаву, прежде чем передавать средний голос другой руке.',
          'Prüfe klingenden Umfang und Oktavlage, bevor du eine Mittelstimme der anderen Hand gibst.',
        ),
        t(
          'Preview a fresh part, keep the pulse and review the first reading afterwards.',
          'Просмотрите незнакомую партию, сохраните пульс и разберите результат после первого прохода.',
          'Überblicke eine neue Stimme, halte den Puls und prüfe danach den ersten Durchlauf.',
        ),
      ],
    },
    sourceId: 'source-511',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'triangle' },
    instructions: t(
      'Switch notation without moving the sound. Read a solo, compare the keyboard reduction and try a fresh transposition.',
      'Смените запись при прежнем звучании. Прочитайте партию отдельно, сравните с клавиром и выполните новый перенос.',
      'Wechsle die Notation bei gleichem Klang. Lies eine Stimme einzeln, vergleiche den Klavierauszug und versuche eine weitere Transposition.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-ensemble',
      topicId: 'ensemble',
      kind: 'study',
      label: t(
        'Parts, intervals and ranges',
        'Партии, интервалы и диапазоны',
        'Stimmen, Intervalle und Tonumfänge',
      ),
      sourceIds: [
        'source-511',
        'source-512',
        'source-513',
        'source-514',
        'source-515',
        'source-516',
        'source-517',
        'source-518',
        'source-519',
        'source-520',
        'source-521',
      ],
    },
  ],
  concepts,
};
export default content;
