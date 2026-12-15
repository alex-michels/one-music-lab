import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'musical-context',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'listening-context';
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
    relatedTopics: ['sound', 'ear-copy'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    254,
    'context-ethnomusicology',
    t('Ethnomusicology', 'Этномузыкология', 'Musikethnologie'),
    t('Music in culture', 'Музыка в культуре', 'Ethnomusikologie'),
    t(
      'The study of how people make, learn and understand music in cultural settings. In his textbook chapter Bruno Nettl also describes studying music in one’s own neighbourhood. A local rehearsal can be a research setting.',
      'Изучение того, как люди создают, осваивают и понимают музыку в культурном контексте. В своей учебной главе Бруно Неттл упоминает и исследования в собственном районе. Так, можно изучать местную репетицию.',
      'Erforschung der Frage, wie Menschen Musik in kulturellen Zusammenhängen machen, lernen und verstehen. Bruno Nettl beschreibt in seinem Lehrbuchkapitel auch Forschung im eigenen Viertel. Eine Probe vor Ort kann zum Forschungsfeld werden.',
    ),
    'source-185',
    'source-193',
  ),
  term(
    255,
    'context-fieldwork',
    t(
      'Fieldwork in music',
      'Полевая работа в музыке',
      'Musikethnologische Feldforschung',
    ),
    t('Field research', 'Полевое исследование', 'Feldarbeit'),
    t(
      'Learning with people in the settings where they make music. An invited observer might join an exercise, describe what happened and ask how participants understood it. This is participant observation.',
      'Исследование в среде, где люди занимаются музыкой. По приглашению можно присоединиться к упражнению, описать ход занятия и спросить, как его поняли другие. Так работает включённое наблюдение.',
      'Forschung dort, wo Menschen Musik machen. Wer eingeladen ist, kann bei einer Übung mitmachen, den Ablauf beschreiben und andere nach ihrer Sicht fragen. Das ist teilnehmende Beobachtung.',
    ),
    'source-185',
    'source-186',
  ),
  term(
    256,
    'context-consent',
    t(
      'Informed consent in fieldwork',
      'Осознанное согласие в полевой работе',
      'Informierte Einwilligung in der Feldforschung',
    ),
    t(
      'Participant consent',
      'Согласие участника',
      'Zustimmung der Beteiligten',
    ),
    t(
      'An ethical agreement reached after discussing what will happen and how material may be used. The Society for Ethnomusicology’s 2018 guidance treats consent as ongoing. Ask again when plans change and respect a request for anonymity.',
      'Этическая договорённость после обсуждения того, что будет происходить и как используют материал. В рекомендациях Общества этномузыкологии 2018 года согласие обсуждают на протяжении всей работы. При изменении плана вернитесь к обсуждению и уважайте просьбу об анонимности.',
      'Eine ethische Vereinbarung nach Klärung des Vorgehens und der Verwendung des Materials. Die Empfehlungen der Society for Ethnomusicology von 2018 sehen Einwilligung als fortlaufenden Prozess. Besprich neue Pläne erneut und respektiere den Wunsch nach Anonymität.',
    ),
    'source-186',
  ),
  term(
    257,
    'context-transcription',
    t(
      'Transcribing a performance',
      'Транскрипция исполнения',
      'Transkription einer Aufführung',
    ),
    t(
      'Musical transcription',
      'Нотная транскрипция',
      'Musikalische Transkription',
    ),
    t(
      'Representing selected details of heard music in signs. In a 2016 study three analysts transcribed the same Sonny Rollins solo. Their choices reflect different questions about the performance.',
      'Передача знаками выбранных деталей услышанной музыки. В исследовании 2016 года три аналитика записали одно и то же соло Сонни Роллинза. Различия в их записях отражают разные вопросы к исполнению.',
      'Ausgewählte Einzelheiten gehörter Musik in Zeichen festhalten. In einer Studie von 2016 transkribierten drei Forschende dasselbe Solo von Sonny Rollins. Ihre Entscheidungen spiegeln unterschiedliche Fragen an die Aufführung.',
    ),
    'source-187',
  ),
  term(
    258,
    'context-description',
    t('Descriptive notation', 'Описательная нотация', 'Deskriptive Notation'),
    t(
      'Performance description',
      'Описание исполнения',
      'Beschreibung einer Aufführung',
    ),
    t(
      'A record of details from a particular performance. An instruction for a future player is prescriptive. Charles Seeger distinguished these aims in 1958. One transcription can serve both.',
      'Запись особенностей конкретного исполнения. Предписание для будущего исполнителя называют предписывающей нотацией. Чарльз Сигер различал эти задачи в 1958 году. Одна транскрипция может выполнять обе.',
      'Eine Aufzeichnung von Merkmalen einer bestimmten Aufführung. Eine Anweisung für künftiges Spiel heißt präskriptiv. Charles Seeger unterschied diese Ziele 1958. Eine Transkription kann beiden dienen.',
    ),
    'source-187',
  ),
  term(
    259,
    'context-oral',
    t(
      'Oral and aural transmission',
      'Устная передача и освоение на слух',
      'Mündliche Überlieferung und Lernen nach Gehör',
    ),
    t(
      'Learning through listening',
      'Обучение через слушание',
      'Lernen durch Zuhören',
    ),
    t(
      'Passing music on by playing, singing, speaking and listening. A player can listen, imitate and check a written part in the same lesson. An interview can document which steps a particular musician took.',
      'Передача музыки через показ, пение, речь и слушание. За одно занятие музыкант может послушать, повторить и свериться с записанной партией. Интервью помогает выяснить путь конкретного человека.',
      'Musik durch Vorspielen, Singen, Sprechen und Zuhören weitergeben. Man kann in einer Stunde zuhören, nachspielen und eine aufgeschriebene Stimme prüfen. Ein Interview kann den Weg einer einzelnen Person dokumentieren.',
    ),
    'source-190',
    'source-188',
    'source-189',
  ),
  term(
    260,
    'context-written',
    t(
      'Written transmission',
      'Письменная передача музыки',
      'Schriftliche Überlieferung',
    ),
    t(
      'Learning with notation',
      'Обучение с опорой на запись',
      'Lernen mit Notation',
    ),
    t(
      'Using written signs to share musical information. Chord labels and braille scores can support different tasks. A reader still needs to know the conventions and what the writer intended to convey.',
      'Передача музыкальных сведений с помощью знаков. Обозначения аккордов и нотная запись по Брайлю могут решать разные задачи. Читателю нужно понимать условные знаки и цель записи.',
      'Musikalisches Wissen mit Schriftzeichen weitergeben. Akkordbezeichnungen und Braillenoten können unterschiedlichen Zwecken dienen. Zum Lesen braucht man die Konventionen und den Zweck der Aufzeichnung.',
    ),
    'source-188',
    'source-189',
    'source-187',
  ),
  term(
    261,
    'context-eurocentrism',
    t(
      'Eurocentrism in music theory',
      'Европоцентризм в теории музыки',
      'Eurozentrismus in der Musiktheorie',
    ),
    t(
      'European models treated as universal',
      'Универсализация европейских моделей',
      'Europäische Modelle als allgemeiner Maßstab',
    ),
    t(
      'A bias that treats particular European traditions and categories as the default measure of all music. One example is dismissing knowledge shared orally because it lacks a European staff score. Ask which distinctions the musicians use.',
      'Предвзятый подход, при котором категории отдельных европейских традиций служат меркой для всей музыки. Пример — обесценивание устно переданных знаний из-за отсутствия записи на европейском нотоносце. Узнайте, какие различия проводят сами музыканты.',
      'Eine Sichtweise, die bestimmte europäische Traditionen und Begriffe zum Maßstab für jede Musik macht. Ein Beispiel ist das Abwerten mündlichen Wissens, weil eine europäische Notenschrift fehlt. Frage, was die Beteiligten selbst unterscheiden.',
    ),
    'source-190',
    'source-193',
  ),
  term(
    262,
    'context-braille',
    t(
      'Braille music notation',
      'Нотная запись по Брайлю',
      'Braillenotenschrift',
    ),
    t('Music braille', 'Нотная система Брайля', 'Musikbraille'),
    t(
      'A tactile system with signs for notes and octaves. In one common piano layout the right and left hands have separate, aligned lines. The ordinary text in this lesson describes events and does not encode a braille score.',
      'Тактильная система со знаками нот и октав. В одном из распространённых форматов для фортепиано строки правой и левой рук выровнены одна над другой. Здесь обычный текст описывает события, нотного кода Брайля в уроке нет.',
      'Ein tastbares System mit Zeichen für Noten und Oktaven. In einem verbreiteten Klavierformat stehen rechte und linke Hand in eigenen, aufeinander abgestimmten Zeilen. Der Text der Lektion beschreibt Ereignisse und enthält keine Braillenoten.',
    ),
    'source-191',
    'source-189',
  ),
  term(
    263,
    'context-access',
    t(
      'Access to music learning',
      'Доступность музыкального образования',
      'Zugang zum Musiklernen',
    ),
    t(
      'Accessible music instruction',
      'Доступное обучение музыке',
      'Barrierearmer Musikunterricht',
    ),
    t(
      'Matching the learning materials to the task and the learner. For a timing comparison, the same onset data can be heard as tones or read as times. Ask what format is useful and check that it is available.',
      'Подбор учебного материала под задачу и потребности ученика. Чтобы сравнить моменты вступления, можно услышать их или прочитать временные отметки. Уточните удобный формат и проверьте, доступен ли он.',
      'Lernmaterial auf die Aufgabe und die lernende Person abstimmen. Für den Vergleich von Einsätzen kann man die Töne hören oder die Zeitangaben lesen. Frage nach dem geeigneten Format und prüfe seine Verfügbarkeit.',
    ),
    'source-192',
    'source-189',
  ),
  term(
    264,
    'context-testimony',
    t(
      'A musician’s account',
      'Свидетельство музыканта',
      'Bericht einer musizierenden Person',
    ),
    t('First-person testimony', 'Рассказ от первого лица', 'Erfahrungsbericht'),
    t(
      'A person’s description of their experience. Record who spoke, when, and in response to what question. A report that one musician used a score supports a claim about that person, with wider use still open to investigation.',
      'Рассказ человека о своём опыте. Отметьте, кто говорил, когда и на какой вопрос отвечал. Сообщение об использовании нот одним музыкантом относится к его опыту. Распространённость приёма требует отдельного исследования.',
      'Eine Person schildert ihre Erfahrung. Halte fest, wer wann auf welche Frage antwortete. Die Aussage über das eigene Notenlesen belegt diesen Einzelfall. Wie verbreitet die Praxis ist, bleibt zu untersuchen.',
    ),
    'source-185',
    'source-188',
    'source-189',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'F14',
    prerequisites: ['sound', 'tempo', 'chords'],
    roadmapIds: ['073', '074', '075', '076', '077', '078'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-listening-context'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sound', 'ear-copy'],
    title: t(
      'What can a transcription tell us?',
      'Что можно узнать по записи?',
      'Was verrät eine Transkription?',
    ),
    category: t('Music in context', 'Музыка в контексте', 'Musik im Kontext'),
    summary: t(
      'Compare four sounds, three ways of writing them and two musicians’ accounts. Decide which question each can answer.',
      'Сравните четыре звука, три способа их записи и рассказы двух музыкантов. Решите, на какой вопрос отвечает каждый источник.',
      'Vergleiche vier Töne, drei Schreibweisen und die Berichte zweier Musiker. Entscheide, welche Frage die jeweilige Quelle beantwortet.',
    ),
    formula: t(
      'Up · down · same',
      'Вверх · вниз · на месте',
      'Aufwärts · abwärts · gleich',
    ),
    paragraphs: [
      t(
        'Two people learn the same phrase. One listens, another reads, then they swap roles. What would you need to find out how they actually learned? Ethnomusicology studies music in people’s lives, including your own neighbourhood. Researchers observe, take part when invited, ask questions and analyse sounds in context.',
        'Два человека разучивают одну фразу. Один слушает, другой читает ноты, затем они меняются ролями. Что нужно узнать, чтобы понять, как они учились? Этномузыкология изучает музыку в жизни людей, в том числе рядом с вами. Исследователи наблюдают, по приглашению участвуют, задают вопросы и анализируют звуки в контексте.',
        'Zwei Menschen lernen dieselbe Phrase. Einer hört zu, der andere liest Noten, dann tauschen sie die Rollen. Was müsstest du wissen, um ihr Lernen zu verstehen? Musikethnologie erforscht Musik im Leben der Menschen, auch in deiner Nachbarschaft. Forschende beobachten, machen auf Einladung mit, fragen nach und analysieren Klänge im Zusammenhang.',
      ),
      t(
        'Start with an observation. In our electronic example A, C E D D, the second pitch is higher than the first. A transcription writes down selected features. “Up, down, same” records three moves between four sounds. Replace E with F. The directions survive, the interval changes.',
        'Начните с наблюдения. В нашем электронном примере A, [[до]] [[ми]] [[ре]] [[ре]], второй звук выше первого. Транскрипция передаёт знаками выбранные особенности. «Вверх, вниз, на месте» фиксирует три перехода между четырьмя звуками. Замените [[ми]] на [[фа]]. Направления сохранились, интервал изменился.',
        'Beginne mit einer Beobachtung. In unserem elektronischen Beispiel A, C E D D, liegt der zweite Ton höher als der erste. Eine Transkription hält ausgewählte Merkmale fest. „Aufwärts, abwärts, gleich“ beschreibt drei Übergänge zwischen vier Tönen. Ersetze E durch F. Die Richtungen bleiben, das Intervall ändert sich.',
      ),
      t(
        'For rhythm use 1 for an eighth note and 2 for a quarter. Add the durations to the pitches. This helps someone play the notes, yet it leaves the tone colour open. A record of what happened can also guide a future player. In a real jazz solo even timing and pitch inflections can be hard to capture.',
        'Для ритма обозначьте восьмую числом 1, четверть числом 2. Припишите длительности к нотам. Так легче сыграть их, но тембр пока не указан. Описание того, что прозвучало, может стать и инструкцией для другого исполнителя. В живом джазовом соло бывает сложно передать даже тонкие изменения времени и высоты.',
        'Schreibe 1 für eine Achtel und 2 für eine Viertel. Ergänze die Tonnamen um die Dauern. Das hilft beim Nachspielen, die Klangfarbe bleibt offen. Eine Beschreibung des Gehörten kann zugleich als Spielanweisung dienen. Bei einem Jazzsolo sind bereits feine Abweichungen in Zeit und Tonhöhe schwer festzuhalten.',
      ),
      t(
        'To learn how musicians use notation, turn to their accounts. In a 2014 interview for the US National Endowment for the Arts, Tejano guitarist Manuel Donley recalled playing by ear and later learning to read chords. In 2020 jazz musician Matthew Whitaker told the same agency that he learns by ear and checks challenging music in braille. He described limited availability in some styles.',
        'Чтобы узнать, как музыканты пользуются записью, обратитесь к их рассказам. В интервью Национальному фонду искусств США в 2014 году гитарист Мануэль Донли, представитель музыки техано, вспоминал игру на слух и последующее освоение записи аккордов. В 2020 году джазовый музыкант Мэттью Уитакер рассказал тому же фонду, что учит музыку на слух, а сложные места сверяет с нотами по Брайлю. Для некоторых стилей таких нот ему не хватало.',
        'Wie nutzen Musiker Schrift? In einem Interview des US-amerikanischen National Endowment for the Arts von 2014 erzählte der Tejano-Gitarrist Manuel Donley vom Spielen nach Gehör und vom späteren Lesen von Akkorden. Der Jazzmusiker Matthew Whitaker berichtete dort 2020, er lerne nach Gehör und prüfe schwierige Musik mit Braillenoten. In manchen Stilen seien diese kaum verfügbar gewesen.',
      ),
      t(
        'These interviews show two ways that listening and writing can work together. Neither musician played our synthetic examples. To learn about another group, ask how its members teach a phrase and what they consider important. Agree on permission to record, use names and share material. Revisit the agreement if your plans change.',
        'Два интервью показывают, как могут сочетаться слушание и письменная передача. Звуки наших примеров созданы в программе, музыканты из интервью их не исполняли. Чтобы узнать о другой группе, спросите, как её участники передают фразу и что считают важным. Обсудите согласие на запись, указание имён и передачу материала. Вернитесь к договорённости, если планы изменятся.',
        'Die Interviews zeigen zwei Verbindungen von Hören und Schrift. Die Musiker haben unsere synthetischen Beispiele nicht gespielt. Frage bei einer anderen Gruppe, wie ihre Mitglieder eine Phrase vermitteln und was ihnen wichtig ist. Kläre die Zustimmung zu Aufnahmen, Namensnennung und Weitergabe. Besprich Änderungen erneut.',
      ),
      t(
        'Treating a European staff score as the measure of all musical knowledge is one form of Eurocentrism. If a slide is missing from your score, describe its path and ask about its role before judging the performance. For access, identify the task first. Timing can be compared using labelled starts without sound. A written description cannot recreate the experience of hearing a tone colour.',
        'Когда европейскую нотную запись принимают за меру любых музыкальных знаний, проявляется европоцентризм. Если ваша запись пропускает скольжение высоты, опишите его и спросите о его роли, прежде чем оценивать исполнение. Для доступного обучения сначала уточните задачу. Время вступлений можно сравнить без звука по отметкам. Словесное описание не воссоздаёт слухового ощущения тембра.',
        'Europäische Notenschrift zum Maßstab für jedes musikalische Wissen zu machen, ist eine Form von Eurozentrismus. Fehlt in deiner Notation ein Gleiten der Tonhöhe, beschreibe den Verlauf und frage nach seiner Rolle, bevor du das Spiel beurteilst. Kläre für einen barrierearmen Zugang zuerst die Aufgabe. Einsätze lassen sich ohne Ton an Zeitmarken vergleichen. Eine Beschreibung ersetzt das Hörerlebnis einer Klangfarbe nicht.',
      ),
    ],
    guide: {
      question: t(
        'Could two different performances leave the same written trace?',
        'Могут ли разные исполнения выглядеть в записи одинаково?',
        'Können verschiedene Ausführungen in der Schrift gleich aussehen?',
      ),
      example: [
        t(
          'Read A in the first octave above middle C, starting on middle C itself. The notes are C E D D. Durations in eighths are 1 2 1 2.',
          'Прочитайте вариант A. Ноты первой октавы — [[до]] [[ми]] [[ре]] [[ре]]. Длительности в восьмых — 1 2 1 2.',
          'Lies A in der eingestrichenen Oktave. Die Töne sind C E D D. Die Dauern in Achteln sind 1 2 1 2.',
        ),
        t(
          'In B keep the notes and use 2 1 1 2. The second sound begins later. A contour sketch misses this.',
          'В варианте B оставьте ноты и возьмите 2 1 1 2. Второй звук начинается позже. Контур этого не показывает.',
          'Behalte in B die Töne und nimm 2 1 1 2. Der zweite Ton beginnt später. Die Kontur zeigt das nicht.',
        ),
        t(
          'In C use C F D D with the original rhythm. The first rise is wider. The rhythm row misses this.',
          'В варианте C возьмите [[до]] [[фа]] [[ре]] [[ре]] с исходным ритмом. Первый подъём стал шире. Ритмическая строка этого не показывает.',
          'Nimm in C die Töne C F D D mit dem ursprünglichen Rhythmus. Der erste Anstieg ist größer. Die Rhythmuszeile zeigt das nicht.',
        ),
        t(
          'In D keep the notes and timing of A. Switch the triangle wave to a sine wave. Pitch names and durations alone allow both versions.',
          'В варианте D сохраните ноты и ритм A. Смените треугольную волну на синусоиду. Обе версии подходят к записи высот и длительностей.',
          'Übernimm in D Töne und Rhythmus von A. Wechsle von der Dreieckwelle zur Sinuswelle. Tonnamen und Dauern passen zu beiden Fassungen.',
        ),
      ],
      listen: t(
        'Compare A with B, C and D in turn. Follow one feature at a time. Without sound, read the event log in the lab.',
        'Сопоставьте A по очереди с B, C и D. Следите за одним признаком за раз. Без звука прочитайте список событий в лаборатории.',
        'Vergleiche A nacheinander mit B, C und D. Verfolge jeweils ein Merkmal. Lies ohne Ton die Ereignisliste im Labor.',
      ),
      mistake: t(
        'Identical notation can hide an audible change. The sound alone also leaves open how the music was taught.',
        'Одинаковая запись может скрывать слышимое изменение. Само звучание также не говорит, как учили эту музыку.',
        'Gleiche Zeichen können eine hörbare Änderung verdecken. Aus dem Klang allein geht auch nicht hervor, wie die Musik vermittelt wurde.',
      ),
      takeaways: [
        t(
          'State what your transcription keeps and name one missing detail.',
          'Назовите, что сохранила ваша запись и какую деталь она упустила.',
          'Benenne, was die Transkription festhält und was fehlt.',
        ),
        t(
          'Attribute each account. Keep conclusions within the evidence.',
          'Укажите, кому принадлежит рассказ. Ограничьте вывод тем, что он подтверждает.',
          'Ordne jeden Bericht seiner Quelle zu. Beschränke die Aussage auf das Belegte.',
        ),
        t(
          'Ask a new group about its own terms and ways of learning.',
          'Спросите другую группу о её терминах и способах обучения.',
          'Frage eine andere Gruppe nach ihren eigenen Begriffen und Lernwegen.',
        ),
      ],
    },
    sourceId: 'source-185',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 261.6255653005986, wave: 'triangle' },
    instructions: t(
      'Compare a pair under three kinds of notation. Check the event log and match a claim to an interview.',
      'Сравните пару примеров в трёх видах записи. Проверьте список событий и подберите утверждение к интервью.',
      'Vergleiche ein Paar in drei Schreibweisen. Prüfe die Ereignisliste und ordne eine Aussage einem Interview zu.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId: 'listening-context',
      kind: 'study',
      id: 'study-listening-context',
      label: t(
        'Check what the evidence supports',
        'Проверьте, что подтверждают источники',
        'Prüfe, was die Quellen belegen',
      ),
      sourceIds: [
        'source-185',
        'source-186',
        'source-187',
        'source-188',
        'source-189',
        'source-190',
        'source-191',
        'source-192',
        'source-193',
      ],
    },
  ],
  concepts,
};
export default content;
