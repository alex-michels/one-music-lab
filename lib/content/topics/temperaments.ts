import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'historical-tuning',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'temperaments';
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
    relatedTopics: ['tuning', 'intervals', 'beats', 'chords'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    321,
    'concept-321',
    t('Comma in tuning', 'Комма', 'Komma in der Stimmung'),
    t('Tuning discrepancy', 'Расхождение при настройке', 'Stimmungsdifferenz'),
    t(
      'A small interval left when two routes to a pitch miss each other. Divide the larger frequency ratio by the smaller. In cents subtract the smaller size from the larger. There are several different commas.',
      'Малый интервал, на который расходятся два пути к ожидаемому звуку. Большее отношение частот делят на меньшее. В центах из большей величины вычитают меньшую. Разные пути дают разные коммы.',
      'Ein kleines Intervall zwischen den Ergebnissen zweier Stimmwege. Teile das größere Frequenzverhältnis durch das kleinere. Bei Centwerten ziehe den kleineren Wert vom größeren ab. Es gibt verschiedene Kommata.',
    ),
    'source-251',
    'source-252',
  ),
  term(
    322,
    'concept-322',
    t('Pythagorean comma', 'Пифагорова комма', 'Pythagoreisches Komma'),
    t(
      'Twelve fifths against seven octaves',
      'Расхождение двенадцати квинт и семи октав',
      'Differenz zwischen zwölf Quinten und sieben Oktaven',
    ),
    t(
      'The excess of twelve pure fifths over seven octaves. (3/2)¹² ÷ 2⁷ = 531441/524288, about 23.46 cents. Thus a chain of pure fifths misses its starting pitch class after twelve steps.',
      'Превышение двенадцати чистых квинт над семью октавами. (3/2)¹² ÷ 2⁷ = 531441/524288, около 23,46 цента. Цепь чистых квинт за двенадцать шагов не возвращается точно к исходному звуку с учётом октав.',
      'Überschuss von zwölf reinen Quinten über sieben Oktaven. (3/2)¹² ÷ 2⁷ = 531441/524288, etwa 23,46 Cent. Damit verfehlt die reine Quintenkette nach zwölf Schritten den Ausgangston um diesen Betrag, wenn man Oktaven gleichsetzt.',
    ),
    'source-251',
    'source-253',
  ),
  term(
    323,
    'concept-323',
    t('Syntonic comma', 'Синтоническая комма', 'Syntonisches Komma'),
    t(
      'Difference between two major thirds',
      'Разность двух больших терций',
      'Abstand zweier großer Terzen',
    ),
    t(
      'The major third built from four pure fifths and two descending octaves is 81/64. It exceeds 5/4 by the ratio 81/80, about 21.51 cents. The same gap separates the whole tones 9/8 and 10/9.',
      'Четыре чистые квинты вверх и две октавы вниз дают большую терцию 81/64. Она шире 5/4 на 81/80, около 21,51 цента. Столько же отделяет целые тоны 9/8 и 10/9.',
      'Vier reine Quinten aufwärts und zwei Oktaven abwärts ergeben eine große Terz von 81/64. Sie übersteigt 5/4 um 81/80, etwa 21,51 Cent. Ebenso groß ist der Abstand zwischen den Ganztönen 9/8 und 10/9.',
    ),
    'source-252',
    'source-253',
  ),
  term(
    324,
    'concept-324',
    t('Schisma', 'Схизма', 'Schisma'),
    t(
      'Difference of two commas',
      'Разность двух комм',
      'Differenz zweier Kommata',
    ),
    t(
      'Divide the Pythagorean comma by the syntonic comma. The quotient is 32805/32768, about 1.95 cents. This matters when comparing systems described in quarters of different commas.',
      'Частное от деления пифагоровой коммы на синтоническую равно 32805/32768, около 1,95 цента. Это расхождение важно, когда сравнивают темперации, использующие четверти разных комм.',
      'Der Quotient aus pythagoreischem und syntonischem Komma beträgt 32805/32768, etwa 1,95 Cent. Das ist beim Vergleich von Stimmungen mit Vierteln verschiedener Kommata wichtig.',
    ),
    'source-253',
  ),
  term(
    325,
    'concept-325',
    t('Lesser diesis', 'Малый диезис', 'Kleine Diesis'),
    t(
      'Octave less three just major thirds',
      'Остаток октавы после трёх чистых больших терций',
      'Rest der Oktave nach drei reinen großen Terzen',
    ),
    t(
      'Here the gap left by stacking three 5/4 thirds below an octave. The ratio 2 ÷ (5/4)³ is 128/125, about 41.06 cents. Specify “lesser” because the word diesis has other uses.',
      'Здесь это интервал, которого трём большим терциям 5/4 недостаёт до октавы. Отношение 2 ÷ (5/4)³ равно 128/125, около 41,06 цента. Уточнение «малый» отличает это значение термина от других.',
      'Hier der Abstand, der drei übereinandergelegten Terzen 5/4 bis zur Oktave fehlt. 2 ÷ (5/4)³ ergibt 128/125, etwa 41,06 Cent. Der Zusatz „klein“ grenzt die Bedeutung ein.',
    ),
    'source-253',
  ),
  term(
    326,
    'concept-326',
    t(
      'Five-limit just intonation',
      'Чистый строй с пределом 5',
      'Reine Stimmung mit Primzahlgrenze 5',
    ),
    t(
      'Just ratios using 2, 3 and 5',
      'Чистая интонация на отношениях из 2, 3 и 5',
      'Reine Intonation mit 2, 3 und 5',
    ),
    t(
      'Here frequency ratios use powers of 2, 3 and 5, including negative powers. Pure fifths 3/2 and major thirds 5/4 are available. Different harmonic settings can require more than one pitch for the same note name.',
      'Здесь отношения частот составлены из степеней 2, 3 и 5, включая отрицательные. Доступны чистые квинты 3/2 и большие терции 5/4. В разных созвучиях для одного названия ноты могут понадобиться разные высоты.',
      'Hier bestehen Frequenzverhältnisse aus Potenzen von 2, 3 und 5, auch mit negativen Exponenten. Reine Quinten 3/2 und große Terzen 5/4 stehen zur Verfügung. Derselbe Tonname kann in verschiedenen Zusammenklängen unterschiedliche Tonhöhen erfordern.',
    ),
    'source-253',
    'source-252',
  ),
  term(
    327,
    'concept-327',
    t('Ratio lattice', 'Решётка отношений', 'Verhältnisgitter'),
    t(
      'Just intonation Tonnetz',
      'Сеть чистых интервалов',
      'Tonnetz der reinen Stimmung',
    ),
    t(
      'A map of interval products. In this layout one step right multiplies by 3/2, one step up by 5/4. The display then moves notes by octaves into one range. A shared spelling can appear at several points.',
      'Схема перемножения интервальных отношений. В этой раскладке шаг вправо умножает частоту на 3/2, шаг вверх — на 5/4. На экране все звуки перенесены в одну октаву. Одно название может встречаться в нескольких узлах.',
      'Eine Karte von Intervallprodukten. Hier multipliziert ein Schritt nach rechts mit 3/2, ein Schritt nach oben mit 5/4. Die Anzeige versetzt die Töne in dieselbe Oktave. Ein Tonname kann mehrfach erscheinen.',
    ),
    'source-255',
    'source-253',
  ),
  term(
    328,
    'concept-328',
    t('Temperament', 'Темперация', 'Temperierung'),
    t(
      'Tempering intervals',
      'Изменение интервалов при настройке',
      'Temperieren von Intervallen',
    ),
    t(
      'A deliberate adjustment of intervals to meet tuning goals. For example, narrowing each pure fifth by a twelfth of the Pythagorean comma closes twelve steps at exactly seven octaves.',
      'Намеренное изменение величины интервалов ради выбранной цели настройки. Например, если сузить каждую чистую квинту на двенадцатую часть пифагоровой коммы, двенадцать шагов дадут ровно семь октав.',
      'Bewusstes Verändern von Intervallen für ein Stimmungsziel. Verengt man etwa jede reine Quinte um ein Zwölftel des pythagoreischen Kommas, ergeben zwölf Schritte genau sieben Oktaven.',
    ),
    'source-251',
  ),
  term(
    329,
    'concept-329',
    t(
      'Quarter-comma meantone',
      'Четвертькоммовая среднетоновая темперация',
      'Viertelkomma-Mitteltönigkeit',
    ),
    t(
      'Quarter-syntonic-comma tuning',
      'Среднетоновая темперация на четверть синтонической коммы',
      'Mitteltönige Stimmung mit Viertelkomma',
    ),
    t(
      'Each regular fifth is narrowed by one quarter of the syntonic comma. Four yield a pure major third after octave reduction. This Renaissance keyboard model gives eight such thirds on twelve keys and leaves a wide closing link.',
      'Каждая обычная квинта сужена на четверть синтонической коммы. Четыре такие квинты после переноса в одну октаву дают чистую большую терцию. В этой модели клавишного строя эпохи Возрождения на двенадцати клавишах восемь таких терций и одно широкое замыкающее звено.',
      'Jede normale Quinte ist um ein Viertel des syntonischen Kommas verengt. Vier ergeben nach Oktavversetzung eine reine große Terz. Dieses Modell einer Tastenstimmung der Renaissance liefert bei zwölf Tasten acht solche Terzen und ein weites Schlussglied.',
    ),
    'source-251',
    'source-255',
  ),
  term(
    330,
    'concept-330',
    t('Wolf fifth', 'Волчья квинта', 'Wolfsquinte'),
    t('Wolf interval', 'Волчий интервал', 'Wolfsintervall'),
    t(
      'An exceptional link in the fifth cycle, conspicuously wider or narrower than its neighbours. On the chosen keyboard G♯–E♭ stands in for G♯–D♯. Its written interval is a diminished sixth.',
      'Звено квинтовой цепи, которое заметно шире или уже соседних. На выбранной клавиатуре вместо [[соль-диез]] – [[ре-диез]] берётся [[соль-диез]] – [[ми-бемоль]]. По написанию это уменьшённая секста.',
      'Ein Glied der Quintenkette, das auffallend weiter oder enger ist als seine Nachbarn. Hier tritt Gis–Es an die Stelle von Gis–Dis. Der Schreibweise nach ist es eine verminderte Sexte.',
    ),
    'source-251',
    'source-255',
  ),
  term(
    331,
    'concept-331',
    t('Werckmeister III', 'Веркмейстер III', 'Werckmeister III'),
    t(
      'Unequal circulating temperament',
      'Неравномерная хорошая темперация',
      'Ungleichstufige wohltemperierte Stimmung',
    ),
    t(
      'Andreas Werckmeister’s 1691 numbering places this system third. In the model shown, four fifths each take a quarter of the Pythagorean comma and eight remain pure. Keys retain different sizes of major third.',
      'В нумерации Андреаса Веркмейстера 1691 года эта настройка идёт третьей. В нашей модели четыре квинты сужены каждая на четверть пифагоровой коммы, восемь чисты. Большие терции в разных тональностях неодинаковы.',
      'Bei Andreas Werckmeister steht diese Stimmung 1691 an dritter Stelle. In diesem Modell sind vier Quinten um je ein Viertel des pythagoreischen Kommas verengt, acht bleiben rein. Die großen Terzen unterscheiden sich je nach Tonart.',
    ),
    'source-254',
    'source-255',
  ),
  term(
    332,
    'concept-332',
    t(
      'Third-related triads',
      'Терцовое родство трезвучий',
      'Terzverwandtschaft der Dreiklänge',
    ),
    t('Mediant relationship', 'Медиантовое родство', 'Mediantverwandtschaft'),
    t(
      'The roots of the two triads lie a major or minor third apart. In the classification used here C major and E minor share two notes. C major and E major are chromatic mediants sharing only E. Tuning is a separate choice.',
      'Основные тоны двух трезвучий отстоят на большую или малую терцию. В принятой здесь классификации у [[до]] мажора и [[ми]] минора два общих звука. [[до]] мажор и [[ми]] мажор связаны хроматическим терцовым родством, общий звук только [[ми]]. Строй выбирают отдельно.',
      'Die Grundtöne zweier Dreiklänge liegen eine große oder kleine Terz auseinander. In dieser Einteilung haben C-Dur und e-Moll zwei gemeinsame Töne. C-Dur und E-Dur sind chromatische Medianten mit dem gemeinsamen Ton E. Die Stimmung wird getrennt gewählt.',
    ),
    'source-256',
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T02',
    roadmapIds: ['087', '088', '089', '090'],
    prerequisites: ['tuning', 'timbre'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-temperaments'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['beats', 'intervals'],
    title: t(
      'Why twelve pure fifths overshoot seven octaves',
      'Почему цепь чистых квинт не замыкается',
      'Warum zwölf reine Quinten sieben Oktaven überschreiten',
    ),
    category: t(
      'Historical tunings',
      'Исторические настройки',
      'Historische Stimmungen',
    ),
    summary: t(
      'Reach one note two ways, measure the gap and choose which intervals to adjust.',
      'Придите к одной ноте двумя путями, измерьте расхождение и выберите, какие интервалы изменить.',
      'Erreiche denselben Tonnamen auf zwei Wegen, miss die Abweichung und entscheide, welche Intervalle du anpasst.',
    ),
    formula: t(
      '12 × 701.955 ≈ 7 × 1200 + 23.46',
      '12 × 701,955 ≈ 7 × 1200 + 23,46',
      '12 × 701,955 ≈ 7 × 1200 + 23,46',
    ),
    paragraphs: [
      t(
        'Imagine tuning a keyboard with twelve keys in each octave. Here “pure” means an exact frequency ratio. A pure fifth multiplies frequency by 3/2. An octave doubles it. To compare two paths within one octave, halve or double the result until it lies between the starting frequency and its double, excluding the upper endpoint.',
        'Представьте настройку клавиатуры с двенадцатью клавишами в октаве. Здесь чистота означает точное отношение частот. Чистая квинта умножает частоту на 3/2, октава удваивает. Для сравнения в одной октаве делите или умножайте результат на два, пока он не станет не ниже исходной частоты и строго ниже её удвоенного значения.',
        'Stell dir eine Klaviatur mit zwölf Tasten je Oktave vor. Rein bedeutet hier ein genaues Frequenzverhältnis. Die reine Quinte multipliziert mit 3/2, die Oktave verdoppelt. Zum Vergleich in einer Oktave halbiere oder verdopple das Ergebnis, bis es mindestens die Ausgangsfrequenz erreicht und unter ihrem Doppelten bleibt.',
      ),
      t(
        'Take twelve pure fifths up. They reach slightly above seven octaves. Their excess, the Pythagorean comma, is (3/2)¹² ÷ 2⁷. In cents you can add interval sizes. An octave has 1200 cents, a pure fifth about 701.955. The excess is about 23.46 cents. Tempering makes chosen intervals wider or narrower to manage the gap.',
        'Отложите вверх двенадцать чистых квинт. Они немного превысят семь октав. Этот избыток, пифагорова комма, равен (3/2)¹² ÷ 2⁷. В центах величины интервалов складываются. В октаве 1200 центов, в чистой квинте около 701,955. Избыток составит примерно 23,46 цента. При темперации выбранные интервалы расширяют или сужают, чтобы распределить расхождение.',
        'Gehe zwölf reine Quinten aufwärts. Sie überschreiten sieben Oktaven ein wenig. Der Überschuss, das pythagoreische Komma, beträgt (3/2)¹² ÷ 2⁷. In Cent kannst du Intervalle addieren. Eine Oktave hat 1200 Cent, eine reine Quinte etwa 701,955. Es bleiben rund 23,46 Cent. Beim Temperieren werden bestimmte Intervalle enger oder weiter gestimmt, um den Unterschied zu verteilen.',
      ),
      t(
        'Now move right by pure fifths on the lattice, C–G–D–A–E. Four fifths minus two octaves give 81/64. One step up from C also reaches E, this time a pure major third, 5/4. Two pitches carry the same name. The quotient (81/64) ÷ (5/4) = 81/80 is the syntonic comma, about 21.51 cents.',
        'Теперь идите по решётке вправо чистыми квинтами, [[до]] – [[соль]] – [[ре]] – [[ля]] – [[ми]]. Четыре квинты за вычетом двух октав дают 81/64. Один шаг вверх от [[до]] тоже приводит к [[ми]], на этот раз через чистую большую терцию 5/4. Имя одно, высоты разные. Частное (81/64) ÷ (5/4) = 81/80 — синтоническая комма, около 21,51 цента.',
        'Gehe im Gitter in reinen Quinten nach rechts, C–G–D–A–E. Vier Quinten abzüglich zweier Oktaven ergeben 81/64. Ein Schritt nach oben führt von C ebenfalls zu E, diesmal über die reine große Terz 5/4. Zwei Tonhöhen haben denselben Namen. Der Quotient (81/64) ÷ (5/4) = 81/80 ist das syntonische Komma, etwa 21,51 Cent.',
      ),
      t(
        'Two more gaps have names. The Pythagorean comma exceeds the syntonic comma by a schisma, about 1.95 cents. Three pure major thirds give 125/64. The octave is 128/64. Their quotient 128/125 is the lesser diesis, about 41.06 cents.',
        'Ещё у двух расхождений есть названия. Пифагорова комма больше синтонической на схизму, около 1,95 цента. Три чистые большие терции дают 125/64, октава — 128/64. Разделив большее отношение на меньшее, получим малый диезис 128/125, около 41,06 цента.',
        'Zwei weitere Abstände haben Namen. Das pythagoreische Komma übersteigt das syntonische um ein Schisma, etwa 1,95 Cent. Drei reine große Terzen ergeben 125/64, die Oktave 128/64. Ihr Quotient 128/125 heißt kleine Diesis und beträgt etwa 41,06 Cent.',
      ),
      t(
        'On the European keyboard model here the chain starts at E♭ and ends at G♯. To close it, use E♭ where the next fifth would require D♯. Eleven pure fifths leave a narrow wolf of 678.49 cents. In quarter-comma meantone narrow each of those eleven fifths by a quarter of the syntonic comma. You get eight pure major thirds but a wide wolf of 737.64 cents.',
        'В нашей модели европейской клавиатуры цепь идёт от [[ми-бемоль]] до [[соль-диез]]. Для замыкания вместо требуемой следующей квинтой ноты [[ре-диез]] берём [[ми-бемоль]]. После одиннадцати чистых квинт остаётся узкая волчья квинта в 678,49 цента. В среднетоновой настройке сузим каждую из одиннадцати квинт на четверть синтонической коммы. Получим восемь чистых больших терций, но широкую волчью квинту в 737,64 цента.',
        'In unserem europäischen Klaviaturmodell führt die Kette von Es bis Gis. Zum Schließen nehmen wir Es, wo die nächste Quinte Dis verlangen würde. Nach elf reinen Quinten bleibt eine enge Wolfsquinte von 678,49 Cent. In der Viertelkomma-Mitteltönigkeit verengen wir jede dieser elf Quinten um ein Viertel des syntonischen Kommas. Das ergibt acht reine große Terzen und eine weite Wolfsquinte von 737,64 Cent.',
      ),
      t(
        'In Werckmeister III, published in 1691, four selected fifths share the Pythagorean comma equally. Eight stay pure. C–E is about 390.22 cents, E–G♯ about 401.96. In twelve equal steps all fifths are 700 cents and all major thirds are 400. Each choice solves a different keyboard problem.',
        'В настройке Веркмейстера III, опубликованной в 1691 году, пифагорова комма поровну распределена между четырьмя выбранными квинтами. Восемь остаются чистыми. Терция [[до]] – [[ми]] составляет около 390,22 цента, [[ми]] – [[соль-диез]] — около 401,96. При двенадцати равных ступенях все квинты равны 700 центам, все большие терции — 400. Каждый выбор решает свою задачу.',
        'In der 1691 veröffentlichten Stimmung Werckmeister III teilen sich vier ausgewählte Quinten das pythagoreische Komma gleichmäßig. Acht bleiben rein. C–E misst etwa 390,22 Cent, E–Gis etwa 401,96. Bei zwölf gleichen Stufen haben alle Quinten 700 Cent und alle großen Terzen 400. Jede Wahl löst ein anderes Problem.',
      ),
      t(
        'A third can also connect the roots of two triads. Compare C–E–G with E–G–B, then E–G♯–B. Two notes remain in the first pair and one in the second. These are examples of diatonic and chromatic mediant relationships. The names describe the chords. Their precise frequencies depend on tuning.',
        'Терция может связывать и основные тоны трезвучий. Сопоставьте [[до]] – [[ми]] – [[соль]] сначала с [[ми]] – [[соль]] – [[си]], затем с [[ми]] – [[соль-диез]] – [[си]]. В первой паре сохраняются два звука, во второй один. Это примеры диатонического и хроматического терцового родства. Названия описывают аккорды. Точные частоты зависят от строя.',
        'Eine Terz kann auch die Grundtöne zweier Dreiklänge verbinden. Vergleiche C–E–G erst mit E–G–H, dann mit E–Gis–H. Im ersten Paar bleiben zwei Töne gemeinsam, im zweiten einer. Das sind Beispiele diatonischer und chromatischer Terzverwandtschaft. Die Begriffe beschreiben die Akkorde. Die genauen Frequenzen hängen von der Stimmung ab.',
      ),
    ],
    guide: {
      question: t(
        'How can one E be four hertz above another?',
        'Как одна нота [[ми]] может оказаться на четыре герца выше другой?',
        'Wie kann ein E vier Hertz höher sein als ein anderes?',
      ),
      example: [
        t(
          'For easy arithmetic choose C at 256 Hz. This is a calculation example, with no historical pitch standard assumed.',
          'Для удобства вычислений возьмите [[до]] с частотой 256 Гц. Это учебный пример без привязки к исторической высоте камертона.',
          'Rechne der Einfachheit halber mit C bei 256 Hz. Das Beispiel setzt keinen historischen Stimmton voraus.',
        ),
        t(
          'Up a pure major third, 256 × 5/4 = 320 Hz.',
          'Чистая большая терция вверх даёт 256 × 5/4 = 320 Гц.',
          'Eine reine große Terz aufwärts ergibt 256 × 5/4 = 320 Hz.',
        ),
        t(
          'Up four pure fifths and down two octaves, 256 × 81/64 = 324 Hz.',
          'Четыре чистые квинты вверх и две октавы вниз дают 256 × 81/64 = 324 Гц.',
          'Vier reine Quinten hinauf und zwei Oktaven hinab ergeben 256 × 81/64 = 324 Hz.',
        ),
        t(
          'Compare the two upper notes alone. Their ratio is 324/320 = 81/80. Their difference is 4 Hz, so the two sine tones beat four times a second.',
          'Сопоставьте только верхние звуки. Отношение частот 324/320 = 81/80. Разность равна 4 Гц, поэтому два синусоидальных тона дают четыре биения в секунду.',
          'Vergleiche nur die oberen Töne. Ihr Verhältnis ist 324/320 = 81/80. Die Differenz beträgt 4 Hz, also entstehen vier Schwebungen pro Sekunde.',
        ),
      ],
      listen: t(
        'Compare the two thirds. The third button isolates their upper notes. The fourth plays the equal-tempered third for comparison.',
        'Сравните две терции. Третья кнопка оставляет только их верхние звуки. Четвёртая даёт для сравнения равномерно темперированную терцию.',
        'Vergleiche die beiden Terzen. Die dritte Taste isoliert ihre oberen Töne. Die vierte spielt die gleichstufige Terz zum Vergleich.',
      ),
      mistake: t(
        'A quarter of which comma? Meantone here uses the syntonic one, Werckmeister III uses the Pythagorean one.',
        'Четверть какой коммы? В нашей среднетоновой настройке используется синтоническая, у Веркмейстера III — пифагорова.',
        'Ein Viertel welches Kommas? Unsere mitteltönige Stimmung nutzt das syntonische Komma, Werckmeister III das pythagoreische.',
      ),
      takeaways: [
        t(
          'Multiply ratios along a path. Add the sizes in cents.',
          'Вдоль пути перемножайте отношения и складывайте величины в центах.',
          'Multipliziere Verhältnisse entlang eines Wegs. Addiere die Centwerte.',
        ),
        t(
          'Count which fifths change and check the closing link.',
          'Посчитайте изменённые квинты и проверьте замыкающее звено.',
          'Zähle die veränderten Quinten und prüfe das Schlussglied.',
        ),
        t(
          'Compare a major third in two keys before choosing a temperament.',
          'Перед выбором настройки сравните большую терцию в двух тональностях.',
          'Vergleiche vor der Wahl einer Stimmung die große Terz in zwei Tonarten.',
        ),
      ],
    },
    sourceId: 'source-251',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 256, wave: 'sine' },
    instructions: t(
      'Find both versions of E, close a chain of fifths and compare its thirds on different keys.',
      'Найдите обе высоты [[ми]], замкните цепь квинт и сравните терции от разных клавиш.',
      'Finde beide Höhen von E, schließe die Quintenkette und vergleiche die Terzen von verschiedenen Tasten aus.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-temperaments',
      label: t(
        'Trace the compromise',
        'Объясните выбор настройки',
        'Erkläre die Wahl der Stimmung',
      ),
      sourceIds: [
        'source-251',
        'source-252',
        'source-253',
        'source-254',
        'source-255',
        'source-256',
      ],
    },
  ],
  concepts,
};
export default content;
