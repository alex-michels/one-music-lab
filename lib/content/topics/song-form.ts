import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'song-form';
const shared = {
  version: 1,
  scopeId: 'western-notation',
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
    reference: true,
    title,
    aliases,
    body,
    sourceId,
    furtherSourceIds,
    relatedTopics: ['motives', 'cadences'],
  };
}

const concepts = [
  term(
    210,
    'Musical form',
    t('Musical form', 'Музыкальная форма', 'Musikalische Form'),
    t(
      'section, phrase map, return',
      'раздел, схема формы, возвращение',
      'Formteil, Formschema, Wiederkehr',
    ),
    t(
      'The organization of music over time. Give matching sections the same letter. A′ indicates a recognizable change to A. Mark the level of your map, since a whole verse can itself contain several phrases.',
      'Организация музыки во времени. Одинаковые разделы обозначают одной буквой, узнаваемый вариант A можно обозначить A′. Укажите масштаб схемы. Внутри одной строфы может быть несколько фраз.',
      'Gliederung der Musik in der Zeit. Gleiche Teile tragen denselben Buchstaben. A′ kennzeichnet eine erkennbare Variante von A. Nenne die Ebene der Gliederung, denn eine ganze Strophe kann mehrere Phrasen enthalten.',
    ),
    'source-140',
  ),
  term(
    211,
    'Musical period',
    t(
      'Period (musical form)',
      'Период (музыкальная форма)',
      'Periode (musikalische Form)',
    ),
    t('parallel period', 'период повторного строения', 'Parallelperiode'),
    t(
      'In the Classical model here two related phrases form a unit. The opening idea returns in the second phrase, which cadences more strongly. The often cited eight bars are a model. Russian harmony textbooks also discuss periods without this division.',
      'В принятом здесь образце два предложения объединяются в одно целое. Начальная мысль возвращается во втором, с более сильной каденцией. Восемь тактов — частый образец. В русской теории встречается и период единого строения без деления на предложения.',
      'Im hier gewählten klassischen Modell bilden zwei verwandte Abschnitte eine Einheit. Der Anfangsgedanke kehrt im zweiten wieder, der stärker schließt. Acht Takte sind ein häufiges Modell. Russische Harmonielehren kennen auch ungeteilte Perioden.',
    ),
    'source-142',
    ['source-141', 'source-144'],
  ),
  term(
    212,
    'Antecedent and consequent',
    t(
      'Antecedent and consequent',
      'Предложения периода',
      'Vordersatz und Nachsatz',
    ),
    t(
      'question and answer',
      'первое и второе предложения',
      'Frage und Antwort',
    ),
    t(
      'The two parts of our period. The antecedent pauses, here on V. The consequent recalls the opening and reaches a stronger close, here V–I. In this context the Russian word for either part is предложение.',
      'Две части рассматриваемого периода. Первое предложение заканчивается менее устойчиво, здесь на V. Второе напоминает начало и приводит к более сильной каденции, здесь V–I. Их можно представить как вопрос и ответ.',
      'Die beiden Teile unserer Periode. Der Vordersatz bleibt hier auf V offen. Der Nachsatz greift den Anfang auf und endet mit dem stärkeren Schluss V–I. Man kann sich die Teile als Frage und Antwort vorstellen.',
    ),
    'source-141',
    ['source-142', 'source-144'],
  ),
  term(
    213,
    'Sentence theme',
    t('Sentence theme', 'Тема типа sentence', 'Satz'),
    t(
      'presentation and continuation',
      'изложение и продолжение, Satz',
      'Phrasenwiederholung und Fortspinnung',
    ),
    t(
      'A model for an entire Classical theme. An idea and its repetition over a sustained tonic function lead to a continuation, often with shorter fragments, and a cadence. The opening of Mozart’s K. 283 stretches this model to ten bars.',
      'Модель целой темы венского классицизма. Начальная мысль и её повтор при сохранении тонической функции переходят в продолжение, часто с дроблением, и в каденцию. В начале сонаты Моцарта K. 283 эта модель развёрнута на десять тактов.',
      'Modell für ein ganzes klassisches Thema. Ein Gedanke und seine Wiederholung im Tonikabereich führen zur Fortspinnung, oft mit kürzeren Einheiten, und zur Kadenz. Der Beginn von Mozarts Sonate KV 283 dehnt das Modell auf zehn Takte aus.',
    ),
    'source-143',
    ['source-144'],
  ),
  term(
    214,
    'Binary form',
    t('Binary form', 'Двухчастная форма', 'Zweiteilige Form'),
    t('two sections, AB', 'двухчастность, AB', 'Zweiteiligkeit, AB'),
    t(
      'Two main sections. A common Baroque plan moves to another key in the first part and back in the second. The letters alone say nothing about the exact keys.',
      'Форма из двух основных частей. Во многих образцах эпохи барокко первая часть уводит в другую тональность, а вторая возвращает исходную. Сами буквы схемы не указывают точных тональностей.',
      'Form mit zwei Hauptteilen. In vielen barocken Beispielen führt der erste Teil in eine andere Tonart, der zweite zurück. Die Buchstaben allein nennen keine Tonarten.',
    ),
    'source-140',
    ['source-146'],
  ),
  term(
    215,
    'Rounded binary form',
    t(
      'Rounded binary form',
      'Репризная двухчастная форма',
      'Zweiteilige Form mit Reprise',
    ),
    t(
      'return within part two',
      'возвращение во второй части',
      'Rückkehr im zweiten Teil',
    ),
    t(
      'After contrast within the second section, material from the opening returns, often shortened. Compare A | B A′ with three independent sections A | B | A′. The bars here show section boundaries.',
      'Во второй части после контраста возвращается начальный материал, часто сокращённый. Сравните A | B A′ с тремя самостоятельными разделами A | B | A′. Вертикальные черты здесь отмечают границы частей.',
      'Nach einem Kontrast im zweiten Teil kehrt Anfangsmaterial zurück, oft verkürzt. Vergleiche A | B A′ mit drei eigenständigen Teilen A | B | A′. Die Striche markieren hier die Teilgrenzen.',
    ),
    'source-145',
    ['source-148'],
  ),
  term(
    216,
    'Ternary form',
    t('Ternary form', 'Трёхчастная форма', 'Dreiteilige Form'),
    t('three sections, ABA', 'трёхчастность, ABA', 'Dreiteiligkeit, ABA'),
    t(
      'In a common plan a contrasting middle section separates A from its return. A sufficiently independent middle and a substantial return support this reading. A short echo can occur within a two-part form.',
      'В распространённом варианте самостоятельная контрастная середина отделяет первую часть от её возвращения. Для такого прочтения важен масштаб возвращения. Короткий отголосок начала встречается и в двухчастной форме.',
      'In einem häufigen Modell trennt ein kontrastierender Mittelteil den ersten Teil von seiner Wiederkehr. Eigenständigkeit der Mitte und Umfang der Wiederkehr stützen diese Deutung. Ein kurzes Echo kann auch in einer zweiteiligen Form stehen.',
    ),
    'source-147',
    ['source-140', 'source-148'],
  ),
  term(
    217,
    'Strophic form',
    t('Strophic form', 'Строфическая форма', 'Strophenform'),
    t('strophic song', 'строфическая песня, куплетность', 'Strophenlied'),
    t(
      'Each stanza uses the same music with different words. This setting occurs in folk song arrangements and in Romantic art song, including several songs of Schubert’s Die schöne Müllerin.',
      'На одну музыку поются разные строфы текста. Такая форма встречается в обработках народных песен и в камерной песне романтизма, в частности в нескольких песнях цикла Шуберта «Прекрасная мельничиха».',
      'Jede Textstrophe erhält dieselbe Musik. Das kommt in Volksliedbearbeitungen und im romantischen Kunstlied vor, etwa in mehreren Liedern aus Schuberts Die schöne Müllerin.',
    ),
    'source-149',
    ['source-140'],
  ),
  term(
    218,
    'Modified strophic form',
    t(
      'Modified strophic form',
      'Вариантно-строфическая форма',
      'Variierte Strophenform',
    ),
    t('varied strophes', 'вариантная строфичность', 'Variiertes Strophenlied'),
    t(
      'Stanzas retain a recognizable musical plan with changes. One clear example keeps the vocal melody but varies the accompaniment with each stanza.',
      'В новых строфах узнаётся исходная музыка с изменениями. Один из вариантов — сохранить вокальную мелодию и менять сопровождение в каждой строфе.',
      'Die Strophen behalten einen erkennbaren musikalischen Plan mit Veränderungen. So kann die Singstimme gleich bleiben, während sich die Begleitung von Strophe zu Strophe ändert.',
    ),
    'source-149',
  ),
  term(
    219,
    'Through-composed song',
    t(
      'Through-composed song',
      'Песня сквозного строения',
      'Durchkomponiertes Lied',
    ),
    t(
      'through-composition',
      'сквозное развитие, сквозная форма',
      'Durchkomposition',
    ),
    t(
      'Successive portions of the text receive new music. A short returning motive can still connect them. Check for the return of a whole strophe before deciding.',
      'Каждый следующий раздел текста получает новую музыку. Короткий возвращающийся мотив может связывать разделы. При разборе проверьте, повторяется ли музыка целой строфы.',
      'Aufeinanderfolgende Textabschnitte erhalten neue Musik. Ein kurzes wiederkehrendes Motiv kann sie verbinden. Prüfe, ob die Musik einer ganzen Strophe wiederkehrt.',
    ),
    'source-149',
  ),
  term(
    220,
    'Syllabic setting',
    t('Syllabic setting', 'Силлабическое пение', 'Syllabische Vertonung'),
    t(
      'one note per syllable, melisma',
      'слоговое пение, мелизма',
      'Syllabik, Melisma',
    ),
    t(
      'Each syllable takes one note. Singing several pitches to one syllable creates a melisma. The lab uses the first method to make the alignment visible.',
      'На каждый слог приходится одна нота. Распев одного слога на нескольких высотах называют мелизмой. В лаборатории выбран первый способ, чтобы было видно соответствие слогов и нот.',
      'Auf jede Silbe fällt eine Note. Mehrere Tonhöhen auf einer Silbe bilden ein Melisma. Das Labor nutzt die erste Methode, damit die Zuordnung sichtbar bleibt.',
    ),
    'source-150',
  ),
  term(
    221,
    'Lyric prosody',
    t('Lyric prosody', 'Ударение в песенном тексте', 'Prosodie im Lied'),
    t(
      'speech stress, sung accent',
      'просодия, словесное ударение',
      'Wortbetonung, Sprachrhythmus',
    ),
    t(
      'Listen to the pattern of stress in the spoken words, then compare the accents in the sung line. A mismatch may be intentional. Consider meaning and pronunciation in the language being sung.',
      'Сравните рисунок ударений в произнесённой строке с акцентами при пении. Расхождение может быть намеренным. Учитывайте смысл и произношение на том языке, на котором поёте.',
      'Vergleiche das Betonungsmuster der gesprochenen Wörter mit den Akzenten der gesungenen Zeile. Abweichungen können beabsichtigt sein. Beachte Bedeutung und Aussprache in der jeweiligen Sprache.',
    ),
    'source-152',
    ['source-151'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'F11',
    prerequisites: ['durations', 'scales', 'cadences'],
    roadmapIds: ['057', '058', '059', '060', '061'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-song-form'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['cadences', 'motives'],
    title: t(
      'Shape a first song',
      'Первая песня и её форма',
      'Das erste Lied gestalten',
    ),
    category: t(
      'Form and songwriting',
      'Форма и сочинение песен',
      'Form und Liedgestaltung',
    ),
    summary: t(
      'Trace what repeats, what changes and where the music comes to rest. Write two or three lines of your own.',
      'Отметьте повторение, изменение и остановку. Сочините собственную песню из двух или трёх строк.',
      'Verfolge Wiederholung, Veränderung und Ruhepunkte. Schreibe ein eigenes Lied aus zwei oder drei Zeilen.',
    ),
    formula: t(
      'A · exact return A · changed return A′ · contrast B',
      'A · точный повтор A · изменённый повтор A′ · контраст B',
      'A · genaue Wiederholung A · veränderte Wiederkehr A′ · Kontrast B',
    ),
    paragraphs: [
      t(
        'Sing a short tune twice, changing only the end. You have already made a choice about form. Start a map with A. Use A again for an exact repeat, A′ for a recognizable variation and B for contrasting material. Say whether you are comparing phrases, sections or whole stanzas.',
        'Напойте короткий мотив дважды, изменив только окончание. Вы уже приняли решение о форме. Начните схему с A. Точный повтор обозначьте A, узнаваемый вариант — A′, контрастный материал — B. Сразу назовите масштаб сравнения. Это могут быть фразы, части или целые строфы.',
        'Singe eine kurze Melodie zweimal und ändere nur das Ende. Schon hast du eine Formentscheidung getroffen. Beginne das Schema mit A. Eine genaue Wiederholung heißt wieder A, eine erkennbare Variante A′ und ein Kontrast B. Sage dazu, ob du Phrasen, Teile oder ganze Strophen vergleichst.',
      ),
      t(
        'In a Classical parallel period two phrases work like question and answer. The first, the antecedent, pairs an opening idea with a contrast and pauses, for example on V. The second, the consequent, restates the opening and closes more strongly, here with V–I. A common model has four bars plus four. Our short song borrows the two endings on a smaller scale.',
        'В периоде повторного строения первое и второе предложения можно сравнить с вопросом и ответом. В выбранной классической модели за начальной мыслью идёт контраст, затем остановка, например на V. Во втором предложении начало возвращается, а завершение сильнее, здесь V–I. Частый образец — четыре такта и ещё четыре. В короткой песне мы заимствуем два окончания в меньшем масштабе.',
        'In einer klassischen Parallelperiode wirken Vordersatz und Nachsatz wie Frage und Antwort. Auf den Anfangsgedanken folgt im Vordersatz ein Kontrast und dann ein Halt, etwa auf V. Der Nachsatz greift den Anfang auf und schließt stärker, hier mit V–I. Häufig sind es vier plus vier Takte. Unser kurzes Lied übernimmt die beiden Schlüsse in kleinerem Maßstab.',
      ),
      t(
        'A sentence is another model for a whole theme. Try two bars of an idea and two of repetition over a tonic area. In the next four bars shorten the idea into fragments and lead to one cadence. The pattern 2 + 2 + 4 is flexible. This English term differs from the Russian предложение used for part of a period.',
        'Слово «предложение» в предыдущем примере означает часть периода. Английское sentence и немецкое Satz в другой модели обозначают целую тему. Дайте два такта начальной мысли и два её повтора с опорой на тонику. В следующие четыре такта дробите мысль на короткие звенья и ведите к одной каденции. Схему 2 + 2 + 4 можно расширять.',
        'Der Satz ist ein anderes Modell für ein ganzes Thema. Probiere zwei Takte mit einem Gedanken und zwei mit seiner Wiederholung im Tonikabereich. Verkürze in den nächsten vier Takten den Gedanken zu Fragmenten und führe ihn zu einer Kadenz. Das Schema 2 + 2 + 4 lässt sich erweitern. Der englische Begriff sentence entspricht hier dem Satz. Das russische предложение kann einen Teil der Periode bezeichnen.',
      ),
      t(
        'Zoom out to main sections. Two parts may form A | B. Three often form A | B | A. A return can also sit inside part two, A | B A′. Ask whether the middle has room to stand on its own and how much material returns. Three short phrases alone cannot settle the form of a whole piece.',
        'Перейдите от фраз к крупным частям. У двухчастной формы возможен план A | B, у трёхчастной часто встречается A | B | A. Начало может вернуться и внутри второй части, A | B A′. Достаточно ли развита середина для самостоятельной части? Сколько начального материала вернулось? Трёх коротких фраз мало, чтобы судить о форме всего произведения.',
        'Betrachte nun die Hauptteile. Eine zweiteilige Form kann A | B lauten, eine dreiteilige oft A | B | A. Die Wiederkehr kann auch im zweiten Teil liegen, A | B A′. Könnte die Mitte für sich stehen? Wie viel vom Anfang kehrt zurück? Drei kurze Phrasen allein entscheiden noch nicht über die Form des ganzen Stücks.',
      ),
      t(
        'Follow the text as well. A strophic song reuses the music for each new stanza. With the same tune and different accompaniment it can be modified strophic. A through-composed song gives new music to successive text sections, even if a motive returns. In a common pop song plan the verses change words and the chorus brings back familiar words.',
        'Проследите и за текстом. В строфической песне новая строфа поётся на ту же музыку. Если сохранить напев, но менять сопровождение, получится один из вариантов строфичности. В песне сквозного строения следующие разделы текста получают новую музыку, хотя отдельный мотив может вернуться. В распространённой модели популярной песни слова куплетов меняются, а припев возвращает знакомый текст.',
        'Verfolge auch den Text. Im Strophenlied erklingt zu jeder Strophe dieselbe Musik. Bei gleicher Melodie und wechselnder Begleitung ergibt sich eine variierte Strophenform. In einem durchkomponierten Lied erhalten die folgenden Textabschnitte neue Musik, auch wenn ein Motiv wiederkehrt. In einem verbreiteten Popsongmodell wechseln die Worte der Strophen und der Refrain bringt vertraute Worte zurück.',
      ),
      t(
        'Listen once to find the boundaries and count the groups. On a second pass compare beginnings, rhythm, register and texture. On a third pass describe each ending. Where the harmony is given, check whether it pauses on V or returns to I. A single last melody note leaves several harmonizations possible.',
        'Сначала наметьте на слух границы и сосчитайте группы. При втором прослушивании сравните начала, ритм, регистр и фактуру. При третьем опишите окончания. Если дана гармония, проверьте, есть ли остановка на V или возвращение к I. Одну и ту же последнюю ноту мелодии можно гармонизовать по-разному.',
        'Höre zuerst auf Grenzen und zähle die Gruppen. Vergleiche beim zweiten Hören die Anfänge, den Rhythmus, das Register und den Satzklang. Beschreibe beim dritten Hören die Schlüsse. Prüfe bei gegebener Harmonie, ob sie auf V innehält oder zur I zurückkehrt. Ein einzelner Schlusston der Melodie lässt mehrere Harmonien zu.',
      ),
      t(
        'For a first lyric speak a line of four syllables. Put each on one note. Tap two beats per bar, then sing the line. Which syllable stands out in speech and which in song? Try a different order of words or pitches. Keep the version that better expresses your intention and say why.',
        'Для первой песни произнесите строку из четырёх слогов. Положите каждый на одну ноту. Простучите по две доли в такте, затем спойте строку. Какой слог выделяется в речи, какой в песне? Поменяйте порядок слов или высоты. Выберите вариант, который точнее передаёт ваш замысел, и объясните выбор.',
        'Sprich für dein erstes Lied eine Zeile mit vier Silben. Setze jede auf eine Note. Klopfe zwei Schläge pro Takt und singe die Zeile. Welche Silbe fällt beim Sprechen auf, welche beim Singen? Ändere Wortfolge oder Tonhöhen. Wähle die Fassung, die deine Absicht besser trifft, und begründe die Wahl.',
      ),
    ],
    guide: {
      question: t(
        'How can the same opening lead to two different endings?',
        'Как из одного начала получить два разных окончания?',
        'Wie führt derselbe Anfang zu zwei verschiedenen Schlüssen?',
      ),
      example: [
        t(
          'In C major count 1, 2 | 1, 2. Give each quarter note a syllable. Start both lines on degrees 1 and 3, C and E.',
          'В [[до]] мажоре считайте по две доли в такте. На каждую четверть приходится слог. Начните обе строки с I и III ступеней, [[до]] и [[ми]].',
          'Zähle in C-Dur 1, 2 | 1, 2. Auf jede Viertelnote kommt eine Silbe. Beginne beide Zeilen mit den Stufen 1 und 3, C und E.',
        ),
        t(
          'Sing Rain-y morn-ing on 1, 3 | 4, 5. Try IV–V under the last two notes F and G. The first line ends on the dominant.',
          'Спойте Ве-тер ды-шит на ступенях 1, 3 | 4, 5. Под последние ноты [[фа]] и [[соль]] подставьте IV–V. Первая строка останавливается на доминанте.',
          'Singe Wol-ken zie-hen auf 1, 3 | 4, 5. Probiere IV–V unter den letzten Tönen F und G. Die erste Zeile endet auf der Dominante.',
        ),
        t(
          'Sing Sun-lit win-dows on 1, 3 | 2, 1. Put V–I under D and C. The second line returns to the tonic. The matching start and changed end suggest A A′.',
          'Спойте Ли-стья слы-шат на ступенях 1, 3 | 2, 1. Под [[ре]] и [[до]] поставьте V–I. Вторая строка возвращается к тонике. Общее начало и изменённый конец подсказывают схему A A′.',
          'Singe Blät-ter tan-zen auf 1, 3 | 2, 1. Lege V–I unter D und C. Die zweite Zeile kehrt zur Tonika zurück. Gleicher Beginn und verändertes Ende ergeben A A′.',
        ),
        t(
          'Change the second opening to 5, 6 and keep its close. Would you label that line B? Point to the notes that support your choice.',
          'Замените начало второй строки на 5, 6 и сохраните её окончание. Стоит ли обозначить её B? Укажите звуки, на которых основан ваш выбор.',
          'Ändere den zweiten Anfang zu 5, 6 und behalte den Schluss bei. Würdest du diese Zeile B nennen? Zeige, welche Töne deine Entscheidung stützen.',
        ),
      ],
      listen: t(
        'Compare the two tunes first. Then listen to their last two chords separately and follow the bass.',
        'Сначала сравните напевы. Затем по отдельности прослушайте две заключительные пары аккордов и проследите за басом.',
        'Vergleiche zuerst die beiden Melodien. Höre dann die beiden Schlusswendungen getrennt und verfolge den Bass.',
      ),
      mistake: t(
        'A repeated opening does not guarantee an exact repeat. Compare all four notes before choosing A or A′.',
        'Одинаковое начало ещё не означает точного повтора. Сравните все четыре звука, прежде чем выбрать A или A′.',
        'Ein gleicher Anfang garantiert noch keine genaue Wiederholung. Vergleiche alle vier Töne vor der Wahl zwischen A und A′.',
      ),
      takeaways: [
        t(
          'Name the scale of the map and give one audible clue for every new letter.',
          'Назовите масштаб схемы и для каждой новой буквы укажите слышимый признак.',
          'Nenne die Ebene des Schemas und für jeden neuen Buchstaben ein hörbares Merkmal.',
        ),
        t(
          'Compare the cadences as well as the opening ideas.',
          'Сравнивайте и начала, и каденции.',
          'Vergleiche Anfangsgedanken und Kadenzen.',
        ),
        t(
          'Try the same words on another melody and explain what the change does.',
          'Попробуйте те же слова с другой мелодией. Объясните, что изменилось.',
          'Probiere dieselben Worte auf einer anderen Melodie und erkläre die Wirkung.',
        ),
      ],
    },
    sourceId: 'source-140',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 261.6255653005986, wave: 'triangle' },
    instructions: t(
      'Map a short tune. Then write two or three lines, place one syllable on each note and compare two possible endings.',
      'Разметьте короткий напев. Затем сочините две или три строки, положите на каждую ноту по слогу и сравните два окончания.',
      'Gliedere eine kurze Melodie. Schreibe dann zwei oder drei Zeilen, setze auf jede Note eine Silbe und vergleiche zwei Schlüsse.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-song-form',
      topicId: 'song-form',
      kind: 'study',
      label: t(
        'Read a form map',
        'Прочитайте схему формы',
        'Lies ein Formschema',
      ),
      sourceIds: [
        'source-140',
        'source-141',
        'source-142',
        'source-143',
        'source-144',
        'source-145',
        'source-146',
        'source-147',
        'source-148',
        'source-149',
        'source-150',
        'source-151',
        'source-152',
        'source-153',
        'source-114',
        'source-115',
      ],
    },
  ],
  concepts,
};
export default content;
