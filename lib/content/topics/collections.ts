import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const topicId = 'collections';
const shared = {
  version: 1,
  scopeId: 'pitch-collections',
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
    relatedTopics: ['scales', 'listening-context'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    681,
    'concept-681',
    t(
      'Pitch-class collection',
      'Набор звуковысотных классов',
      'Tonklassenvorrat',
    ),
    t(
      'Unordered pitch-class set',
      'Неупорядоченное множество высотных классов',
      'Ungeordnete Tonklassenmenge',
    ),
    t(
      'A group of pitch classes considered together. For this comparison, changing register, repeating a note or reversing a melody keeps the same set. Counting classes and counting attacks answer different questions.',
      'Группа звуковысотных классов, рассматриваемая как целое. В этом сравнении перенос на октаву, повтор звука и чтение мелодии с конца сохраняют состав. Число классов и число вступлений отвечают на разные вопросы.',
      'Eine Gruppe von Tonklassen, als Einheit betrachtet. Oktavwechsel, Tonwiederholung oder rückläufige Melodie erhalten hier die Menge. Die Anzahl der Klassen und die Anzahl der Einsätze beantworten verschiedene Fragen.',
    ),
    'source-616',
    'source-614',
  ),
  term(
    682,
    'concept-682',
    t('Pentatonic scale', 'Пентатоника', 'Pentatonik'),
    t('Five-note scale', 'Пятиступенный звукоряд', 'Fünftonleiter'),
    t(
      'A scale with five distinct degrees per octave. Some forms contain semitones. Hughes gives C, D, E flat, G and A flat as a relative model of one yona-nuki scale. It has half steps between D and E flat and between G and A flat.',
      'Звукоряд с пятью разными ступенями в октаве. В некоторых видах есть полутоны. Хьюз приводит относительную схему одного из звукорядов ёна-нуки — [[до]], [[ре]], [[ми-бемоль]], [[соль]], [[ля-бемоль]]. Полутоны лежат между [[ре]] и [[ми-бемоль]], [[соль]] и [[ля-бемоль]].',
      'Eine Skala mit fünf verschiedenen Stufen pro Oktave. Manche Formen enthalten Halbtonschritte. Hughes nennt C, D, Es, G und As als relatives Modell einer Yona-nuki-Skala. Halbtonschritte liegen zwischen D und Es sowie G und As.',
    ),
    'source-615',
    'source-611',
  ),
  term(
    683,
    'concept-683',
    t(
      'Anhemitonic pentatonic scale',
      'Бесполутоновая пентатоника',
      'Anhemitonische Pentatonik',
    ),
    t(
      'Pentatonic without semitones',
      'Ангемитонная пентатоника',
      'Halbtonlose Pentatonik',
    ),
    t(
      'A five-degree scale with no adjacent half step, even at the join between octaves. In the model 2–2–3–2–3 every step is two or three semitones. All five black keys of a piano give an example.',
      'Пятиступенный звукоряд без соседних полутонов, включая стык октав. В модели 2–2–3–2–3 каждый шаг равен двум или трём полутонам. Пример дают пять чёрных клавиш фортепиано в октаве.',
      'Fünf Stufen ohne benachbarte Halbtöne, auch am Übergang zur nächsten Oktave. Im Modell 2–2–3–2–3 umfasst jeder Schritt zwei oder drei Halbtöne. Die fünf schwarzen Klaviertasten einer Oktave bilden ein Beispiel.',
    ),
    'source-611',
    'source-617',
  ),
  term(
    684,
    'concept-684',
    t('Major pentatonic scale', 'Мажорная пентатоника', 'Durpentatonik'),
    t(
      'Major degrees 1, 2, 3, 5 and 6',
      'Ступени мажора I, II, III, V и VI',
      'Durstufen 1, 2, 3, 5 und 6',
    ),
    t(
      'A common rotation of the five-note model without semitones. Leave out degrees 4 and 7 of a major scale. From C the remaining notes are C, D, E, G and A. E to G and A to the next C each span three semitones.',
      'Распространённый вариант бесполутоновой пентатоники. Пропустите IV и VII ступени мажора. От [[до]] останутся [[до]], [[ре]], [[ми]], [[соль]], [[ля]]. От [[ми]] к [[соль]] и от [[ля]] к следующему [[до]] по три полутона.',
      'Eine verbreitete Form der halbtonlosen Pentatonik. Lasse Stufen 4 und 7 von Dur weg. Ab C bleiben C, D, E, G und A. Von E nach G und von A zum nächsten C sind es jeweils drei Halbtöne.',
    ),
    'source-611',
    'source-617',
  ),
  term(
    685,
    'concept-685',
    t('Minor pentatonic scale', 'Минорная пентатоника', 'Mollpentatonik'),
    t(
      'Minor rotation of a pentatonic set',
      'Минорный вид бесполутоновой пентатоники',
      'Mollform der halbtonlosen Pentatonik',
    ),
    t(
      'In the jazz and pop model here, the steps are 3–2–2–3–2. A, C, D, E, G shares its pitch classes with C major pentatonic. A line returning to A can emphasise a different centre. A blues phrase may add other notes.',
      'В рассматриваемой джазовой и популярной музыке взята модель 3–2–2–3–2. Звуки [[ля]], [[до]], [[ре]], [[ми]], [[соль]] совпадают по составу с мажорной пентатоникой от [[до]]. Возврат к [[ля]] может выделить другую опору. В блюзовой фразе возможны и другие звуки.',
      'Im hier verwendeten Jazz- und Popmodell lauten die Schritte 3–2–2–3–2. A, C, D, E, G enthält dieselben Tonklassen wie die C-Durpentatonik. Die Rückkehr zu A kann ein anderes Zentrum betonen. Eine Bluesphrase kann weitere Töne enthalten.',
    ),
    'source-613',
    'source-617',
  ),
  term(
    686,
    'concept-686',
    t('Whole-tone scale', 'Целотонная гамма', 'Ganztonleiter'),
    t('Whole-tone collection', 'Целотонный звукоряд', 'Ganztonvorrat'),
    t(
      'Six whole steps fill an octave. With C as 0 the even positions make one set. The odd positions make the other. Moving the first set by one semitone exchanges them. A second such move restores the original classes.',
      'Шесть целых тонов заполняют октаву. Если [[до]] принять за 0, чётные позиции образуют один набор, нечётные другой. Сдвиг первого набора на полутон переводит его во второй. Ещё один такой сдвиг вернёт исходные классы.',
      'Sechs Ganztonschritte füllen eine Oktave. Mit C als 0 bilden die geraden Positionen eine Menge, die ungeraden die andere. Ein Halbtonschritt verschiebt die erste in die zweite. Ein weiterer stellt die ursprünglichen Tonklassen wieder her.',
    ),
    'source-611',
    'source-613',
  ),
  term(
    687,
    'concept-687',
    t('Chromatic scale', 'Хроматическая гамма', 'Chromatische Tonleiter'),
    t(
      'Twelve adjacent semitones',
      'Двенадцать полутоновых шагов',
      'Zwölf benachbarte Halbtonschritte',
    ),
    t(
      'A scale moving in semitones throughout the octave. On a keyboard include every key in sequence. Ascending sharps and descending flats are a common reading exercise. Actual spelling depends on context.',
      'Гамма из одних полутонов на протяжении октавы. На клавиатуре берите все клавиши подряд. Диезы при движении вверх и бемоли вниз часто используют в упражнениях. Конкретное написание зависит от контекста.',
      'Eine Tonleiter aus Halbtonschritten durch die ganze Oktave. Nimm auf der Tastatur jede Taste der Reihe nach. Kreuze aufwärts und Be-Zeichen abwärts sind eine verbreitete Leseübung. Die konkrete Schreibweise hängt vom Zusammenhang ab.',
    ),
    'source-612',
    'source-616',
  ),
  term(
    688,
    'concept-688',
    t('Octatonic collection', 'Октатоника', 'Oktatonik'),
    t(
      'Alternating eight-note scale',
      'Восьмиступенная симметричная гамма',
      'Alternierende Achttonleiter',
    ),
    t(
      'Here an eight-note collection of alternating half and whole steps. Four pairs span the octave. A transposition by three semitones permutes the same classes. This property depends on the alternation as well as the note count.',
      'Здесь восемь ступеней с чередованием полутона и тона. Четыре пары заполняют октаву. Сдвиг на три полутона переставляет те же классы. Для этого свойства важно чередование шагов наряду с числом ступеней.',
      'Hier acht Töne mit abwechselnden Halb- und Ganztonschritten. Vier Paare füllen die Oktave. Eine Verschiebung um drei Halbtöne ordnet dieselben Tonklassen neu. Entscheidend dafür ist neben der Tonzahl der regelmäßige Wechsel.',
    ),
    'source-611',
    'source-613',
  ),
  term(
    689,
    'concept-689',
    t('Diminished scale', 'Уменьшённая гамма', 'Verminderte Skala'),
    t(
      'Half–whole and whole–half',
      'Полутон–тон и тон–полутон',
      'Halbton–Ganzton und Ganzton–Halbton',
    ),
    t(
      'A jazz term for the alternating octatonic scale. From a fixed root the two starting patterns give different notes. Both include positions 0, 3, 6 and 9 of the diminished seventh chord in our semitone grid.',
      'Джазовое название октатоники с чередованием шагов. От одной опоры два варианта начала дают разные звуки. В обоих есть позиции 0, 3, 6 и 9 уменьшённого септаккорда на нашей полутоновой сетке.',
      'Jazzbezeichnung der alternierenden Oktatonik. Vom selben Ausgangston ergeben die zwei Anfangsmuster verschiedene Töne. Beide enthalten die Positionen 0, 3, 6 und 9 des verminderten Septakkords im Halbtonraster.',
    ),
    'source-613',
    'source-611',
  ),
  term(
    690,
    'concept-690',
    t(
      'Alternating hexatonic collection',
      'Чередующееся шестизвучие',
      'Alternierende Hexatonik',
    ),
    t(
      'Semitone and minor third',
      'Полутон и малая терция',
      'Halbton und kleine Terz',
    ),
    t(
      'The six-note model 1–3–1–3–1–3. Positions 0, 1, 4, 5, 8, 9 split into two augmented triads separated by a semitone. The smallest shift restoring this set is four semitones.',
      'Шестизвучная модель 1–3–1–3–1–3. Позиции 0, 1, 4, 5, 8, 9 образуют два увеличенных трезвучия на расстоянии полутона. Наименьший положительный сдвиг, возвращающий набор, равен четырём полутонам.',
      'Das sechstönige Modell 1–3–1–3–1–3. Die Positionen 0, 1, 4, 5, 8, 9 bilden zwei um einen Halbton versetzte übermäßige Dreiklänge. Die kleinste positive Verschiebung auf dieselbe Menge beträgt vier Halbtöne.',
    ),
    'source-611',
  ),
  term(
    691,
    'concept-691',
    t(
      'Transpositional symmetry',
      'Транспозиционная симметрия',
      'Transpositionssymmetrie',
    ),
    t(
      'Rotational symmetry of a pitch set',
      'Поворотная симметрия звукоряда',
      'Drehsymmetrie einer Tonmenge',
    ),
    t(
      'A nonzero shift smaller than a full cycle maps a collection onto itself. On a twelve-position circle, adding two to every even number preserves all the marked places. For a musical phrase, the starting note and register may still change.',
      'Ненулевой сдвиг меньше полного периода совмещает набор с собой. На круге из двенадцати позиций прибавление двух ко всем чётным числам сохраняет все отметки. У музыкальной фразы при этом могут измениться начальный звук и регистр.',
      'Eine Verschiebung um weniger als einen ganzen Umlauf und mehr als null bildet die Menge auf sich ab. Im Zwölferkreis bleiben alle geraden Markierungen nach Addition von zwei erhalten. Anfangston und Lage einer Phrase können sich trotzdem ändern.',
    ),
    'source-614',
    'source-611',
  ),
  term(
    692,
    'concept-692',
    t(
      'Reflection of a pitch set',
      'Отражение набора высот',
      'Spiegelung einer Tonmenge',
    ),
    t(
      'Pitch-class inversion',
      'Инверсия звуковысотных классов',
      'Tonklassenumkehrung',
    ),
    t(
      'Subtract each position from the same index and wrap around the circle. With index 4 in twelve positions, 0 and 4 exchange places, 2 stays fixed. If the entire set survives, it has mirror symmetry at that index.',
      'Вычтите каждую позицию из одного и того же индекса и верните результат на круг. При индексе 4 на круге из двенадцати позиций 0 и 4 поменяются местами, 2 останется на месте. Совпадение всего набора означает зеркальную симметрию при этом индексе.',
      'Ziehe jede Position vom selben Index ab und führe das Ergebnis in den Kreis zurück. Beim Index 4 im Zwölferkreis tauschen 0 und 4 die Plätze und 2 bleibt fest. Stimmt die ganze Menge überein, besteht Spiegelsymmetrie bei diesem Index.',
    ),
    'source-614',
  ),
  term(
    693,
    'concept-693',
    t(
      'Modes of limited transposition',
      'Лады ограниченной транспозиции',
      'Modi mit begrenzten Transpositionsmöglichkeiten',
    ),
    t('Messiaen’s modes', 'Лады Мессиана', 'Messiaens Modi'),
    t(
      'Olivier Messiaen used this term for modes that produce fewer than twelve distinct transpositions in twelve-tone space. Whole-tone and octatonic collections illustrate the property. Other specially constructed sets can also have it.',
      'Так Оливье Мессиан называл лады, дающие меньше двенадцати разных транспозиций в двенадцатизвучном пространстве. Примеры свойства дают целотонная гамма и октатоника. Оно возможно и у других специально построенных наборов.',
      'Olivier Messiaens Begriff für Modi mit weniger als zwölf verschiedenen Transpositionen im Zwölftonraum. Ganztonleiter und Oktatonik zeigen diese Eigenschaft. Auch andere eigens gebildete Mengen können sie besitzen.',
    ),
    'source-611',
  ),
  term(
    694,
    'concept-694',
    t(
      'Closing step of a cycle',
      'Замыкающий шаг звукоряда',
      'Schlussschritt eines Zyklus',
    ),
    t(
      'Last gap back to the start',
      'Последний шаг до повтора',
      'Letzter Abstand zur Wiederholung',
    ),
    t(
      'The gap from the last position to the first in the next period. With period 12 and positions 0, 2, 4, 7, 9 the closing step is 12 minus 9. In our shorter cycle 0, 1, 3, 4 with period 6 it is 6 minus 4.',
      'Расстояние от последней позиции до первой в следующем периоде. При периоде 12 и позициях 0, 2, 4, 7, 9 замыкающий шаг равен 12 минус 9. В нашем коротком цикле 0, 1, 3, 4 с периодом 6 он равен 6 минус 4.',
      'Der Abstand von der letzten Position zur ersten in der nächsten Periode. Bei Periode 12 und Positionen 0, 2, 4, 7, 9 beträgt er 12 minus 9. Im kurzen Versuch 0, 1, 3, 4 mit Periode 6 beträgt er 6 minus 4.',
    ),
    'source-611',
    'source-614',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'V02',
    prerequisites: ['scales', 'listening-context'],
    roadmapIds: ['146', '147', '148', '149'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-collections'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['scales'],
    title: t(
      'Which notes survive a shift?',
      'Какие звуки сохранятся при сдвиге?',
      'Welche Töne bleiben beim Verschieben?',
    ),
    category: t(
      'Pentatonic, chromatic and symmetric scales',
      'Пентатоника, хроматика и симметрия',
      'Pentatonik, Chromatik und Symmetrie',
    ),
    summary: t(
      'Build scales from steps, test a rotation and a reflection, then compose a phrase with a clear return.',
      'Постройте звукоряды по шагам, проверьте поворот и отражение, затем сочините фразу с ясным возвратом.',
      'Baue Tonleitern aus Schritten, prüfe Drehung und Spiegelung und gestalte eine Phrase mit klarer Rückkehr.',
    ),
    formula: t(
      'Steps 2–2–3–2–3 → positions 0, 2, 4, 7, 9 → return at 12',
      'Шаги 2–2–3–2–3 → позиции 0, 2, 4, 7, 9 → возврат на 12',
      'Schritte 2–2–3–2–3 → Positionen 0, 2, 4, 7, 9 → Rückkehr bei 12',
    ),
    paragraphs: [
      t(
        'Draw a clock with 0 at the top and 11 just before it. Each move clockwise advances one semitone. Start at C. After B the next step reaches C an octave higher. It has a new pitch but the same pitch class, so mark 0 only once. The set records the marked places. A melody also tells us their order, repetitions, register and rhythm.',
        'Нарисуйте циферблат с нулём наверху и 11 перед ним. Один шаг по часовой стрелке равен полутону. Начните от [[до]]. После [[си]] следующий шаг приводит к [[до]] октавой выше. Высота новая, звуковысотный класс прежний, поэтому 0 отмечаем один раз. Набор хранит отмеченные позиции. В мелодии важны ещё порядок, повторы, регистр и ритм.',
        'Zeichne ein Zifferblatt mit 0 oben und 11 davor. Jeder Schritt im Uhrzeigersinn erhöht um einen Halbton. Beginne auf C. Nach H erreichst du C eine Oktave höher. Die Tonhöhe ist neu, die Tonklasse bleibt gleich. Markiere 0 nur einmal. Die Menge erfasst die markierten Stellen. In einer Melodie zählen auch Reihenfolge, Wiederholungen, Lage und Rhythmus.',
      ),
      t(
        'Take C major and leave out F and B. You have C, D, E, G, A, a major pentatonic scale. Count the gaps clockwise, including A to the next C. You get 2–2–3–2–3. Start the same keys on A for the minor pentatonic rotation A, C, D, E, G. Try returning to A twice in a melody to give it weight. The set alone leaves the centre open.',
        'В [[до]] мажоре пропустите [[фа]] и [[си]]. Останутся [[до]], [[ре]], [[ми]], [[соль]], [[ля]] — мажорная пентатоника. Посчитайте промежутки по кругу, включая ход от [[ля]] до следующего [[до]]. Получится 2–2–3–2–3. Возьмите те же клавиши от [[ля]] для минорного вида — [[ля]], [[до]], [[ре]], [[ми]], [[соль]]. Попробуйте дважды вернуться в мелодии к [[ля]], чтобы придать ей вес. Сам набор оставляет выбор опоры открытым.',
        'Lasse in C-Dur F und H weg. Es bleiben C, D, E, G, A, die Durpentatonik. Zähle die Abstände im Kreis einschließlich A zum nächsten C. Du erhältst 2–2–3–2–3. Beginne auf denselben Tasten bei A für die Mollpentatonik A, C, D, E, G. Kehre in einer Melodie zweimal zu A zurück, um es zu betonen. Die Menge allein lässt das Zentrum offen.',
      ),
      t(
        'Pentatonic means five degrees. In this pop and jazz exercise they have no half steps. Other five-note models can contain them. In Grove, David W. Hughes describes two yona-nuki patterns used in some Japanese songs. One includes a half step from D to E flat in his relative example. He also discusses variable intonation. Five pitches alone cannot identify a culture or the tuning of an actual performance.',
        'Пентатоника означает пять ступеней. В нашем примере из популярной и джазовой музыки нет полутонов. В других пятиступенных моделях они возможны. В словаре Гроува Дэвид Хьюз разбирает две схемы ёна-нуки, встречающиеся в некоторых японских песнях. В его относительной записи одной из них есть полутон от [[ре]] к [[ми-бемоль]]. Он также описывает изменчивость интонации. Пяти звуков мало для определения культуры и настройки исполнения.',
        'Pentatonik bedeutet fünf Stufen. In unserer Pop- und Jazzübung fehlen Halbtonschritte. Andere Fünftonmodelle können sie enthalten. David W. Hughes beschreibt in Grove zwei Yona-nuki-Muster aus einigen japanischen Liedern. In seinem relativen Beispiel enthält eines den Halbton von D nach Es. Er erörtert auch variable Intonation. Fünf Töne allein verraten weder Kultur noch Stimmung einer Aufführung.',
      ),
      t(
        'Mark every other position. This whole-tone scale has six equal steps. Move every mark by one semitone and the even positions become odd. Move once more and all the original places are occupied again. The two sets exhaust the possibilities. In the chromatic scale every position is filled, so even a shift by one leaves the set intact.',
        'Отметьте позиции через одну. У целотонной гаммы шесть равных шагов. Сдвиньте все метки на полутон — чётные позиции станут нечётными. Ещё полутон, и заняты все прежние места. Всего два разных набора. В хроматической гамме заполнена каждая позиция, поэтому даже сдвиг на один полутон сохраняет состав.',
        'Markiere jede zweite Position. Diese Ganztonleiter hat sechs gleich große Schritte. Verschiebe alle Markierungen um einen Halbton. Aus geraden Positionen werden ungerade. Nach einem weiteren Schritt sind alle ursprünglichen Plätze besetzt. Es gibt genau zwei Mengen. Bei der chromatischen Tonleiter ist jede Stelle besetzt. Schon ein Halbton erhält die Menge.',
      ),
      t(
        'To play a chromatic octave, count twelve semitone moves and thirteen attacks including the upper boundary. E to F and B to C already touch. In exercises you may see sharps going up and flats coming down. A score can spell a key differently to show its function. The lab uses one label per key in twelve-tone equal temperament.',
        'Чтобы сыграть хроматическую октаву, отсчитайте двенадцать полутоновых шагов и тринадцать вступлений с учётом верхней границы. Между [[ми]] и [[фа]], [[си]] и [[до]] уже полутон. В упражнениях встречаются диезы вверх и бемоли вниз. В нотах тот же звук могут записать иначе, показывая его функцию. В опыте с равномерной темперацией у каждой из двенадцати клавиш одно название.',
        'Spiele eine chromatische Oktave mit zwölf Halbtönen und dreizehn Einsätzen einschließlich der oberen Grenze. E und F sowie H und C liegen bereits nebeneinander. In Übungen findest du oft Kreuze aufwärts und Be-Zeichen abwärts. Im Notentext kann die Schreibweise einer Taste ihre Funktion zeigen. Das Labor nutzt pro Taste einen Namen in gleichstufiger Stimmung.',
      ),
      t(
        'Alternate one and two semitones four times. The octatonic positions are 0, 1, 3, 4, 6, 7, 9, 10. Jazz players also call this a diminished scale. Starting with two then one from the same root gives 0, 2, 3, 5, 6, 8, 9, 11. Both contain 0, 3, 6, 9. Try a shift by three. Each pair takes the next pair’s place. There are three different sets under transposition.',
        'Четырежды чередуйте один и два полутона. Позиции октатоники — 0, 1, 3, 4, 6, 7, 9, 10. В джазе её также называют уменьшённой гаммой. Если от той же опоры начать с тона, затем взять полутон, получатся 0, 2, 3, 5, 6, 8, 9, 11. В обоих наборах есть 0, 3, 6, 9. Сдвиньте на три полутона. Каждая пара займёт место следующей. При переносах получаются три разных набора.',
        'Wechsle viermal zwischen einem und zwei Halbtönen. Die Oktatonik besetzt 0, 1, 3, 4, 6, 7, 9, 10. Im Jazz heißt sie auch verminderte Skala. Beginne vom selben Grundton mit zwei, dann einem Halbton. Das ergibt 0, 2, 3, 5, 6, 8, 9, 11. Beide enthalten 0, 3, 6, 9. Verschiebe um drei Halbtöne. Jedes Paar nimmt den Platz des nächsten ein. Beim Transponieren entstehen drei verschiedene Mengen.',
      ),
      t(
        'Compare the six-note pattern 1–3–1–3–1–3. The marks now return after four semitones. This is transpositional symmetry. A shift smaller than a full turn preserves the whole set. Olivier Messiaen explored this property in his modes of limited transposition. Two sets with six notes each can have quite different symmetries.',
        'Сравните шестизвучие 1–3–1–3–1–3. Теперь метки совпадут уже после четырёх полутонов. Это транспозиционная симметрия. Сдвиг меньше полного оборота сохраняет весь набор. Оливье Мессиан исследовал это свойство в ладах ограниченной транспозиции. У двух наборов по шесть звуков могут быть разные симметрии.',
        'Vergleiche das sechstönige Muster 1–3–1–3–1–3. Hier stimmen die Markierungen nach vier Halbtönen wieder überein. Das ist Transpositionssymmetrie. Eine Verschiebung um weniger als einen Umlauf erhält die ganze Menge. Olivier Messiaen erkundete diese Eigenschaft in seinen begrenzt transponierbaren Modi. Zwei sechstönige Mengen können ganz unterschiedliche Symmetrien haben.',
      ),
      t(
        'A reflection reverses direction. For index 4 subtract each position from 4. With twelve places, 0 swaps with 4, 2 stays fixed, and 9 goes to 7 because 4 minus 9 is −5 and adding 12 gives 7. Check the major pentatonic set. It has this reflection even though no shift smaller than twelve restores it.',
        'При отражении направление меняется. Для индекса 4 вычитайте каждую позицию из 4. На круге из двенадцати мест 0 меняется с 4, 2 остаётся, 9 переходит в 7. Из 4 вычитаем 9 и получаем −5, прибавляем 12 и получаем 7. Проверьте мажорную пентатонику. Это отражение её сохраняет, хотя ни один положительный сдвиг меньше двенадцати не вернёт весь набор.',
        'Eine Spiegelung kehrt die Richtung um. Ziehe für Index 4 jede Position von 4 ab. Im Zwölferkreis tauschen 0 und 4 die Plätze, 2 bleibt fest und 9 wird zu 7, denn 4 minus 9 ergibt −5 und plus 12 ergibt 7. Prüfe die Durpentatonik. Diese Spiegelung erhält sie, obwohl keine positive Verschiebung unter zwölf die Menge auf sich abbildet.',
      ),
      t(
        'The lab also lets you shorten the period, the distance to the next start. Repeat 1–2 twice to span six semitones, or 1–3 twice to span eight. The numbers wrap at the chosen boundary. The sound continues upwards by that many semitones. These are our experiments. Only the twelve-place version closes at the octave.',
        'В лаборатории можно сократить период — расстояние до следующего начала. Дважды повторите 1–2 для шести полутонов или 1–3 для восьми. Счёт начнётся заново на выбранной границе. Звук окажется выше исходного на это число полутонов. Это наши опыты. Только вариант на двенадцать позиций замыкается октавой.',
        'Im Labor kannst du die Periode verkürzen, den Abstand zum nächsten Anfang. Wiederhole 1–2 zweimal für sechs Halbtöne oder 1–3 zweimal für acht. Die Zählung beginnt an der gewählten Grenze neu. Der Ton liegt um so viele Halbtöne höher. Das sind unsere Versuche. Nur die Variante mit zwölf Positionen schließt mit der Oktave.',
      ),
    ],
    guide: {
      question: t(
        'How can a pentatonic melody have mirror symmetry in its note set but no matching shift within an octave?',
        'Как у пентатонической мелодии набор звуков может иметь зеркальную симметрию, если ни один положительный сдвиг внутри октавы его не сохраняет?',
        'Wie kann die Tonmenge einer pentatonischen Melodie spiegelsymmetrisch sein, obwohl keine positive Verschiebung innerhalb der Oktave sie erhält?',
      ),
      example: [
        t(
          'Start at C. Mark 0, 2, 4, 7 and 9. The last gap to 12 is three semitones. Keep the final C out of the count.',
          'Начните от [[до]]. Отметьте 0, 2, 4, 7 и 9. Последний шаг до 12 равен трём полутонам. Верхнее [[до]] второй раз не считайте.',
          'Beginne auf C. Markiere 0, 2, 4, 7 und 9. Der letzte Schritt bis 12 beträgt drei Halbtöne. Zähle das obere C nicht doppelt.',
        ),
        t(
          'Shift by two. Position 4 becomes 6, which was empty. Look at the other shifts. Only a full turn restores all five positions.',
          'Сдвиньте на два полутона. Позиция 4 перейдёт в пустую 6. Проверьте другие сдвиги. Только полный оборот вернёт все пять позиций.',
          'Verschiebe um zwei Halbtöne. Position 4 landet auf der leeren 6. Prüfe auch die anderen Verschiebungen. Erst ein voller Umlauf stellt alle fünf Positionen wieder her.',
        ),
        t(
          'Reflect with index 4. The pairs 0 and 4, then 7 and 9, trade places. The remaining 2 stays put. All five positions match.',
          'Отразите с индексом 4. Поменяются местами 0 и 4, а также 7 и 9. Позиция 2 останется на месте. Совпадут все пять позиций.',
          'Spiegle mit Index 4. Die Paare 0 und 4 sowie 7 und 9 tauschen die Plätze. Die 2 bleibt stehen. Alle fünf Positionen stimmen überein.',
        ),
        t(
          'Play 0, 4, 7, 2, 0 as a phrase. The move from E to G spans three semitones. Try another opening and preserve that move and the return to C.',
          'Сыграйте 0, 4, 7, 2, 0 как фразу. Ход от [[ми]] к [[соль]] равен трём полутонам. Измените начало, сохранив этот ход и возврат к [[до]].',
          'Spiele 0, 4, 7, 2, 0 als Phrase. Der Schritt von E nach G umfasst drei Halbtöne. Ändere den Anfang und behalte diesen Schritt und die Rückkehr zu C.',
        ),
      ],
      listen: t(
        'Trace each ascent from C to the next C. The first example takes five steps, the second six, the third twelve and the last eight. Tap the alternating short and long distances of the last one while keeping the pulse even.',
        'Проследите каждый подъём от [[до]] до следующего [[до]]. В первом примере пять шагов, во втором шесть, в третьем двенадцать, в последнем восемь. Покажите рукой чередование узких и широких шагов последнего примера при ровном пульсе.',
        'Verfolge jeden Aufstieg von C zum nächsten C. Das erste Beispiel braucht fünf Schritte, das zweite sechs, das dritte zwölf und das letzte acht. Zeige beim letzten mit der Hand die abwechselnd kleinen und großen Abstände bei gleichmäßigem Puls.',
      ),
      mistake: t(
        'A matching set can hide a changed melody. After reflecting the pentatonic phrase, check where the first and last notes went. They may no longer be C.',
        'Совпадение набора может скрыть перемену мелодии. После отражения пентатонической фразы проверьте первый и последний звуки. На месте [[до]] может оказаться другой звук.',
        'Trotz gleicher Menge kann sich die Melodie ändern. Prüfe nach der Spiegelung der pentatonischen Phrase Anfangs- und Schlusston. Anstelle von C kann ein anderer Ton stehen.',
      ),
      takeaways: [
        t(
          'Count the closing gap and mark each position only once.',
          'Считайте замыкающий шаг и отмечайте каждую позицию один раз.',
          'Zähle den Schlussschritt mit und markiere jede Position nur einmal.',
        ),
        t(
          'Test a shift by adding and a reflection by subtracting.',
          'Для сдвига примените сложение, для отражения вычитание.',
          'Prüfe eine Verschiebung durch Addition und eine Spiegelung durch Subtraktion.',
        ),
        t(
          'Explain the centre with a phrase and the musical setting with evidence beyond the scale.',
          'Покажите опору во фразе, а для вывода о традиции найдите сведения помимо звукоряда.',
          'Zeige das Zentrum an einer Phrase und belege den musikalischen Kontext mit mehr als der Tonleiter.',
        ),
      ],
    },
    sourceId: 'source-611',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 262, wave: 'sine' },
    instructions: t(
      'Build a collection, compare transformed positions and write a five-note phrase.',
      'Постройте набор, сопоставьте позиции после преобразования и сочините фразу из пяти звуков.',
      'Baue einen Tonvorrat, vergleiche die veränderten Positionen und schreibe eine Phrase aus fünf Tönen.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-collections',
      label: t(
        'Check the steps and prove a symmetry',
        'Проверьте шаги и докажите симметрию',
        'Prüfe die Schritte und belege eine Symmetrie',
      ),
      sourceIds: [
        'source-611',
        'source-612',
        'source-613',
        'source-614',
        'source-615',
        'source-616',
        'source-617',
      ],
    },
  ],
  concepts,
};
export default content;
