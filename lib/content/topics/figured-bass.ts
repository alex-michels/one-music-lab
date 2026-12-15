import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  version: 1,
  scopeId: 'chord-structure',
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'figured-bass';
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
    relatedTopics: ['sevenths', 'articulation', 'cadences'],
  };
}
const concepts = [
  term(
    821,
    'concept-821',
    t('Thoroughbass', 'Генерал-бас', 'Generalbasspraxis'),
    t(
      'Figured bass practice, thorough-bass',
      'Цифрованный бас, практика генерал-баса',
      'Generalbass, Generalbaß, bezifferter Bass',
    ),
    t(
      'An accompaniment practice in which a bass line serves as the harmonic foundation. Figures help identify the notes above it. In use in the Baroque period and cultivated later as a teaching method, it left choices of disposition to the player.',
      'Практика сопровождения, в которой басовая линия служит основой гармонии. Цифры помогают найти звуки над басом. Генерал-бас применяли в эпоху барокко и позднее как метод обучения. Выбор расположения оставался за исполнителем.',
      'Eine Begleitpraxis, bei der die Basslinie die harmonische Grundlage bildet. Ziffern helfen, die darüberliegenden Töne zu bestimmen. Im Barock gebräuchlich und später auch als Lehrmethode gepflegt, lässt sie Spielraum für die Lage der Stimmen.',
    ),
    'source-109',
    ['source-751', 'source-752'],
  ),
  term(
    822,
    'concept-822',
    t('Continuo playing', 'Игра континуо', 'Continuospiel'),
    t(
      'Basso continuo, continuo accompaniment',
      'Бассо континуо, непрерывный бас',
      'Basso continuo, Continuobegleitung',
    ),
    t(
      'Following and supporting a bass part in performance. A keyboard or lute player can supply harmony. In some seventeenth-century sources figures are sparse. Style and the parts being accompanied affect the choices.',
      'Ведение басовой партии и поддержка других голосов при исполнении. Клавишник или лютнист может добавлять гармонию. В некоторых источниках XVII века цифры редки. Выбор зависит от стиля и сопровождаемых партий.',
      'Mitvollzug der Bassstimme und Stützung der anderen Stimmen beim Musizieren. Ein Tasteninstrument oder eine Laute kann die Harmonie ergänzen. Manche Quellen des 17. Jahrhunderts sind spärlich beziffert. Stil und begleitete Stimmen beeinflussen die Wahl.',
    ),
    'source-753',
    ['source-109'],
  ),
  term(
    823,
    'concept-823',
    t('Bass figures', 'Цифровка баса', 'Bassbezifferung'),
    t(
      'Interval figures, figured bass notation',
      'Интервальные цифры, цифры генерал-баса',
      'Generalbassziffern, Intervallangaben',
    ),
    t(
      'Numbers indicating intervals above a particular bass note. Count the bass as one and apply the key signature. A written 6 can be played as a sixth or a compound sixth. A number does not by itself specify the highest voice.',
      'Цифры, обозначающие интервалы от конкретной басовой ноты вверх. Начните счёт с баса как единицы и учтите ключевые знаки. Звук сексты можно перенести на октаву выше. Сама цифра не предписывает верхний голос.',
      'Zahlen für Intervalle über einem bestimmten Basston. Zähle den Bass als eins und beachte die Vorzeichnung. Der Ton zur 6 kann eine Sexte oder eine Oktave höher liegen. Die Ziffer allein bestimmt den obersten Ton nicht.',
    ),
    'source-727',
    ['source-754', 'source-006'],
  ),
  term(
    824,
    'concept-824',
    t('Abbreviated figuring', 'Сокращённая цифровка', 'Verkürzte Bezifferung'),
    t(
      'Implied intervals, omitted figures',
      'Подразумеваемые интервалы, пропуск цифр',
      'Ergänzungsintervalle, ausgelassene Ziffern',
    ),
    t(
      'Conventional omission of some intervals in a figure stack. In this course 6/5 includes a third, 4/3 includes a sixth and 4/2 includes a sixth. The shorthands in an analysis after a Roman numeral grew out of the practice of figuring the bass.',
      'Условный пропуск некоторых интервалов в столбике. В этом курсе к 6/5 подразумевается терция, к 4/3 и 4/2 секста. Сокращения после римской цифры в анализе восходят к практике цифровки баса.',
      'Übliche Auslassung einzelner Intervallangaben. Hier gehört zu 6/5 eine Terz, zu 4/3 und 4/2 jeweils eine Sexte. Die Kurzformen hinter römischen Stufenzahlen gehen auf die Praxis der Bassbezifferung zurück.',
    ),
    'source-751',
    ['source-754'],
  ),
  term(
    825,
    'concept-825',
    t(
      'Accidental in figured bass',
      'Знак альтерации в цифровке',
      'Versetzungszeichen im Generalbass',
    ),
    t(
      'Altered figure, standalone accidental',
      'Изменённый интервал, знак без цифры',
      'Alterierte Ziffer, einzelnes Versetzungszeichen',
    ),
    t(
      'A sign next to a number affects the specified interval. In the convention used here an isolated sign applies to the third. A stroke through a number often raises that interval. Check the source, particularly a crossed 5, which can mark a diminished fifth.',
      'Знак при цифре относится к указанному интервалу. В принятой здесь записи отдельный знак относится к терции. Черта через цифру часто означает повышение. Сверяйтесь с источником, особенно при перечёркнутой 5, которая может обозначать уменьшённую квинту.',
      'Ein Zeichen neben der Ziffer gilt für das genannte Intervall. Ein einzelnes Zeichen gilt hier für die Terz. Ein Strich durch eine Ziffer zeigt oft eine Erhöhung an. Prüfe die Quelle, besonders bei der durchgestrichenen 5, die auch eine verminderte Quinte bezeichnen kann.',
    ),
    'source-751',
    ['source-727', 'source-753', 'source-006'],
  ),
  term(
    826,
    'concept-826',
    t(
      'Realization of a bass',
      'Реализация генерал-баса',
      'Generalbassaussetzung',
    ),
    t(
      'Keyboard realization, writing out continuo',
      'Расшифровка цифровки, исполнение по басу',
      'Aussetzen, Ausführung des Generalbasses',
    ),
    t(
      'Turning a bass and its figures into sounding or written parts. Establish the notes, assign registers, then connect successive voices. More than one realization can fit the same bass. A prepared score records just one solution.',
      'Превращение баса с цифрами в звучащие или выписанные партии. Определите состав, выберите регистры и проследите за соединением голосов. У одного баса может быть несколько реализаций. Выписанная версия фиксирует один из вариантов.',
      'Eine bezifferte Basslinie in gespielte oder ausgeschriebene Stimmen umsetzen. Bestimme Töne und Register und verbinde die Stimmen. Zum selben Bass passen mehrere Aussetzungen. Eine ausgeschriebene Fassung zeigt eine mögliche Lösung.',
    ),
    'source-109',
    ['source-727', 'source-752'],
  ),
  term(
    827,
    'concept-827',
    t(
      'Right-hand position',
      'Положение аккорда в правой руке',
      'Lage der rechten Hand',
    ),
    t(
      'Top voice, keyboard position',
      'Верхний голос, мелодическое положение',
      'Oberstimme, Oktavlage, Terzlage, Quintlage',
    ),
    t(
      'In Kittel’s basic exercise the third, fifth or octave can be on top of a 5/3 grip. Change the highest note while retaining the written bass. The inversion stays the same.',
      'В начальном упражнении Киттеля у созвучия 5/3 сверху может оказаться терция, квинта или октава. Смените верхнюю ноту, сохранив записанный бас. Обращение не изменится.',
      'In Kittels Grundübung kann beim 5/3-Griff Terz, Quinte oder Oktave oben liegen. Wechsle den höchsten Ton bei gleichem notiertem Bass. Die Umkehrung bleibt gleich.',
    ),
    'source-751',
    ['source-752', 'source-754'],
  ),
  term(
    828,
    'concept-828',
    t(
      'Fourth to third (4–3)',
      'Ход 4–3 над басом',
      'Quart-Terz-Fortschreitung',
    ),
    t(
      'Prepared fourth, 4–3 motion, 4–3 suspension',
      'Приготовленная кварта, задержание 4–3',
      'Vorbereitete Quarte, Quartvorhalt',
    ),
    t(
      'Read consecutive figures from left to right. In our prepared suspension the same upper part holds a note into the next harmony, forms a fourth above the bass and resolves down to the third. A vertical 4/3 asks for simultaneous intervals.',
      'Соседние во времени цифры читают слева направо. В нашем задержании голос сохраняет ноту в следующей гармонии, образует кварту над басом и разрешается вниз в терцию. Вертикальный столбик 4/3 требует одновременных интервалов.',
      'Zeitlich aufeinanderfolgende Ziffern liest man von links nach rechts. Beim vorbereiteten Vorhalt hält dieselbe Stimme einen Ton in den nächsten Klang, bildet eine Quarte über dem Bass und löst sich zur Terz abwärts auf. Eine senkrechte 4/3 verlangt gleichzeitige Intervalle.',
    ),
    'source-751',
    ['source-727', 'source-753'],
  ),
  term(
    829,
    'concept-829',
    t(
      'Sight-reading continuo',
      'Игра генерал-баса с листа',
      'Generalbass vom Blatt',
    ),
    t(
      'Playing from figures, prima vista',
      'Чтение цифровки с листа, прима виста',
      'Prima vista, Spiel nach Ziffern',
    ),
    t(
      'Accompanying directly from a bass part. Preview the signature, scan the changes and keep the pulse with simple grips. Our practice asks for one grip at a time and then a steady run. The performance of an ensemble requires listening and adaptation as well.',
      'Сопровождение непосредственно по басовой партии. Просмотрите знак при ключе и смены цифровки. Держите пульс, выбирая простые созвучия. Здесь сначала играем по одному созвучию, затем всю строку ровно. В ансамбле нужно также слушать партнёров и подстраиваться.',
      'Begleiten direkt nach der Bassstimme. Überblicke Vorzeichnung und Wechsel. Halte den Puls mit einfachen Griffen. Hier üben wir erst einzelne Griffe, dann die ganze Zeile im Puls. Im Ensemble kommt das Hören und Reagieren auf die Mitspielenden hinzu.',
    ),
    'source-753',
    ['source-752', 'source-109'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'sign',
    module: 'H04',
    prerequisites: ['sevenths', 'cadences'],
    roadmapIds: ['170', '171', '172', '173'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-figured-bass'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sevenths', 'articulation'],
    title: t(
      'Read and play figured bass',
      'Читаем и играем генерал-бас',
      'Generalbass lesen und spielen',
    ),
    category: t(
      'Continuo and four-part realization',
      'Континуо и четырёхголосная реализация',
      'Continuo und vierstimmige Aussetzung',
    ),
    summary: t(
      'Read a bass, supply missing intervals, play several positions and connect the voices. Try a short line at sight.',
      'Прочитайте бас, восстановите пропущенные интервалы, сыграйте несколько положений и соедините голоса. Затем попробуйте короткую строку с листа.',
      'Lies einen Bass, ergänze Intervalle, spiele mehrere Lagen und verbinde die Stimmen. Versuche dann eine kurze Zeile vom Blatt.',
    ),
    formula: t(
      '6/5 → 6, 5, 3 together · 4–3 → one voice moves',
      '6/5 → 6, 5, 3 вместе · 4–3 → движется один голос',
      '6/5 → 6, 5, 3 zugleich · 4–3 → eine Stimme bewegt sich',
    ),
    paragraphs: [
      t(
        'Imagine a singer and a keyboard player with a bass part. The player supplies harmony from figures above or below the bass. This Baroque practice also became a teaching method. A manuscript in Johann Christian Heinrich Rinck’s hand preserves Johann Christian Kittel’s school, dated about 1786–89. Our exercises apply selected rules from it. The actual short lines here are new.',
        'Представьте певца и клавишника с басовой партией. Клавишник добавляет гармонию по цифрам над басом или под ним. Практика эпохи барокко стала и способом обучения. Школа Иоганна Кристиана Киттеля сохранилась в рукописи его ученика Иоганна Кристиана Генриха Ринка, датируемой примерно 1786–1789 годами. Здесь применяем отдельные правила школы в новых коротких упражнениях.',
        'Stell dir eine Singstimme und eine Begleitung am Tasteninstrument vor. Die Harmonie ergibt sich aus Ziffern über oder unter dem Bass. Diese Praxis des Barock wurde auch zur Lehrmethode. Johann Christian Kittels Schule ist in einer Handschrift seines Schülers Johann Christian Heinrich Rinck aus der Zeit um 1786–1789 überliefert. Wir wenden ausgewählte Regeln auf neu entworfene Übungen an.',
      ),
      t(
        'Read the bass clef, the register and the key signature first. Count the bass as 1, the next letter as 2. A 3 over C means E if the signature is empty. The fifth is G. A figure names the interval above the bass even if printed below it. Moving an upper note up an octave retains its interval class.',
        'Сначала проверьте басовый ключ, регистр и знаки при ключе. Бас считайте за 1, соседнюю ступень за 2. Если ключевых знаков нет, 3 над [[до]] означает [[ми]], а 5 означает [[соль]]. Цифра задаёт интервал вверх от баса, даже если стоит ниже ноты. Перенос верхнего звука на октаву сохраняет нужную ступень.',
        'Lies zuerst Bassschlüssel, Register und Vorzeichnung. Zähle den Bass als 1 und den nächsten Stammton als 2. Ohne Vorzeichen ergibt 3 über c ein e und 5 ein g. Auch unter dem Bass gedruckte Ziffern bezeichnen Intervalle nach oben. Der gesuchte Stammton bleibt bei Oktavversetzung erhalten.',
      ),
      t(
        'Read a vertical stack at once. In running text we separate its numbers by a slash. Here a blank or 5/3 asks for third, fifth and octave. With 6 take third, sixth and octave, with 6/4 fourth, sixth and octave. This is the doubling chosen for this workbook. Sparse historical bass parts may require other choices from context.',
        'Читайте столбик одновременно. В строке текста разделяем его цифры косой чертой. Здесь при 5/3 или без цифр берём терцию, квинту и октаву. При 6 берём терцию, сексту и октаву, при 6/4 кварту, сексту и октаву. Так выбрано удвоение для упражнений. В старинной партии с редкими цифрами выбор может зависеть от контекста.',
        'Lies übereinanderstehende Ziffern gleichzeitig. Im Fließtext trennt sie hier ein Schrägstrich. Bei 5/3 oder leerer Stelle greifen wir Terz, Quinte und Oktave. Bei 6 nehmen wir Terz, Sexte und Oktave, bei 6/4 Quarte, Sexte und Oktave. Diese Verdopplungen gelten für die Aufgaben. Bei spärlich bezifferten historischen Stimmen entscheidet oft der Kontext.',
      ),
      t(
        'A complete 7 adds seventh, fifth and third above the bass. Read 6/5 as 6, 5, 3 and 4/3 as 6, 4, 3. Read 4/2 as 6, 4, 2. Compare horizontal 4–3. In the exercise, retain C from the previous chord as a fourth over G. Take it down to B over the same G. Keep the other notes in place.',
        'Полная 7 требует септиму, квинту и терцию над басом. Раскройте 6/5 как 6, 5, 3, а 4/3 как 6, 4, 3. Для 4/2 нужны 6, 4, 2. Сравните с горизонтальным ходом 4–3. В упражнении удержите [[до]] предыдущего аккорда как кварту над [[соль]]. Ведите её вниз в [[си]] над тем же басом. Остальные ноты оставьте на месте.',
        'Zur vollständigen 7 gehören Septime, Quinte und Terz. Ergänze 6/5 zu 6, 5, 3 und 4/3 zu 6, 4, 3. Zu 4/2 gehören 6, 4, 2. Vergleiche damit die waagrechte Folge 4–3. Halte in der Übung das c des vorigen Akkords als Quarte über g und führe es über demselben Bass abwärts zum h. Die anderen Töne bleiben liegen.',
      ),
      t(
        'In these examples a sign alone alters the third. Above G with no key accidentals a flat asks for B♭. Above D with one sharp in the signature a natural restores F. A sign beside a number belongs to that interval. With no key accidentals ♯6 above A gives F♯. A stroke through a figure can also raise a note. Check the edition, since a crossed 5 can mean a diminished fifth.',
        'В этих примерах знак без цифры изменяет терцию. При пустом ключе бемоль над [[соль]] требует [[си-бемоль]]. При одном диезе в ключе бекар над [[ре]] возвращает [[фа]]. Знак при цифре относится к указанному интервалу. Без знаков при ключе ♯6 над [[ля]] даёт [[фа-диез]]. Черта через цифру тоже может означать повышение. Уточняйте по изданию, поскольку перечёркнутая 5 может означать уменьшённую квинту.',
        'Ein einzelnes Zeichen verändert hier die Terz. Ohne Generalvorzeichen verlangt ein Be über g ein b. Bei einem Kreuz am Schlüssel stellt ein Auflösungszeichen über d das f wieder her. Ein Zeichen an einer Ziffer gilt für dieses Intervall. Ohne Generalvorzeichen ergibt ♯6 über a ein fis. Ein Strich durch eine Zahl kann ebenfalls erhöhen. Prüfe die Ausgabe, denn eine durchgestrichene 5 kann eine verminderte Quinte bedeuten.',
      ),
      t(
        'Try Kittel’s Rule 3, manuscript page [17]. Choose the case where 6/5 leads to a 5/3 a step higher. Over B2, place G3, D4 and F4. Move the bass up to C3, keep G3 and take D4 to C4 and F4 to E4. F was a fifth above the bass but the seventh of the underlying G chord. Follow that voice down. Kittel also gives other continuations.',
        'Попробуйте правило 3 Киттеля со страницы [17] рукописи. Возьмём переход 6/5 в 5/3 с басом на ступень выше. Над [[си]] большой октавы возьмите [[соль]] малой, [[ре]] и [[фа]] первой. Бас поднимите до [[до]] малой, [[соль]] оставьте, [[ре]] ведите в [[до]], [[фа]] в [[ми]] первой октавы. Звук [[фа]] составлял квинту с басом, но был септимой аккорда от [[соль]]. Проследите его спуск. Киттель приводит и другие продолжения.',
        'Versuche Kittels Regel 3 auf Handschriftenseite [17]. Wir wählen die Folge von 6/5 zu 5/3 mit einer Bassstufe aufwärts. Spiele über H die Töne g, d′ und f′. Führe den Bass aufwärts nach c, halte g und gehe von d′ nach c′ und von f′ nach e′. Das f′ war eine Quinte über dem Bass und zugleich Septime des Akkords über dem Grundton g. Verfolge diese Stimme abwärts. Kittel nennt auch andere Fortsetzungen.',
      ),

      t(
        'The lab numbers voices from the bass upwards. Keep them distinct and ordered. Avoid parallel perfect fifths and octaves between any two, including compound intervals. For this keyboard drill the right hand spans at most one octave and each upper voice moves at most four semitones. These are local limits. In particular, Kittel [15] initially doubles the bass of a 6 chord. Hutchinson’s modern four-part exercise in §26.8.1 instead doubles root or fifth. Identify your model before judging a solution.',
        'Лаборатория нумерует голоса от баса вверх. Сохраняйте их порядок и берите разные клавиши. Избегайте параллельных чистых квинт и октав между любыми двумя голосами, включая составные интервалы. Здесь размах правой руки ограничен октавой, шаг каждого верхнего голоса четырьмя полутонами. Это условия упражнения. В начале [15] Киттель удваивает бас секстаккорда. В современном четырёхголосном задании Хатчинсона в §26.8.1 удваивают основной тон или квинту аккорда. Для оценки решения сначала уточните образец.',
        'Das Labor zählt die Stimmen vom Bass aufwärts. Halte sie in dieser Reihenfolge auf verschiedenen Tasten. Vermeide parallele reine Quinten und Oktaven zwischen jedem Stimmenpaar, auch in Oktaverweiterung. Hier umfasst die rechte Hand höchstens eine Oktave. Jede Oberstimme geht höchstens vier Halbtöne weiter. Das sind Übungsgrenzen. Kittel verdoppelt zu Beginn von [15] den Bass des Sextakkords. Hutchinsons moderne vierstimmige Übung in §26.8.1 verdoppelt Grundton oder Quinte des Akkords. Bestimme das Modell vor der Beurteilung.',
      ),
      t(
        'For sight-reading scan the bass and changes of figures before starting. Set an easy pulse. Play the bass alone, then supply simple grips while looking one event ahead. The on-screen choices let you play without a keyboard. Listen for steady changes or trace the paths of the four voices on the page. A new line is a chance to read without copying a model.',
        'Для игры с листа сначала просмотрите бас и смены цифровки. Задайте удобный пульс. Проведите один бас, затем добавьте простые созвучия, заглядывая на один шаг вперёд. Без инструмента можно играть кнопками на экране. Проверьте ровность смен на слух или проследите за четырьмя голосами по записи. Новую строку попробуйте прочитать без образца.',
        'Überblicke vor dem Blattspiel Bass und Ziffernwechsel. Wähle einen bequemen Puls. Spiele zuerst den Bass, dann einfache Griffe dazu und lies einen Klang voraus. Ohne Instrument kannst du die Tasten am Bildschirm verwenden. Höre auf gleichmäßige Wechsel oder verfolge den Verlauf der vier Stimmen auf dem Blatt. Versuche die nächste Zeile ohne Vorbild.',
      ),
    ],
    guide: {
      question: t(
        'How many ways can you realize one bass without changing the harmony?',
        'Как по-разному сыграть один бас, сохранив гармонию?',
        'Welche Aussetzungen desselben Basses erhalten die Harmonie?',
      ),
      example: [
        t(
          'For the first bass C3 supply E3, G3, C4.',
          'К первому басу [[до]] малой октавы добавьте [[ми]], [[соль]] малой и [[до]] первой октавы.',
          'Ergänze zum ersten Bass c die Töne e, g und c′.',
        ),
        t(
          'Move E3 up an octave. The hand now plays G3, C4, E4.',
          'Перенесите [[ми]] на октаву выше. Справа теперь [[соль]] малой октавы, [[до]] и [[ми]] первой.',
          'Versetze e um eine Oktave aufwärts. Jetzt spielt die rechte Hand g, c′ und e′.',
        ),
        t(
          'Check both positions, then find one with G on top.',
          'Сверьте оба положения и найдите вариант с [[соль]] наверху.',
          'Prüfe beide Lagen und suche eine Fassung mit g als höchstem Ton.',
        ),
        t(
          'Apply the same approach to Rule 3. Keep the resolving voice in the same part.',
          'Повторите приём для правила 3. Сохраните разрешение в той же партии.',
          'Übertrage das Verfahren auf Regel 3. Löse den betreffenden Ton in derselben Stimme auf.',
        ),
      ],
      listen: t(
        'Follow the rising bass in Rule 3. In the last example follow the prepared fourth down or read the two adjacent figures on the same line.',
        'Проследите за восходящим басом в правиле 3. В последнем примере услышьте спуск приготовленной кварты или прочитайте соседние цифры на одной строке.',
        'Verfolge den steigenden Bass in Regel 3. Höre im letzten Beispiel die Auflösung der vorbereiteten Quarte oder lies die benachbarten Ziffern auf einer Zeile.',
      ),
      mistake: t(
        'Avoid counting from the chord root when it differs from the bass.',
        'Если основной тон не совпадает с басом, ведите счёт именно от баса.',
        'Zähle vom Bass aus, auch wenn der Grundton ein anderer ist.',
      ),
      takeaways: [
        t(
          'Read bass and signature before figures.',
          'Сначала прочитайте бас и знаки при ключе.',
          'Lies Bass und Vorzeichnung vor den Ziffern.',
        ),
        t(
          'Check the omitted intervals.',
          'Сверьте пропущенные интервалы.',
          'Prüfe die ausgelassenen Intervalle.',
        ),
        t(
          'Trace each upper part through the next change.',
          'Проведите каждый верхний голос через смену гармонии.',
          'Verfolge jede Oberstimme bis zum nächsten Klang.',
        ),
      ],
    },
    sourceId: 'source-751',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Build four parts, check your voice leading and compare two models. Then play another line at sight.',
      'Соберите четыре голоса, проверьте голосоведение и сравните два образца. Затем сыграйте другую строку с листа.',
      'Setze vier Stimmen, prüfe die Stimmführung und vergleiche zwei Vorbilder. Spiele dann eine andere Zeile vom Blatt.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-figured-bass',
      label: t(
        'Read the bass figures',
        'Прочитайте цифровку',
        'Lies die Bassziffern',
      ),
      sourceIds: [
        'source-006',
        'source-062',
        'source-109',
        'source-727',
        'source-751',
        'source-752',
        'source-753',
        'source-754',
        'source-755',
        'source-756',
        'source-757',
        'source-758',
        'source-759',
      ],
    },
  ],
  concepts,
};
export default content;
