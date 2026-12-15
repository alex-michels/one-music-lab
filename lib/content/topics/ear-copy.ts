import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const base = {
  scopeId: 'western-notation',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'ear-copy';
const common = { ...base, topicId };
function term(
  order: number,
  id: string,
  title: LocalText,
  body: LocalText,
  aliases: LocalText,
  sourceId: string,
): Concept {
  return {
    ...common,
    id,
    order,
    title,
    body,
    aliases,
    sourceId,
    reference: true,
    relatedTopics: ['motives', 'beat-division', 'scales'],
  };
}
const concepts = [
  term(
    250,
    'Inner hearing',
    t('Inner hearing', 'Внутренний слух', 'Inneres Hören'),
    t(
      'Here, imagining a sound while the example is silent. After a short melody, try to recall its pitches, timing and tone colour before checking with the instrument.',
      'В этом упражнении так называется мысленное представление звука в тишине. После короткой мелодии попробуйте вспомнить высоту звуков, ритм и тембр, а затем сверьтесь с инструментом.',
      'Hier ist das Vorstellen eines Klangs in der Stille gemeint. Erinnere dich nach einer kurzen Melodie an Tonhöhen, Rhythmus und Klangfarbe und vergleiche dann mit dem Instrument.',
    ),
    t('Auditory imagery', 'Слуховое представление', 'Klangvorstellung'),
    'source-180',
  ),
  term(
    251,
    'Playing by ear',
    t('Playing by ear', 'Подбор по слуху', 'Nach Gehör spielen'),
    t(
      'Finding heard music on an instrument. In the tonal task, locate the tonic and the starting note, then check neighbouring steps and leaps.',
      'Поиск на инструменте звуков знакомой или только что услышанной музыки. В нашем тональном задании найдите тонику и первый звук, затем проверьте шаги и скачки.',
      'Gehörte Musik auf einem Instrument finden. Bestimme hier in der Tonart den Grundton und den ersten Melodieton. Prüfe danach Schritte und Sprünge.',
    ),
    t('Playing back pitches', 'Игра по слуху', 'Nachspielen'),
    'source-181',
  ),
  term(
    252,
    'Protonotation',
    t('Protonotation', 'Протонотация', 'Protonotation'),
    t(
      'In Gary Karpinski’s approach a preliminary record links rhythms to metre and pitches to a key. Beats can be marked with lines and pitches with degrees. Our exercise uses numbered boxes instead.',
      'В подходе Гэри Карпински это предварительная запись ритма в связи с метром и высот в связи с тональностью. Доли можно отмечать чертами, высоты — ступенями. Для нашей схемы выбраны клетки с номерами.',
      'Bei Gary Karpinski verbindet eine vorläufige Aufzeichnung Rhythmus mit Metrum und Tonhöhen mit der Tonart. Striche können Schläge und Zahlen Stufen bezeichnen. Hier verwenden wir nummerierte Felder.',
    ),
    t(
      'Preliminary transcription',
      'Предварительная запись',
      'Vorläufige Aufzeichnung',
    ),
    'source-183',
  ),
  term(
    253,
    'Notation shorthand',
    t(
      'Notation shorthand',
      'Сокращённая ритмическая запись',
      'Rhythmische Kurzschrift',
    ),
    t(
      'One method described by Chenette after Jenine Lawson Brown uses a grid of beat divisions. Mark a new note only where an attack occurs. A sustained note occupies time without a second attack.',
      'В описанной Ченеттом методике Дженин Лоусон Браун используется сетка делений доли. Новое вступление отмечают в момент начала звука. Удержание занимает время без повторной атаки.',
      'Bei der von Chenette beschriebenen Methode von Jenine Lawson Brown gibt es ein Raster aus Schlagteilungen. Markiere einen Ton nur beim Einsatz. Ein gehaltener Ton benötigt Zeit ohne einen zweiten Einsatz.',
    ),
    t('Rhythmic sketch', 'Ритмическая схема', 'Rhythmusskizze'),
    'source-184',
  ),
];
const content: TopicBundle = {
  topic: {
    ...base,
    id: topicId,
    module: 'F13',
    kind: 'concept',
    prerequisites: ['durations', 'scales', 'cadences'],
    roadmapIds: ['069', '070', '071', '072'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-ear-copy'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['staff', 'beat-division', 'motives'],
    title: t(
      'Find a tune by ear',
      'Подбор мелодии по слуху',
      'Eine Melodie nach Gehör finden',
    ),
    category: t('Ear training', 'Развитие слуха', 'Gehörbildung'),
    summary: t(
      'Recall a short tune, sketch its rhythm and find the notes on five keys.',
      'Удержите короткую мелодию, запишите схему ритма и найдите звуки на пяти клавишах.',
      'Merke dir eine kurze Melodie, skizziere den Rhythmus und finde die Töne auf fünf Tasten.',
    ),
    formula: t('1 · 2 · 1  =  ↑ ↓', 'I · II · I  =  ↑ ↓', '1 · 2 · 1  =  ↑ ↓'),
    paragraphs: [
      t(
        'Listen once to a short model. In the silence, imagine the tune again, including its rhythm and colour. Try humming it if you like. Repeat the model to check one detail. If you are working silently, read the sketch once, look away and recall its path.',
        'Один раз послушайте короткий образец. В тишине представьте мелодию ещё раз вместе с ритмом и тембром. Если удобно, напойте её. Повторите запись и проверьте одну деталь. Без звука прочитайте схему, отведите взгляд и вспомните путь мелодии.',
        'Höre ein kurzes Beispiel einmal an. Stelle dir die Melodie danach in der Stille mit Rhythmus und Klangfarbe vor. Summe sie, wenn du möchtest. Prüfe beim zweiten Hören ein Detail. Ohne Ton kannst du die Skizze lesen, wegsehen und dich an den Verlauf erinnern.',
      ),
      t(
        'First sketch the direction. Each arrow compares two neighbours. Up, down and same give a contour. Both C–D–C and C–E–D go up and down. The arrows alone cannot tell you how far, where the line ends or how long a note lasts.',
        'Сначала набросайте направление. Стрелка сравнивает два соседних звука. Выше, ниже или на месте — это контур. И [[до]] – [[ре]] – [[до]], и [[до]] – [[ми]] – [[ре]] идут вверх и вниз. По стрелкам нельзя узнать величину шага, последнюю ноту или длительность.',
        'Skizziere zuerst die Richtung. Jeder Pfeil vergleicht zwei Nachbartöne. Höher, tiefer und gleich ergeben eine Kontur. C–D–C und C–E–D gehen beide aufwärts und abwärts. Die Pfeile allein zeigen weder die Größe der Bewegung noch den Endton oder die Dauer.',
      ),
      t(
        'Now mark time. In this 2/4 grid one cell is an eighth, two cells are a quarter. Two adjacent boxes at the same height show two attacks. A single wide box shows one sustained sound. Numbers give the degrees of the major scale. This is our simplified sketch on a pulse grid.',
        'Теперь разметьте время. В такте 2/4 одна клетка равна восьмой, две — четверти. Два отдельных прямоугольника рядом на одной высоте означают два вступления. Один широкий прямоугольник — один удержанный звук. Цифры показывают ступени мажора. Так устроена наша упрощённая схема.',
        'Markiere nun die Zeit. Im 2/4-Takt steht ein Feld für eine Achtelnote, zwei für eine Viertelnote. Zwei getrennte Kästen auf gleicher Höhe zeigen zwei Einsätze. Ein breiter Kasten zeigt einen gehaltenen Ton. Die Zahlen stehen für Durstufen. So funktioniert unsere vereinfachte Skizze.',
      ),
      t(
        'Find the tonic and locate the first note in the scale. In the lab every melody uses the first five major degrees. Follow steps with adjacent keys. After a leap, treat the landing note as a fresh starting point and count back down to the tonic. Compare one difference before replaying the whole answer.',
        'Найдите тонику и определите начальную ступень. В лаборатории используются первые пять ступеней мажора. Для шага по гамме возьмите соседнюю клавишу этой панели. После скачка считайте новый звук отправной точкой и спуститесь от него по ступеням к тонике. Сначала проверьте одно расхождение, затем весь ответ.',
        'Finde den Grundton und bestimme die erste Stufe der Melodie. Im Labor verwenden wir die ersten fünf Durstufen. Für einen Schritt nimm eine Nachbartaste dieser Reihe. Betrachte den Zielton eines Sprungs als neuen Anfang und zähle von dort zum Grundton hinunter. Prüfe eine Abweichung und dann die ganze Antwort.',
      ),
    ],
    guide: {
      question: t(
        'Could two different tunes have the same arrows?',
        'Могут ли у двух разных мелодий совпасть стрелки?',
        'Können zwei verschiedene Melodien dieselben Pfeile haben?',
      ),
      example: [
        t(
          'In C major play C–D–C. Draw one upward arrow and one downward arrow.',
          'В [[до]] мажоре сыграйте [[до]] – [[ре]] – [[до]]. Нарисуйте одну стрелку вверх и одну вниз.',
          'Spiele in C-Dur C–D–C. Zeichne einen Pfeil nach oben und einen nach unten.',
        ),
        t(
          'Write degrees 1, 2, 1. Give the first two one eighth each and hold the final 1 for a quarter. All four cells are full.',
          'Запишите ступени 1, 2, 1. Первым двум отдайте по восьмой, последнюю держите четверть. Заполнены все четыре клетки.',
          'Schreibe die Stufen 1, 2, 1. Gib den ersten beiden je eine Achtelnote und halte die letzte eine Viertelnote lang. Alle vier Felder sind gefüllt.',
        ),
        t(
          'Play C–E–D. This time the first note takes two cells and the others one each. The same arrows now stand for 1, 3, 2.',
          'Сыграйте [[до]] – [[ми]] – [[ре]]. Теперь первый звук занимает две клетки, остальные по одной. Те же стрелки соответствуют ступеням 1, 3, 2.',
          'Spiele C–E–D. Jetzt nimmt der erste Ton zwei Felder ein und die anderen je eines. Dieselben Pfeile stehen für 1, 3, 2.',
        ),
      ],
      listen: t(
        'Compare the size of the first rise and the position of the longer sound.',
        'Сравните величину первого хода вверх и место длинного звука.',
        'Vergleiche die Größe des ersten Anstiegs und die Position des längeren Tons.',
      ),
      mistake: t(
        'Hearing the same pitch twice still requires two separate attacks in the sketch.',
        'Если одна высота взята дважды, отметьте в схеме два отдельных вступления.',
        'Wenn dieselbe Tonhöhe zweimal erklingt, markiere in der Skizze zwei getrennte Einsätze.',
      ),
      takeaways: [
        t(
          'Recall the sound before trying keys.',
          'Попробуйте вспомнить звук, прежде чем подбирать его.',
          'Stelle dir den Klang vor, bevor du Tasten ausprobierst.',
        ),
        t(
          'Add steps and durations to a contour.',
          'Дополните контур ступенями и длительностями.',
          'Ergänze die Kontur durch Stufen und Dauern.',
        ),
        t(
          'Check the first mismatch and explain your next change.',
          'Проверьте первое расхождение и объясните следующую правку.',
          'Prüfe die erste Abweichung und begründe die nächste Änderung.',
        ),
      ],
    },
    sourceId: 'source-180',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 261.6255653005986, wave: 'triangle' },
    instructions: t(
      'Choose the tonic, listen to the hidden example and enter the notes. Compare your sketch with the model, then keep the steps and change key.',
      'Выберите тонику, послушайте скрытый пример и введите ноты. Сравните схемы и перенесите те же ступени в другую тональность.',
      'Wähle den Grundton, höre das verdeckte Beispiel und gib die Töne ein. Vergleiche die Skizzen und übertrage die Stufen in eine andere Tonart.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-ear-copy',
      sourceIds: [
        'source-180',
        'source-181',
        'source-182',
        'source-183',
        'source-184',
      ],
      label: t(
        'Read the direction',
        'Прочитайте движение',
        'Lies die Richtung',
      ),
    },
  ],
  concepts,
};
export default content;
