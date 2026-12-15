import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const topicId = 'chord-symbols';
const shared = {
  version: 1,
  scopeId: 'chord-structure',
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
    relatedTopics: ['chords', 'sevenths', 'cadences'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    791,
    'concept-791',
    t('Quartal harmony', 'Квартовая гармония', 'Quartenharmonik'),
    t('Chords built in fourths', 'Квартовые аккорды', 'Quartenakkorde'),
    t(
      'Harmony built largely or wholly in fourths. D–G–C gives two perfect fourths. C–F–B ends with an augmented fourth. The term identifies an interval principle. A whole piece can combine these sounds with ordinary triads.',
      'Гармония с преобладанием квартового строения. В [[ре]]–[[соль]]–[[до]] две чистые кварты. В [[до]]–[[фа]]–[[си]] верхняя кварта увеличенная. Термин указывает принцип построения. В одной пьесе такие созвучия могут сочетаться с обычными трезвучиями.',
      'Harmonik mit überwiegend oder ganz aus Quarten gebildeten Klängen. D–G–C ergibt zwei reine Quarten. C–F–H endet mit einer übermäßigen Quarte. Der Begriff benennt ein Intervallprinzip. Dasselbe Stück kann auch gewöhnliche Dreiklänge enthalten.',
    ),
    'source-721',
    'source-722',
    'source-723',
  ),
  term(
    792,
    'concept-792',
    t('Quintal harmony', 'Квинтовая гармония', 'Quintenharmonik'),
    t('Chords built in fifths', 'Квинтовые аккорды', 'Quintenakkorde'),
    t(
      'Harmony built mainly in fifths. C–G–D in ascending order gives two perfect fifths. Move the same pitch classes into the order D–G–C and they form fourths. Spacing and register matter to this description.',
      'Гармония, построенная преимущественно по квинтам. В восходящем ряду [[до]]–[[соль]]–[[ре]] две чистые квинты. Те же классы высот в порядке [[ре]]–[[соль]]–[[до]] образуют кварты. Для такого описания важны порядок и регистр.',
      'Harmonik vorwiegend aus Quinten. C–G–D aufwärts ergibt zwei reine Quinten. In der Reihenfolge D–G–C bilden dieselben Tonklassen Quarten. Anordnung und Register sind für diese Beschreibung wichtig.',
    ),
    'source-721',
    'source-723',
  ),
  term(
    793,
    'concept-793',
    t('Secundal harmony', 'Секундовая гармония', 'Sekundenharmonik'),
    t(
      'Chords built in seconds',
      'Аккорды секундового строения',
      'Sekundenakkorde',
    ),
    t(
      'Harmony built mainly from seconds. C–D–E–F places a minor second above two major seconds. The generic interval remains a second when its size changes from two semitones to one.',
      'Гармония с преобладанием секунд. В [[до]]–[[ре]]–[[ми]]–[[фа]] над двумя большими секундами расположена малая. При переходе от двух полутонов к одному ступеневая величина интервала остаётся секундой.',
      'Harmonik, die überwiegend aus Sekunden besteht. C–D–E–F schichtet eine kleine Sekunde über zwei großen. Auch wenn der Abstand von zwei Halbtönen auf einen wechselt, bleibt das Intervall eine Sekunde.',
    ),
    'source-721',
    'source-722',
  ),
  term(
    794,
    'concept-794',
    t('Tone cluster', 'Звуковой кластер', 'Toncluster'),
    t(
      'Close group of adjacent notes',
      'Кластер соседних звуков',
      'Benachbarte Töne als Klangfläche',
    ),
    t(
      'A dense group of neighbouring pitches sounding together. For a diatonic example press four consecutive white keys from C. The same keys played one at a time outline the pitches without the simultaneous density.',
      'Плотная группа одновременно звучащих соседних высот. Для диатонического примера нажмите вместе четыре белые клавиши подряд от [[до]]. Если сыграть их по очереди, состав станет яснее, а одновременная плотность исчезнет.',
      'Eine dichte Gruppe benachbarter, gleichzeitig erklingender Töne. Spiele als diatonisches Beispiel vier aufeinanderfolgende weiße Tasten ab C zusammen. Einzeln gespielt zeigen sie den Tonvorrat ohne die gleichzeitige Dichte.',
    ),
    'source-722',
  ),
  term(
    795,
    'concept-795',
    t(
      'Mixed-interval chord',
      'Аккорд смешанного строения',
      'Mischintervallakkord',
    ),
    t(
      'Mixed interval construction',
      'Смешанная интервальная структура',
      'Gemischte Intervallschichtung',
    ),
    t(
      'A sonority constructed by combining different interval types. D–G–B–C layers a fourth, third and second. An uneven spacing alone is weak evidence for the construction principle, since even an inverted triad can mix intervals.',
      'Созвучие, построенное сочетанием разных видов интервалов. В [[ре]]–[[соль]]–[[си]]–[[до]] соединены кварта, терция и секунда. Одного чередования разных интервалов мало для вывода о принципе строения. Оно возможно и в обращении трезвучия.',
      'Ein Klang aus verschiedenen Intervallarten. D–G–H–C schichtet Quarte, Terz und Sekunde. Verschiedene Abstände allein belegen das Bauprinzip nur bedingt, denn auch ein umgekehrter Dreiklang kann Intervalle mischen.',
    ),
    'source-722',
    'source-103',
  ),
  term(
    796,
    'concept-796',
    t('Tertian construction', 'Терцовое строение', 'Terzschichtung'),
    t('Stack of thirds', 'Ряд терций', 'Schichtung in Terzen'),
    t(
      'A way of building chords in thirds. G–B–D forms a stack of thirds. Its second inversion D–G–B has a fourth below a third but can still be understood through the original stack.',
      'Способ построения аккордов по терциям. [[Соль]]–[[си]]–[[ре]] даёт две терции. Во втором обращении [[ре]]–[[соль]]–[[си]] внизу кварта, над ней терция, но исходное строение можно восстановить.',
      'Ein Aufbau aus Terzen. G–H–D besteht aus zwei Terzen. Die zweite Umkehrung D–G–H enthält unten eine Quarte und darüber eine Terz. Die Terzschichtung lässt sich trotzdem rekonstruieren.',
    ),
    'source-721',
    'source-103',
  ),
  term(
    797,
    'concept-797',
    t('Open-fifth sonority', 'Открытая квинта', 'Leere Quinte'),
    t(
      'Root and fifth without third',
      'Основной и квинтовый тоны без терции',
      'Grundton und Quinte ohne Terz',
    ),
    t(
      'A root and fifth with the third left out in a triadic reading. C and G alone leave E and E flat equally absent. Listen for other voices or the context before deciding between major and minor.',
      'В терцовом прочтении основной тон и квинта без терции. В сочетании [[до]] и [[соль]] нет ни [[ми]], ни [[ми-бемоль]]. Для выбора между мажором и минором проверьте другие голоса и окружение.',
      'In einer Dreiklangsdeutung Grundton und Quinte ohne Terz. Bei C und G fehlen sowohl E als auch Es. Prüfe weitere Stimmen und den Zusammenhang, bevor du dich für Dur oder Moll entscheidest.',
    ),
    'source-722',
    'source-102',
  ),
  term(
    798,
    'concept-798',
    t('Harmonic planing', 'Параллельное движение аккордов', 'Akkordparallelen'),
    t(
      'Parallel chord motion',
      'Параллелизм созвучий',
      'Parallele Akkordbewegung',
    ),
    t(
      'Moving an interval or a chord in the same direction in parallel voices. Move D–G–C up a whole tone to E–A–D. The perfect fourths remain. Compare this with rearranging the original pitch classes.',
      'Перемещение интервала или аккорда при параллельном движении голосов. Сдвиньте [[ре]]–[[соль]]–[[до]] на тон вверх к [[ми]]–[[ля]]–[[ре]]. Чистые кварты сохранятся. Сравните с перестановкой исходных звуков.',
      'Paralleles Verschieben eines Intervalls oder Akkords. Verschiebe D–G–C um einen Ganzton aufwärts zu E–A–D. Die reinen Quarten bleiben erhalten. Vergleiche das mit der Umordnung der ursprünglichen Tonklassen.',
    ),
    'source-722',
    'source-723',
  ),
  term(
    799,
    'concept-799',
    t(
      'Lead-sheet bass slash',
      'Черта перед басом в буквенной записи',
      'Schrägstrich vor dem Basston',
    ),
    t(
      'Specified bass in a chord symbol',
      'Указание баса после косой черты',
      'Akkordsymbol mit Basston',
    ),
    t(
      'In a symbol such as C/E the letter after the slash names the required lowest note. C/F♯ also specifies a bass, this time outside the C major triad. Neither symbol fixes the top voice.',
      'В обозначении C/E буква после черты называет требуемый нижний звук. В C/F♯ указан бас вне трезвучия [[до]] мажор. В обоих случаях верхний голос можно расположить по-разному.',
      'In einem Zeichen wie C/E nennt der Buchstabe nach dem Strich den geforderten Basston. Auch C/F♯ nennt einen Bass, hier außerhalb des C-Dur-Dreiklangs. Beide Zeichen lassen die Oberstimme offen.',
    ),
    'source-103',
    'source-102',
  ),
  term(
    800,
    'concept-800',
    t('Functional notation', 'Функциональная запись', 'Funktionsschrift'),
    t(
      'German T S D convention',
      'Немецкие функциональные обозначения T S D',
      'Funktionszeichen T S D',
    ),
    t(
      'A family of analyses associated with Hugo Riemann and later teaching traditions. Here the principal major functions are T for tonic, S for subdominant and D for dominant. These letters name roles in context, so D can describe a G major chord.',
      'Семейство систем анализа, связанных с именем Гуго Римана и последующими педагогическими школами. В нашем мажорном примере T — тоника, S — субдоминанта, D — доминанта. Буквы указывают роли в тональности, поэтому D может обозначать и трезвучие [[соль]] мажор.',
      'Eine Familie von Analysen in der Tradition Hugo Riemanns und späterer Lehrsysteme. Hier heißen die Hauptfunktionen in Dur T für Tonika, S für Subdominante und D für Dominante. Die Buchstaben bezeichnen Rollen im Zusammenhang. D kann daher einen G-Dur-Akkord meinen.',
    ),
    'source-724',
  ),
  term(
    801,
    'concept-801',
    t(
      'Functional bass index',
      'Басовый индекс функции',
      'Bassziffer am Funktionszeichen',
    ),
    t(
      'Subscript chord member',
      'Нижняя цифра аккордового тона',
      'Tiefgestellte Akkordtonziffer',
    ),
    t(
      'A low number identifies the chord member in the bass in the convention used here. In T₃ the bass is the third of the tonic triad. In C major it is E. In G major the same symbol requires B.',
      'Нижняя цифра в принятой здесь записи называет аккордовый тон в басу. У T₃ внизу терцовый тон тоники. В [[до]] мажоре это [[ми]], в [[соль]] мажоре тот же знак потребует [[си]].',
      'Eine tiefgestellte Zahl bezeichnet hier den Akkordton im Bass. Bei T₃ liegt die Tonikaterz unten. In C-Dur ist das E. In G-Dur verlangt dasselbe Zeichen H.',
    ),
    'source-725',
    'source-724',
  ),
  term(
    802,
    'concept-802',
    t(
      'Roman numeral inversion figure',
      'Цифра обращения при римской ступени',
      'Umkehrungsziffer der Stufe',
    ),
    t(
      'Degree with an inversion suffix',
      'Ступень с указанием обращения',
      'Stufenziffer mit Umkehrung',
    ),
    t(
      'A figure borrowed from thoroughbass and added to the Roman numeral for the root degree. In G major IV⁶ denotes the fourth-degree triad with its third E in the bass. The 6 refers to C a sixth above E.',
      'Цифра из генерал-баса при римском обозначении ступени основного тона. В [[соль]] мажоре IV⁶ означает трезвучие IV ступени с терцовым тоном [[ми]] в басу. Цифра 6 относится к [[до]] на сексту выше [[ми]].',
      'Eine aus dem Generalbass übernommene Ziffer neben der römischen Stufe des Grundtons. In G-Dur bezeichnet IV⁶ die vierte Stufe mit der Terz E im Bass. Die 6 verweist auf C eine Sexte über E.',
    ),
    'source-727',
    'source-730',
    'source-110',
    'source-111',
  ),
  term(
    803,
    'concept-803',
    t(
      'Applied chord slash',
      'Косая черта перед ступенью цели',
      'Schrägstrich vor der Zielstufe',
    ),
    t(
      'Secondary dominant target',
      'Цель побочной доминанты',
      'Ziel der Zwischendominante',
    ),
    t(
      'In V⁷/IV the numeral after the slash identifies the local goal. In C major it means the dominant seventh of F major, C7. This slash tells you which chord is treated as a temporary tonic.',
      'В V⁷/IV ступень после черты указывает местную цель. В [[до]] мажоре перед нами доминантсептаккорд к [[фа]] мажору, C7. По записи видно, какой аккорд временно принимают за тонику.',
      'In V⁷/IV nennt die Stufe nach dem Strich das lokale Ziel. In C-Dur ist der Dominantseptakkord zu F-Dur gemeint, also C7. Dieser Strich zeigt, welcher Akkord vorübergehend als Tonika gilt.',
    ),
    'source-728',
    'source-729',
  ),
  term(
    804,
    'concept-804',
    t(
      'Parenthesized function',
      'Функция в круглых скобках',
      'Funktion in runden Klammern',
    ),
    t(
      'Local dominant relation',
      'Местная доминантовая связь',
      'Klammerdominante',
    ),
    t(
      'In the German convention chosen here, parentheses relate a function to the following target. Read (D⁷) S as a local dominant seventh leading to the subdominant. The parentheses do not make the attack optional.',
      'В выбранной немецкой системе круглые скобки связывают функцию со следующей целью. В (D⁷) S побочная доминанта с септимой ведёт к субдоминанте. Скобки не дают разрешения пропустить звучащий аккорд.',
      'In der gewählten deutschen Konvention beziehen runde Klammern eine Funktion auf das folgende Ziel. In (D⁷) S führt eine Zwischendominante mit Septime zur Subdominante. Die Klammern machen den Einsatz nicht fakultativ.',
    ),
    'source-726',
    'source-724',
  ),
  term(
    805,
    'concept-805',
    t(
      'Silent reference chord',
      'Подразумеваемый аккорд цели',
      'Fehlender Bezugsakkord',
    ),
    t(
      'Square brackets in a functional analysis',
      'Квадратные скобки в функциональном анализе',
      'Eckige Klammern in der Funktionsanalyse',
    ),
    t(
      'In Olof Schmalz’s notation, square brackets can mark a reference chord inferred by the analyst but absent from the sound. In (D⁷) [S] the S is a hypothesis. Confirm which convention the analysis uses.',
      'В записи Олофа Шмальца квадратные скобки могут отмечать предполагаемую, но не звучащую цель. В (D⁷) [S] символ S выражает гипотезу аналитика. Уточняйте систему конкретного разбора.',
      'In Olof Schmalz’ Schreibweise können eckige Klammern einen erschlossenen, aber nicht erklingenden Bezugsakkord markieren. In (D⁷) [S] ist S eine analytische Annahme. Prüfe die Konvention der jeweiligen Analyse.',
    ),
    'source-726',
  ),
  term(
    806,
    'concept-806',
    t('Tonicization', 'Тоникализация', 'Tonikalisierung'),
    t(
      'Temporary tonic role',
      'Временная тоническая роль',
      'Vorübergehender Tonikabezug',
    ),
    t(
      'A chord other than the main tonic is treated locally like a tonic, for example by preceding it with its own dominant. In C7–F–G7–C in C major, F is such a local goal and the close confirms C.',
      'Аккорд вне главной тоники временно получает тоническую роль, например благодаря собственной доминанте перед ним. В ходе C7–F–G7–C в [[до]] мажоре такой целью служит [[фа]] мажор. Конец подтверждает [[до]] мажор.',
      'Ein anderer Akkord als die Haupttonika erhält vorübergehend Tonikacharakter, etwa durch seine eigene Dominante. Bei C7–F–G7–C in C-Dur ist F-Dur ein solches Ziel. Der Schluss bestätigt C-Dur.',
    ),
    'source-728',
    'source-725',
    'source-729',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'H03',
    prerequisites: ['sevenths', 'cadences'],
    roadmapIds: ['166', '167', '168', '169'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-chord-symbols'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sevenths', 'cadences'],
    title: t(
      'A chord in four kinds of notation',
      'Один аккорд в четырёх системах записи',
      'Ein Akkord in vier Schreibweisen',
    ),
    category: t(
      'Chord structure and analysis',
      'Строение и анализ созвучий',
      'Klangaufbau und Analyse',
    ),
    summary: t(
      'Build in fourths, compare mixed intervals and read the same chord as a player and as an analyst.',
      'Соберите созвучие по квартам, сравните смешанные интервалы и прочитайте один аккорд глазами исполнителя и аналитика.',
      'Schichte Quarten, vergleiche gemischte Intervalle und lies denselben Akkord aus spielerischer und analytischer Sicht.',
    ),
    formula: t(
      'In G major · C/E · IV⁶ · S₃ · bass E with 6',
      'В [[соль]] мажоре · C/E · IV⁶ · S₃ · бас [[ми]] с цифрой 6',
      'In G-Dur · C/E · IV⁶ · S₃ · Bass E mit 6',
    ),
    paragraphs: [
      t(
        'Read D–G–C from the bottom up. Count the letters including both ends. D, E, F, G makes a fourth. G to C gives another. Each spans five semitones. This is a quartal stack. Move the same pitch classes to C–G–D in ascending order. You now have two fifths, seven semitones each. Moving the voices changed the spacing and the bass.',
        'Прочитайте [[ре]]–[[соль]]–[[до]] снизу вверх. Считайте ступени с обеими границами. [[Ре]], [[ми]], [[фа]], [[соль]] дают кварту. От [[соль]] до [[до]] ещё одна кварта. В каждой по пять полутонов. Получился квартовый аккорд. Переставьте те же звуки по возрастанию как [[до]]–[[соль]]–[[ре]]. Теперь две квинты по семь полутонов. Изменились интервалы между голосами и бас.',
        'Lies D–G–C von unten nach oben. Zähle die Buchstaben mit beiden Grenzen. D, E, F, G ergibt eine Quarte. G bis C ergibt noch eine. Beide umfassen fünf Halbtöne. Das ist eine Quartenschichtung. Ordne dieselben Tonklassen aufwärts als C–G–D an. Jetzt sind es zwei Quinten zu je sieben Halbtönen. Abstände und Basston haben sich geändert.',
      ),
      t(
        'Fourth stacks can include other qualities. C–F–B ends with six semitones, still a written fourth from F to B. Press C–D–E–F together and the neighbouring seconds form a cluster. D–G–B–C combines fourth, third and second. Such alternatives to thirds became more common after 1900. Quartal passages can also coexist with chords built in thirds.',
        'Кварты бывают разными. В [[до]]–[[фа]]–[[си]] сверху шесть полутонов. По записи от [[фа]] до [[си]] всё же кварта. Нажмите вместе [[до]]–[[ре]]–[[ми]]–[[фа]]. Соседние секунды образуют кластер. В [[ре]]–[[соль]]–[[си]]–[[до]] соединены кварта, терция и секунда. Такие способы построения стали чаще применять после 1900 года. Квартовые созвучия могут сочетаться в пьесе с терцовыми.',
        'Quarten können verschiedene Qualitäten haben. In C–F–H liegen oben sechs Halbtöne. Geschrieben bleibt F bis H eine Quarte. Drücke C–D–E–F zusammen. Die benachbarten Sekunden bilden einen Cluster. D–G–H–C verbindet Quarte, Terz und Sekunde. Solche Bauweisen wurden nach 1900 häufiger. Quartenklänge und Terzschichtungen können auch im selben Stück vorkommen.',
      ),
      t(
        'Distinguish a written spacing from a claim about harmony. D–G–B contains a fourth and a third. Reorder it as G–B–D and you find a major triad. In a tonal passage the original can be G major with D in the bass. Before assigning a function, ask what comes before and after it.',
        'Различайте расположение голосов и объяснение гармонии. В [[ре]]–[[соль]]–[[си]] есть кварта и терция. Переставьте как [[соль]]–[[си]]–[[ре]] и найдёте мажорное трезвучие. В тональном отрывке исходное созвучие можно понять как [[соль]] мажор с [[ре]] в басу. Прежде чем назвать функцию, рассмотрите соседние аккорды.',
        'Unterscheide die sichtbaren Abstände von der harmonischen Deutung. D–G–H enthält Quarte und Terz. Umgeordnet zu G–H–D ergibt sich ein Durdreiklang. In einem tonalen Abschnitt kann der ursprüngliche Klang G-Dur mit D im Bass sein. Betrachte vor der Funktionsbestimmung die Nachbarakkorde.',
      ),
      t(
        'Now play E–G–C. In the international chord symbol C/E, C names the root of a major triad and E the required bass. The player can also choose E–C–G. If a number follows the root, check the convention. C7 gives C, E, G and B flat. In the lab a symbol without a slash has the root in the bass.',
        'Теперь сыграйте [[ми]]–[[соль]]–[[до]]. В международном символе C/E буква C называет основной тон мажорного трезвучия, E — требуемый бас. Можно выбрать и [[ми]]–[[до]]–[[соль]]. Если за буквой число, уточните систему. Символ C7 даёт [[до]], [[ми]], [[соль]] и [[си-бемоль]]. В опыте при записи без черты в басу основной тон.',
        'Spiele jetzt E–G–C. Im internationalen Akkordsymbol C/E nennt C den Grundton des Durdreiklangs und E den geforderten Bass. Auch E–C–G ist möglich. Folgt eine Zahl auf den Buchstaben, prüfe die Konvention. C7 ergibt C, E, G und B. Im Labor liegt bei Symbolen ohne Schrägstrich der Grundton unten.',
      ),
      t(
        'Roman numerals locate the root in a key. Our uppercase numerals stand for major triads. Attach 6 for first inversion. C/E becomes I⁶ in C major, IV⁶ in G major and V⁶ in F major. In all three cases C is still the root and E the bass. What changed is the place of C in the scale.',
        'Римская цифра указывает ступень основного тона в тональности. Прописные цифры здесь обозначают мажорные трезвучия. Для первого обращения добавьте 6. Аккорд C/E будет I⁶ в [[до]] мажоре, IV⁶ в [[соль]] мажоре и V⁶ в [[фа]] мажоре. Во всех трёх случаях основной тон [[до]], бас [[ми]]. Меняется место [[до]] в гамме.',
        'Die römische Ziffer bezeichnet die Stufe des Akkordgrundtons in einer Tonart. Große Ziffern stehen hier für Durdreiklänge. Ergänze für die erste Umkehrung eine 6. C/E wird I⁶ in C-Dur, IV⁶ in G-Dur und V⁶ in F-Dur. Grundton C und Bass E bleiben gleich. Geändert hat sich die Stufe von C in der Tonleiter.',
      ),
      t(
        'The 6 comes from figured bass. Count up from E, including E. G is a third and C a sixth. In our triad a single 6 asks for both. These numbers allow octave displacement. They can also show motion over a held bass. With C held, a line marked 8 then 7 can move from an octave to a seventh without announcing a new function.',
        'Цифра 6 пришла из генерал-баса. Считайте от [[ми]], включая сам бас. Звук [[соль]] образует с басом терцию, [[до]] — сексту. В нашем трезвучии одна цифра 6 указывает обе. Возможны переносы на октаву. Цифры могут показывать и движение над выдержанным басом. При удержанном [[до]] линия с цифрами 8 и затем 7 может спуститься с октавы на септиму без смены функции.',
        'Die 6 stammt aus dem Generalbass. Zähle von E aus mit dem Basston. G ist eine Terz und C eine Sexte darüber. Beim Dreiklang meint die einzelne 6 hier beides. Oktavversetzungen sind möglich. Ziffern können auch Bewegung über einem gehaltenen Bass zeigen. Über C kann eine Linie mit 8 und dann 7 von der Oktave zur Septime gehen, ohne einen Funktionswechsel anzuzeigen.',
      ),
      t(
        'In the German functional convention used here, T is tonic, S subdominant and D dominant. A low 3 means the chordal third is in the bass. Read our C/E examples as T₃, S₃ and D₃. An upper 7 marks a seventh. In C major the function D⁷ can be played as G7. The letter D in a lead-sheet symbol would name a different root.',
        'В выбранной немецкой функциональной записи T — тоника, S — субдоминанта, D — доминанта. Нижняя 3 указывает терцовый тон в басу. Наши варианты C/E читаются как T₃, S₃ и D₃. Верхняя 7 обозначает септиму. В [[до]] мажоре функцию D⁷ можно сыграть как G7. В буквенной записи D указывала бы другой основной тон.',
        'In der hier gewählten deutschen Funktionsschrift steht T für Tonika, S für Subdominante und D für Dominante. Die tiefgestellte 3 nennt die Terz im Bass. Unsere C/E-Beispiele heißen T₃, S₃ und D₃. Eine hochgestellte 7 bezeichnet die Septime. In C-Dur lässt sich die Funktion D⁷ als G7 spielen. In einem Leadsheet würde der Buchstabe D einen anderen Grundton nennen.',
      ),
      t(
        'Compare C7–F in two settings. In F major this is V⁷–I or D⁷ T. In C7–F–G7–C in C major, F is degree four. C7 acts locally as its dominant seventh. Write V⁷/IV then IV, or (D⁷) S. The slash points to the local target. Round brackets relate the dominant to the next function. G7–C confirms the larger key.',
        'Сравните ход C7–F в двух случаях. В [[фа]] мажоре это V⁷–I или D⁷ T. В ходе C7–F–G7–C в [[до]] мажоре [[фа]] — четвёртая ступень. C7 служит её побочной доминантой с септимой. Пишите V⁷/IV и затем IV или (D⁷) S. Черта указывает на местную цель. Круглые скобки связывают доминанту со следующей функцией. Ход G7–C подтверждает общую тональность.',
        'Vergleiche C7–F in zwei Zusammenhängen. In F-Dur ist das V⁷–I oder D⁷ T. In C7–F–G7–C in C-Dur steht F auf der vierten Stufe. C7 dient als ihre Zwischendominante mit Septime. Schreibe V⁷/IV und dann IV oder (D⁷) S. Der Strich nennt die Zielstufe. Runde Klammern beziehen die Dominante auf die folgende Funktion. G7–C bestätigt die übergeordnete Tonart.',
      ),
      t(
        'Write a figure for C7 over a C bass. In C major the seventh B must be lowered, so use ♭7. In F major the signature already gives B flat, so use 7. A further distinction depends on the analyst’s legend. In Olof Schmalz’s notation (D⁷) [S] means the target S is inferred but silent. In our played example F actually sounds and S has no square brackets.',
        'Подпишите цифровку C7 при басе [[до]]. В [[до]] мажоре седьмой звук [[си]] нужно понизить. Ставим ♭7. В [[фа]] мажоре при ключе уже есть [[си-бемоль]], поэтому достаточно 7. Ещё одно различие зависит от условных обозначений аналитика. У Олофа Шмальца в (D⁷) [S] цель S предполагается, но не звучит. В нашем примере аккорд F звучит, поэтому S без квадратных скобок.',
        'Beziffere C7 über dem Bass C. In C-Dur muss die Septime H erniedrigt werden. Schreibe ♭7. In F-Dur steht B schon in der Vorzeichnung, daher genügt 7. Eine weitere Unterscheidung hängt von der Legende ab. Bei Olof Schmalz bedeutet (D⁷) [S] ein erschlossenes, aber stummes Ziel S. In unserem Beispiel erklingt F tatsächlich. S steht deshalb ohne eckige Klammern.',
      ),
    ],
    guide: {
      question: t(
        'How can C/E keep its bass and root while changing its function?',
        'Как у C/E могут сохраниться бас и основной тон при смене функции?',
        'Wie kann C/E bei gleichem Bass und Grundton die Funktion wechseln?',
      ),
      example: [
        t(
          'Read E, G, C from the bottom. Rearrange them in thirds as C, E, G. Put the original bass after the slash to get C/E.',
          'Прочитайте снизу [[ми]], [[соль]], [[до]]. Расположите по терциям как [[до]], [[ми]], [[соль]]. Поставьте исходный бас после черты и получите C/E.',
          'Lies von unten E, G, C. Ordne die Töne in Terzen als C, E, G. Schreibe den ursprünglichen Bass nach dem Strich und erhalte C/E.',
        ),
        t(
          'With E in the bass count a third to G and a sixth to C. A single 6 suffices here. In C major the Roman numeral is I⁶ and the functional symbol is T₃.',
          'От баса [[ми]] отсчитайте терцию к [[соль]] и сексту к [[до]]. Здесь достаточно цифры 6. В [[до]] мажоре получаются I⁶ и функция T₃.',
          'Zähle vom Bass E eine Terz bis G und eine Sexte bis C. Eine 6 genügt hier. In C-Dur ergeben sich I⁶ und die Funktion T₃.',
        ),
        t(
          'Keep the notes but use G major. C now stands on degree four. Write IV⁶ and S₃. The next chord D7 leads to G.',
          'Сохраните звуки и возьмите [[соль]] мажор. Теперь [[до]] на четвёртой ступени. Запишите IV⁶ и S₃. Следующий аккорд D7 ведёт к G.',
          'Behalte die Töne und wähle G-Dur. C liegt jetzt auf Stufe vier. Schreibe IV⁶ und S₃. Der folgende Akkord D7 führt nach G.',
        ),
        t(
          'Change the upper voices while keeping the same bass. Check which of the four signs tells you the exact highest note. All four leave that detail open.',
          'Переложите верхние голоса, сохранив бас. Проверьте, по какому из четырёх знаков можно назвать точный верхний звук. Все четыре оставляют выбор открытым.',
          'Ordne die Oberstimmen bei gleichem Bass neu. Prüfe, welches der vier Zeichen den genauen Spitzenton nennt. Alle vier lassen diese Wahl offen.',
        ),
      ],
      listen: t(
        'Compare the two fourths with the two fifths. The bass moves from D to C. In the next two examples follow the second chord. Its pitches stay fixed. Compare the chords around it and the final bass.',
        'Сравните две кварты с двумя квинтами. Бас меняется с [[ре]] на [[до]]. В следующих двух примерах проследите за вторым аккордом. Его звуки сохраняются. Сопоставьте окружение и последний бас.',
        'Vergleiche zwei Quarten mit zwei Quinten. Der Bass wechselt von D nach C. Verfolge in den nächsten beiden Beispielen den zweiten Akkord. Seine Töne bleiben gleich. Vergleiche die Nachbarakkorde und den Schlussbass.',
      ),
      mistake: t(
        'The slash in C/E names a bass. The slash in V⁷/IV names a local goal. Reading IV as a bass would hide the reason for the next chord.',
        'Черта в C/E вводит бас. Черта в V⁷/IV указывает местную цель. Если принять IV за бас, потеряется объяснение следующего аккорда.',
        'Der Strich in C/E nennt den Bass. Der Strich in V⁷/IV nennt ein lokales Ziel. Wer IV als Bass liest, verpasst den Bezug zum nächsten Akkord.',
      ),
      takeaways: [
        t(
          'Describe the spacing before choosing a root or a function.',
          'Опишите расположение до выбора основного тона и функции.',
          'Beschreibe die Abstände vor der Wahl von Grundton und Funktion.',
        ),
        t(
          'Count figures from the bass and degrees from the tonic.',
          'Считайте интервалы цифровки от баса, ступени от тоники.',
          'Zähle die Intervalle vom Bass und die Stufen von der Tonika.',
        ),
        t(
          'Check the local target, the key signature and the convention for brackets.',
          'Проверьте местную цель, ключевые знаки и принятую систему скобок.',
          'Prüfe Zielakkord, Vorzeichnung und Klammerkonvention.',
        ),
      ],
    },
    sourceId: 'source-721',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 196, wave: 'triangle' },
    instructions: t(
      'Build a stack and compare four descriptions of the same voicing in different keys.',
      'Соберите созвучие и сравните четыре описания одного расположения в разных тональностях.',
      'Schichte Intervalle und vergleiche vier Beschreibungen derselben Lage in verschiedenen Tonarten.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-chord-symbols',
      label: t(
        'Choose a reading and justify its limits',
        'Выберите запись и объясните её границы',
        'Wähle eine Lesart und erkläre ihre Grenzen',
      ),
      sourceIds: [
        'source-721',
        'source-722',
        'source-723',
        'source-724',
        'source-725',
        'source-726',
        'source-727',
        'source-728',
        'source-729',
        'source-730',
        'source-102',
        'source-103',
        'source-110',
        'source-111',
      ],
    },
  ],
  concepts,
};
export default content;
