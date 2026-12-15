import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'western-notation',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'motives';
const common = { ...shared, topicId };

function term(
  order: number,
  id: string,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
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
    relatedTopics: ['durations', 'scales', 'cadences'],
  };
}

const concepts = [
  term(
    191,
    'Musical motive',
    t('Musical motive', 'Музыкальный мотив', 'Musikalisches Motiv'),
    t('Motif', 'Мотив', 'Motiv'),
    t(
      'A short, recognizable musical idea. A rhythm or a pitch pattern can identify it. In the first movement of Beethoven’s Fifth Symphony a four-note idea returns in different guises.',
      'Короткая узнаваемая музыкальная мысль. Её можно узнать по ритму или рисунку высот. В первой части Пятой симфонии Бетховена четырёхзвучный мотив возвращается в разных видах.',
      'Ein kurzer, wiedererkennbarer musikalischer Gedanke. Rhythmus oder Tonfolge können ihn kennzeichnen. Im ersten Satz von Beethovens fünfter Sinfonie kehrt ein Viertonmotiv in verschiedener Gestalt wieder.',
    ),
    'source-122',
  ),
  term(
    192,
    'Melodic figure',
    t('Melodic figure', 'Мелодическая фигура', 'Melodische Figur'),
    t('Melodic cell', 'Мелодическая ячейка', 'Melodische Zelle'),
    t(
      'A short group of tones with a distinctive pattern, such as a scale fragment that turns back. The word can overlap with motive. Here we call 1–2–3–2 a figure and follow its returns as a motive.',
      'Короткая группа звуков с характерным рисунком, например отрезок гаммы с поворотом обратно. Термины «фигура» и «мотив» могут совпадать. Здесь мы называем 1–2–3–2 фигурой и прослеживаем её возвращения как мотива.',
      'Eine kurze Tongruppe mit auffälligem Muster, etwa ein Tonleiterausschnitt mit einer Wendung zurück. Figur und Motiv können dasselbe bezeichnen. Hier nennen wir 1–2–3–2 eine Figur und verfolgen ihre Wiederkehr als Motiv.',
    ),
    'source-122',
  ),
  term(
    193,
    'Melodic contour',
    t('Melodic contour', 'Мелодический контур', 'Melodische Kontur'),
    t('Melodic shape', 'Очертание мелодии', 'Melodieverlauf'),
    t(
      'The shape traced by changing pitches. A line rising then falling forms an arch. Directions alone leave the exact intervals open. A move between adjacent scale degrees is a step, a move over a degree is a leap.',
      'Линия изменения высоты. Подъём со спуском образуют дугу. Одни направления ещё не задают величину интервалов. Движение по соседним ступеням называют поступенным, через одну или несколько ступеней — скачком.',
      'Der Umriss einer Tonfolge. Steigen und anschließendes Fallen bilden einen Bogen. Die Richtungen lassen die genauen Intervalle offen. Nachbarstufen bilden Schritte, das Überspringen von Stufen ergibt Sprünge.',
    ),
    'source-122',
  ),
  term(
    194,
    'Musical phrase',
    t('Musical phrase', 'Музыкальная фраза', 'Musikalische Phrase'),
    t('Melodic phrase', 'Мелодическая фраза', 'Melodiephrase'),
    t(
      'A unit that comes to a perceptible resting point. In a classical tonal analysis look for a cadence. In a song the end of a lyric line may help mark the boundary. Even five-bar phrases occur.',
      'Отрезок музыки, в котором ощущается относительное завершение. В классическом тональном анализе ищут каденцию. В песне границу может подсказать конец строки. Встречаются и пятитактовые фразы.',
      'Eine Einheit mit einem spürbaren Ruhepunkt. Bei der Analyse klassischer tonaler Musik suche nach einer Kadenz. In einem Song kann das Ende einer Textzeile die Grenze markieren. Auch fünftaktige Phrasen kommen vor.',
    ),
    'source-127',
  ),
  term(
    195,
    'Motivic repetition',
    t('Motivic repetition', 'Повтор мотива', 'Motivwiederholung'),
    t('Literal repeat', 'Точный повтор', 'Wörtliche Wiederholung'),
    t(
      'In our single melody line, the same pitches and durations return in their original order. You can also follow the return of a rhythm alone when the pitches change.',
      'В нашей одноголосной мелодии при точном повторе сохраняются высоты, длительности и их порядок. При смене высот можно отдельно проследить повтор одного ритма.',
      'In unserer einstimmigen Melodie kehren dieselben Tonhöhen und Dauern in gleicher Reihenfolge wieder. Bei geänderten Tönen kann man auch die Wiederkehr eines Rhythmus allein verfolgen.',
    ),
    'source-123',
  ),
  term(
    196,
    'Motivic variation',
    t('Motivic variation', 'Варьирование мотива', 'Motivvariation'),
    t('Varied return', 'Изменённый повтор', 'Veränderte Wiederholung'),
    t(
      'A recognizable return with a change. Keeping the rhythm while altering the last interval gives one variant. A change to part of the rhythm gives another, as in the development of Beethoven’s Pathétique Sonata.',
      'Узнаваемое возвращение с изменением. Один вариант получается, если при том же ритме изменить последний интервал. Другой приём — частично изменить ритм, как в разработке «Патетической сонаты» Бетховена.',
      'Wiedererkennbare Rückkehr mit einer Änderung. Bei gleichem Rhythmus lässt sich etwa das letzte Intervall ändern. Auch ein Teil des Rhythmus kann sich ändern, wie in der Durchführung von Beethovens Sonate Pathétique.',
    ),
    'source-125',
  ),
  term(
    197,
    'Musical contrast',
    t('Musical contrast', 'Музыкальный контраст', 'Musikalischer Kontrast'),
    t(
      'Contrasting material',
      'Контрастный материал',
      'Kontrastierendes Material',
    ),
    t(
      'New material stands out against what came before. After two upward steps, a line descending throughout can provide melodic contrast even at the same rhythm.',
      'Новый материал выделяется на фоне прежнего. После двух шагов вверх контраст может создать целиком нисходящая линия даже при прежнем ритме.',
      'Neues Material hebt sich vom bisherigen ab. Auf zwei Schritte aufwärts kann bei gleichem Rhythmus eine durchgehend fallende Linie als melodischer Kontrast folgen.',
    ),
    'source-123',
  ),
  term(
    198,
    'Melodic closure',
    t('Melodic closure', 'Завершение фразы', 'Melodischer Abschluss'),
    t('Sense of arrival', 'Ощущение завершённости', 'Schlusswirkung'),
    t(
      'The feeling of reaching a goal. In a tonal setting, the melody, bass and rhythm can reinforce one another or suggest different degrees of rest. A final scale degree alone leaves the harmony undecided.',
      'Ощущение, что музыкальное движение достигло цели. В тональной музыке мелодия, бас и ритм могут усиливать друг друга или давать разную степень покоя. По одной последней ступени гармонию определить нельзя.',
      'Der Eindruck, dass die Bewegung ein Ziel erreicht. In tonaler Musik können Melodie, Bass und Rhythmus einander unterstützen oder unterschiedlich viel Ruhe vermitteln. Die letzte Melodiestufe lässt die Harmonie offen.',
    ),
    'source-122',
  ),
  term(
    199,
    'Melodic transposition',
    t(
      'Melodic transposition',
      'Транспонирование мелодии',
      'Transposition einer Melodie',
    ),
    t(
      'Transposing a melody',
      'Перенос мелодии в другую тональность',
      'Versetzen einer Melodie',
    ),
    t(
      'Moving all notes by the same interval. Transpose C–D–E up a whole tone to get D–E–F♯. The new key signature helps preserve each interval.',
      'Перенос всех звуков на один и тот же интервал. При переносе [[до]] – [[ре]] – [[ми]] на тон вверх получится [[ре]] – [[ми]] – [[фа-диез]]. Сохранить интервалы помогают знаки новой тональности.',
      'Alle Töne werden um dasselbe Intervall versetzt. C–D–E wird einen Ganzton höher zu D–E–Fis. Die neuen Vorzeichen helfen, die Intervalle beizubehalten.',
    ),
    'source-124',
  ),
  term(
    200,
    'Melodic memory',
    t('Melodic memory', 'Память на мелодию', 'Melodisches Gedächtnis'),
    t(
      'Melodic recall',
      'Воспроизведение мелодии по памяти',
      'Melodien aus dem Gedächtnis',
    ),
    t(
      'Retaining and reproducing a melodic line. One strategy groups notes into familiar units, such as a scale run and its return. A barline can help with counting, but the pattern may cross it.',
      'Способность удержать и воспроизвести мелодию. Один приём — объединить ноты в знакомые группы, например ход по гамме и возвращение. Тактовая черта помогает считать, а рисунок может проходить через неё.',
      'Eine Melodielinie behalten und wiedergeben. Eine Strategie ist, die Töne in vertraute Gruppen wie einen Tonleiterlauf und seine Rückkehr zu gliedern. Der Taktstrich hilft beim Zählen, doch das Muster kann darüber hinausreichen.',
    ),
    'source-126',
  ),
  term(
    201,
    'Melodic retrograde',
    t('Melodic retrograde', 'Ракоход', 'Melodischer Krebs'),
    t('Backward order', 'Ракообразное движение', 'Rückläufige Tonfolge'),
    t(
      'Read the events from last to first. With equal durations, 1–2–3–2 becomes 2–3–2–1. A repeated or symmetrical pattern can sound unchanged.',
      'Звуки следуют от последнего к первому. При равных длительностях из 1–2–3–2 получится 2–3–2–1. Симметричная последовательность при таком чтении может остаться прежней.',
      'Die Ereignisse werden vom letzten zum ersten gelesen. Bei gleichen Dauern wird 1–2–3–2 zu 2–3–2–1. Eine symmetrische Folge kann dabei unverändert bleiben.',
    ),
    'source-125',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'F10',
    prerequisites: ['durations', 'scales', 'cadences'],
    roadmapIds: ['051', '052', '053', '054', '055', '056'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-motives'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['durations', 'scales'],
    title: t(
      'From a motive to a melody',
      'От мотива к мелодии',
      'Vom Motiv zur Melodie',
    ),
    category: t('Melodic writing', 'Сочинение мелодии', 'Melodien schreiben'),
    summary: t(
      'Write two bars, shape a reply and recall a line by ear or by sight.',
      'Сочините два такта, придумайте ответ и восстановите мелодию по памяти на слух или после чтения.',
      'Schreibe zwei Takte, forme eine Antwort und gib eine gehörte oder gelesene Melodie aus dem Gedächtnis wieder.',
    ),
    formula: t(
      '1 2 | 3 2  →  1 2 | 3 1',
      '1 2 | 3 2  →  1 2 | 3 1',
      '1 2 | 3 2  →  1 2 | 3 1',
    ),
    paragraphs: [
      t(
        'Count “one, two | one, two” in 2/4. Put a quarter note on each beat. In C major play or trace C D | E D. The numbers 1 2 | 3 2 give scale degrees, the line separates bars. Follow the pitch with your hand. Two steps up, one back down.',
        'Отсчитайте в размере 2/4 «раз, два | раз, два». На каждую долю приходится четверть. Сыграйте или прочитайте в [[до]] мажоре [[до]] [[ре]] | [[ми]] [[ре]]. Числа 1 2 | 3 2 обозначают ступени, черта разделяет такты. Покажите рукой высоту звука. Два шага вверх, один вниз.',
        'Zähle im 2/4-Takt „eins, zwei | eins, zwei“. Auf jeden Schlag kommt eine Viertelnote. Spiele oder lies in C-Dur C D | E D. Die Zahlen 1 2 | 3 2 bezeichnen Stufen, der Strich trennt Takte. Folge der Tonhöhe mit der Hand. Zwei Schritte hinauf, einer zurück.',
      ),
      t(
        'This short figure gives us a motive, a recognizable musical idea. Its contour is the shape the pitches trace. The same directions can hide different intervals. A rhythm can also identify a motive. We keep four equal notes here to isolate pitch changes.',
        'Эта короткая мелодическая фигура послужит мотивом, узнаваемой музыкальной мыслью. Контур — линия движения высоты. За одинаковыми направлениями могут скрываться разные интервалы. Мотив бывает узнаваем и по ритму. Здесь четыре равные длительности помогут сосредоточиться на высоте.',
        'Diese kurze Figur dient uns als Motiv, als wiedererkennbarer musikalischer Gedanke. Die Kontur ist der Verlauf der Tonhöhen. Hinter gleichen Richtungen können verschiedene Intervalle stehen. Auch ein Rhythmus kann ein Motiv kennzeichnen. Vier gleiche Dauern helfen uns hier, auf die Tonhöhen zu achten.',
      ),
      t(
        'A phrase leads towards a point of rest and may contain several motives. In Western classical tonal music a cadence often marks that point. In a song, try following the end of a lyric line too. Length alone settles neither the boundary nor how complete the ending feels.',
        'Фраза ведёт к точке покоя и может включать несколько мотивов. В западной классической тональной музыке её окончание часто отмечает каденция. В песне проследите ещё и за окончанием строки. Одна длина отрезка не определяет ни границу фразы, ни степень завершённости.',
        'Eine Phrase führt zu einem Ruhepunkt und kann mehrere Motive enthalten. In der klassischen tonalen Musik des Westens markiert oft eine Kadenz diesen Punkt. Achte beim Lied auch auf das Ende der Textzeile. Die Länge allein legt weder die Grenze noch die Stärke des Abschlusses fest.',
      ),
      t(
        'Write a reply. Repeat 1 2 | 3 2 exactly or vary just the ending to 1 2 | 3 1. Now the last move skips a degree. For contrast, try 5 4 | 3 1, all downhill. For retrograde, read the opening backwards, 2 3 | 2 1. Decide which return you recognize most easily and explain why.',
        'Сочините ответ. Точно повторите 1 2 | 3 2 или измените лишь концовку, получив 1 2 | 3 1. Теперь последний ход — скачок через ступень. Для контраста попробуйте 5 4 | 3 1, сплошной спуск. Для ракохода прочитайте мотив справа налево, 2 3 | 2 1. В каком ответе вы легче узнаёте начало и почему?',
        'Schreibe eine Antwort. Wiederhole 1 2 | 3 2 genau oder ändere nur den Schluss zu 1 2 | 3 1. Nun überspringt der letzte Ton eine Stufe. Probiere als Kontrast 5 4 | 3 1, immer abwärts. Für den Krebs lies das Motiv rückwärts, 2 3 | 2 1. Woran erkennst du den Anfang am leichtesten wieder?',
      ),
      t(
        'Transpose the whole idea up a tone. Keep the numbers and use D major. D E | F♯ E moves every pitch up two semitones. F natural would shrink the second step. In the lab, 8 means the tonic one octave above 1.',
        'Транспонируйте весь мотив на тон вверх. Сохраните числа и возьмите [[ре]] мажор. В линии [[ре]] [[ми]] | [[фа-диез]] [[ми]] каждый звук поднялся на два полутона. С нотой [[фа]] без диеза второй шаг сузился бы. В лаборатории 8 означает тонику на октаву выше первой ступени.',
        'Transponiere das ganze Motiv einen Ganzton nach oben. Behalte die Zahlen und nimm D-Dur. Bei D E | Fis E steigt jeder Ton um zwei Halbtöne. Mit F würde der zweite Schritt kleiner. Im Labor steht 8 für den Grundton eine Oktave über Stufe 1.',
      ),
      t(
        'To remember the opening, group 1–2–3 into a short scale run and add “back to 2”. Hide the line and tap four beats while naming the degrees. Check the first difference. Try again with three or four bars, naming the familiar group that helped you.',
        'Чтобы запомнить начало, объедините 1–2–3 в ход по гамме и добавьте «назад на вторую». Скройте запись и назовите ступени, отмечая четыре доли рукой. Найдите первое расхождение. Повторите с тремя или четырьмя тактами и назовите знакомую группу звуков, которая помогла вам.',
        'Fasse zum Einprägen 1–2–3 als Tonleiterlauf zusammen und ergänze „zurück zur zweiten Stufe“. Blende die Zeile aus, klopfe vier Schläge und nenne die Stufen. Suche die erste Abweichung. Probiere drei oder vier Takte und benenne die vertraute Gruppe, die dir geholfen hat.',
      ),
    ],
    guide: {
      question: t(
        'How can one different note change the ending and leave the opening recognizable?',
        'Как изменить окончание одной нотой и сохранить узнаваемое начало?',
        'Wie kann ein einziger Ton den Schluss ändern und den Anfang erkennbar lassen?',
      ),
      example: [
        t(
          'Mark the peak of 1 2 | 3 2. Degree 3 starts bar 2.',
          'Отметьте вершину в 1 2 | 3 2. Третья ступень открывает второй такт.',
          'Markiere den Gipfel in 1 2 | 3 2. Stufe 3 beginnt den zweiten Takt.',
        ),
        t(
          'Copy the first three beats, then replace the last 2 with 1. In C major the final pair changes from E–D to E–C.',
          'Скопируйте первые три доли, затем замените последнюю двойку единицей. В [[до]] мажоре вместо [[ми]] – [[ре]] получится [[ми]] – [[до]].',
          'Übernimm die ersten drei Schläge und ersetze die letzte 2 durch 1. In C-Dur wird aus E–D nun E–C.',
        ),
        t(
          'Join the two lines. Bar 4 now reaches the tonic. Decide where you would take a breath and what led you there.',
          'Соедините обе строки. Теперь в четвёртом такте мелодия приходит к тонике. Где вы сделали бы вдох? Чем подсказано это место?',
          'Verbinde beide Zeilen. Takt 4 erreicht nun den Grundton. Wo würdest du Atem holen und was führt dich dorthin?',
        ),
        t(
          'Imagine the final C over C–E–G, then over A–C–E. Both include C. Naming a cadence requires more evidence than that one note.',
          'Представьте последнее [[до]] в трезвучии [[до]] – [[ми]] – [[соль]], затем в [[ля]] – [[до]] – [[ми]]. Оба содержат [[до]]. Для определения каденции одного этого звука мало.',
          'Stelle dir das letzte C zuerst über C–E–G vor, dann über A–C–E. Beide enthalten C. Zur Bestimmung einer Kadenz reicht dieser Ton allein nicht aus.',
        ),
      ],
      listen: t(
        'Compare the last beat of bar 4 in examples 2 and 3. The melody falls to 2 in one version and to 1 in the other. Compare the first and fourth examples for the same shape in different keys.',
        'Сравните восьмой по счёту звук во втором и третьем примерах. В одном варианте спуск ведёт на вторую ступень, в другом на первую. В первом и четвёртом примерах сравните один рисунок в разных тональностях.',
        'Vergleiche den achten Ton in Beispiel 2 und 3. Der Abstieg führt einmal zur zweiten und einmal zur ersten Stufe. Vergleiche in Beispiel 1 und 4 dieselbe Gestalt in verschiedenen Tonarten.',
      ),
      mistake: t(
        'Up, up, down fits both versions. Check how far the last note moves before calling it an exact repeat.',
        '«Вверх, вверх, вниз» подходит к обоим вариантам. Перед выводом о точном повторе проверьте величину последнего хода.',
        '„Aufwärts, aufwärts, abwärts“ passt auf beide Fassungen. Prüfe vor der Entscheidung für eine genaue Wiederholung die Größe des letzten Intervalls.',
      ),
      takeaways: [
        t(
          'Name what returns and point to the first change.',
          'Назовите, что вернулось, и покажите первое изменение.',
          'Benenne das Wiederkehrende und zeige die erste Änderung.',
        ),
        t(
          'For a transposition, move every pitch by the same interval.',
          'При транспонировании переносите каждый звук на один и тот же интервал.',
          'Versetze beim Transponieren jeden Ton um dasselbe Intervall.',
        ),
        t(
          'Use the context to judge closure. Try a second ending for the same beginning.',
          'Оцените завершённость в контексте. Попробуйте ещё одно окончание для того же начала.',
          'Beurteile die Schlusswirkung im Zusammenhang. Probiere zum selben Anfang einen zweiten Schluss.',
        ),
      ],
    },
    sourceId: 'source-121',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 261.6255653005986, wave: 'triangle' },
    instructions: t(
      'Write a two-bar motive and answer it. Transpose both lines. Then recall a new melody by reading or listening.',
      'Запишите двухтактовый мотив и ответ на него. Транспонируйте обе строки. Затем восстановите новую мелодию по памяти после чтения или прослушивания.',
      'Schreibe ein zweitaktiges Motiv und eine Antwort. Transponiere beide Zeilen. Gib dann eine neu gelesene oder gehörte Melodie aus dem Gedächtnis wieder.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId: 'motives',
      kind: 'study',
      id: 'study-motives',
      label: t(
        'Recognize a motive and its changes',
        'Узнайте мотив и его изменения',
        'Erkenne das Motiv und seine Veränderungen',
      ),
      sourceIds: [
        'source-121',
        'source-122',
        'source-123',
        'source-124',
        'source-125',
        'source-126',
        'source-127',
        'source-090',
        'source-114',
      ],
    },
  ],
  concepts,
};

export default content;
