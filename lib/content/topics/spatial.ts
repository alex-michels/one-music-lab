import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'spatial';
const shared = {
  version: 1,
  scopeId: 'psychoacoustics',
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
    relatedTopics: ['hearing', 'timbre'],
  };
}
const concepts = [
  term(
    441,
    'concept-441',
    t('Sound localization', 'Локализация звука', 'Schalllokalisation'),
    t('directional hearing', 'пространственный слух', 'Richtungshören'),
    t(
      'Estimating the direction and distance of a sound source. Timing, level and spectrum supply partial clues. A perceived position may differ from the physical one.',
      'Оценка направления и расстояния до источника звука. Подсказки дают время прихода, уровень и спектр. Воспринимаемое положение может отличаться от физического.',
      'Schätzung der Richtung und Entfernung einer Schallquelle. Ankunftszeit, Pegel und Spektrum liefern Hinweise. Der wahrgenommene Ort kann vom tatsächlichen abweichen.',
    ),
    'source-371',
  ),
  term(
    442,
    'concept-442',
    t('Binaural hearing', 'Бинауральный слух', 'Binaurales Hören'),
    t('two-ear listening', 'слух двумя ушами', 'beidohriges Hören'),
    t(
      'Hearing with both ears. Differences between their signals help locate sound. Two loudspeaker channels and the two signals reaching the ears can differ because each speaker reaches both ears.',
      'Восприятие звука двумя ушами. Различия сигналов помогают найти источник. Сигналы двух колонок и сигналы у ушей могут различаться, поскольку каждую колонку слышат оба уха.',
      'Hören mit beiden Ohren. Unterschiede der Ohrsignale helfen bei der Ortung. Die Ohrsignale können sich von den Stereokanälen unterscheiden, weil beide Lautsprecher beide Ohren erreichen.',
    ),
    'source-371',
    ['source-372'],
  ),
  term(
    443,
    'concept-443',
    t('Azimuth', 'Азимут', 'Azimut'),
    t('horizontal angle', 'горизонтальный угол', 'Horizontalwinkel'),
    t(
      'Horizontal direction relative to a reference axis. In this experiment 0° is straight ahead, −90° left and +90° right. The angle describes the request to the renderer.',
      'Направление в горизонтальной плоскости относительно выбранной оси. Здесь 0° означает прямо перед слушателем, −90° слева, +90° справа. Угол задаёт положение в модели.',
      'Richtung in der Horizontalebene relativ zu einer Bezugsachse. Hier liegt 0° geradeaus, −90° links und +90° rechts. Der Winkel bezeichnet die Vorgabe im Modell.',
    ),
    'source-371',
    ['source-373'],
  ),
  term(
    444,
    'concept-444',
    t(
      'Interaural time difference',
      'Межушная разность времени',
      'Interaurale Laufzeitdifferenz',
    ),
    t(
      'ITD, arrival time',
      'ITD, задержка между ушами',
      'ITD, Laufzeitunterschied',
    ),
    t(
      'Difference between the arrival times at the ears. Our control imitates it using the left channel time minus the right. A positive value means the right channel starts first.',
      'Разность времени прихода звука к ушам. В опыте её имитируют, вычитая из времени левого канала время правого. При положительном значении правый канал вступает раньше.',
      'Unterschied der Ankunftszeiten an beiden Ohren. Im Versuch verwenden wir die Zeit links minus die Zeit rechts. Bei positivem Wert beginnt der rechte Kanal früher.',
    ),
    'source-371',
  ),
  term(
    445,
    'concept-445',
    t(
      'Interaural level difference',
      'Межушная разность уровней',
      'Interaurale Pegeldifferenz',
    ),
    t('ILD, head shadow', 'ILD, акустическая тень головы', 'ILD, Kopfschatten'),
    t(
      'Difference in sound level between the ears. For a lateral source the head can attenuate the sound reaching the farther ear, especially at short wavelengths.',
      'Разность уровней звука у двух ушей. Для бокового источника голова может ослаблять звук у дальнего уха, особенно на коротких волнах.',
      'Pegelunterschied zwischen den Ohren. Bei seitlicher Quelle kann der Kopf den Schall am ferneren Ohr abschwächen, besonders bei kurzen Wellenlängen.',
    ),
    'source-371',
  ),
  term(
    446,
    'concept-446',
    t('Stereo panning', 'Стереопанорамирование', 'Stereopanorama'),
    t(
      'pan, equal power',
      'панорама, баланс каналов',
      'Panorama, konstante Leistung',
    ),
    t(
      'Placing a source in a stereo mix. Our amplitude pan multiplies one signal by two gains whose squares sum to one. The perceived loudness can still vary.',
      'Размещение источника в стереомиксе. В опыте один сигнал умножается на два коэффициента, сумма квадратов которых равна единице. Воспринимаемая громкость всё же может меняться.',
      'Platzierung einer Quelle im Stereobild. Hier erhält ein Signal zwei Verstärkungsfaktoren, deren Quadratsumme eins ist. Die wahrgenommene Lautheit kann dennoch variieren.',
    ),
    'source-373',
    ['source-371'],
  ),
  term(
    447,
    'concept-447',
    t(
      'Head-related transfer function',
      'Передаточная функция головы',
      'Kopfbezogene Übertragungsfunktion',
    ),
    t(
      'HRTF, directional filter',
      'HRTF, направленный фильтр',
      'HRTF, Richtungsfilter',
    ),
    t(
      'For each ear, the frequency-dependent transformation from a given sound position to that ear. The head, torso and outer ear contribute. A generic model may produce a different impression from a personal measurement.',
      'Частотно-зависимое преобразование звука от выбранного положения источника до конкретного уха. На него влияют голова, туловище и ушная раковина. Общая модель и индивидуальное измерение могут давать разные впечатления.',
      'Frequenzabhängige Übertragung von einer bestimmten Schallposition zu einem Ohr. Kopf, Rumpf und Ohrmuschel tragen dazu bei. Ein allgemeines Modell kann anders wirken als eine individuelle Messung.',
    ),
    'source-371',
    ['source-373'],
  ),
  term(
    448,
    'concept-448',
    t(
      'Acoustic crosstalk',
      'Перекрёстное проникновение звука',
      'Akustisches Übersprechen',
    ),
    t(
      'speaker leakage',
      'попадание сигнала в противоположное ухо',
      'Schall am Gegenohr',
    ),
    t(
      'In loudspeaker reproduction the left signal also reaches the right ear and vice versa. Headphones can separate the two routes more directly. They do not guarantee that the image seems outside the head.',
      'При воспроизведении через колонки левый сигнал попадает и в правое ухо, правый — и в левое. Наушники позволяют лучше разделить пути. Они не гарантируют ощущения источника вне головы.',
      'Bei Lautsprechern erreicht das linke Signal auch das rechte Ohr und umgekehrt. Kopfhörer trennen die Wege besser. Der Klang muss dadurch noch nicht außerhalb des Kopfes erscheinen.',
    ),
    'source-372',
    ['source-371'],
  ),
  term(
    449,
    'concept-449',
    t('Precedence effect', 'Эффект предшествования', 'Präzedenzeffekt'),
    t(
      'first wavefront, Haas effect',
      'эффект первого фронта, эффект Хааса',
      'Gesetz der ersten Wellenfront, Haas-Effekt',
    ),
    t(
      'When a similar sound follows shortly, the earlier arrival can dominate the perceived direction. Hearing one fused event and locating it near the first arrival are distinct observations.',
      'Если вскоре приходит похожий звук, первый может сильнее влиять на воспринимаемое направление. Слияние в одно событие и локализация вблизи первого прихода — разные наблюдения.',
      'Folgt bald ein ähnlicher Schall, kann die erste Ankunft die wahrgenommene Richtung dominieren. Verschmelzung zu einem Ereignis und Ortung nahe dem ersten Schall sind verschiedene Beobachtungen.',
    ),
    'source-374',
    ['source-375'],
  ),
  term(
    450,
    'concept-450',
    t('Echo threshold', 'Порог эха', 'Echoschwelle'),
    t(
      'fusion, delayed copy',
      'слияние, задержанная копия',
      'Verschmelzung, verzögerte Kopie',
    ),
    t(
      'A delay at which the later sound is heard as a separate event under specified conditions. A listener may notice an earlier change of tone colour without hearing a separate echo.',
      'Задержка, при которой в данных условиях запоздалый звук воспринимается отдельно. Изменение тембра можно заметить и при меньшей задержке, ещё не слыша отдельного эха.',
      'Verzögerung, bei der ein späterer Schall unter bestimmten Bedingungen als eigenes Ereignis erscheint. Eine Klangfarbenänderung kann schon früher auffallen.',
    ),
    'source-374',
  ),
  term(
    451,
    'concept-451',
    t(
      'Auditory scene analysis',
      'Анализ слуховой сцены',
      'Auditive Szenenanalyse',
    ),
    t(
      'ASA, simultaneous grouping',
      'группировка звуков',
      'ASA, simultane Gruppierung',
    ),
    t(
      'Organizing a mixture into apparent sound sources. Components beginning together and sharing a fundamental may be grouped as one sound. Such clues can cooperate or compete.',
      'Организация звуковой смеси по предполагаемым источникам. Составляющие с общим началом и основной частотой могут объединиться в один звук. Подсказки могут поддерживать друг друга или противоречить друг другу.',
      'Gliederung einer Mischung nach vermuteten Schallquellen. Gleichzeitig einsetzende Komponenten mit gemeinsamer Grundfrequenz können als ein Klang erscheinen. Hinweise können einander stützen oder widersprechen.',
    ),
    'source-376',
  ),
  term(
    452,
    'concept-452',
    t('Auditory stream', 'Слуховой поток', 'Auditiver Strom'),
    t(
      'streaming, sequential grouping',
      'слуховая группировка, разделение потоков',
      'Hörstrom, sequenzielle Gruppierung',
    ),
    t(
      'A sequence heard as belonging together. Rapid alternating notes far apart in pitch can split perceptually into high and low streams. Slower notes may form one alternating line.',
      'Последовательность, воспринимаемая как единое целое. При быстром чередовании далёких по высоте звуков можно услышать два потока, высокий и низкий. При замедлении возможна одна линия с чередованием высот.',
      'Folge, die als zusammengehörig wahrgenommen wird. Schnelle Wechsel weit auseinanderliegender Tonhöhen können sich in einen hohen und einen tiefen Strom gliedern. Langsam kann eine einzige wechselnde Linie entstehen.',
    ),
    'source-376',
  ),
  term(
    453,
    'concept-453',
    t('Shepard tone', 'Тон Шепарда', 'Shepard-Ton'),
    t('octave complex', 'октавный комплекс', 'Oktavkomplex'),
    t(
      'A tone made from sine waves an octave apart under a fixed spectral envelope. The pitch class can be more definite than the octave. Roger Shepard studied judgments of such tones in 1964.',
      'Звук из синусоид, отстоящих друг от друга на октаву, под общей неподвижной спектральной огибающей. Высотный класс может быть яснее октавы. В 1964 году Роджер Шепард исследовал восприятие таких звуков.',
      'Klang aus Sinustönen im Oktavabstand unter einer festen spektralen Hüllkurve. Die Tonklasse kann eindeutiger sein als die Oktavlage. Roger Shepard untersuchte 1964 die Wahrnehmung solcher Klänge.',
    ),
    'source-378',
    ['source-377'],
  ),
  term(
    454,
    'concept-454',
    t('Pitch circularity', 'Цикличность высоты', 'Tonhöhenzirkularität'),
    t(
      'Shepard scale, endless staircase',
      'гамма Шепарда, бесконечная лестница',
      'Shepard-Skala, endlose Tonleiter',
    ),
    t(
      'A sequence can seem to keep rising or falling while its spectrum repeats. In our twelve-step cycle a component fades at one edge as another enters at the other. The thirteenth sound matches the first.',
      'При повторении спектра последовательность может казаться непрерывно восходящей или нисходящей. В нашем цикле из двенадцати шагов на одном краю составляющая стихает, на другом появляется. Тринадцатый звук совпадает с первым.',
      'Eine Folge kann immer weiter zu steigen oder zu fallen scheinen, obwohl ihr Spektrum wiederkehrt. In unserem Zyklus mit zwölf Schritten verblasst an einem Rand eine Komponente und am anderen tritt eine hinzu. Klang 13 entspricht Klang 1.',
    ),
    'source-377',
    ['source-378'],
  ),
  term(
    455,
    'concept-455',
    t('Tritone paradox', 'Тритоновый парадокс', 'Tritonusparadoxon'),
    t(
      'Diana Deutsch, ambiguous pitch',
      'Диана Дойч, неоднозначная высота',
      'Diana Deutsch, mehrdeutige Tonhöhe',
    ),
    t(
      'Two octave-ambiguous tones six semitones apart can sound ascending to one listener and descending to another. Diana Deutsch reported this effect in 1986. Transposing both tones can change a listener’s judgment.',
      'Два звука с неоднозначной октавой на расстоянии шести полутонов могут показаться одному слушателю восходящими, другому нисходящими. Диана Дойч описала эффект в 1986 году. Перенос обоих звуков может изменить оценку того же слушателя.',
      'Zwei oktavmehrdeutige Töne im Abstand von sechs Halbtönen können einer Person aufsteigend, einer anderen absteigend erscheinen. Diana Deutsch beschrieb den Effekt 1986. Eine Transposition kann das Urteil derselben Person verändern.',
    ),
    'source-379',
    ['source-378'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'T08',
    prerequisites: ['timbre', 'beats'],
    roadmapIds: ['104', '105', '106'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-spatial'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['timbre', 'hearing'],
    title: t(
      'Where did the sound go?',
      'Откуда и куда движется звук?',
      'Woher kommt der Klang, wohin geht er?',
    ),
    category: t(
      'Space and auditory illusions',
      'Пространство и слуховые иллюзии',
      'Raum und Hörillusionen',
    ),
    summary: t(
      'Separate changes made in a signal from your own impression of direction, grouping or pitch. You can investigate every pattern without headphones or sound.',
      'Разделите изменения сигнала и своё впечатление о направлении, группировке и высоте. Каждый пример можно разобрать без наушников и без звука.',
      'Unterscheide Änderungen am Signal von deinem Eindruck der Richtung, Gruppierung oder Tonhöhe. Alle Muster lassen sich ohne Kopfhörer und ohne Ton untersuchen.',
    ),
    formula: t(
      'Δt = t(left) − t(right)',
      'Δt = t(слева) − t(справа)',
      'Δt = t(links) − t(rechts)',
    ),
    paragraphs: [
      t(
        'Imagine a short sound to your right. It can reach the right ear earlier. The head can also weaken the sound at the farther ear, especially at higher frequencies. Comparing arrival times gives an interaural time difference (ITD). Comparing levels gives an interaural level difference (ILD). Neither alone gives a unique position.',
        'Представьте короткий звук справа. Он может раньше прийти к правому уху. Голова может также ослабить звук у дальнего уха, особенно на высоких частотах. Сравнение времени прихода даёт межушную разность времени (ITD), сравнение уровней — межушную разность уровней (ILD). Ни одна из этих подсказок в отдельности не определяет положение однозначно.',
        'Stell dir einen kurzen Klang rechts vor. Er kann das rechte Ohr früher erreichen. Der Kopf kann den Schall am ferneren Ohr abschwächen, besonders bei höheren Frequenzen. Vergleiche die Ankunftszeiten für die interaurale Laufzeitdifferenz (ITD) und die Pegel für die interaurale Pegeldifferenz (ILD). Kein einzelner Hinweis bestimmt den Ort eindeutig.',
      ),
      t(
        'Use the diagrams first. The pan control changes left and right amplitudes at the same onset. At the centre both factors are about 0.707. Their squares add to one. The delay control instead shifts the same signal in time at equal amplitude. We subtract the right start time from the left. A positive value means the right channel leads. These are channel settings. Actual ear signals depend on playback.',
        'Начните со схем. Регулятор панорамы меняет амплитуды слева и справа при общем начале. В центре оба множителя около 0,707. Сумма их квадратов равна единице. Регулятор задержки сдвигает одинаковые сигналы по времени при равных амплитудах. Из времени начала слева вычитаем время справа. Положительное значение означает, что правый канал опережает левый. Это настройки каналов. Сигнал у ушей зависит от воспроизведения.',
        'Beginne mit den Grafiken. Der Panoramaregler ändert die Amplituden links und rechts bei gleichem Beginn. In der Mitte liegen beide Faktoren bei etwa 0,707. Ihre Quadrate ergeben zusammen eins. Die Verzögerung verschiebt gleiche Signale bei gleicher Amplitude zeitlich. Von der linken Startzeit ziehen wir die rechte ab. Ein positiver Wert bedeutet, dass rechts früher beginnt. Was an den Ohren ankommt, hängt von der Wiedergabe ab.',
      ),
      t(
        'The outer ears, head and torso shape the spectrum differently for each direction. A head-related transfer function (HRTF) describes this transformation for one ear. For a requested azimuth, the horizontal angle from straight ahead, the browser uses directional filters. They are generic. We do not measure your ears or track your head. A sound set in front can seem behind you or inside your head.',
        'Ушные раковины, голова и туловище по-разному изменяют спектр звуков с разных направлений. Передаточная функция головы (HRTF) описывает это преобразование для одного уха. По заданному азимуту, углу в горизонтальной плоскости от направления вперёд, браузер выбирает типовые фильтры. Мы не измеряем ваши уши и не отслеживаем повороты головы. Заданный спереди звук может показаться идущим сзади или изнутри головы.',
        'Ohrmuscheln, Kopf und Rumpf verändern das Spektrum je nach Richtung. Eine kopfbezogene Übertragungsfunktion (HRTF) beschreibt dies für ein Ohr. Für den gewählten Azimut, den horizontalen Winkel von vorn aus, nutzt der Browser allgemeine Richtungsfilter. Wir messen weder deine Ohren noch deine Kopfbewegung. Ein Klang von vorn kann hinten oder im Kopf erscheinen.',
      ),
      t(
        'Headphones help separate channels but cannot guarantee a realistic location. With speakers both ears hear both channels and room reflections. A mono mix averages both channels. In the HRTF example the mono button plays the original unfiltered signal instead. Keep listening brief and quiet. No task requires a particular sensation.',
        'Наушники помогают разделить каналы, но не гарантируют правдоподобной локализации. При работе колонок каждое ухо слышит оба канала и отражения в комнате. В моносумме каналы усредняются. Для сравнения с HRTF кнопка моно включает исходный сигнал без фильтра. Слушайте недолго и тихо. Для решения заданий не нужно испытывать определённое ощущение.',
        'Kopfhörer trennen die Kanäle besser, garantieren aber keine realistische Ortung. Bei Lautsprechern hören beide Ohren beide Kanäle und Raumreflexionen. Die Monomischung mittelt beide Kanäle. Beim HRTF-Vergleich spielt die Monotaste das ungefilterte Original. Höre kurz und leise. Keine Aufgabe setzt einen bestimmten Eindruck voraus.',
      ),
      t(
        'A reflection is a later copy of a sound. With a short delay, the first arrival can dominate the apparent direction. This is one aspect of the precedence effect. Ask two questions separately. Did you hear one event or two? Where did they seem to come from? The answers can change at different delays. The echo threshold depends on the sound and conditions.',
        'Отражение приносит более позднюю копию звука. При малой задержке первый приход может сильнее влиять на кажущееся направление. Это одна из сторон эффекта предшествования. Задайте два отдельных вопроса. Слышалось одно событие или два? Откуда они доносились? Ответы могут меняться при разных задержках. Порог эха зависит от сигнала и условий.',
        'Eine Reflexion bringt eine spätere Kopie des Schalls. Bei kurzer Verzögerung kann die erste Ankunft die wahrgenommene Richtung bestimmen. Das ist ein Aspekt des Präzedenzeffekts. Frage getrennt nach der Anzahl und der Richtung der Ereignisse. Die Antworten können bei unterschiedlichen Verzögerungen wechseln. Die Echoschwelle hängt von Signal und Bedingungen ab.',
      ),
      t(
        'In a study by Litovsky and Shinn-Cunningham, six people heard one-millisecond noise bursts. At a delay of five milliseconds most heard two events on most trials. The leading sound could still dominate the direction at ten milliseconds or more. Our examples use different bursts and playback conditions. These observations cannot predict your threshold.',
        'В исследовании Литовски и Шинн-Каннингем шесть человек слушали шумовые импульсы длительностью одну миллисекунду. При задержке пять миллисекунд большинство слышало два события в большинстве проб. Первый звук мог всё ещё определять направление при задержке десять миллисекунд и более. В наших примерах другие импульсы и условия воспроизведения. Персональный порог из этих наблюдений не следует.',
        'Bei Litovsky und Shinn-Cunningham hörten sechs Personen Rauschimpulse von einer Millisekunde Dauer. Bei fünf Millisekunden Verzögerung hörte die Mehrheit in den meisten Durchgängen zwei Ereignisse. Der erste Schall konnte bei zehn Millisekunden oder mehr noch die Richtung dominieren. Unsere Impulse und Bedingungen sind anders. Daraus lässt sich deine Schwelle nicht ableiten.',
      ),
      t(
        'Follow one instrument in a group. Components that start together can belong to a single sound. Over time, notes close in pitch can form one stream. When high and low notes alternate quickly, you may hear two lines. Try slower alternation at the same pitches. A change of grouping can change which rhythm stands out.',
        'Проследите в ансамбле за одним инструментом. Составляющие, начавшиеся вместе, могут принадлежать одному звуку. Близкие по высоте ноты могут со временем объединиться в слуховой поток. При быстром чередовании высоких и низких нот можно услышать две линии. Замедлите чередование, сохраняя высоты. При иной группировке может выделиться другой ритм.',
        'Verfolge im Ensemble ein Instrument. Gleichzeitig einsetzende Komponenten können zu einem Klang gehören. Ähnliche Tonhöhen können über die Zeit einen Hörstrom bilden. Wechseln hohe und tiefe Töne schnell, hörst du vielleicht zwei Linien. Verlangsame den Wechsel bei gleichen Tonhöhen. Eine andere Gruppierung kann einen anderen Rhythmus hervortreten lassen.',
      ),
      t(
        'A pitch class groups notes an octave or several octaves apart. In the next experiment 220, 440 and 880 Hz belong to class 0. A Shepard tone combines octave-spaced sine waves. A fixed spectral envelope gives more weight to the middle of the range. As the components move up in semitones, high ones fade out and low ones come in. After twelve steps the same spectrum returns. The sequence can seem to keep rising.',
        'Высотный класс объединяет звуки, различающиеся на одну или несколько октав. В нашем опыте 220, 440 и 880 Гц входят в класс 0. Тон Шепарда складывается из синусоид через октаву. Неподвижная спектральная огибающая выделяет середину диапазона. При движении составляющих вверх по полутонам верхние постепенно стихнут, снизу появятся новые. Через двенадцать шагов вернётся исходный спектр. Последовательность может казаться всё время восходящей.',
        'Eine Tonklasse fasst Töne im Abstand einer oder mehrerer Oktaven zusammen. In unserem Versuch gehören 220, 440 und 880 Hz zur Klasse 0. Ein Shepard-Ton kombiniert Sinustöne in Oktavabständen. Eine feste spektrale Hüllkurve betont den mittleren Bereich. Steigen die Komponenten in Halbtönen, verschwinden oben Anteile und unten treten neue hinzu. Nach zwölf Schritten kehrt das Spektrum zurück. Die Folge kann immer weiter zu steigen scheinen.',
      ),
      t(
        'Put twelve equal semitones on a circle. A tritone joins opposite positions. Either route takes six steps. With two octave-ambiguous tones a listener may hear ascent, descent or no clear direction. In the tritone paradox, listeners can disagree on exactly the same pair. Try transposing the pair. A personal report is useful even if the illusion never occurs.',
        'Расположите двенадцать равных полутонов по кругу. Тритон соединяет противоположные позиции. В обе стороны по шесть шагов. В паре звуков с неоднозначной октавой можно услышать подъём, спуск или не различить направления. При тритоновом парадоксе оценки одной пары у слушателей могут расходиться. Перенесите пару на другую высоту. Личное наблюдение полезно и в отсутствие иллюзии.',
        'Ordne zwölf gleiche Halbtöne auf einem Kreis an. Der Tritonus verbindet gegenüberliegende Punkte. Beide Wege umfassen sechs Schritte. Zwei oktavmehrdeutige Töne können aufsteigend, absteigend oder unklar wirken. Beim Tritonusparadoxon kann dasselbe Paar verschieden beurteilt werden. Transponiere das Paar. Auch ohne Illusion ist deine Beobachtung wertvoll.',
      ),
    ],
    guide: {
      question: t(
        'How can the same sound arrive earlier at the same amplitude?',
        'Как один и тот же звук может прийти раньше при равной амплитуде?',
        'Wie kann derselbe Klang bei gleicher Amplitude früher ankommen?',
      ),
      example: [
        t(
          'Start both channels together. Move the pan control to the right. The right signal is stronger, yet both start times are still equal.',
          'Запустите оба канала вместе. Сместите панораму вправо. Справа сигнал сильнее, хотя время начала у обоих прежнее.',
          'Starte beide Kanäle gleichzeitig. Verschiebe das Panorama nach rechts. Rechts ist das Signal stärker, beide beginnen weiterhin gleichzeitig.',
        ),
        t(
          'Restore equal levels. In this model a millisecond contains 12 samples. Delay the left copy by six samples. It starts half a millisecond after the right.',
          'Верните равные уровни. В модели на миллисекунду приходится 12 отсчётов. Задержите левую копию на шесть отсчётов. Она начнётся на половину миллисекунды позже правой.',
          'Stelle gleiche Pegel ein. Im Modell hat eine Millisekunde zwölf Abtastwerte. Verzögere die linke Kopie um sechs Werte. Sie beginnt eine halbe Millisekunde nach der rechten.',
        ),
        t(
          'Subtract right time from left time. The result is +500 microseconds. Reverse the sign and compare. In both cases each channel still reaches the same peak.',
          'Вычтите время справа из времени слева. Получится +500 микросекунд. Смените знак и сравните. В обоих случаях каналы достигают одинакового пика.',
          'Ziehe die rechte Zeit von der linken ab. Das Ergebnis ist +500 Mikrosekunden. Kehre das Vorzeichen um und vergleiche. Beide Kanäle haben weiterhin denselben Spitzenwert.',
        ),
        t(
          'Mix both channels to mono. Both starts are present in one signal. The separate left and right cues are lost.',
          'Сведите каналы в моно. Оба начала сохранились в одном сигнале. Раздельные подсказки для левого и правого каналов исчезли.',
          'Mische zu Mono. Beide Einsätze bleiben in einem Signal erhalten. Getrennte Hinweise für links und rechts entfallen.',
        ),
      ],
      listen: t(
        'Compare a stronger left channel with an earlier right channel. Then describe the pitch direction of a cycle and a tritone pair. For a silent comparison, check channel times and inspect the first and last component lists in the lab.',
        'Сравните более сильный левый канал и более ранний правый. Затем опишите направление движения высоты в цикле и тритоновой паре. Без звука сопоставьте времена каналов и списки составляющих первого и последнего звуков в лаборатории.',
        'Vergleiche den stärkeren linken mit dem früheren rechten Kanal. Beschreibe dann den Tonhöhenverlauf im Zyklus und im Tritonuspaar. Vergleiche ohne Ton die Einsatzzeiten und im Labor die Komponenten des ersten und letzten Klangs.',
      ),
      mistake: t(
        'A requested azimuth is a setting. Your impression can differ because filters, playback and anatomy matter.',
        'Заданный азимут — параметр модели. Ваше впечатление может отличаться из-за фильтров, аппаратуры и особенностей строения ушей.',
        'Der gewählte Azimut ist eine Vorgabe. Filter, Wiedergabe und Anatomie beeinflussen deinen Eindruck.',
      ),
      takeaways: [
        t(
          'Timing, level and spectral balance offer different clues to direction.',
          'Время прихода, уровень и спектр дают разные подсказки о направлении.',
          'Zeit, Pegel und Spektrum geben verschiedene Richtungshinweise.',
        ),
        t(
          'Ask separately how many sounds you hear and where they seem to be.',
          'Разделяйте впечатления о числе звуков и об их направлении.',
          'Frage getrennt nach der Zahl und dem Ort der Klänge.',
        ),
        t(
          'An unchanged signal can admit different groupings or different pitch judgments.',
          'Один сигнал допускает разную группировку и разные оценки движения высоты.',
          'Dasselbe Signal kann verschieden gruppiert oder in der Tonhöhe verschieden beurteilt werden.',
        ),
      ],
    },
    sourceId: 'source-371',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Change one stereo cue at a time and compare with mono. Try two rates of alternation, then inspect tones 1 and 13 of a Shepard cycle. Describe the tritone pair without scoring your hearing.',
      'Меняйте по одному признаку стереосигнала и сравнивайте с моно. Проверьте два темпа чередования. Сопоставьте звуки 1 и 13 цикла Шепарда. Опишите тритоновую пару без оценки своего слуха.',
      'Ändere jeweils einen Stereohinweis und vergleiche mit Mono. Probiere zwei Tempi aus. Vergleiche Ton 1 und 13 eines Shepard-Zyklus. Beschreibe das Tritonuspaar ohne Bewertung deines Gehörs.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-spatial',
      topicId: 'spatial',
      kind: 'study',
      label: t(
        'Signals and personal impressions',
        'Сигнал и личное впечатление',
        'Signale und persönliche Eindrücke',
      ),
      sourceIds: [
        'source-371',
        'source-372',
        'source-373',
        'source-374',
        'source-375',
        'source-376',
        'source-377',
        'source-378',
        'source-379',
        'source-062',
      ],
    },
  ],
  concepts,
};
export default content;
