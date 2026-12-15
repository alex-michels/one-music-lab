import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'altered';
const shared = {
  version: 1,
  scopeId: 'chord-structure',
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
    relatedTopics: ['sevenths', 'cadences', 'chords', 'enharmonics'],
  };
}
const concepts = [
  term(
    761,
    'concept-761',
    t('Altered chord', 'Альтерированный аккорд', 'Alterierter Akkord'),
    t(
      'chromatic alteration',
      'хроматическая альтерация',
      'chromatische Alteration',
    ),
    t(
      'Here, a chord with a member raised or lowered chromatically relative to a stated model. Compare G–B–D–F with G–B–D♯–F. The fifth has changed. Check the continuation before assigning a function.',
      'Здесь аккорд, в котором звук хроматически повышен или понижен относительно указанного образца. Сравните [[соль]]–[[си]]–[[ре]]–[[фа]] и [[соль]]–[[си]]–[[ре-диез]]–[[фа]]. Изменилась квинта. Для вывода о функции проверьте продолжение.',
      'Hier ein Akkord, in dem ein Ton gegenüber einer angegebenen Grundform chromatisch erhöht oder erniedrigt ist. Vergleiche G–H–D–F und G–H–Dis–F. Die Quinte hat sich geändert. Prüfe für die Funktion die Fortsetzung.',
    ),
    'source-691',
    ['source-701'],
  ),
  term(
    762,
    'concept-762',
    t(
      'Altered dominant fifth',
      'Альтерированная квинта доминанты',
      'Alterierte Dominantquinte',
    ),
    t(
      'V7(♯5), V7(♭5)',
      'повышенная или пониженная квинта V7',
      'hoch- oder tiefalterierte Quinte der V7',
    ),
    t(
      'The fifth is counted from the dominant root. In C major the fifth of V is D, degree 2 of the key. D♯ can rise to E and D♭ can fall to C.',
      'Квинту отсчитывают от основного тона доминанты. В [[до]] мажоре квинта V — [[ре]], II ступень тональности. [[Ре-диез]] может пойти вверх к [[ми]], [[ре-бемоль]] вниз к [[до]].',
      'Zähle die Quinte vom Dominantgrundton aus. In C-Dur ist die Quinte der V das D, also die zweite Tonleiterstufe. Dis kann zu E steigen und Des zu C fallen.',
    ),
    'source-691',
    ['source-701'],
  ),
  term(
    763,
    'concept-763',
    t('Augmented triad', 'Увеличенное трезвучие', 'Übermäßiger Dreiklang'),
    t(
      'aug, augmented fifth, V+',
      'увеличенная квинта, ув. 5/3',
      'übermäßige Quinte, V+',
    ),
    t(
      'Two stacked major thirds. In E♭–G–B, the outer interval is an augmented fifth. The chord can represent an altered dominant or emerge from one moving voice over a held harmony.',
      'Две большие терции одна над другой. В [[ми-бемоль]]–[[соль]]–[[си]] по краям увеличенная квинта. Трезвучие может представлять изменённую доминанту или возникнуть из движения одного голоса на фоне выдержанной гармонии.',
      'Zwei übereinandergeschichtete große Terzen. Die Außentöne von Es–G–H bilden eine übermäßige Quinte. Der Klang kann eine alterierte Dominante vertreten oder durch eine bewegte Stimme über einer liegenden Harmonie entstehen.',
    ),
    'source-691',
  ),
  term(
    764,
    'concept-764',
    t(
      'Transpositional symmetry of a chord',
      'Симметрия аккорда при переносе',
      'Transpositionssymmetrie eines Akkords',
    ),
    t(
      'equal division of the octave',
      'равное деление октавы',
      'gleichteilige Oktave',
    ),
    t(
      'A shift smaller than an octave preserves the set of pitch classes. In twelve equal divisions, four semitones suffice for an augmented triad and three for a diminished seventh. Register, spelling and function can change.',
      'Сдвиг меньше октавы сохраняет набор высотных классов. В двенадцатиступенной равномерной темперации для увеличенного трезвучия достаточно четырёх полутонов, для уменьшённого септаккорда трёх. Регистр, написание и функция могут меняться.',
      'Eine Verschiebung unter einer Oktave erhält die Tonklassenmenge. Bei zwölf gleichen Oktavschritten genügen vier Halbtöne für den übermäßigen Dreiklang und drei für den verminderten Septakkord. Lage, Schreibweise und Funktion können wechseln.',
    ),
    'source-691',
    ['source-695'],
  ),
  term(
    765,
    'concept-765',
    t(
      'Symmetry of the diminished seventh chord',
      'Симметрия уменьшённого септаккорда',
      'Symmetrie des verminderten Septakkords',
    ),
    t(
      'fully diminished seventh, °7',
      'уменьшённый вводный септаккорд, ум. VII7',
      'verminderter Leittonseptakkord, °7',
    ),
    t(
      'Three stacked minor thirds put four notes at 0, 3, 6 and 9 semitones. Each pitch class can be spelled as a leading tone to a target one semitone higher. The choice of target needs context.',
      'Три малые терции подряд дают четыре звука на расстояниях 0, 3, 6 и 9 полутонов. Каждый можно записать как вводный тон к цели на полтона выше. Выбор цели зависит от контекста.',
      'Drei kleine Terzen übereinander ergeben vier Töne bei 0, 3, 6 und 9 Halbtönen. Jede Tonklasse lässt sich als Leitton zu einem Ziel einen Halbton höher schreiben. Der Zusammenhang bestimmt die Wahl des Ziels.',
    ),
    'source-695',
    ['source-694', 'source-700'],
  ),
  term(
    766,
    'concept-766',
    t(
      'Enharmonic reinterpretation',
      'Энгармоническое переосмысление',
      'Enharmonische Umdeutung',
    ),
    t(
      'respelling, enharmonic pivot',
      'энгармоническая замена аккорда',
      'Umdeutung eines Akkords',
    ),
    t(
      'A sound takes on another role through a new spelling and continuation. A♭–F♯ can open outward to G in two registers. The same keys written A♭–G♭ can form the root and seventh of a dominant leading to D♭.',
      'Звучание получает другую роль при новой записи и продолжении. [[Ля-бемоль]]–[[фа-диез]] могут разойтись к [[соль]] в двух регистрах. Те же клавиши как [[ля-бемоль]]–[[соль-бемоль]] могут стать основным тоном и септимой доминанты к [[ре-бемоль]].',
      'Ein Klang erhält durch andere Schreibweise und Fortsetzung eine neue Rolle. As–Fis kann sich zum G in zwei Lagen öffnen. Dieselben Tasten als As–Ges können Grundton und Septime der Dominante zu Des sein.',
    ),
    'source-696',
    ['source-695'],
  ),
  term(
    767,
    'concept-767',
    t(
      'Augmented sixth chord',
      'Аккорд с увеличенной секстой',
      'Übermäßiger Sextakkord',
    ),
    t(
      'augmented sixth sonority',
      'увеличенный секстаккорд, ув. 6',
      'Klang mit übermäßiger Sexte',
    ),
    t(
      'In the models here, lowered 6 and raised 4, counted against major, form an augmented sixth. Each moves a semitone outward to 5. The interval gives the family its name. The Italian, French and German nicknames describe the filling.',
      'Здесь пониженная VI и повышенная IV ступени относительно мажора образуют увеличенную сексту. Каждый звук идёт наружу на полтона к V ступени. Название семейства дано по интервалу. Названия итальянская, французская и немецкая указывают на заполнение.',
      'Hier bilden die gegenüber Dur erniedrigte sechste und erhöhte vierte Stufe eine übermäßige Sexte. Beide gehen je einen Halbton nach außen zur fünften Stufe. Die Bezeichnungen italienisch, französisch und deutsch beschreiben die Füllung.',
    ),
    'source-692',
    ['source-693', 'source-697'],
  ),
  term(
    768,
    'concept-768',
    t('Italian sixth', 'Итальянская секста', 'Italienische Sexte'),
    t(
      'It+6, Italian augmented sixth',
      'итальянский увеличенный секстаккорд, It+6',
      'italienischer Sextakkord, It+6',
    ),
    t(
      'In C, A♭–C–F♯. In the four-voice model C is doubled. One copy descends to B, the other rises to D as the outer voices move outward to G in different octaves.',
      'Относительно [[до]] берутся [[ля-бемоль]]–[[до]]–[[фа-диез]]. В четырёхголосном примере [[до]] удвоено. Одно [[до]] идёт вниз к [[си]], другое вверх к [[ре]]. Крайние голоса приходят на [[соль]] в разных октавах.',
      'Bezogen auf C erklingen As–C–Fis. Im vierstimmigen Modell ist C verdoppelt. Ein C fällt zu H, das andere steigt zu D. Die Außenstimmen erreichen G in verschiedenen Oktaven.',
    ),
    'source-692',
    ['source-693'],
  ),
  term(
    769,
    'concept-769',
    t('French sixth', 'Французская секста', 'Französische Sexte'),
    t(
      'Fr+6, French augmented sixth',
      'французский увеличенный секстаккорд, Fr+6',
      'französischer Sextakkord, Fr+6',
    ),
    t(
      'In C, A♭–C–D–F♯. Degree 2 distinguishes this form from the Italian and German models. It can stay in place as the fifth of the dominant.',
      'Относительно [[до]] берутся [[ля-бемоль]]–[[до]]–[[ре]]–[[фа-диез]]. II ступень отличает этот вариант от итальянского и немецкого. Она может остаться на месте как квинта доминанты.',
      'Bezogen auf C erklingen As–C–D–Fis. Die zweite Stufe unterscheidet diese Form vom italienischen und deutschen Modell. Sie kann als Dominantquinte liegen bleiben.',
    ),
    'source-692',
    ['source-693'],
  ),
  term(
    770,
    'concept-770',
    t('German sixth', 'Немецкая секста', 'Deutsche Sexte'),
    t(
      'Ger+6, German augmented sixth',
      'немецкий увеличенный секстаккорд, Ger+6',
      'deutscher Sextakkord, Ger+6',
    ),
    t(
      'In C, A♭–C–E♭–F♯. The fifth A♭–E♭ can move in parallel to G–D. In C minor, holding C and E♭ over the arriving G delays the final steps to B and D.',
      'Относительно [[до]] берутся [[ля-бемоль]]–[[до]]–[[ми-бемоль]]–[[фа-диез]]. Квинта [[ля-бемоль]]–[[ми-бемоль]] может параллельно перейти в [[соль]]–[[ре]]. В [[до]] миноре можно сохранить [[до]] и [[ми-бемоль]] над новым басом [[соль]] и лишь затем перейти к [[си]] и [[ре]].',
      'Bezogen auf C erklingen As–C–Es–Fis. Die Quinte As–Es kann parallel nach G–D gehen. In c-Moll können C und Es über dem neuen Bass G liegen bleiben und erst danach zu H und D gehen.',
    ),
    'source-692',
    ['source-696'],
  ),
  term(
    771,
    'concept-771',
    t(
      'Predominant role',
      'Преддоминантовая функция',
      'Prädominantische Funktion',
    ),
    t('preparation of V', 'подготовка доминанты', 'Vorbereitung der Dominante'),
    t(
      'A role defined by preparing the dominant. Here the augmented sixth directs two voices to the root of V. In these examples a chord can prepare V even if a cadential six-four intervenes.',
      'Роль аккорда, подготавливающего доминанту. Здесь увеличенная секста направляет два голоса к основному тону V. Подготовка сохраняется, даже когда перед V появляется кадансовый квартсекстаккорд.',
      'Aufgabe eines Akkords, der die Dominante vorbereitet. Hier lenkt die übermäßige Sexte zwei Stimmen zum Dominantgrundton. Diese Vorbereitung kann über den Kadenzquartsextakkord zur V führen.',
    ),
    'source-693',
    ['source-697'],
  ),
  term(
    772,
    'concept-772',
    t(
      'Cadential six-four',
      'Кадансовый квартсекстаккорд',
      'Kadenzquartsextakkord',
    ),
    t('cadential 6/4', 'К64, кадансовый 6/4', 'kadenzierender Quartsextakkord'),
    t(
      'Here, a fourth and sixth above the dominant bass step down to the third and fifth. In C minor hold G in the bass while C falls to B and E♭ to D. This delays the dominant and helps separate the two fifths after the German sixth.',
      'Здесь кварта и секста над доминантовым басом спускаются на ступень к терции и квинте. В [[до]] миноре при басе [[соль]] звук [[до]] идёт к [[си]], а [[ми-бемоль]] к [[ре]]. Так при разрешении немецкой сексты две квинты разделяются.',
      'Hier gehen Quarte und Sexte über dem Dominantbass stufenweise in Terz und Quinte über. In c-Moll bleibt G im Bass, während C zu H und Es zu D fällt. So werden nach der deutschen Sexte die beiden Quinten getrennt.',
    ),
    'source-692',
    ['source-697'],
  ),
  term(
    773,
    'concept-773',
    t(
      'Parallel perfect fifths',
      'Параллельные чистые квинты',
      'Parallele reine Quinten',
    ),
    t('consecutive fifths', 'квинтовые параллели', 'Quintparallelen'),
    t(
      'Two voices move in the same direction from one perfect fifth to another. In the direct German resolution the bass and tenor both descend by semitone. Many counterpoint exercises avoid this motion. Repertoire also contains exceptions.',
      'Два голоса идут в одну сторону от одной чистой квинты к другой. При прямом разрешении немецкой сексты в опыте бас и тенор спускаются на полтона. Во многих учебных работах такого хода избегают. В репертуаре встречаются исключения.',
      'Zwei Stimmen gehen gleichgerichtet von einer reinen Quinte zur nächsten. Bei der direkten Auflösung der deutschen Sexte sinken Bass und Tenor hier je einen Halbton. Viele Satzübungen vermeiden das. Im Repertoire gibt es Ausnahmen.',
    ),
    'source-692',
    ['source-693', 'source-702'],
  ),
  term(
    774,
    'concept-774',
    t(
      'Chromatic lower neighbor',
      'Нижний хроматический вспомогательный звук',
      'Chromatischer unterer Wechselton',
    ),
    t(
      'lower neighbour, auxiliary tone',
      'нижний вспомогательный тон',
      'untere Nebennote',
    ),
    t(
      'One voice steps down a semitone and returns. In the C minor example C–B–C moves over held E♭ and G. At the middle of the figure the vertical notes form an augmented triad.',
      'Голос спускается на полтона и возвращается. В примере в [[до]] миноре на фоне [[ми-бемоль]] и [[соль]] проходит оборот [[до]]–[[си]]–[[до]]. В середине по вертикали возникает увеличенное трезвучие.',
      'Eine Stimme sinkt um einen Halbton und kehrt zurück. Im c-Moll-Beispiel erklingt C–H–C über liegendem Es und G. In der Mitte entsteht ein übermäßiger Dreiklang.',
    ),
    'source-691',
  ),
  term(
    775,
    'concept-775',
    t(
      'Incomplete dominant seventh',
      'Неполный доминантсептаккорд',
      'Unvollständiger Dominantseptakkord',
    ),
    t('V7 without fifth', 'доминантсептаккорд без квинты', 'V7 ohne Quinte'),
    t(
      'The fifth is omitted and the root doubled in this four-part model. G–B–F–G keeps the leading tone B and seventh F, which move to C and E. One G stays as the tonic fifth.',
      'В этом четырёхголосном варианте квинта пропущена, основной тон удвоен. В [[соль]]–[[си]]–[[фа]]–[[соль]] сохранены вводный тон [[си]] и септима [[фа]]. Они идут к [[до]] и [[ми]], одно [[соль]] остаётся как квинта тоники.',
      'Im vierstimmigen Modell fehlt die Quinte, der Grundton ist verdoppelt. G–H–F–G behält Leitton H und Septime F. Sie gehen zu C und E. Ein G bleibt als Tonikaquinte liegen.',
    ),
    'source-698',
  ),
  term(
    776,
    'concept-776',
    t(
      'Rootless dominant seventh',
      'Доминантсептаккорд без основного тона',
      'Verkürzter Dominantseptakkord',
    ),
    t(
      'implied root of V7',
      'сокращённая доминанта, пропуск примы',
      'fehlender Dominantgrundton',
    ),
    t(
      'A functional interpretation of B–D–F in C supplies G as an implied dominant root. With D in the bass the sounding triad is vii°⁶. State whether you are naming the played notes or the implied harmony.',
      'Одна функциональная трактовка [[си]]–[[ре]]–[[фа]] в [[до]] мажоре подразумевает основной тон доминанты [[соль]]. При басе [[ре]] звучит vii°⁶. Уточните, называете ли вы реальные звуки или подразумеваемую гармонию.',
      'Eine funktionale Deutung von H–D–F in C-Dur ergänzt G als gedachten Dominantgrundton. Mit D im Bass erklingt der Dreiklang vii°⁶. Gib an, ob du die klingenden Töne oder die gedachte Harmonie benennst.',
    ),
    'source-699',
    ['source-702'],
  ),
  term(
    777,
    'concept-777',
    t(
      'Rootless dominant minor ninth',
      'Малый доминантнонаккорд без основного тона',
      'Verkürzter Dominantseptnonenakkord mit kleiner None',
    ),
    t(
      'rootless V7(♭9), Dᵛ',
      'малый доминантовый нонаккорд, Dᵛ',
      'Dv, Dᵛ, verkürzter kleiner Dominantnonenakkord',
    ),
    t(
      'In one German functional convention Dᵛ stands for a dominant chord with minor ninth and an implied root. B–D–F–A♭ over an implied G illustrates this in C minor. The four sounding notes also spell vii°7.',
      'В одной немецкой функциональной записи Dᵛ означает доминанту с малой ноной без основного тона. В [[до]] миноре это [[си]]–[[ре]]–[[фа]]–[[ля-бемоль]] при подразумеваемом [[соль]]. По ступеням четыре звука дают vii°7.',
      'In einer deutschen Funktionsschreibweise meint Dᵛ einen Dominantseptnonenakkord mit kleiner None und gedachtem Grundton. In c-Moll ergibt das H–D–F–As über einem gedachten G. Die klingenden Töne lassen sich auch als vii°7 lesen.',
    ),
    'source-700',
    ['source-694', 'source-703'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'H02',
    prerequisites: ['sevenths', 'cadences'],
    roadmapIds: ['160', '161', '162', '163', '164', '165'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-altered'],
    conceptIds: concepts.map((c) => c.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sevenths', 'cadences'],
    title: t(
      'How a chord finds its function',
      'Как определить функцию аккорда',
      'Die Funktion eines Akkords bestimmen',
    ),
    category: t(
      'Alteration and symmetry',
      'Альтерация и симметрия',
      'Alteration und Symmetrie',
    ),
    summary: t(
      'Trace altered fifths and augmented sixths. Compare two destinations for the same keys and explain what a missing chord member changes.',
      'Проследите за альтерированными квинтами и увеличенными секстами. Сравните два разрешения одних клавиш и объясните роль пропущенного звука.',
      'Verfolge alterierte Quinten und übermäßige Sexten. Vergleiche zwei Auflösungen derselben Tasten und erkläre, was ein fehlender Akkordton verändert.',
    ),
    formula: t(
      'Semitones · augmented triad 0–4–8 · diminished seventh 0–3–6–9',
      'Полутоны · увеличенное трезвучие 0–4–8 · уменьшённый септаккорд 0–3–6–9',
      'Halbtöne · übermäßiger Dreiklang 0–4–8 · verminderter Septakkord 0–3–6–9',
    ),
    paragraphs: [
      t(
        'Read a chord twice. First name the intervals above its root. Then follow each voice to the next chord. In Western tonal music the first reading gives a shape, the second offers evidence for a function. In the lab each column is a chord and each row a voice. Count the steps from the marked column to the next one. A positive number means up, a negative number down.',
        'Прочитайте аккорд дважды. Сначала назовите интервалы от основного тона. Затем проследите каждый голос до следующего аккорда. В западной тональной музыке так можно различить строение и функцию. В лаборатории каждый столбец — аккорд, каждая строка — голос. Считайте полутоны от отмеченного столбца к следующему. Плюс означает ход вверх, минус вниз.',
        'Lies einen Akkord zweimal. Benenne zuerst die Intervalle über dem Grundton. Verfolge dann jede Stimme zum nächsten Akkord. In westlicher tonaler Musik erkennst du so den Aufbau und findest Hinweise auf die Funktion. Im Labor zeigt jede Spalte einen Akkord und jede Zeile eine Stimme. Zähle die Halbtöne von der markierten zur nächsten Spalte. Plus bedeutet aufwärts, Minus abwärts.',
      ),
      t(
        'An alteration changes a note chromatically against a reference chord. In C major the dominant seventh is G–B–D–F. Raise its fifth to D♯ and let it rise again to E. Lower it to D♭ and let it continue down to C. In both paths B rises to C and F falls to E. In V7(♯5) the 5 counts from G, the chord root. D is degree 2 of the key.',
        'При альтерации звук исходного аккорда хроматически изменяют. В [[до]] мажоре доминантсептаккорд — [[соль]]–[[си]]–[[ре]]–[[фа]]. Повысьте его квинту до [[ре-диез]] и ведите дальше к [[ми]]. Понизьте её до [[ре-бемоль]] и идите вниз к [[до]]. В обоих вариантах [[си]] идёт вверх к [[до]], [[фа]] вниз к [[ми]]. В V7(♯5) цифра 5 отсчитывается от основного тона аккорда [[соль]]. В тональности звук [[ре]] — II ступень.',
        'Bei einer Alteration wird ein Ton eines Ausgangsakkords chromatisch verändert. In C-Dur lautet der Dominantseptakkord G–H–D–F. Erhöhe seine Quinte zu Dis und führe sie weiter zu E. Erniedrige sie zu Des und führe sie abwärts zu C. Beide Male steigt H zu C und F fällt zu E. Die 5 in V7(♯5) zählt vom Akkordgrundton G aus. D ist die zweite Tonleiterstufe.',
      ),
      t(
        'Play E♭–G–B. Two major thirds give an augmented triad. In twelve equal divisions of the octave, moving the three notes up four semitones preserves their pitch classes. The gap from B to the next E♭ also sounds four semitones wide. Count the letters B–C–D–E, though. It is written as a diminished fourth. To find the root, check the spelling and destination.',
        'Возьмите [[ми-бемоль]]–[[соль]]–[[си]]. Две большие терции дают увеличенное трезвучие. В равномерной темперации с двенадцатью ступенями сдвиг на четыре полутона сохраняет набор высотных классов. От [[си]] до следующего [[ми-бемоль]] тоже четыре полутона. Но по названиям [[си]]–[[до]]–[[ре]]–[[ми]] это уменьшённая кварта. Для выбора основного тона проверьте запись и разрешение.',
        'Spiele Es–G–H. Zwei große Terzen bilden einen übermäßigen Dreiklang. Bei zwölf gleichen Oktavschritten erhält die Verschiebung um vier Halbtöne die Tonklassenmenge. Von H bis zum nächsten Es sind es ebenfalls vier Halbtöne. Zähle die Stammtöne H–C–D–E. Geschrieben ist es eine verminderte Quarte. Prüfe für den Grundton Schreibweise und Auflösung.',
      ),
      t(
        'Compare the first two examples. In A♭ major the upper voice moves B♭–B–C. The chord on E♭ acquires a raised fifth on the way from V to I. In C minor hold E♭ and G and play C–B–C above them. This time the augmented chord arises from a lower neighbor within the tonic in first inversion. The middle chords sound identical. The bass and the path into the chord help distinguish the two readings.',
        'Сравните первые два примера. В [[ля-бемоль]] мажоре верхний голос идёт [[си-бемоль]]–[[си]]–[[до]]. В аккорде от [[ми-бемоль]] повышается квинта на пути от доминанты к тонике. В [[до]] миноре удерживайте [[ми-бемоль]] и [[соль]], сверху сыграйте [[до]]–[[си]]–[[до]]. Теперь увеличенное трезвучие возникает из-за нижнего вспомогательного звука на фоне тоники в первом обращении. Средние аккорды звучат одинаково. Их роль помогают различить бас и подход к аккорду.',
        'Vergleiche die ersten beiden Beispiele. In As-Dur geht die Oberstimme B–H–C. Der Akkord auf Es erhält auf dem Weg von der Dominante zur Tonika eine erhöhte Quinte. Halte in c-Moll Es und G und spiele C–H–C darüber. Nun entsteht der übermäßige Dreiklang durch einen unteren Wechselton innerhalb der Tonika in erster Umkehrung. Die mittleren Akkorde klingen gleich. Bass und Hinführung helfen bei der Deutung.',
      ),
      t(
        'Stack minor thirds B–D–F–A♭. The diminished seventh chord divides the octave into four equal sounding gaps. Any member can be respelled as a leading tone. In example 3 B rises to C and A♭ falls to G. In example 4 write C♭ instead of B. D–F–A♭–C♭ now makes D the leading tone to E♭. C♭ is the chordal seventh and falls to B♭. The alto reverses direction on the same starting key.',
        'Сложите малые терции [[си]]–[[ре]]–[[фа]]–[[ля-бемоль]]. Уменьшённый септаккорд делит октаву на четыре равных по звучанию промежутка. Любой из его звуков можно записать как вводный тон. В примере 3 [[си]] поднимается к [[до]], [[ля-бемоль]] спускается к [[соль]]. В примере 4 замените [[си]] на [[до-бемоль]]. В [[ре]]–[[фа]]–[[ля-бемоль]]–[[до-бемоль]] вводный тон уже [[ре]], он идёт к [[ми-бемоль]]. Септима [[до-бемоль]] опускается к [[си-бемоль]]. Альт идёт с той же клавиши в другую сторону.',
        'Schichte kleine Terzen H–D–F–As. Der verminderte Septakkord teilt die Oktave in vier gleich klingende Abstände. Jeder Ton lässt sich als Leitton schreiben. In Beispiel 3 steigt H zu C und As fällt zu G. Schreibe in Beispiel 4 Ces anstelle von H. In D–F–As–Ces ist D der Leitton zu Es. Die Akkordseptime Ces fällt zu B. Der Alt wechselt auf derselben Ausgangstaste die Richtung.',
      ),
      t(
        'Now prepare the dominant of C minor. Start with A♭ below F♯. Six letter names and ten semitones make an augmented sixth. Move A♭ down to G and F♯ up to the G above it. This opening into an octave is the basic model. In the lab the top voice sits an extra octave higher. Count 22 semitones opening into 24. A progression to V7 can treat F♯ differently, taking it down to F.',
        'Теперь подготовьте доминанту [[до]] минора. Возьмите [[ля-бемоль]], выше [[фа-диез]]. Шесть ступеней и десять полутонов дают увеличенную сексту. Спуститесь от [[ля-бемоль]] на [[соль]], поднимитесь от [[фа-диез]] на верхнее [[соль]]. Основная модель — расхождение в октаву. В опыте верхний голос ещё на октаву выше, поэтому 22 полутона расходятся в 24. При движении к V7 возможен другой ход, от [[фа-диез]] вниз к [[фа]].',
        'Bereite nun die Dominante von c-Moll vor. Nimm As und darüber Fis. Sechs Stammtöne und zehn Halbtöne ergeben eine übermäßige Sexte. Führe As abwärts nach G und Fis aufwärts zum höheren G. Das Grundmodell öffnet sich zur Oktave. Im Versuch liegt die Oberstimme eine weitere Oktave höher. Aus 22 Halbtönen werden 24. Beim Weg zum Dominantseptakkord kann Fis auch zu F sinken.',
      ),
      t(
        'Identify the inner notes. All three forms contain C. The Italian sixth doubles C in our four voices. The French adds D, held as the fifth of V. The German adds E♭. These names are conventional labels for the filling. They do not identify the country where the music originated. The sixth in the name refers to an interval, so do not assume a first-inversion triad.',
        'Разберите средние голоса. Во всех трёх видах есть [[до]]. В итальянской сексте у нас [[до]] удвоено. Во французской добавлено [[ре]], которое остаётся как квинта доминанты. В немецкой добавлено [[ми-бемоль]]. Это условные названия для разных заполнений интервала. Страну происхождения музыки они не указывают. Секста в названии указывает на интервал. Автоматически считать аккорд первым обращением трезвучия нельзя.',
        'Prüfe die Mittelstimmen. Alle drei Formen enthalten C. Bei der italienischen Sexte verdoppeln wir C. Die französische fügt D hinzu, das als Dominantquinte liegen bleibt. Die deutsche ergänzt Es. Diese Namen beschreiben die Füllung. Auf das Herkunftsland der Musik lässt sich daraus nicht schließen. Die Sexte im Namen meint das Intervall. Sie legt keine erste Dreiklangsumkehrung fest.',
      ),
      t(
        'Compare examples 7 and 8. In the direct German resolution A♭–E♭ moves to G–D. The bass and tenor give parallel perfect fifths. To avoid them, hold C and E♭ while the bass moves first. Over G, the fourth C and sixth E♭ then descend to B and D. This intermediate step is a cadential six-four. Many writing exercises use it. Actual pieces also take other routes.',
        'Сопоставьте примеры 7 и 8. При прямом разрешении немецкой сексты [[ля-бемоль]]–[[ми-бемоль]] переходит в [[соль]]–[[ре]]. Между басом и тенором возникают параллельные чистые квинты. Чтобы их избежать, сохраните [[до]] и [[ми-бемоль]], пока сдвигается бас. Над [[соль]] кварта [[до]] и секста [[ми-бемоль]] затем спускаются к [[си]] и [[ре]]. Промежуточный аккорд — кадансовый квартсекстаккорд. Так часто пишут в упражнениях. В произведениях встречаются и другие решения.',
        'Vergleiche die Beispiele 7 und 8. Bei der direkten Auflösung der deutschen Sexte geht As–Es nach G–D. Bass und Tenor bilden parallele reine Quinten. Um sie zu vermeiden, halte C und Es, während der Bass zuerst weitergeht. Über G sinken die Quarte C und die Sexte Es dann zu H und D. Der Zwischenschritt ist ein Kadenzquartsextakkord. Viele Satzübungen nutzen diesen Weg. Im Repertoire gibt es weitere Lösungen.',
      ),
      t(
        'In example 9 respell F♯ as G♭. A♭–C–E♭–G♭ is a dominant seventh leading to D♭ major. The top note now falls to F. Compare the sound of the marked chord in 7 and 9 before playing the complete progressions. A composer can use such a reinterpretation to change key. Our short examples compare two possible continuations.',
        'В примере 9 перепишите [[фа-диез]] как [[соль-бемоль]]. Получится [[ля-бемоль]]–[[до]]–[[ми-бемоль]]–[[соль-бемоль]], доминантсептаккорд к [[ре-бемоль]] мажору. Верхний голос теперь идёт вниз к [[фа]]. В примерах 7 и 9 сравните сначала звучание отмеченного аккорда, затем весь ход. Такое переосмысление можно использовать для смены тональности. В опыте сопоставлены два коротких продолжения.',
        'Schreibe in Beispiel 9 Fis als Ges. As–C–Es–Ges ist ein Dominantseptakkord zu Des-Dur. Die Oberstimme fällt jetzt zu F. Vergleiche bei 7 und 9 zuerst den markierten Akkord, dann die ganzen Folgen. Eine solche Umdeutung kann zur Modulation dienen. Der Versuch stellt zwei kurze Fortsetzungen gegenüber.',
      ),
      t(
        'In C major compare complete G–B–D–F with G–B–F–G. In the latter the fifth is missing, the root doubled. B rises, F falls and the upper G stays, completing the tonic C–E–G. Now play B–D–F with D in the bass. This is the leading-tone triad in first inversion, vii°⁶. In one German functional reading it represents V7 with an implied root G. In example 14 the tenor F steps up to G as the bass descends.',
        'В [[до]] мажоре сравните полный [[соль]]–[[си]]–[[ре]]–[[фа]] с [[соль]]–[[си]]–[[фа]]–[[соль]]. Во втором случае пропущена квинта и удвоен основной тон. [[Си]] идёт вверх, [[фа]] вниз, верхнее [[соль]] остаётся, и тоника [[до]]–[[ми]]–[[соль]] полна. Теперь возьмите [[си]]–[[ре]]–[[фа]] с [[ре]] в басу. Это первое обращение вводного трезвучия vii°⁶. В одной немецкой функциональной трактовке оно представляет V7 с подразумеваемым [[соль]]. В примере 14 тенор [[фа]] идёт вверх на [[соль]] при нисходящем басе.',
        'Vergleiche in C-Dur das vollständige G–H–D–F mit G–H–F–G. Im zweiten Fall fehlt die Quinte und der Grundton ist verdoppelt. H steigt, F fällt und das obere G bleibt für die vollständige Tonika C–E–G liegen. Spiele jetzt H–D–F mit D im Bass. Das ist der Leittondreiklang in erster Umkehrung, vii°⁶. Eine deutsche Funktionsdeutung liest ihn als verkürzten V7 mit gedachtem G. In Beispiel 14 steigt der Tenor von F zu G bei fallendem Bass.',
      ),
      t(
        'In C minor add an imagined G below B–D–F–A♭. G to A♭ above the octave is a minor ninth. The symbol Dᵛ in a German convention means this dominant minor ninth without its root. The four sounding notes also spell vii°7. Try the added root in examples 3 and 14. Separate what the score contains from what you infer. On a new example give a chord name, two voice movements and one possible alternative.',
        'В [[до]] миноре мысленно добавьте [[соль]] под [[си]]–[[ре]]–[[фа]]–[[ля-бемоль]]. От [[соль]] до [[ля-бемоль]] через октаву малая нона. Знак Dᵛ в одной немецкой системе означает такой малый доминантнонаккорд без основного тона. По ступеням четыре звучащие ноты дают vii°7. Проверьте добавление основы в примерах 3 и 14. Отделяйте написанное от подразумеваемого. В новом примере назовите аккорд, два хода голосов и возможную иную трактовку.',
        'Ergänze in c-Moll gedanklich ein G unter H–D–F–As. Von G zum As über der Oktave ergibt sich eine kleine None. Das Zeichen Dᵛ steht in einer deutschen Funktionsschreibweise für diesen verkürzten Dominantseptnonenakkord mit kleiner None. Die vier klingenden Töne ergeben auch vii°7. Erprobe den ergänzten Grundton in 3 und 14. Trenne Notenbild und Deutung. Nenne in einem neuen Beispiel den Akkord, zwei Stimmbewegungen und eine mögliche Alternative.',
      ),
    ],
    guide: {
      question: t(
        'How can the same E♭–G–B support a dominant and an embellishment of a minor tonic?',
        'Как одни и те же [[ми-бемоль]]–[[соль]]–[[си]] могут быть доминантой и возникать при украшении минорной тоники?',
        'Wie kann dasselbe Es–G–H als Dominante und als Umspielung einer Molltonika auftreten?',
      ),
      example: [
        t(
          'In the first two versions compare the marked chord alone. Both have E♭, G, E♭ and B from the bass up.',
          'В первых двух вариантах сравните только отмеченный аккорд. В обоих от баса идут [[ми-бемоль]], [[соль]], [[ми-бемоль]] и [[си]].',
          'Vergleiche in den ersten beiden Varianten nur den markierten Klang. In beiden stehen vom Bass aufwärts Es, G, Es und H.',
        ),
        t(
          'In version 1 trace B♭–B–C. The bass drops from E♭ to A♭ at the end. The raised fifth of V reaches the third of I.',
          'В варианте 1 проследите за [[си-бемоль]]–[[си]]–[[до]]. Бас в конце спускается от [[ми-бемоль]] к [[ля-бемоль]]. Повышенная квинта доминанты приходит в терцию тоники.',
          'Verfolge in Variante 1 die Linie B–H–C. Am Ende fällt der Bass von Es zu As. Die erhöhte Quinte der V erreicht die Terz der I.',
        ),
        t(
          'In version 2 follow C–B–C. The other three voices stay. The middle chord comes from a lower neighbor within the tonic.',
          'В варианте 2 прочтите [[до]]–[[си]]–[[до]]. Три других голоса остаются. Средний аккорд возникает из-за вспомогательного звука на фоне тоники.',
          'Lies in Variante 2 die Linie C–H–C. Die anderen drei Stimmen bleiben liegen. Der mittlere Klang entsteht durch einen unteren Wechselton innerhalb der Tonika.',
        ),
      ],
      listen: t(
        'Compare the bass and soprano separately in the first two progressions. In the last two examples check whether the highest note rises or falls.',
        'Сопоставьте отдельно бас и сопрано в первых двух последовательностях. В последних двух примерах проверьте, идёт ли верхний голос вверх или вниз.',
        'Vergleiche Bass und Sopran in den ersten beiden Folgen einzeln. Prüfe in den letzten beiden Beispielen, ob die Oberstimme steigt oder fällt.',
      ),
      mistake: t(
        'The plus sign describes the triad. To argue for dominant function, identify a destination and show how the voices approach it.',
        'Плюс указывает на вид трезвучия. Для обоснования доминантовой функции назовите цель и покажите, как голоса к ней подходят.',
        'Das Pluszeichen beschreibt den Dreiklang. Begründe die Dominantfunktion mit einem Ziel und dem Weg der Stimmen dorthin.',
      ),
      takeaways: [
        t(
          'Count a chordal fifth from the root and a scale degree from the tonic.',
          'Квинту аккорда считайте от основного тона, ступень лада от тоники.',
          'Zähle die Akkordquinte vom Grundton, die Tonleiterstufe von der Tonika aus.',
        ),
        t(
          'In an augmented sixth, check the two outward steps and identify the inner notes.',
          'У увеличенной сексты проверьте два расходящихся хода и определите средние звуки.',
          'Prüfe bei einer übermäßigen Sexte die beiden Schritte nach außen und bestimme die Mitteltöne.',
        ),
        t(
          'Name the notes present before adding an implied root to your analysis.',
          'Назовите звучащие ноты до того, как добавите в анализ подразумеваемый основной тон.',
          'Benenne die klingenden Töne, bevor du einen gedachten Grundton ergänzt.',
        ),
      ],
    },
    sourceId: 'source-691',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'triangle' },
    instructions: t(
      'Change the resolution and follow one voice. Transpose the model, measure a step and explain the role of the chord.',
      'Измените разрешение и проследите один голос. Перенесите модель, измерьте ход и объясните роль аккорда.',
      'Wechsle die Auflösung und verfolge eine Stimme. Transponiere das Modell, miss einen Schritt und erkläre die Rolle des Akkords.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-altered',
      topicId: 'altered',
      kind: 'study',
      label: t(
        'Alteration, spelling and function',
        'Альтерация, написание и функция',
        'Alteration, Schreibweise und Funktion',
      ),
      sourceIds: [
        'source-691',
        'source-692',
        'source-693',
        'source-694',
        'source-695',
        'source-696',
        'source-697',
        'source-698',
        'source-699',
        'source-700',
        'source-701',
        'source-702',
        'source-703',
      ],
    },
  ],
  concepts,
};
export default content;
