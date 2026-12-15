import { localizedText as text, type LocalText } from './i18n';
import { TOPIC_IDS, drilledTopics, type TopicId } from './topics';
import type { Lens, Route } from './client-store';

export type Chapter = {
  id: string;
  title: LocalText;
  goal: LocalText;
  prerequisites: readonly TopicId[];
  lessons: readonly TopicId[];
};

export type CourseSection = {
  id: string;
  title: LocalText;
  introduction: LocalText;
  chapters: readonly Chapter[];
};

/** Authored teaching order, independent of permanent topic/roadmap identities. */
export const course: readonly CourseSection[] = [
  {
    id: 'foundations',
    title: text('Foundations', 'Основы', 'Grundlagen'),
    introduction: text(
      'Begin with a sound, learn to read its pitch and duration, then connect notes into scales and chords.',
      'Начните со звука, научитесь читать его высоту и длительность, затем соедините ноты в гаммы и аккорды.',
      'Beginne mit einem Klang, lerne Tonhöhe und Dauer zu lesen und verbinde dann Töne zu Tonleitern und Akkorden.',
    ),
    chapters: [
      {
        id: 'first-sounds',
        title: text(
          'First sounds and note names',
          'Первые звуки и названия нот',
          'Erste Klänge und Tonnamen',
        ),
        goal: text(
          'Relate a periodic sound to its frequency, then locate named notes in their octaves. These names prepare you to read a staff.',
          'Свяжите периодический звук с его частотой, затем найдите названные ноты в разных октавах. Эти названия подготовят вас к чтению нотного стана.',
          'Verbinde einen periodischen Klang mit seiner Frequenz und finde benannte Töne in ihren Oktaven. Diese Namen bereiten dich auf das Notenlesen vor.',
        ),
        prerequisites: [],
        lessons: ['sound', 'note-names'],
      },
      {
        id: 'reading-pitch',
        title: text('Reading pitch', 'Чтение высоты звука', 'Tonhöhen lesen'),
        goal: text(
          'Use note names to read staff positions, clefs and accidentals. Once pitch is clear, the next chapter adds duration.',
          'Используйте названия нот, чтобы читать позиции на стане, ключи и знаки альтерации. После высоты звука следующая глава вводит длительность.',
          'Nutze Tonnamen, um Positionen im Notensystem, Schlüssel und Versetzungszeichen zu lesen. Nach der Tonhöhe kommt im nächsten Kapitel die Dauer hinzu.',
        ),
        prerequisites: ['note-names'],
        lessons: [
          'staff',
          'clefs',
          'accidental-signs',
          'accidental-scope',
          'enharmonics',
        ],
      },
      {
        id: 'rhythm',
        title: text(
          'Rhythm and musical time',
          'Ритм и музыкальное время',
          'Rhythmus und musikalische Zeit',
        ),
        goal: text(
          'Read note and rest values, combine durations, and interpret beat divisions and tempo. Bring this timing to the pitch relationships that follow.',
          'Читайте длительности нот и пауз, складывайте их, разбирайте деление доли и темп. Используйте это чувство времени при изучении отношений между звуками.',
          'Lies Noten- und Pausenwerte, verbinde Dauern und deute Schlagteilungen und Tempo. Nutze dieses Zeitverständnis für die folgenden Tonbeziehungen.',
        ),
        prerequisites: ['staff'],
        lessons: ['durations', 'dots-ties', 'beat-division', 'tempo'],
      },
      {
        id: 'pitch-relationships',
        title: text(
          'Tuning, intervals, scales and chords',
          'Строй, интервалы, гаммы и аккорды',
          'Stimmung, Intervalle, Tonleitern und Akkorde',
        ),
        goal: text(
          'Use pitch spelling and measured time to compare tunings, name intervals and build scales and chords. Try four different endings before writing your own melody.',
          'Опираясь на нотное написание и чувство времени, сравните строи, назовите интервалы и постройте гаммы и аккорды. Перед сочинением мелодии попробуйте четыре окончания фразы.',
          'Vergleiche auf Grundlage von Tonschreibung und musikalischer Zeit Stimmungen, benenne Intervalle und baue Tonleitern und Akkorde. Vergleiche vier Schlüsse vor deiner ersten eigenen Melodie.',
        ),
        prerequisites: ['sound', 'enharmonics', 'tempo'],
        lessons: ['tuning', 'intervals', 'scales', 'chords', 'cadences'],
      },
      {
        id: 'making-music',
        title: text(
          'From a motive to a song',
          'От мотива к песне',
          'Vom Motiv zum Lied',
        ),
        goal: text(
          'Write a short idea and vary it. Build a song, choose one thing to practise, then try finding a tune by ear.',
          'Сочините и измените короткий мотив. Соберите песню, выберите один навык для занятия, затем подберите мелодию по слуху.',
          'Schreibe und verändere ein kurzes Motiv. Gestalte ein Lied, wähle ein Übeziel und finde eine Melodie nach Gehör.',
        ),
        prerequisites: ['durations', 'scales', 'cadences'],
        lessons: ['motives', 'song-form', 'practice-plan', 'ear-copy'],
      },
    ],
  },
  {
    id: 'expression',
    title: text(
      'Expression and performance',
      'Выразительность и исполнение',
      'Ausdruck und Vortrag',
    ),
    introduction: text(
      'Use the pitch and rhythm foundations to explore how a passage sounds and how its performance is marked on the page.',
      'Используйте основы высоты и ритма, чтобы исследовать звучание фрагмента и указания к его исполнению в нотах.',
      'Erkunde mit den Grundlagen von Tonhöhe und Rhythmus den Klang eines Abschnitts und die Vortragsangaben im Notentext.',
    ),
    chapters: [
      {
        id: 'sound-and-performance',
        title: text(
          'Sound colour and performance marks',
          'Тембр и исполнительские обозначения',
          'Klangfarbe und Vortragszeichen',
        ),
        goal: text(
          'Compare timbres, then separate what you can hear from what a musician tells you. Use dynamics, articulation and repeat signs to plan a performance.',
          'Сравните тембры. Различите, что можно услышать и о чём вы узнали из рассказа музыканта. Спланируйте исполнение по динамике, штрихам и знакам повтора.',
          'Vergleiche Klangfarben. Unterscheide, was du hören kannst und was du aus einem Gespräch erfährst. Plane den Vortrag mit Dynamik, Artikulation und Wiederholungszeichen.',
        ),
        prerequisites: ['sound', 'tempo', 'chords'],
        lessons: [
          'timbre',
          'listening-context',
          'dynamics',
          'articulation',
          'repeats',
        ],
      },
    ],
  },
  {
    id: 'acoustics',
    title: text(
      'Acoustics and tuning',
      'Акустика и строй',
      'Akustik und Stimmung',
    ),
    introduction: text(
      'Tune a keyboard, investigate a vibrating instrument and follow its sound through a room. Compare what you hear with a digital model.',
      'Настройте клавиатуру, исследуйте колебания инструмента и проследите путь звука в помещении. Сравните услышанное с цифровой моделью.',
      'Stimme eine Tastatur, untersuche die Schwingungen eines Instruments und verfolge den Schall im Raum. Vergleiche deinen Höreindruck mit einem digitalen Modell.',
    ),
    chapters: [
      {
        id: 'tuning-systems',
        title: text(
          'From beats to keyboard tunings',
          'От биений к настройке клавиш',
          'Von Schwebungen zur Tastenstimmung',
        ),
        goal: text(
          'Explain a beat rate, compare two ways to tune a third and assign a scale to keys. Check one note above the reference and another below it.',
          'Объясните скорость биений, сравните два способа настроить терцию и разложите ступени по клавишам. Проверьте два звука, выше и ниже опоры.',
          'Erkläre die Schwebungsfrequenz, vergleiche zwei Terzstimmungen und verteile eine Skala auf Tasten. Prüfe je einen Ton über und unter dem Bezugston.',
        ),
        prerequisites: ['tuning', 'timbre'],
        lessons: ['beats', 'temperaments', 'scala'],
      },
      {
        id: 'vibration',
        title: text(
          'Strings, resonators and rooms',
          'Струны, резонаторы и помещения',
          'Saiten, Resonatoren und Räume',
        ),
        goal: text(
          'Predict a change in pitch on a string, compare air columns and trace a sound from a vibrating surface to a reflection in a room.',
          'Предскажите изменение высоты звучания струны. Сравните воздушные столбы и проследите путь звука от колебания поверхности до отражения в комнате.',
          'Sage die Tonhöhe einer Saite voraus. Vergleiche Luftsäulen und verfolge den Schall von einer schwingenden Fläche bis zur Reflexion im Raum.',
        ),
        prerequisites: ['timbre', 'beats'],
        lessons: ['strings', 'resonance', 'acoustic-modes'],
      },
      {
        id: 'perception',
        title: text(
          'Hearing and space',
          'Слух и пространство',
          'Hören und Raum',
        ),
        goal: text(
          'Predict which features of the signal change and compare your perception. Keep a measurement separate from a listening report.',
          'Предскажите, что изменится в сигнале, и сравните со своим впечатлением. Отдельно запишите, что можно измерить и что удалось услышать.',
          'Sage voraus, was sich im Signal ändert. Vergleiche es mit deinem Höreindruck. Halte Messwerte und Beobachtungen getrennt fest.',
        ),
        prerequisites: ['timbre', 'beats'],
        lessons: ['hearing', 'spatial'],
      },
      {
        id: 'digital-audio',
        title: text(
          'Digital sound and synthesis',
          'Цифровой звук и синтез',
          'Digitaler Klang und Synthese',
        ),
        goal: text(
          'Follow a signal from individual samples to a spectrum, design a sound and explain the effect of processing it at a matched level.',
          'Проследите путь от отдельных отсчётов к спектру, создайте тембр и объясните, что меняется после обработки при выровненном уровне.',
          'Verfolge ein Signal von einzelnen Samples zum Spektrum, gestalte einen Klang und erkläre die Wirkung der Bearbeitung bei abgeglichenem Pegel.',
        ),
        prerequisites: ['timbre'],
        lessons: ['sampling', 'filters', 'synthesis', 'effects', 'midi'],
      },
    ],
  },
  {
    id: 'score-reading',
    title: text(
      'Reading scores',
      'Чтение партитур и нотаций',
      'Partituren und Notationen lesen',
    ),
    introduction: text(
      'Follow accents through a bar and voices through a score. Then investigate what each notation preserves and what a player or editor must decide.',
      'Проследите за акцентами внутри такта и за голосами в партитуре. Выясните, какие сведения даёт каждая запись и что предстоит решить исполнителю или редактору.',
      'Verfolge Akzente im Takt und Stimmen in einer Partitur. Untersuche, was die jeweilige Schrift festhält und was bei der Ausführung oder Herausgabe zu entscheiden bleibt.',
    ),
    chapters: [
      {
        id: 'score-parts',
        title: text(
          'Accent and ensemble',
          'Акцент и ансамбль',
          'Akzent und Zusammenspiel',
        ),
        goal: text(
          'Keep a rhythm while changing the grouping, then preserve a chord while changing how its parts are written.',
          'Сохраните ритм при смене группировки, затем сохраните звучание аккорда при смене способа записи партий.',
          'Behalte den Rhythmus bei neuer Gruppierung und anschließend den Klang eines Akkords bei geänderter Notation der Stimmen.',
        ),
        prerequisites: ['beat-division', 'chords'],
        lessons: ['accents', 'ensemble'],
      },
      {
        id: 'score-systems',
        title: text(
          'From manuscript to file',
          'От рукописи до файла',
          'Von der Handschrift zur Datei',
        ),
        goal: text(
          'Separate the evidence on a manuscript from an interpretation, follow a performer’s instructions and check which details survive a file exchange.',
          'Отделите написанное в рукописи от трактовки, выполните указания для музыканта и проверьте, какие детали сохранились при обмене файлами.',
          'Unterscheide Quellenbefund und Deutung, befolge Spielanweisungen und prüfe, welche Einzelheiten beim Dateiaustausch erhalten bleiben.',
        ),
        prerequisites: ['staff', 'listening-context'],
        lessons: ['neumes', 'tablature', 'encoding'],
      },
    ],
  },
  {
    id: 'modes-rhythm',
    title: text(
      'Modes and rhythmic cycles',
      'Лады и ритмические циклы',
      'Modi und rhythmische Zyklen',
    ),
    introduction: text(
      'Play the same notes with two different centers. Then group the same pulses in different ways. Which clues help you find your place in each phrase?',
      'Сыграйте одни и те же ноты с разными опорами. Затем по-разному сгруппируйте одинаковые удары. Что помогает вам ориентироваться в каждой фразе?',
      'Spiele dieselben Töne mit zwei verschiedenen Zentren. Gruppiere dann dieselben Schläge auf verschiedene Arten. Woran orientierst du dich in jeder Phrase?',
    ),
    chapters: [
      {
        id: 'pitch-collections',
        title: text(
          'A pitch collection and its center',
          'Звукоряд и его опора',
          'Tonvorrat und Zentrum',
        ),
        goal: text(
          'Use a phrase to support your choice of center. Build a collection, test its symmetry and write a short answer using only its pitches.',
          'Обоснуйте выбор опоры признаками фразы. Постройте звукоряд, проверьте его симметрию и сочините короткий ответ из его звуков.',
          'Begründe das Zentrum anhand einer Phrase. Baue einen Tonvorrat auf, prüfe seine Symmetrie und schreibe mit diesen Tönen eine kurze Antwort.',
        ),
        prerequisites: ['scales', 'listening-context'],
        lessons: ['modal-center', 'collections'],
      },
      {
        id: 'time-cycles',
        title: text(
          'Layers and returns',
          'Слои ритма и начало цикла',
          'Rhythmische Schichten und Wiederkehr',
        ),
        goal: text(
          'Keep one pulse against another. Mark the return of a cycle and explain what the marks mean in one named musical practice.',
          'Удержите один пульс на фоне другого. Отметьте начало следующего цикла и объясните смысл разметки на примере конкретной музыкальной традиции.',
          'Halte einen Puls gegen einen zweiten. Markiere die Wiederkehr eines Zyklus und erkläre die Zeichen anhand einer bestimmten musikalischen Praxis.',
        ),
        prerequisites: ['beat-division', 'listening-context'],
        lessons: ['cycles'],
      },
    ],
  },
  {
    id: 'harmony',
    title: text(
      'Harmony and voice leading',
      'Гармония и голосоведение',
      'Harmonie und Stimmführung',
    ),
    introduction: text(
      'Listen to a chord, change its bass and track where the other voices go. Learn to choose a symbol that answers the question you are asking.',
      'Послушайте аккорд, смените бас и проследите за движением остальных голосов. Научитесь выбирать обозначение в зависимости от вопроса к музыке.',
      'Höre einen Akkord, ändere den Bass und verfolge die übrigen Stimmen. Wähle je nach Fragestellung eine passende Schreibweise.',
    ),
    chapters: [
      {
        id: 'chord-members',
        title: text(
          'Beyond the triad',
          'От трезвучия к септаккорду и дальше',
          'Über den Dreiklang hinaus',
        ),
        goal: text(
          'Distinguish root and bass, find the seventh and test which chord members a player can leave out.',
          'Различайте основной тон и бас. Найдите септиму и проверьте, какие звуки можно пропустить при исполнении.',
          'Unterscheide Grundton und Bass, finde die Septime und prüfe, welche Töne du weglassen kannst.',
        ),
        prerequisites: ['chords', 'cadences'],
        lessons: ['sevenths'],
      },
      {
        id: 'harmony-in-context',
        title: text(
          'Voice leading and chord symbols',
          'Движение голосов и запись гармонии',
          'Stimmführung und Akkordsymbole',
        ),
        goal: text(
          'Follow an altered note to its destination. Compare competing readings of a chord and supply upper voices for a bass.',
          'Проследите, куда движется альтерированный звук. Сопоставьте разные объяснения одного аккорда и допишите верхние голоса к басу.',
          'Verfolge einen alterierten Ton bis zum Ziel. Vergleiche verschiedene Deutungen eines Akkords und ergänze Oberstimmen zu einem Bass.',
        ),
        prerequisites: ['sevenths', 'cadences'],
        lessons: ['altered', 'chord-symbols', 'figured-bass'],
      },
    ],
  },
];

export const chapters = course.flatMap((section) => section.chapters);
export const readingOrder = chapters.flatMap((chapter) => chapter.lessons);
export const courseAddresses = {
  sections: course.map((section) => section.id),
  chapters: chapters.map((chapter) => chapter.id),
};

/** Every lesson gets an explicit transition; new topics cannot silently fall outside the book. */
export const lessonBridges: Record<TopicId, LocalText> = {
  sevenths: text(
    'Several layers met at the same instant in the cycle. Return to the triads from your first cadence and add a fourth note. Where does it lead?',
    'В цикле несколько партий вступали одновременно. Вернитесь к трезвучиям из первой каденции и добавьте четвёртый звук. Куда он поведёт мелодию?',
    'Im Zyklus trafen mehrere Stimmen zusammen. Kehre zu den Dreiklängen der ersten Kadenz zurück und füge einen vierten Ton hinzu. Wohin führt er?',
  ),
  altered: text(
    'You changed one member of a seventh chord. Now follow it into the next chord. What can its spelling tell you about the path?',
    'Вы изменяли один из тонов септаккорда. Теперь проследите за ним до следующего аккорда. Какую подсказку даёт написание?',
    'Du hast einen Ton des Septakkords verändert. Verfolge ihn jetzt bis zum nächsten Akkord. Was verrät die Schreibweise über seinen Weg?',
  ),
  'chord-symbols': text(
    'Compare a chord with two possible destinations. Decide whether to describe its notes, its relation to the key or its function.',
    'У одного созвучия оказалось два продолжения. Решите, что вы хотите обозначить — состав, отношение к тональности или функцию.',
    'Ein Klang hatte zwei mögliche Fortsetzungen. Entscheide, ob du seinen Aufbau, seinen Bezug zur Tonart oder seine Funktion beschreiben willst.',
  ),
  'figured-bass': text(
    'You compared several ways to label harmony. Work backwards from a bass and its figures to one playable version.',
    'Вы сравнили несколько способов обозначить гармонию. Решите обратную задачу и разверните бас с цифрами в один из возможных вариантов для исполнения.',
    'Du hast verschiedene Akkordbezeichnungen verglichen. Gehe den umgekehrten Weg von einer bezifferten Bassstimme zu einem spielbaren Satz.',
  ),
  'modal-center': text(
    'You checked how a file preserves the notes. Listen for a different clue now. Which pitch does a phrase make you expect at its end?',
    'Вы проверили, как сохраняются ноты в файле. Теперь прислушайтесь к самой фразе. Какой звук вы ожидаете услышать в конце?',
    'Du hast geprüft, wie eine Datei die Noten speichert. Höre nun auf die Phrase. Welchen Ton erwartest du am Schluss?',
  ),
  collections: text(
    'Keep the center fixed and change the steps around it. Which transpositions bring back exactly the same pitches within the period?',
    'Сохраните опору и измените шаги между звуками. При каких переносах внутри периода получится исходный набор высот?',
    'Halte das Zentrum fest und verändere die Tonschritte. Welche Verschiebungen innerhalb der Periode führen zum selben Tonvorrat?',
  ),
  cycles: text(
    'You looked for repetitions in pitch. Try marking returns in time while another player keeps a different pulse.',
    'Вы искали повторы в звукоряде. Теперь отмечайте возвращение начала ритмического рисунка, пока другой исполнитель ведёт свой пульс.',
    'Du hast nach Wiederholungen im Tonvorrat gesucht. Markiere nun die Wiederkehr eines Rhythmus, während eine andere Stimme ihren eigenen Puls hält.',
  ),
  accents: text(
    'The sequencer kept track of onsets. Now keep the onsets fixed and mark the beats in two different ways.',
    'В секвенсоре вы следили за моментами вступления. Теперь сохраните их и разметьте доли двумя разными способами.',
    'Im Sequenzer hast du die Einsätze verfolgt. Behalte sie jetzt bei und markiere den Takt auf zwei verschiedene Arten.',
  ),
  ensemble: text(
    'You have followed a single rhythm across the bar. Now read several simultaneous parts and find the notes that sound together.',
    'Вы проследили один ритмический рисунок через тактовую черту. Теперь прочитайте несколько партий и найдите звуки, которые должны прозвучать вместе.',
    'Du hast einen Rhythmus über den Taktstrich verfolgt. Lies mehrere Stimmen und finde die Töne, die gleichzeitig erklingen.',
  ),
  neumes: text(
    'A modern score lets you check the vertical alignment of parts. What can you recover from one handwritten line of chant?',
    'В современной партитуре вы сверяли партии по вертикали. Что можно восстановить по одной рукописной строке хорала?',
    'In der modernen Partitur hast du die Stimmen senkrecht verglichen. Was lässt sich aus einer handgeschriebenen Choralzeile erschließen?',
  ),
  tablature: text(
    'A chant clef gives a pitch reference. Try another starting point, the position of a finger or a sign explained by the performer’s instructions.',
    'В хорале ориентиром для высоты был ключ. Попробуйте начать с положения пальца или со знака, который объясняет инструкция к пьесе.',
    'Im Choral war der Schlüssel dein Bezugspunkt. Beginne jetzt mit einer Fingerposition oder einem Zeichen aus der Spielanweisung.',
  ),
  encoding: text(
    'Turn an instruction for a player into explicit data. Save a bar and read it back to check the pitches, lengths and spellings.',
    'Представьте указания исполнителю как данные. Сохраните такт и прочитайте его снова. Сопоставьте высоты, длительности и написание нот.',
    'Formuliere eine Spielanweisung als Daten. Speichere einen Takt und lies ihn wieder ein. Vergleiche Tonhöhen, Dauern und Schreibweisen.',
  ),
  midi: text(
    'You have shaped the sound. Now move one note or bend its pitch without moving its neighbour. Follow the messages that tell an instrument what to play.',
    'Звучание выбрано. Как сдвинуть одну ноту или изменить её высоту, оставив соседнюю на месте? Проследите за сообщениями, которые поступают инструменту.',
    'Der Klang steht fest. Verschiebe einen Ton oder ändere seine Höhe, ohne den Nachbarton zu verändern. Verfolge die Nachrichten an das Instrument.',
  ),
  sampling: text(
    'You have compared two channels sample by sample. Now find out when two different tones leave the same samples.',
    'Вы сравнивали два канала по отдельным отсчётам. Теперь проверьте, когда два разных тона могут дать одинаковые отсчёты.',
    'Du hast die Samples zweier Kanäle verglichen. Finde jetzt heraus, wann zwei verschiedene Töne dieselben Samples liefern.',
  ),
  filters: text(
    'Build the spectrum you just learned to read. Compare adding one harmonic with filtering a whole group.',
    'Соберите спектр, который вы только что научились читать. Сравните добавление одной гармоники с фильтрацией целой группы.',
    'Baue das Spektrum auf, das du gerade lesen gelernt hast. Vergleiche das Hinzufügen eines Teiltons mit dem Filtern einer ganzen Gruppe.',
  ),
  synthesis: text(
    'You shaped a spectrum with a filter. Can you start instead from a changing frequency, a table, a cloud of grains or a vibrating string model?',
    'Вы меняли спектр фильтром. Попробуйте создать звук с помощью меняющейся частоты, таблицы, множества коротких зёрен или модели струны.',
    'Du hast das Spektrum mit einem Filter geformt. Erzeuge nun Klang mit einer veränderlichen Frequenz, einer Tabelle, kurzen Körnern oder einem Saitenmodell.',
  ),
  effects: text(
    'Keep the notes fixed and listen for changes in colour, level and reflections as you add one effect at a time.',
    'Сохраните ноты и меняйте по одному эффекту. Сравните тембр, перепад уровней и отражения.',
    'Behalte die Töne bei und ergänze die Effekte einzeln. Vergleiche Klangfarbe, Pegelunterschiede und Reflexionen.',
  ),
  hearing: text(
    'You can now trace individual frequencies and reflections. Can you pick out a tone when the other frequencies change around it?',
    'Теперь вы можете проследить отдельные частоты и отражения. Удастся ли выделить один тон, если менять частоты окружающих звуков?',
    'Du kennst einzelne Frequenzen und Reflexionen. Kannst du einen Ton noch heraushören, wenn sich die Frequenzen um ihn herum ändern?',
  ),
  spatial: text(
    'The same mixture can reach your two ears at different times. Compare that cue with a level difference, then follow a melody through a mixture.',
    'Одна и та же смесь может достигать ушей в разное время. Сравните этот признак с разницей уровней, затем проследите за мелодией в смеси звуков.',
    'Dasselbe Gemisch kann beide Ohren zu unterschiedlichen Zeiten erreichen. Vergleiche diesen Hinweis mit einem Pegelunterschied und verfolge dann eine Melodie im Gemisch.',
  ),
  strings: text(
    'A key now has a frequency. What has to change on a string to produce that pitch? Compare an ideal string with a stiff piano string.',
    'У клавиши есть заданная частота. Что нужно изменить у струны, чтобы получить эту высоту? Сравните идеальную струну с жёсткой фортепианной.',
    'Eine Taste hat nun eine Frequenz. Was muss sich an der Saite ändern, damit sie diesen Ton erzeugt? Vergleiche die ideale Saite mit einer steifen Klaviersaite.',
  ),
  resonance: text(
    'Trade the vibrating string for an air column. Look for its resonances and compare their roles in a pipe, a voice and a brass instrument.',
    'Вместо струны возьмите колеблющийся столб воздуха. Найдите его резонансы и сравните их роль в трубе, голосе и медном духовом инструменте.',
    'Tausche die Saite gegen eine Luftsäule. Vergleiche die Rolle ihrer Resonanzen im Rohr, in der Stimme und im Blechblasinstrument.',
  ),
  'acoustic-modes': text(
    'After strings and tubes, look for vibration patterns in two dimensions. Then compare a direct sound with the same sound reflected in a room.',
    'После струн и труб рассмотрите колебания поверхности в двух измерениях. Затем сравните прямой звук с тем же звуком с отражениями в комнате.',
    'Suche nach Saiten und Rohren Schwingungsformen auf einer Fläche. Vergleiche dann den direkten Schall mit dem Klang samt Reflexionen.',
  ),
  beats: text(
    'A repeated passage can sound different on the second pass. Keep the notes and tempo the same and change the tuning of one voice.',
    'При повторении фрагмент может звучать иначе. Сохраните ноты и темп, измените только настройку одного голоса.',
    'Eine Wiederholung kann anders klingen. Behalte Noten und Tempo bei und ändere nur die Stimmung einer Stimme.',
  ),
  temperaments: text(
    'Use the beats you just heard to compare two thirds. What happens to the other intervals when you tune one third pure?',
    'Сравните две терции по знакомым биениям. Что станет с остальными интервалами, если настроить одну терцию чисто?',
    'Vergleiche zwei Terzen anhand der Schwebungen. Was passiert mit den übrigen Intervallen, wenn du eine Terz rein stimmst?',
  ),
  scala: text(
    'After trying several historical choices, make your own. Choose a repeating interval, divide it and decide which key plays which degree.',
    'Вы уже сравнили исторические настройки. Теперь выберите период, разделите его на шаги и назначьте ступени клавишам.',
    'Nach den historischen Stimmungen triffst du selbst die Wahl. Teile eine Periode und verteile die Stufen auf Tasten.',
  ),
  sound: text(
    'Start by connecting what you hear to a repeating vibration.',
    'Начните со связи слышимого звука с повторяющимися колебаниями.',
    'Verbinde zuerst das Gehörte mit einer periodischen Schwingung.',
  ),
  'note-names': text(
    'You have explored frequency. Now give pitches names and locate their octaves.',
    'Вы исследовали частоту. Теперь назовите звуки и определите их октавы.',
    'Du hast Frequenzen erkundet. Benenne jetzt die Töne und ordne sie ihren Oktaven zu.',
  ),
  staff: text(
    'Bring the note names from the first chapter onto the staff.',
    'Перенесите названия нот из первой главы на нотный стан.',
    'Übertrage die Tonnamen aus dem ersten Kapitel ins Notensystem.',
  ),
  clefs: text(
    'You can follow staff positions. Now use the clef to identify the pitches they represent.',
    'Вы умеете следить за позициями на стане. Теперь определите их высоту с помощью ключа.',
    'Du kannst Positionen im Notensystem verfolgen. Bestimme nun mithilfe des Schlüssels ihre Tonhöhen.',
  ),
  'accidental-signs': text(
    'After clefs and natural notes, learn how accidentals change the named pitch.',
    'После ключей и основных ступеней изучите, как знаки альтерации изменяют высоту названной ноты.',
    'Lerne nach Schlüsseln und Stammtönen, wie Versetzungszeichen die benannte Tonhöhe verändern.',
  ),
  'accidental-scope': text(
    'You know what each accidental means. Now decide where its effect continues and ends.',
    'Вы знаете значение знаков альтерации. Теперь определите, где их действие продолжается и заканчивается.',
    'Du kennst die Bedeutung der Versetzungszeichen. Bestimme jetzt, wie weit sie gelten.',
  ),
  enharmonics: text(
    'Keep the spelling and accidental rules in view while comparing different names for a pitch.',
    'Сохраняйте в уме нотное написание и действие знаков, сравнивая разные названия одной высоты.',
    'Behalte Tonschreibung und Vorzeichenregeln im Blick, wenn du verschiedene Namen einer Tonhöhe vergleichst.',
  ),
  durations: text(
    'You have read pitch. Begin this chapter by reading how long notes and rests last.',
    'Вы читали высоту звука. Начните эту главу с длительностей нот и пауз.',
    'Du hast Tonhöhen gelesen. Beginne dieses Kapitel mit der Dauer von Noten und Pausen.',
  ),
  'dots-ties': text(
    'Use the basic values you just learned to work out dotted and tied durations.',
    'Используйте изученные основные длительности для расчёта нот с точками и связующими лигами.',
    'Berechne mit den gerade gelernten Grundwerten punktierte und übergebundene Dauern.',
  ),
  'beat-division': text(
    'After adding durations, examine how a beat is divided and how groups are written.',
    'После сложения длительностей рассмотрите деление доли и запись ритмических групп.',
    'Untersuche nach dem Addieren von Dauern die Teilung eines Schlags und die Notation der Gruppen.',
  ),
  tempo: text(
    'You can read the divisions. Now connect a written beat unit to the pace of performance.',
    'Вы умеете читать деление долей. Теперь свяжите указанную единицу счёта со скоростью исполнения.',
    'Du kannst die Teilungen lesen. Verbinde jetzt die notierte Zähleinheit mit dem Ausführungstempo.',
  ),
  tuning: text(
    'Return to frequency with your new understanding of note names and spelling. Separate the reference pitch from the tuning system.',
    'Вернитесь к частоте с новым пониманием названий и написания нот. Различайте опорную высоту и музыкальный строй.',
    'Kehre mit deinem Wissen über Tonnamen und Tonschreibung zur Frequenz zurück. Unterscheide Bezugston und Stimmungssystem.',
  ),
  intervals: text(
    'With a reference and tuning chosen, compare two pitches and describe their written interval.',
    'Выбрав опору и строй, сравните два звука и опишите записанный интервал.',
    'Vergleiche nach der Wahl von Bezugston und Stimmung zwei Töne und beschreibe ihr notiertes Intervall.',
  ),
  scales: text(
    'Use interval distances and degree spelling to follow the steps of a scale.',
    'Используйте величину интервалов и написание ступеней, чтобы проследить строение гаммы.',
    'Verfolge mit Intervallabständen und korrekter Stufenschreibung den Aufbau einer Tonleiter.',
  ),
  chords: text(
    'From ordered scale steps, turn to notes combined into chords. Distinguish the chord type from its musical role.',
    'От последовательности ступеней перейдите к звукам, соединённым в аккорды. Различайте вид аккорда и его музыкальную роль.',
    'Gehe von geordneten Tonleiterstufen zu Akkorden über. Unterscheide Akkordtyp und musikalische Rolle.',
  ),
  cadences: text(
    'Follow the triads through a phrase and compare four endings. Listen for changes in the bass when the top note stays the same.',
    'Проследите за трезвучиями внутри фразы и сравните четыре окончания. Обратите внимание на смену баса при той же верхней ноте.',
    'Verfolge die Dreiklänge in einer Phrase und vergleiche vier Schlüsse. Achte auf den Basswechsel bei gleichem Schlusston der Oberstimme.',
  ),
  motives: text(
    'Use the notes of a scale and a steady beat to create an idea you can recognise when it changes.',
    'Из звуков гаммы на ровном пульсе составьте мотив, который узнаете и после изменения.',
    'Gestalte aus Tonleiterstufen und einem gleichmäßigen Puls ein Motiv, das du auch nach einer Veränderung erkennst.',
  ),
  'song-form': text(
    'Give your motive a place in a song. Use the endings from the last chapter to compare two phrases.',
    'Найдите место мотиву в песне. Сравните две фразы с помощью каденций из предыдущей главы.',
    'Gib deinem Motiv einen Platz im Lied. Vergleiche zwei Phrasen mit den Schlüssen aus dem vorigen Kapitel.',
  ),
  'practice-plan': text(
    'Take one difficult detail of the song and choose how to check it after a break.',
    'Выберите одну трудную деталь песни и решите, как проверить её после перерыва.',
    'Wähle ein schwieriges Detail des Lieds und überlege, wie du es nach einer Pause prüfst.',
  ),
  'ear-copy': text(
    'Recall a short idea, mark its beat and direction, then find it on the keys.',
    'Вспомните короткую мелодию, отметьте пульс и направление, затем найдите звуки на клавишах.',
    'Erinnere dich an eine kurze Melodie, markiere Puls und Richtung und finde dann die Töne auf den Tasten.',
  ),
  timbre: text(
    'You have explored pitch combinations. Begin the next section by comparing the character of their sound.',
    'Вы исследовали сочетания высот. Начните следующий раздел со сравнения характера их звучания.',
    'Du hast Tonkombinationen erkundet. Vergleiche zu Beginn des nächsten Abschnitts ihren Klangcharakter.',
  ),
  'listening-context': text(
    'You can describe a change in tone colour. Can you tell from the sound alone how someone learned the piece? Check your description against a musician’s account.',
    'Вы уже умеете описать перемену тембра. Можно ли по звуку понять, как исполнитель учил эту музыку? Сопоставьте своё описание с рассказом музыканта.',
    'Du kannst eine Klangänderung beschreiben. Hörst du auch, wie jemand das Stück gelernt hat? Vergleiche deine Beschreibung mit einem Erfahrungsbericht.',
  ),
  dynamics: text(
    'After sound colour, focus on relative loudness and its written changes.',
    'После тембра сосредоточьтесь на относительной громкости и её записанных изменениях.',
    'Betrachte nach der Klangfarbe die relative Lautstärke und ihre notierten Veränderungen.',
  ),
  articulation: text(
    'Bring dynamics and duration together while reading how notes should be connected or separated.',
    'Соедините знания о динамике и длительности, читая указания о связном и раздельном исполнении нот.',
    'Verbinde Dynamik und Dauer, während du Angaben zum Verbinden oder Trennen von Tönen liest.',
  ),
  repeats: text(
    'You can read pitch, rhythm and performance marks. Now trace the order in which the written passage is played.',
    'Вы читаете высоту, ритм и исполнительские обозначения. Теперь проследите порядок исполнения записанного фрагмента.',
    'Du kannst Tonhöhe, Rhythmus und Vortragszeichen lesen. Verfolge jetzt die Abspielreihenfolge des notierten Ausschnitts.',
  ),
};

export function lessonPosition(topic: string | null) {
  const index = readingOrder.findIndex((id) => id === topic);
  if (index < 0) return null;
  const section = course.find((part) =>
    part.chapters.some((chapter) => chapter.lessons.includes(topic as TopicId)),
  )!;
  const chapter = section.chapters.find((part) =>
    part.lessons.includes(topic as TopicId),
  )!;
  return {
    section,
    chapter,
    index,
    inChapter: chapter.lessons.indexOf(topic as TopicId),
    previous: readingOrder[index - 1] ?? null,
    next: readingOrder[index + 1] ?? null,
  };
}

export function collectionTitle(
  collection: Route['collection'],
): LocalText | null {
  if (!collection) return null;
  return (
    (collection.kind === 'section' ? course : chapters).find(
      (entry) => entry.id === collection.id,
    )?.title ?? null
  );
}

export function chaptersFor(
  collection: Route['collection'],
): readonly Chapter[] {
  if (!collection) return chapters;
  if (collection.kind === 'chapter')
    return chapters.filter((chapter) => chapter.id === collection.id);
  return course.find((section) => section.id === collection.id)?.chapters ?? [];
}

export function lessonAvailable(topic: TopicId, lens: Lens): boolean {
  return lens !== 'drill' || drilledTopics.includes(topic);
}

/** Used by authoring validation as well as unit tests, including unimported new lessons. */
export function courseProblems(
  sections: readonly CourseSection[],
  topicIds: readonly string[] = TOPIC_IDS,
): string[] {
  const problems: string[] = [];
  const sectionIds = new Set<string>();
  const chapterIds = new Set<string>();
  const seen = new Set<string>();
  for (const section of sections) {
    if (sectionIds.has(section.id))
      problems.push(`Duplicate section: ${section.id}`);
    sectionIds.add(section.id);
    if (!section.chapters.length) problems.push(`Empty section: ${section.id}`);
    for (const chapter of section.chapters) {
      if (chapterIds.has(chapter.id))
        problems.push(`Duplicate chapter: ${chapter.id}`);
      chapterIds.add(chapter.id);
      if (!chapter.lessons.length)
        problems.push(`Empty chapter: ${chapter.id}`);
      for (const id of chapter.prerequisites) {
        if (!seen.has(id))
          problems.push(`Prerequisite must precede ${chapter.id}: ${id}`);
      }
      for (const id of chapter.lessons) {
        if (!topicIds.includes(id)) problems.push(`Unknown lesson: ${id}`);
        if (seen.has(id)) problems.push(`Repeated lesson: ${id}`);
        seen.add(id);
      }
    }
  }
  for (const id of topicIds)
    if (!seen.has(id)) problems.push(`Missing lesson: ${id}`);
  return problems;
}
