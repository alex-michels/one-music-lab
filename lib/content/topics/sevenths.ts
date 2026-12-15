import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  version: 1,
  scopeId: 'chord-structure',
  prerequisites: [],
  locales: ['en', 'ru', 'de'],
} satisfies Partial<Concept>;
const topicId = 'sevenths';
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
    relatedTopics: ['chords', 'cadences'],
    sourceId,
    furtherSourceIds,
  };
}
const concepts = [
  term(
    731,
    t('Seventh chord', 'Септаккорд', 'Septakkord'),
    t(
      'Four-note tertian chord',
      'Септаккорд в основном виде',
      'Vierklang in Terzschichtung',
    ),
    t(
      'Four different notes that can be stacked as three consecutive thirds. The members retain the names root, third, fifth and seventh when the bass changes.',
      'Четыре разных звука, которые можно выстроить в три последовательные терции. При смене баса аккордовые тоны сохраняют названия примы, терции, квинты и септимы.',
      'Vier verschiedene Töne, die sich als drei aufeinanderfolgende Terzen ordnen lassen. Grundton, Terz, Quinte und Septime behalten ihre Namen beim Basswechsel.',
    ),
    'source-660',
    'source-651',
  ),
  term(
    732,
    t('Chordal dissonance', 'Аккордовый диссонанс', 'Akkordeigene Dissonanz'),
    t(
      'Dissonant chord member',
      'Диссонанс в составе аккорда',
      'Dissonanter Akkordton',
    ),
    t(
      'A dissonant relation involving a chord member. In our tonal cadence the seventh belongs to the chord and moves down a step. The treatment depends on the musical idiom.',
      'Диссонирующее интервальное отношение с участием аккордового тона. В нашем тональном обороте септима входит в аккорд и идёт на ступень вниз. Обращение с диссонансом зависит от стиля.',
      'Dissonantes Intervall mit einem Akkordton. In unserer tonalen Kadenz gehört die Septime zum Akkord und fällt um eine Stufe. Die Behandlung hängt vom Stil ab.',
    ),
    'source-653',
    'source-698',
  ),
  term(
    733,
    t('Chordal seventh', 'Септимовый тон', 'Akkordseptime'),
    t('Seventh above the root', 'Септима аккорда', 'Septimton'),
    t(
      'Member numbered seven from the root, even if it is in the bass. In G–B–D–F it is F. Compare the scale degree of F in C major, which is four.',
      'Тон на расстоянии септимы от основного в терцовом ряду. У [[соль]] – [[си]] – [[ре]] – [[фа]] это [[фа]], даже если опустить его в бас. В [[до]] мажоре он же будет четвёртой ступенью.',
      'Siebter Ton vom Grundton aus gezählt, auch wenn er im Bass liegt. In G–H–D–F ist es F. In C-Dur ist F zugleich die vierte Stufe.',
    ),
    'source-660',
    'source-651',
  ),
  term(
    734,
    t(
      'First inversion of a seventh chord',
      'Квинтсекстаккорд',
      'Quintsextakkord',
    ),
    t(
      'Six-five chord',
      'Первое обращение септаккорда',
      'Erste Umkehrung des Septakkords',
    ),
    t(
      'The third is the bass. In the compact position a third, fifth and sixth lie above it. The abbreviated figures are 6/5.',
      'В басу терция аккорда. В тесном виде над этим басом находятся терция, квинта и секста. Сокращённая цифровка — 6/5.',
      'Die Terz liegt im Bass. In enger Lage stehen Terz, Quinte und Sexte darüber. Die Kurzbezifferung lautet 6/5.',
    ),
    'source-652',
    'source-660',
    'source-658',
  ),
  term(
    735,
    t(
      'Second inversion of a seventh chord',
      'Терцквартаккорд',
      'Terzquartakkord',
    ),
    t(
      'Four-three chord',
      'Второе обращение септаккорда',
      'Zweite Umkehrung des Septakkords',
    ),
    t(
      'The fifth is the bass. The compact intervals above the bass are a third, fourth and sixth. In our teaching notation use 4/3.',
      'В басу квинта аккорда. В тесном виде над басом находятся терция, кварта и секста. В нашей учебной записи используется 4/3.',
      'Die Quinte liegt im Bass. In enger Lage stehen Terz, Quarte und Sexte darüber. Hier steht dafür 4/3.',
    ),
    'source-652',
    'source-660',
    'source-658',
  ),
  term(
    736,
    t('Third inversion of a seventh chord', 'Секундаккорд', 'Sekundakkord'),
    t(
      'Four-two chord',
      'Третье обращение септаккорда',
      'Dritte Umkehrung des Septakkords',
    ),
    t(
      'The seventh is the bass. In compact position the root lies a second above it. The figures 4/2 or simply 2 point to this inversion in the cited systems.',
      'В басу септима. В тесном виде основной тон находится секундой выше. В рассматриваемых системах этому обращению отвечают цифры 4/2 или 2.',
      'Die Septime liegt im Bass. In enger Lage liegt der Grundton eine Sekunde darüber. 4/2 oder kurz 2 bezeichnen diese Umkehrung in den besprochenen Systemen.',
    ),
    'source-652',
    'source-660',
    'source-658',
  ),
  term(
    737,
    t('Chord extension', 'Надстройка аккорда', 'Akkorderweiterung'),
    t('Upper chord member', 'Верхняя терцовая надстройка', 'Optionston'),
    t(
      'A member above the seventh in a continued stack of thirds. The ninth, eleventh and thirteenth correspond to the second, fourth and sixth displaced by an octave.',
      'В продолжении терцового ряда это тон выше септимы. Ноне, ундециме и терцдециме соответствуют секунда, кварта и секста с добавленной октавой.',
      'Ein Ton oberhalb der Septime in der fortgeführten Terzschichtung. None, Undezime und Terzdezime entsprechen der um eine Oktave erweiterten Sekunde, Quarte und Sexte.',
    ),
    'source-656',
  ),
  term(
    738,
    t('Ninth chord', 'Нонаккорд', 'Nonakkord'),
    t('Chord of the ninth', 'Аккорд с ноной и септимой', 'Septnonakkord'),
    t(
      'Five notes in the complete stack through the ninth. In a plain 9 symbol over a major triad, use a minor seventh and major ninth. A written maj9 changes the seventh.',
      'В полном виде пять звуков по терциям до ноны включительно. У обозначения 9 над мажорным трезвучием — малая септима и большая нона. Знак maj9 меняет вид септимы.',
      'Vollständig fünf Töne in Terzen bis zur None. Bei 9 über einem Dur-Dreiklang stehen kleine Septime und große None. Das Zeichen maj9 ändert die Septime.',
    ),
    'source-656',
    'source-660',
  ),
  term(
    739,
    t('Eleventh chord', 'Ундецимаккорд', 'Undezimakkord'),
    t('Eleventh extension', 'Аккорд с ундецимой', 'Akkord mit Undezime'),
    t(
      'Six tones through the eleventh in a full stack. The minor eleventh example retains the minor third. Compare a suspended fourth symbol, which replaces the third in this lesson.',
      'Полный ряд из шести звуков по терциям до ундецимы включительно. В нашем минорном примере сохраняется малая терция. В принятой здесь записи sus4 её место заняла бы кварта.',
      'Vollständig sechs Töne in Terzen bis zur Undezime. Im Mollbeispiel bleibt die kleine Terz erhalten. Beim hier verwendeten sus4 ersetzt die Quarte die Terz.',
    ),
    'source-656',
    'source-657',
  ),
  term(
    740,
    t('Thirteenth chord', 'Терцдецимаккорд', 'Terzdezimakkord'),
    t('Thirteenth extension', 'Аккорд с терцдецимой', 'Akkord mit Terzdezime'),
    t(
      'In a full stack, seven members in thirds through the thirteenth. The chart used in our second task omits the eleventh. The abbreviation alone leaves the exact voicing open.',
      'В полном составе семь звуков по терциям до терцдецимы включительно. В таблице для второй задачи пропущена ундецима. Буквенное обозначение оставляет выбор конкретного расположения.',
      'Vollständig sieben Terztöne bis zur Terzdezime. In der Tabelle für Aufgabe zwei fehlt die Undezime. Die genaue Lage bleibt beim Akkordsymbol offen.',
    ),
    'source-656',
    'source-661',
  ),
  term(
    741,
    t('Omitted fifth', 'Пропуск квинты', 'Ausgelassene Quinte'),
    t('Incomplete voicing', 'Неполный аккорд', 'Unvollständiger Akkord'),
    t(
      'Leaving out a fifth to reduce the number of voices. In our ninth chord the third and seventh retain their pitches. Check before dropping a diminished fifth that identifies the quality.',
      'Приём сокращения числа голосов. В нашем нонаккорде при снятии квинты терция и септима сохраняются. Уменьшённая квинта может быть важна для определения вида аккорда.',
      'Eine Quinte wird zur Stimmenreduktion weggelassen. Im Nonakkord bleiben Terz und Septime liegen. Eine verminderte Quinte kann hingegen die Akkordart bestimmen.',
    ),
    'source-654',
    'source-651',
  ),
  term(
    742,
    t('Added ninth', 'Добавленная нона', 'Hinzugefügte None'),
    t('add9 chord', 'Трезвучие с добавленной ноной', 'add9-Akkord'),
    t(
      'In a triad marked add9 a ninth joins the three triad tones. The symbol does not require the intervening seventh. Compare a plain 9 on the same root.',
      'При обозначении add9 к трём тонам трезвучия добавляется нона. Промежуточная септима в это обозначение не входит. Сравните с цифрой 9 от того же основного тона.',
      'Bei add9 tritt zu den drei Dreiklangstönen die None. Das Zeichen verlangt keine Septime dazwischen. Vergleiche mit 9 über demselben Grundton.',
    ),
    'source-656',
  ),
  term(
    743,
    t(
      'Suspended fourth chord',
      'Аккорд с квартой вместо терции',
      'Akkord mit Quarte statt Terz',
    ),
    t('sus4, 7sus4', 'Замена терции квартой, sus4', 'Quartvorhaltsklang, sus4'),
    t(
      'In the chord notation used here, 4 replaces 3. Check how a given arrangement treats the fourth. The symbol alone does not write out a prepared suspension and resolution.',
      'Здесь sus4 заменяет терцию квартой. Посмотрите, куда движется кварта в конкретном изложении. Обозначение само по себе не выписывает приготовления и разрешения задержания.',
      'Bei der hier benutzten Schreibweise ersetzt die Quarte die Terz. Verfolge die Quarte im jeweiligen Satz. Das Symbol schreibt Vorbereitung und Auflösung eines Vorhalts nicht aus.',
    ),
    'source-657',
  ),
  term(
    744,
    t(
      'Added sixth chord',
      'Аккорд с добавленной секстой',
      'Akkord mit hinzugefügter Sexte',
    ),
    t('Major sixth chord', 'Трезвучие с секстой', 'Durakkord mit Sexte'),
    t(
      'A major triad plus a major sixth above the root in our example. C–E–G–A also spells the first inversion of A minor seventh. The choice of label needs a context.',
      'В нашем примере к мажорному трезвучию добавлена большая секста от основного тона. В [[до]] – [[ми]] – [[соль]] – [[ля]] можно также увидеть первое обращение септаккорда от [[ля]]. Для выбора нужен контекст.',
      'Hier wird ein Dur-Dreiklang um die große Sexte über dem Grundton ergänzt. C–E–G–A lässt sich auch als erste Umkehrung von Am7 lesen. Der Zusammenhang hilft bei der Wahl.',
    ),
    'source-661',
    'source-652',
  ),
  term(
    745,
    t(
      'Dominant seventh type',
      'Малый мажорный септаккорд',
      'Durseptakkord mit kleiner Septime',
    ),
    t(
      'C7 · 0–4–7–10',
      'От [[до]] · 0–4–7–10 полутонов',
      'C7 · 0–4–7–10 Halbtöne',
    ),
    t(
      'Major triad and minor seventh. The symbol alone does not establish a dominant function. In root position, count 0, 4, 7, 10 semitones from the root.',
      'Мажорное трезвучие и малая септима. Для определения доминантовой функции нужен контекст. В основном виде отсчитайте от основного тона 0, 4, 7, 10 полутонов.',
      'Dur-Dreiklang und kleine Septime. Die Dominantfunktion ergibt sich erst aus dem Zusammenhang. Zähle in Grundstellung 0, 4, 7, 10 Halbtöne vom Grundton aus.',
    ),
    'source-655',
    'source-660',
  ),
  term(
    746,
    t(
      'Major seventh chord',
      'Большой мажорный септаккорд',
      'Großer Durseptakkord',
    ),
    t(
      'Cmaj7 · 0–4–7–11',
      'От [[до]] · 0–4–7–11 полутонов',
      'Cmaj7 · 0–4–7–11 Halbtöne',
    ),
    t(
      'Major triad and major seventh. The top lies one semitone below the octave. In root position, count 0, 4, 7, 11 semitones from the root.',
      'Мажорное трезвучие и большая септима. До октавы сверху остаётся полутон. В основном виде отсчитайте от основного тона 0, 4, 7, 11 полутонов.',
      'Dur-Dreiklang und große Septime. Bis zur Oktave fehlt ein Halbton. Zähle in Grundstellung 0, 4, 7, 11 Halbtöne vom Grundton aus.',
    ),
    'source-655',
    'source-660',
  ),
  term(
    747,
    t(
      'Minor seventh chord',
      'Малый минорный септаккорд',
      'Kleiner Mollseptakkord',
    ),
    t(
      'Cm7 · 0–3–7–10',
      'От [[до]] · 0–3–7–10 полутонов',
      'Cm7 · 0–3–7–10 Halbtöne',
    ),
    t(
      'Minor triad and minor seventh. Lower only the third of the dominant seventh type. In root position, count 0, 3, 7, 10 semitones from the root.',
      'Минорное трезвучие и малая септима. У малого мажорного септаккорда понизьте только терцию на полутон. В основном виде отсчитайте от основного тона 0, 3, 7, 10 полутонов.',
      'Moll-Dreiklang und kleine Septime. Senke beim Dominantseptakkord nur die Terz um einen Halbton. Zähle in Grundstellung 0, 3, 7, 10 Halbtöne vom Grundton aus.',
    ),
    'source-655',
    'source-660',
  ),
  term(
    748,
    t(
      'Half-diminished seventh',
      'Малый септаккорд с уменьшённой квинтой',
      'Halbverminderter Septakkord',
    ),
    t(
      'Cø7 · 0–3–6–10',
      'От [[до]] · 0–3–6–10 полутонов',
      'Cø7 · 0–3–6–10 Halbtöne',
    ),
    t(
      'Diminished triad and minor seventh. Compare its fifth with that of a minor seventh chord. In root position, count 0, 3, 6, 10 semitones from the root.',
      'Уменьшённое трезвучие и малая септима. Сравните квинту с квинтой малого минорного септаккорда. В основном виде отсчитайте от основного тона 0, 3, 6, 10 полутонов.',
      'Verminderter Dreiklang und kleine Septime. Vergleiche die Quinte mit der des kleinen Mollseptakkords. Zähle in Grundstellung 0, 3, 6, 10 Halbtöne vom Grundton aus.',
    ),
    'source-655',
    'source-660',
  ),
  term(
    749,
    t(
      'Diminished seventh chord',
      'Уменьшённый септаккорд',
      'Verminderter Septakkord',
    ),
    t(
      'C°7 · 0–3–6–9',
      'От [[до]] · 0–3–6–9 полутонов',
      'C°7 · 0–3–6–9 Halbtöne',
    ),
    t(
      'Three minor thirds. The seventh spans nine semitones, with a different spelling from the major sixth. In root position, count 0, 3, 6, 9 semitones from the root.',
      'Три малые терции. В уменьшённой септиме девять полутонов. От большой сексты её отличает написание. В основном виде отсчитайте от основного тона 0, 3, 6, 9 полутонов.',
      'Drei kleine Terzen. Die verminderte Septime umfasst neun Halbtöne und wird anders geschrieben als die große Sexte. Zähle in Grundstellung 0, 3, 6, 9 Halbtöne vom Grundton aus.',
    ),
    'source-655',
    'source-660',
  ),
  term(
    750,
    t(
      'Minor-major seventh',
      'Большой минорный септаккорд',
      'Großer Mollseptakkord',
    ),
    t(
      'Cm(maj7) · 0–3–7–11',
      'От [[до]] · 0–3–7–11 полутонов',
      'Cm(maj7) · 0–3–7–11 Halbtöne',
    ),
    t(
      'Minor triad and major seventh. Compare the third with that of the major seventh chord. In root position, count 0, 3, 7, 11 semitones from the root.',
      'Минорное трезвучие и большая септима. Сравните терцию с терцией большого мажорного септаккорда. В основном виде отсчитайте от основного тона 0, 3, 7, 11 полутонов.',
      'Moll-Dreiklang und große Septime. Vergleiche die Terz mit der des großen Durseptakkords. Zähle in Grundstellung 0, 3, 7, 11 Halbtöne vom Grundton aus.',
    ),
    'source-656',
    'source-660',
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'H01',
    prerequisites: ['chords', 'cadences'],
    roadmapIds: ['153', '154', '155', '156', '157', '158', '159'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-sevenths'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['chords', 'cadences'],
    title: t(
      'What changes when a chord grows?',
      'Как меняется аккорд при добавлении звуков?',
      'Was ändert sich, wenn ein Akkord wächst?',
    ),
    category: t(
      'Sevenths and extensions',
      'Септаккорды и надстройки',
      'Septakkorde und Erweiterungen',
    ),
    summary: t(
      'Identify a seventh chord by its notes and bass, then choose which voices to keep in an extended chord.',
      'Определите вид и обращение септаккорда. Выберите, какие голоса сохранить в аккорде с надстройками.',
      'Bestimme Art und Umkehrung eines Septakkords. Wähle anschließend die Stimmen für einen erweiterten Akkord.',
    ),
    formula: t(
      'Root · 3 · 5 · 7 → 9 → 11 → 13',
      'Прима · 3 · 5 · 7 → 9 → 11 → 13',
      'Grundton · 3 · 5 · 7 → 9 → 11 → 13',
    ),
    paragraphs: [
      t(
        'Take the last chord of a phrase in C major. Stop one chord early on G–B–D. Now add F above D. All four notes belong to G7, yet the seventh F can sound as if it still has somewhere to go. In the first example, follow F down to E while B rises to C. D descends to C as well. The tonic ends with three Cs and an E.',
        'Представьте конец фразы в [[до]] мажоре. Задержитесь за шаг до конца на [[соль]] – [[си]] – [[ре]]. Добавьте [[фа]] над [[ре]]. Теперь все четыре звука входят в доминантсептаккорд, хотя у септимы [[фа]] можно услышать тяготение. В первом примере проследите за её ходом вниз к [[ми]]. Одновременно [[си]] поднимается к [[до]], а [[ре]] спускается к [[до]]. В тонике три голоса берут [[до]], один — [[ми]].',
        'Stell dir den Schluss einer Phrase in C-Dur vor. Halte vor dem Ende bei G–H–D an. Setze F über das D. Alle vier Töne gehören zu G7, doch das F kann nach einer Fortsetzung verlangen. Verfolge, wie F im ersten Beispiel nach E fällt, während H nach C steigt. Auch D fällt nach C. Die Tonika enthält dreimal C und einmal E.',
      ),
      t(
        'Here a chordal dissonance has a particular job in tonal voice leading. Hold the new note, then try the resolution. In a jazz voicing you can instead compare how a seventh colors a chord at rest. The second task asks about the written members. It does not grade your sense of tension.',
        'Здесь аккордовый диссонанс играет определённую роль в тональном голосоведении. Задержите новый звук, затем попробуйте разрешение. В джазовом расположении можно исследовать и саму краску септимы на выдержанном аккорде. Во втором задании проверяется состав, а оценку напряжения вы даёте сами.',
        'In dieser tonalen Stimmführung hat die akkordeigene Dissonanz eine bestimmte Aufgabe. Halte den Ton aus und versuche dann die Auflösung. Beim Jazz-Voicing kannst du auch die Klangfarbe der Septime im ruhenden Akkord vergleichen. Die zweite Aufgabe prüft die Töne. Die Spannung beurteilst du selbst.',
      ),
      t(
        'For a four-note chord built in thirds, restore the stack on paper. Read its lower triad and the distance from the root to the seventh separately. Above C, a major triad with B has a major seventh, with B♭ a minor seventh. Lower E to E♭ while keeping B♭ to make a minor seventh chord. Try the major seventh over this minor triad too.',
        'Если четыре разных звука образуют терцовый ряд, запишите их по терциям. Отдельно определите вид нижнего трезвучия и септиму от основного тона. Над мажорным трезвучием от [[до]] звук [[си]] даёт большую септиму, [[си-бемоль]] — малую. Замените [[ми]] на [[ми-бемоль]], сохранив [[си-бемоль]]. Получился малый минорный септаккорд. Попробуйте и большую септиму над этим минорным трезвучием.',
        'Ordne die vier verschiedenen Töne in Terzen, wenn es möglich ist. Bestimme den unteren Dreiklang und die Septime über dem Grundton getrennt. Über dem C-Dur-Dreiklang gibt H die große Septime, B die kleine. Ersetze E durch Es und behalte B bei. So entsteht ein kleiner Mollseptakkord. Probiere über diesem Moll-Dreiklang auch die große Septime.',
      ),
      t(
        'Now lower G to G♭. With B♭ the result is half-diminished. Lower the seventh once more to B𝄫 for a fully diminished chord. B𝄫 and A share a piano key in our equal temperament. The seventh must still be written with a B here. Count C as one and B as seven.',
        'Понизьте теперь [[соль]] до [[соль-бемоль]]. С [[си-бемоль]] получим малый септаккорд с уменьшённой квинтой. Понизьте септиму ещё раз до [[си-дубль-бемоль]]. Получится уменьшённый септаккорд. В нашей равномерной темперации [[си-дубль-бемоль]] и [[ля]] делят одну клавишу. Для седьмого тона важна ступень [[си]]. Считайте от [[до]] включительно.',
        'Erniedrige nun G zu Ges. Mit B entsteht ein halbverminderter Septakkord. Erniedrige die Septime weiter zu Heses. Nun ist der Akkord ganz vermindert. Heses und A teilen in unserer gleichstufigen Stimmung eine Taste. Die Septime braucht hier den Stammton H. Zähle C als eins und H als sieben.',
      ),
      t(
        'Return to G7. Move the lowest note up an octave three times. With G, B, D and F successively in the bass you hear root position, then first, second and third inversion. The classroom figures 7, 6/5, 4/3 and 4/2 abbreviate intervals above the bass. In the international symbol G7/F the slash names that bass instead. The root stays G.',
        'Вернитесь к септаккорду от [[соль]]. Трижды перенесите нижний звук на октаву вверх. Бас [[соль]], [[си]], [[ре]], [[фа]] даёт по порядку основной вид, квинтсекстаккорд, терцквартаккорд и секундаккорд. Цифровки 7, 6/5, 4/3 и 4/2 сокращённо обозначают интервалы от баса. В международном обозначении G7/F после черты указан сам бас [[фа]]. Основной тон по-прежнему [[соль]].',
        'Kehre zu G7 zurück. Versetze dreimal den tiefsten Ton eine Oktave nach oben. Mit G, H, D und F im Bass hörst du Grundstellung, Quintsextakkord, Terzquartakkord und Sekundakkord. Die Bezifferungen 7, 6/5, 4/3 und 4/2 kürzen Intervalle über dem Bass ab. Beim internationalen Zeichen G7/F steht der Basston F hinter dem Schrägstrich. Grundton bleibt G.',
      ),
      t(
        'Continue stacking thirds. Count 9, 11 and 13 as a second, fourth and sixth plus an octave. In the international symbols used here C9 includes B♭ and D. Cadd9 keeps D but leaves out B♭. In C7sus4, F takes the place of E. In our Cm11 stack the third E♭ remains alongside F in the higher octave.',
        'Продолжите ряд терций. Нона, ундецима и терцдецима — соответственно секунда, кварта и секста с добавленной октавой. В международной записи C9 от [[до]] включает [[си-бемоль]] и [[ре]]. У Cadd9 есть [[ре]], но нет [[си-бемоль]]. В C7sus4 вместо [[ми]] берут [[фа]]. В нашем минорном ундецимаккорде от [[до]] сохранена терция [[ми-бемоль]], а [[фа]] взято октавой выше кварты.',
        'Schichte weitere Terzen. None, Undezime und Terzdezime sind Sekunde, Quarte und Sexte plus eine Oktave. Beim internationalen Symbol C9 gehören B und D dazu. Cadd9 behält D und lässt B weg. In C7sus4 tritt F an die Stelle von E. In unserem Cm11 bleibt Es als Terz neben dem F der höheren Oktave erhalten.',
      ),
      t(
        'Two sources make different choices for C13. The full classroom stack in Hutchinson includes F. The Trombone Tools chart omits it. Try both. To make room for a melody, also compare a ninth chord with and without its perfect fifth. Name the missing note before deciding whether the label still communicates enough to another player.',
        'Два источника по-разному трактуют запись C13 от [[до]]. В полном учебном ряду у Хатчинсона звучит [[фа]]. Таблица Trombone Tools его пропускает. Сравните оба варианта. Чтобы оставить место мелодии, послушайте также нонаккорд с чистой квинтой и без неё. Назовите пропущенный тон. Достаточно ли обозначения, чтобы другой музыкант понял ваш замысел?',
        'Zwei Quellen lesen C13 unterschiedlich. Im vollständigen Lehrbeispiel von Hutchinson erklingt F. Die Tabelle von Trombone Tools lässt es weg. Probiere beides aus. Um Platz für eine Melodie zu schaffen, vergleiche auch einen Nonakkord mit und ohne reine Quinte. Benenne den ausgelassenen Ton. Weiß ein Mitspieler schon durch das Symbol, was du meinst?',
      ),
      t(
        'A last puzzle. C–E–G–A can be C major with an added sixth. Starting at A gives A–C–E–G, so Am7 with C in the bass fits too. In C6 the 6 describes an added note. In a figured bass exercise a 6 can indicate the first inversion of a triad. Ask which notation and harmonic context the writer intends.',
        'Последняя загадка. [[до]] – [[ми]] – [[соль]] – [[ля]] можно прочитать как мажорное трезвучие с добавленной секстой. Если начать с [[ля]], получим [[ля]] – [[до]] – [[ми]] – [[соль]]. Подходит и малый минорный септаккорд от [[ля]] с [[до]] в басу. В записи C6 цифра означает добавленную сексту. В генерал-басе 6 может указывать на первое обращение трезвучия. Уточните систему записи и гармонический контекст.',
        'Zum Schluss ein Rätsel. C–E–G–A kann C-Dur mit hinzugefügter Sexte sein. Ordne als A–C–E–G. Auch Am7 mit C im Bass passt. Bei C6 beschreibt die 6 den Zusatzton. Im Generalbass kann eine 6 die erste Umkehrung eines Dreiklangs bezeichnen. Frage nach dem Notationssystem und dem harmonischen Zusammenhang.',
      ),
    ],
    guide: {
      question: t(
        'What do you have to keep to preserve the sound of a ninth chord?',
        'Что важно сохранить, чтобы в звучании узнавался нонаккорд?',
        'Welche Töne brauchst du, damit der Nonakkord erkennbar bleibt?',
      ),
      example: [
        t(
          'Choose C and the dominant seventh type. Find B♭. Place it in the bass and read back the four notes.',
          'Выберите [[до]] и малый мажорный септаккорд. Найдите [[си-бемоль]]. Перенесите его в бас и назовите звуки снизу вверх.',
          'Wähle C und den Dominantseptakkord. Finde B. Lege es in den Bass und lies die vier Töne von unten nach oben.',
        ),
        t(
          'Choose the ninth chord. Keep C, E, B♭ and D in mind. Which tone could go if the ensemble had only four voices?',
          'Выберите нонаккорд. Сохраните [[до]], [[ми]], [[си-бемоль]] и [[ре]]. Что можно снять при четырёх голосах?',
          'Wähle den Nonakkord. Behalte C, E, B und D im Kopf. Welcher Ton kann bei vier Stimmen entfallen?',
        ),
        t(
          'In the first reduction task remove the seventh instead. Compare the sound and name the added tone.',
          'В первом задании на сокращение снимите вместо квинты септиму. Сравните звучание и назовите добавленный тон.',
          'Entferne in der ersten Aufgabe statt der Quinte die Septime. Vergleiche den Klang und benenne den Zusatzton.',
        ),
        t(
          'Advance to the thirteenth and omit the eleventh as in the chart. Transfer the exercise to G.',
          'Перейдите к терцдецимаккорду. Пропустите ундециму по таблице. Повторите опыт от [[соль]].',
          'Gehe zum Terzdezimakkord. Lass die Undezime wie in der Tabelle weg. Wiederhole die Aufgabe über G.',
        ),
      ],
      listen: t(
        'Compare the second and third examples. Can you follow the same D? In silence, cross out B♭ on paper and read what remains.',
        'Сопоставьте второй и третий примеры. Удалось удержать [[ре]]? Без звука зачеркните [[си-бемоль]] на бумаге и прочитайте оставшиеся ноты.',
        'Vergleiche das zweite und dritte Beispiel. Kannst du das D verfolgen? Streiche ohne Ton das B auf dem Papier und lies die übrigen Noten.',
      ),
      mistake: t(
        'A 9 and add9 are different requests here. Check for the seventh before naming the chord.',
        'Обозначения 9 и add9 здесь требуют разного состава. Проверьте наличие септимы.',
        '9 und add9 verlangen hier verschiedene Töne. Prüfe zuerst, ob eine Septime vorhanden ist.',
      ),
      takeaways: [
        t(
          'Describe the triad and seventh separately.',
          'Назовите вид трезвучия и вид септимы отдельно.',
          'Bestimme Dreiklang und Septime getrennt.',
        ),
        t(
          'Identify the bass after finding the root.',
          'Найдите основной тон, затем укажите бас.',
          'Finde den Grundton und bestimme dann den Bass.',
        ),
        t(
          'List omitted notes when the voicing matters.',
          'Если важно точное звучание, укажите пропущенные тоны.',
          'Benenne bei einem bestimmten Klang die ausgelassenen Töne.',
        ),
      ],
    },
    sourceId: 'source-651',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 392, wave: 'triangle' },
    instructions: t(
      'Rotate a seventh chord and reduce a ninth or thirteenth chord to a specified voicing.',
      'Обратите септаккорд и оставьте в нонаккорде или терцдецимаккорде заданные звуки.',
      'Kehre einen Septakkord um und wähle bestimmte Töne eines Non- oder Terzdezimakkords aus.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-sevenths',
      label: t(
        'Identify the bass and the missing member',
        'Определите бас и пропущенный тон',
        'Bestimme Bass und fehlenden Ton',
      ),
      sourceIds: [
        'source-651',
        'source-652',
        'source-653',
        'source-654',
        'source-655',
        'source-656',
        'source-657',
        'source-658',
        'source-698',
        'source-660',
        'source-661',
      ],
    },
  ],
  concepts,
};
export default content;
