import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  version: 1,
  scopeId: 'time-cycles',
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'cycles';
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
    relatedTopics: ['beat-division', 'listening-context', 'accents'],
  };
}
const concepts = [
  term(
    701,
    'concept-701',
    t('Additive meter', 'Аддитивный метр', 'Additives Metrum'),
    t(
      'Additive rhythm, unequal groups',
      'Аддитивный ритм, неравные группы',
      'Additiver Rhythmus, ungleiche Gruppen',
    ),
    t(
      'A way of understanding a span by joining groups of unequal length. In 2 + 2 + 3 the third group lasts longer than either of the first two. Seven alone does not determine the order. The vocabulary of asymmetrical meters varies between authors.',
      'Способ представить метр через соединение неравных по длине групп. В схеме 2 + 2 + 3 последняя группа длиннее каждой из двух первых. Число семь само по себе не задаёт порядок. У разных авторов терминология несимметричных метров различается.',
      'Ein Metrum lässt sich als Folge verschieden langer Gruppen verstehen. Bei 2 + 2 + 3 ist die dritte Gruppe länger als jede der ersten beiden. Sieben allein bestimmt die Reihenfolge nicht. Die Begriffe für asymmetrische Metren variieren.',
    ),
    'source-631',
    ['source-632'],
  ),
  term(
    702,
    'concept-702',
    t('Aksak', 'Аксак', 'Aksak'),
    t(
      'Short and long beats',
      'Короткие и длинные доли',
      'Kurze und lange Schläge',
    ),
    t(
      'A Turkish term that Constantin Brăiloiu proposed in 1951 for wider analytical use. A common model combines short and long units as 2 and 3. Timing, dance steps and local terminology need separate evidence. A seven-slot diagram cannot by itself identify a dance.',
      'Турецкий термин, который Константин Брэилою в 1951 году предложил шире применять в анализе. Частая модель сочетает короткие и длинные единицы как 2 и 3. Для выводов о времени исполнения, танцевальных шагах и местных названиях нужны отдельные данные. По одной семипозиционной схеме танец не определить.',
      'Türkischer Begriff, den Constantin Brăiloiu 1951 für die übergreifende Analyse vorschlug. Ein verbreitetes Modell verbindet kurze und lange Einheiten als 2 und 3. Zeitgestaltung, Tanzschritte und lokale Begriffe verlangen eigene Belege. Sieben Felder allein bestimmen keinen Tanz.',
    ),
    'source-632',
    ['source-633'],
  ),
  term(
    703,
    'concept-703',
    t('Polyrhythm', 'Полиритмия', 'Polyrhythmik'),
    t(
      'Simultaneous rhythms, three against two',
      'Наложение ритмов, три против двух',
      'Gleichzeitige Rhythmen, drei gegen zwei',
    ),
    t(
      'Different rhythms sounding at once. In the 3 : 2 exercise three evenly spaced attacks occupy the same interval of time as two evenly spaced attacks. Their first attacks coincide. This is one simple family of polyrhythms.',
      'Одновременное звучание различных ритмов. В упражнении 3 : 2 три равномерные атаки занимают тот же промежуток времени, что две равномерные атаки второго слоя. Первые атаки совпадают. Это один из простых видов полиритмии.',
      'Verschiedene Rhythmen erklingen gleichzeitig. Bei 3 : 2 liegen drei gleichmäßige Einsätze in derselben Zeitspanne wie zwei gleichmäßige Einsätze der anderen Stimme. Die ersten Einsätze fallen zusammen. Das ist eine einfache Form der Polyrhythmik.',
    ),
    'source-634',
    [],
  ),
  term(
    704,
    'concept-704',
    t('Common subdivision', 'Общая единица деления', 'Gemeinsame Unterteilung'),
    t(
      'Pulse grid, least common multiple',
      'Сетка пульса, наименьшее общее кратное',
      'Pulsraster, kleinstes gemeinsames Vielfaches',
    ),
    t(
      'Equal slots fine enough to place every attack in the two even layers. For 4 against 3 the smallest suitable count is twelve. Four attacks are three slots apart and three attacks are four apart. The grid can be counted silently.',
      'Равные позиции, на которые попадают все атаки двух ровных слоёв. Для четырёх против трёх минимально подходят двенадцать позиций. Четыре атаки идут с шагом три, а три с шагом четыре. Сетку можно считать про себя.',
      'Gleichmäßige Felder, auf die alle Einsätze zweier regelmäßiger Stimmen fallen. Für vier gegen drei braucht man mindestens zwölf Felder. Vier Einsätze folgen im Abstand von drei, drei im Abstand von vier Feldern. Man kann das Raster still mitzählen.',
    ),
    'source-634',
    [],
  ),
  term(
    705,
    'concept-705',
    t(
      'Tāl in Hindustani music',
      'Тала в традиции хиндустани',
      'Tāl in der hindustanischen Musik',
    ),
    t('Tāla, mātrā, vibhāg', 'Тал, тала, матра, вибхаг', 'Tāla, Mātrā, Vibhāg'),
    t(
      'A rhythmic cycle in the North Indian tradition discussed here. Count mātrās within sections called vibhāgs. A hand gesture can mark a division. A melodic line may begin away from the first count or run beyond one cycle.',
      'Ритмический цикл в рассматриваемой североиндийской традиции. Единицы счёта матры объединены в разделы вибхаг. Границу можно показать жестом руки. Мелодическая строка может вступить после начала или продолжиться за пределами одного круга.',
      'Ein rhythmischer Zyklus in der hier betrachteten nordindischen Tradition. Zähleinheiten, Mātrās, bilden Abschnitte namens Vibhāgs. Eine Handgeste kann eine Grenze anzeigen. Eine Melodielinie kann abseits der Eins beginnen oder über den Zyklus hinausreichen.',
    ),
    'source-635',
    ['source-632'],
  ),
  term(
    706,
    'concept-706',
    t('Tīntāl', 'Тинтал', 'Tīntāl'),
    t(
      'Teental, tintal, sixteen mātrās',
      'Тин-тала, тинтал, шестнадцать матр',
      'Tintal, Teental, sechzehn Mātrās',
    ),
    t(
      'A Hindustani tāl with four sections of four counts. In the gesture scheme used here, clap on 1, 5 and 13, wave on 9. A scheme of hand movements leaves out the detailed pattern of drum syllables.',
      'Тала хиндустани из четырёх разделов по четыре счёта. В нашей схеме хлопают на 1, 5 и 13, делают взмах на 9. Жесты передают границы разделов. Подробный рисунок барабанных слогов нужно изучать отдельно.',
      'Ein hindustanischer Tāl aus vier Abschnitten mit je vier Zählzeiten. Hier wird auf 1, 5 und 13 geklatscht und auf 9 gewinkt. Das Gestenschema lässt die Einzelheiten der Trommelsilben offen.',
    ),
    'source-635',
    [],
  ),
  term(
    707,
    'concept-707',
    t('Sam and khālī', 'Сам и кхали', 'Sam und Khālī'),
    t(
      'Cycle return, khali, wave',
      'Возврат цикла, кхали, взмах',
      'Wiederbeginn, Khali, Winken',
    ),
    t(
      'Sam is the first count of the cycle. In this tīntāl example it receives a clap. The wave on 9 marks khālī. The gesture can occur while drum strokes continue. Do not copy this placement into every tāl.',
      'Сам — первый счёт цикла. В нашем тинтале он отмечен хлопком. Взмах на 9 обозначает кхали. При этом могут продолжаться барабанные удары. Расположение этих жестов меняется в других циклах.',
      'Sam ist die erste Zählzeit des Zyklus. Im gezeigten Tīntāl fällt hier ein Klatschen. Das Winken auf 9 markiert Khālī. Trommelschläge können dabei weitergehen. Diese Verteilung gilt nicht für jeden Tāl.',
    ),
    'source-635',
    ['source-632'],
  ),
  term(
    708,
    'concept-708',
    t('Iqa‘', 'Ика', 'Iqa‘'),
    t(
      'Īqāʿ, iqa‘at, rhythmic cycle',
      'Икаат, ика, арабский ритмический цикл',
      'Īqāʿ, Iqa‘at, arabischer Rhythmuszyklus',
    ),
    t(
      'In the Arabic music theory presented by MaqamWorld, an iqa‘ is a repeating rhythmic pattern. Its prototype places different kinds of strokes and leaves spaces. Players can elaborate it and a piece may move between patterns.',
      'В описании арабской музыки у MaqamWorld ика — повторяемый ритмический рисунок. Его основа распределяет разные виды ударов и оставляет промежутки. Исполнители могут дополнять рисунок, а в пьесе возможна смена циклов.',
      'In der Darstellung arabischer Musik von MaqamWorld ist ein Iqa‘ ein wiederkehrendes rhythmisches Muster. Das Grundmuster setzt verschiedene Schläge und lässt Zwischenräume. Spielende können es ausgestalten. Ein Stück kann zwischen Mustern wechseln.',
    ),
    'source-636',
    ['source-637'],
  ),
  term(
    709,
    'concept-709',
    t('Maqsum', 'Максум', 'Maqsum'),
    t(
      'Maqsūm, dum, tak, tek',
      'Максум, дум, так, тек',
      'Maqsūm, Dum, Tak, Tek',
    ),
    t(
      'An iqa‘ in 4/4. In our eight-slot prototype the low resonant dum falls on 1 and 5, the dry tak on 2, 4 and 7. These numbers refer to eighths. Other patterns also use 4/4. The location and kind of stroke matter.',
      'Ика в размере 4/4. На восьми позициях нашей схемы низкий звучный дум приходится на 1 и 5, сухой так на 2, 4 и 7. Номера обозначают восьмые. Размер 4/4 есть и у других рисунков. Важны тип и место удара.',
      'Ein Iqa‘ im 4/4-Takt. In unserem Grundmuster liegt das tiefe nachklingende Dum auf 1 und 5, das trockene Tak auf 2, 4 und 7. Die Zahlen bezeichnen Achtel. Auch andere Muster stehen in 4/4. Art und Position der Schläge zählen.',
    ),
    'source-637',
    ['source-636', 'source-638'],
  ),
  term(
    710,
    'concept-710',
    t('Javanese gamelan', 'Яванский гамелан', 'Javanisches Gamelan'),
    t(
      'Gamelan ensemble, Java',
      'Гамелан, ансамбль, Ява',
      'Gamelan-Ensemble, Java',
    ),
    t(
      'An ensemble context for the Javanese example. Gamelan includes instruments such as the saron panerus. Our exercise isolates the positions of selected gong parts in Udan Mas. It leaves out melody and tuning.',
      'Ансамбль, для которого выбран яванский пример. Среди инструментов гамелана встречается сарон панерус. В упражнении выделены только позиции некоторых партий гонгов в Udan Mas. Мелодия и строй здесь не передаются.',
      'Ein Ensemble im javanischen Beispiel. Zu den Gamelaninstrumenten gehört etwa der Saron Panerus. Unsere Übung isoliert die Einsätze ausgewählter Gongstimmen in Udan Mas. Melodie und Stimmung bleiben außen vor.',
    ),
    'source-640',
    ['source-639'],
  ),
  term(
    711,
    'concept-711',
    t('Gongan in Udan Mas', 'Гонган в Udan Mas', 'Gongan in Udan Mas'),
    t(
      'Gong cycle, kenong, kempul, kethuk',
      'Цикл гонга, кенонг, кемпул, кетук',
      'Gongzyklus, Kenong, Kempul, Kethuk',
    ),
    t(
      'A span marked by the gong. In the Bubaran example described by Ter Ellingson, a gongan lasts sixteen counts. Kenong divides the span into fours. The final kenong and gong coincide. This length belongs to the example.',
      'Отрезок, границу которого отмечает гонг. В примере формы бубаран у Тера Эллингсона гонган длится шестнадцать счётов. Кенонг делит отрезок на четвёрки. Последний кенонг и гонг совпадают. Длина относится к этому примеру.',
      'Ein vom Gong begrenzter Abschnitt. Im Bubaran-Beispiel bei Ter Ellingson umfasst ein Gongan sechzehn Zählzeiten. Kenong gliedert die Spanne in Vierergruppen. Der letzte Kenong und der Gong fallen zusammen. Diese Länge gehört zum Beispiel.',
    ),
    'source-639',
    ['source-640'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'V03',
    prerequisites: ['beat-division', 'listening-context'],
    roadmapIds: ['150', '151', '152'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-cycles'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['beat-division', 'listening-context'],
    title: t(
      'Keep a layer through a cycle',
      'Удержать слой в цикле',
      'Eine Stimme im Zyklus halten',
    ),
    category: t(
      'Additive meter, polyrhythm and time cycles',
      'Аддитивный метр, полиритмия и циклы времени',
      'Additives Metrum, Polyrhythmik und Zeitzyklen',
    ),
    summary: t(
      'Group equal pulses, fit two even layers into one span and compare the roles of gestures, strokes and gong entries.',
      'Объедините равные пульсы в группы, совместите два ровных слоя и сравните роли жестов, ударов и вступлений гонгов.',
      'Gruppiere gleiche Pulse, verteile zwei regelmäßige Stimmen auf dieselbe Zeitspanne und vergleiche Gesten, Schläge und Gongeinsätze.',
    ),
    formula: t(
      '3 : 2 → 6 slots · 4 : 3 → 12 slots',
      '3 : 2 → 6 позиций · 4 : 3 → 12 позиций',
      '3 : 2 → 6 Felder · 4 : 3 → 12 Felder',
    ),
    paragraphs: [
      t(
        'Keep an even pulse. Count one two, one two, one two three. Touch the table on each “one”. You have made three successive groups over seven equal positions. In this additive reading of 7/8 the group starts are 1, 3 and 5. Try 3 + 2 + 2. Now they are 1, 4 and 6. The total stayed the same.',
        'Держите ровный пульс. Считайте «раз два, раз два, раз два три». На каждое «раз» касайтесь стола. Семь равных позиций сложились в три последовательные группы. При таком аддитивном прочтении 7/8 группы начинаются на 1, 3 и 5. Попробуйте 3 + 2 + 2. Теперь начала на 1, 4 и 6. Сумма сохранилась.',
        'Halte einen gleichmäßigen Puls. Zähle eins zwei, eins zwei, eins zwei drei. Berühre auf jeder Eins den Tisch. Sieben gleiche Felder bilden drei aufeinanderfolgende Gruppen. In dieser additiven Lesart von 7/8 beginnen sie auf 1, 3 und 5. Probiere 3 + 2 + 2. Nun beginnen sie auf 1, 4 und 6. Die Summe bleibt gleich.',
      ),
      t(
        'Look at the beaming or an explicit grouping, then check against movement and sound. Aksak is a Turkish term also used in analysis of short and long beats. In our model they take two and three units. Nathan Bernacki found different proportions in two dance-song recordings from the Pirin region of Bulgaria. A grid is a rehearsal tool. It cannot prescribe the timing of those performances.',
        'Найдите группировку под рёбрами или явное указание, затем сверьтесь с движением и звучанием. Турецкий термин «аксак» используют и для анализа коротких и длинных долей. Здесь они длятся две и три единицы. В двух записях танцевальных песен Пиринского края Болгарии Нейтан Бернацки выявил разные пропорции. Наша сетка помогает упражняться. По ней нельзя предписывать время ударов в тех исполнениях.',
        'Prüfe Balken oder eine angegebene Gruppierung, dann Bewegung und Klang. Der türkische Begriff Aksak dient auch der Analyse kurzer und langer Schläge. Im Modell dauern sie zwei und drei Einheiten. Nathan Bernacki fand in zwei Aufnahmen von Tanzliedern aus der bulgarischen Pirin-Region unterschiedliche Proportionen. Das Raster hilft beim Üben. Es schreibt die Zeitgestaltung dieser Aufführungen nicht vor.',
      ),
      t(
        'For 3 against 2 let both hands start together. Keep the two layers going simultaneously. Find the smallest count divisible by 3 and 2. Six gives each of three attacks a gap of two slots and each of two a gap of three. The first hand plays 1, 3, 5 and the other 1, 4. Count slot 6 as well. The next 1 is the next meeting point.',
        'Для трёх против двух начните обеими руками вместе. Ведите два слоя одновременно. Найдите наименьшее число, делящееся на 3 и на 2. При шести позициях три атаки идут с шагом два, две атаки с шагом три. Первая рука играет на 1, 3, 5, другая на 1, 4. Не пропускайте позицию 6. Следующее совпадение будет на новой единице.',
        'Beginne für drei gegen zwei mit beiden Händen gleichzeitig. Halte die beiden Stimmen parallel. Suche die kleinste Zahl, die durch 3 und 2 teilbar ist. Bei sechs Feldern haben drei Einsätze den Abstand zwei, zwei Einsätze den Abstand drei. Eine Hand spielt auf 1, 3, 5, die andere auf 1, 4. Zähle auch Feld 6. Auf der nächsten Eins treffen sie wieder zusammen.',
      ),
      t(
        'For 4 against 3 the least common multiple is 12. Count four attacks 1, 4, 7, 10 against three on 1, 5, 9. Practise each alone. Then let a partner or the lab hold the other line. If you lose your place, rejoin at the next shared start instead of rushing.',
        'Для четырёх против трёх наименьшее общее кратное равно 12. Четыре атаки на 1, 4, 7, 10 звучат против трёх на 1, 5, 9. Сначала ведите каждую партию отдельно. Затем поручите вторую партнёру или лаборатории. Если сбились, дождитесь следующего общего начала, сохраняя темп.',
        'Für vier gegen drei ist das kleinste gemeinsame Vielfache 12. Vier Einsätze auf 1, 4, 7, 10 stehen drei Einsätzen auf 1, 5, 9 gegenüber. Übe jede Stimme einzeln. Überlasse die andere dann einer zweiten Person oder dem Labor. Falls du herauskommst, steige am nächsten gemeinsamen Anfang wieder ein.',
      ),
      t(
        'Now ask what a return means in a particular practice. In North Indian Hindustani music the tīntāl cycle contains 16 mātrās in four sections. Show sam, the first count, with a clap. Clap again on 5, wave on 9 and clap on 13. The wave marks khālī. A drum pattern can continue through it. The melody need not start on sam. Here we learn the gestures only.',
        'Теперь уточните смысл возврата в конкретной практике. В североиндийской традиции хиндустани цикл тинтал состоит из 16 матр в четырёх разделах. Первый счёт, сам, покажите хлопком. Хлопните на 5, сделайте взмах на 9 и хлопните на 13. Взмах отмечает кхали. Барабанный рисунок может продолжаться. Мелодия не обязана начинаться на сам. Здесь изучаем только жесты.',
        'Frage nun nach der Bedeutung der Wiederkehr in einer bestimmten Praxis. Im nordindischen Tīntāl der hindustanischen Musik bilden 16 Mātrās vier Abschnitte. Klatsche auf Sam, der ersten Zählzeit, und auf 5. Winke auf 9 und klatsche auf 13. Das Winken markiert Khālī. Das Trommelmuster kann weitergehen. Eine Melodie muss nicht auf Sam einsetzen. Hier üben wir nur die Gesten.',
      ),
      t(
        'In the Maqsum example of an Arabic iqa‘ in 4/4, say one and two and three and four and. Across those eight positions say dum tak · tak dum · tak ·. The low resonant dum and dry tak have different roles. Dots leave spaces in this prototype. The player can add strokes. A time signature alone does not identify this pattern.',
        'В примере арабского ика максум в 4/4 считайте «раз и два и три и четыре и». На этих восьми позициях произнесите «дум так · так дум · так ·». Различайте низкий звучный дум и сухой так. Точки оставляют промежутки в основной схеме. Исполнитель может добавить удары. По одному размеру этот рисунок не определить.',
        'Zähle beim arabischen Iqa‘ Maqsum in 4/4 eins und zwei und drei und vier und. Sprich auf diesen acht Feldern Dum Tak · Tak Dum · Tak ·. Unterscheide das tiefe nachklingende Dum und das trockene Tak. Die Punkte lassen Lücken im Grundmuster. Spielende können weitere Schläge ergänzen. Die Taktangabe allein bestimmt das Muster nicht.',
      ),
      t(
        'For Javanese gamelan take one specific Bubaran example, Udan Mas played by the Paku Alaman court musicians in Yogyakarta. In Ter Ellingson’s chart a gong marks count 16. Kenong sounds on 4, 8, 12 and with the gong on 16. Kempul sounds on 6, 10 and 14. Kethuk sounds on odd counts. Follow the return from the closing gong to 1. This represents selected parts in this example only.',
        'В яванском гамелане рассмотрим один пример формы бубаран, Udan Mas в исполнении музыкантов дворца Паку Аламан в Джокьякарте. В схеме Тера Эллингсона гонг отмечает счёт 16. Кенонг звучит на 4, 8, 12 и вместе с гонгом на 16. Кемпул звучит на 6, 10, 14. Кетук звучит на нечётных. Проследите возврат от заключительного гонга к 1. Показаны отдельные партии одного примера.',
        'Nimm für das javanische Gamelan ein konkretes Bubaran-Beispiel, Udan Mas der Hofmusiker von Paku Alaman in Yogyakarta. In Ter Ellingsons Übersicht markiert ein Gong die 16. Kenong erklingt auf 4, 8, 12 und zusammen mit dem Gong auf 16. Kempul erklingt auf 6, 10 und 14. Kethuk spielt auf den ungeraden Zählzeiten. Verfolge die Rückkehr vom abschließenden Gong zur 1. Gezeigt werden ausgewählte Stimmen dieses Beispiels.',
      ),
      t(
        'All sounds here are neutral timing cues. Their pitch, tempo and tone colour belong to the exercise. A cue for a wave is just a reminder. Compare the examples by naming the event you track, the points of return and what the diagram leaves out.',
        'Все звуки здесь условно указывают моменты вступления. Высота, темп и тембр выбраны для упражнения. Сигнал взмаха лишь напоминает о жесте. Сравните примеры, назовите отслеживаемое событие, момент возврата и то, что схема опускает.',
        'Alle Klänge zeigen hier Einsatzpunkte an. Tonhöhe, Tempo und Klangfarbe gehören zur Übung. Ein Signal für das Winken erinnert nur an die Geste. Benenne zum Vergleich das verfolgte Ereignis, den Punkt der Wiederkehr und das, was das Bild auslässt.',
      ),
    ],

    guide: {
      question: t(
        'When does your layer meet the other one again?',
        'Когда ваш слой снова совпадёт с другим?',
        'Wann trifft deine Stimme wieder mit der anderen zusammen?',
      ),
      example: [
        t(
          'For 3 : 2 draw six slots and mark 1, 3, 5.',
          'Для 3 : 2 наметьте шесть позиций и отметьте 1, 3, 5.',
          'Zeichne für 3 : 2 sechs Felder und markiere 1, 3, 5.',
        ),
        t(
          'Underneath, add marks on 1 and 4. Count through 6 before repeating.',
          'Под ними поставьте отметки на 1 и 4. Перед повтором досчитайте до 6.',
          'Markiere darunter 1 und 4. Zähle bis 6, bevor du wiederholst.',
        ),
        t(
          'Hold the first layer while the other continues. Switch roles and rebuild 4 : 3.',
          'Удержите первый слой, пока звучит второй. Поменяйтесь ролями и соберите 4 : 3.',
          'Halte die erste Stimme zur zweiten. Tausche die Rollen und bilde 4 : 3.',
        ),
        t(
          'Compare the two 16-count examples. Locate khālī in one and the closing gong in the other.',
          'Сопоставьте два примера по 16 счётов. В одном найдите кхали, в другом заключительный гонг.',
          'Vergleiche die beiden Beispiele mit 16 Zählzeiten. Finde Khālī im einen und den abschließenden Gong im anderen.',
        ),
      ],
      listen: t(
        'First compare the long group at the end and at the beginning. Then separate high and low attacks in the two polyrhythms. You can trace the numbered slots silently.',
        'Сначала сравните длинную группу в конце и в начале. Затем разделите верхние и нижние атаки в двух полиритмах. Можно молча проследить за номерами позиций.',
        'Vergleiche zuerst die lange Gruppe am Ende und am Anfang. Trenne dann hohe und tiefe Einsätze in den beiden Polyrhythmen. Du kannst den Zahlen auch lautlos folgen.',
      ),
      mistake: t(
        'If 3 : 2 becomes 3 + 2, put both first attacks back on the same slot.',
        'Если 3 : 2 превратилось в 3 + 2, совместите обе первые атаки.',
        'Wenn 3 : 2 zu 3 + 2 wird, setze beide ersten Einsätze wieder auf dasselbe Feld.',
      ),
      takeaways: [
        t(
          'Locate the long group.',
          'Найдите длинную группу.',
          'Finde die lange Gruppe.',
        ),
        t(
          'Count the last gap before the return.',
          'Досчитайте последний промежуток до возврата.',
          'Zähle den letzten Abstand bis zur Wiederkehr.',
        ),
        t(
          'Name the practice and what each mark represents.',
          'Назовите традицию и смысл каждой отметки.',
          'Benenne die Praxis und die Bedeutung jeder Markierung.',
        ),
      ],
    },
    sourceId: 'source-632',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Mark one layer. Check the gaps, hold it through the second round and try a different role.',
      'Разметьте слой. Проверьте интервалы, удержите рисунок во втором круге и смените роль.',
      'Markiere eine Stimme. Prüfe die Abstände, halte die Stimme in Runde zwei und wechsle dann die Rolle.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-cycles',
      label: t(
        'Find the next entry',
        'Найдите следующее вступление',
        'Finde den nächsten Einsatz',
      ),
      sourceIds: [
        'source-062',
        'source-631',
        'source-632',
        'source-633',
        'source-634',
        'source-635',
        'source-636',
        'source-637',
        'source-638',
        'source-639',
        'source-640',
      ],
    },
  ],
  concepts,
};
export default content;
