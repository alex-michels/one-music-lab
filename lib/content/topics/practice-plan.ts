import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'practice-method',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'practice-plan';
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
    reference: true,
    sourceId,
    relatedTopics: ['sound', 'scales', 'cadences'],
  };
}
const concepts = [
  term(
    230,
    'Purposeful practice',
    t('Purposeful practice', 'Осмысленная практика', 'Zielgerichtetes Üben'),
    t('Focused practice', 'Целенаправленное занятие', 'Bewusstes Üben'),
    t(
      'Work on one observable change and use feedback to choose the next attempt. The model borrows goal setting and monitoring from research on deliberate practice since the 1990s. A short exercise cannot establish expertise.',
      'Работа над наблюдаемым изменением с выбором следующей попытки по обратной связи. Идеи цели и контроля заимствованы из исследований целенаправленной практики с 1990-х годов. Короткая проба не измеряет мастерство.',
      'Arbeit an einer beobachtbaren Veränderung. Die Rückmeldung bestimmt den nächsten Versuch. Zielsetzung und Kontrolle stammen hier aus der Forschung zu deliberate practice seit den 1990er Jahren. Eine kurze Aufgabe misst keine Expertise.',
    ),
    'source-160',
  ),
  term(
    231,
    'Practice segment',
    t('Practice segment', 'Учебный фрагмент', 'Übeabschnitt'),
    t('Chunking', 'Деление на фрагменты', 'Abschnittsweises Üben'),
    t(
      'A short musical unit isolated for work and then rejoined to its surroundings. Include the transition that caused trouble, even if it crosses a bar line.',
      'Короткий отрывок для отдельной работы и последующего соединения с соседними звуками. Включите в него трудный переход, даже если он пересекает тактовую черту.',
      'Ein kurzer Abschnitt, den du einzeln erarbeitest und wieder in den Zusammenhang einfügst. Nimm den schwierigen Übergang mit, auch über einen Taktstrich hinweg.',
    ),
    'source-161',
  ),
  term(
    232,
    'Focus of practice',
    t('Focus of practice', 'Фокус внимания на занятии', 'Übeschwerpunkt'),
    t('Practice target', 'Предмет наблюдения', 'Beobachtungsschwerpunkt'),
    t(
      'The feature you choose to monitor on this pass, such as the direction between two notes. Narrow the task if you lose track of that feature. There is no fixed time limit here.',
      'Признак, за которым вы следите в этой попытке, например направление хода между двумя звуками. Если теряете его из виду, упростите задачу. Фиксированного лимита времени здесь нет.',
      'Das Merkmal, das du in diesem Durchgang beobachtest, etwa die Richtung zwischen zwei Tönen. Verlierst du es aus dem Blick, vereinfache die Aufgabe. Hier gilt keine feste Zeitgrenze.',
    ),
    'source-162',
  ),
  term(
    233,
    'Blocked practice',
    t('Blocked practice', 'Блоковая практика', 'Geblocktes Üben'),
    t('Practice in blocks', 'Занятия блоками', 'Blocküben'),
    t(
      'Finish the planned repetitions of A before moving to B. A A B B gives each pattern two attempts. A block can contain feedback and adjustments.',
      'Завершите намеченные повторы A, затем переходите к B. В порядке A A B B на каждый рисунок приходится по две попытки. Внутри блока можно сверяться и вносить поправки.',
      'Schließe die geplanten Wiederholungen von A vor B ab. Bei A A B B kommt jedes Muster zweimal vor. Auch im Block kannst du prüfen und nachbessern.',
    ),
    'source-163',
  ),
  term(
    234,
    'Interleaved practice',
    t('Interleaved practice', 'Чередующаяся практика', 'Verschachteltes Üben'),
    t('Interleaving', 'Чередование заданий', 'Abwechselndes Üben'),
    t(
      'Switch between tasks and return to each, as in A B A B. In a 2016 comparison with advanced clarinetists, ratings varied across judges. A universal advantage cannot be inferred.',
      'Смена заданий с возвратом к каждому, например A B A B. В исследовании 2016 года с опытными кларнетистами оценки экспертов различались. Общего преимущества для всех из этого не следует.',
      'Wechsle die Aufgaben und kehre zu jeder zurück, etwa A B A B. In einer Studie von 2016 mit fortgeschrittenen Klarinettisten fielen die Urteile unterschiedlich aus. Ein allgemeiner Vorteil lässt sich daraus nicht ableiten.',
    ),
    'source-163',
  ),
  term(
    235,
    'Spaced practice',
    t('Spaced practice', 'Интервальное повторение', 'Verteiltes Üben'),
    t(
      'Distributed practice',
      'Распределённая практика',
      'Üben mit zeitlichem Abstand',
    ),
    t(
      'Revisit material in separate sessions. A study of song recall compared two days and a week between sessions. Neither interval is a prescribed schedule for these short melodies.',
      'Возвращение к материалу на отдельных занятиях. В исследовании запоминания песни сравнивали интервалы в два дня и неделю. Это не готовое расписание для наших коротких мелодий.',
      'Greife Stoff in getrennten Einheiten wieder auf. Eine Studie zum Behalten eines Liedes verglich zwei Tage und eine Woche Abstand. Daraus ergibt sich kein Zeitplan für unsere kurzen Melodien.',
    ),
    'source-164',
  ),
  term(
    236,
    'Self-regulated learning',
    t(
      'Self-regulated learning',
      'Саморегуляция в обучении',
      'Selbstreguliertes Lernen',
    ),
    t('Self-regulation', 'Саморегуляция', 'Selbstregulation'),
    t(
      'Plan a goal and strategy, monitor your actions and review the result before planning again. This cycle has been used to study instrumental practice.',
      'Выберите цель и способ работы, наблюдайте за своими действиями и оцените результат перед новым планированием. Этот цикл применяют при исследовании занятий на инструменте.',
      'Plane Ziel und Vorgehen, beobachte dein Handeln und werte das Ergebnis vor der nächsten Planung aus. Dieser Zyklus wird in der Forschung zum instrumentalen Üben eingesetzt.',
    ),
    'source-165',
  ),
  term(
    237,
    'Metacognition',
    t('Metacognition', 'Метапознание', 'Metakognition'),
    t(
      'Monitoring learning',
      'Метакогнитивный контроль',
      'Überwachung des eigenen Lernens',
    ),
    t(
      'Thinking about and directing your own learning. Predict which transition you might forget, check the prediction against your answer and revise your method.',
      'Осознание и контроль собственного способа учиться. Предскажите, какой переход можете забыть, сверьте прогноз с ответом и пересмотрите свой подход.',
      'Das eigene Lernen beobachten und steuern. Sage voraus, welchen Übergang du vergessen könntest, vergleiche die Vermutung mit deiner Antwort und passe dein Vorgehen an.',
    ),
    'source-166',
  ),
  term(
    238,
    'Practice diary',
    t('Practice diary', 'Дневник занятий', 'Übetagebuch'),
    t('Practice log', 'Дневник практики', 'Übeprotokoll'),
    t(
      'A record linking a goal, an attempt, an observation and a next step. A 2024 study used reports by four cellists. Our diary is an informal adaptation for self-study.',
      'Запись, связывающая цель, попытку, наблюдение и следующий шаг. В исследовании 2024 года использовали отчёты четырёх виолончелистов. Наш дневник — учебный вариант для самостоятельной работы.',
      'Ein Eintrag verbindet Ziel, Versuch, Beobachtung und nächsten Schritt. Eine Studie von 2024 nutzte Berichte von vier Cellisten. Unser Tagebuch ist eine freie Umsetzung zum Selbstlernen.',
    ),
    'source-165',
  ),
  term(
    239,
    'Habit cue',
    t(
      'Habit cue',
      'Сигнал к привычному действию',
      'Auslösereiz einer Gewohnheit',
    ),
    t('Context cue', 'Контекстная подсказка', 'Kontextreiz'),
    t(
      'A recurring situation linked to the start of an action. Try opening the exercise after breakfast. This idea comes from everyday health behaviour. It predicts no deadline for a musical habit.',
      'Повторяющаяся ситуация, с которой связано начало действия. Попробуйте открывать упражнение после завтрака. Идея взята из исследований повседневных оздоровительных привычек. Срока формирования музыкальной привычки она не задаёт.',
      'Eine wiederkehrende Situation, die mit dem Beginn einer Handlung verbunden ist. Öffne etwa nach dem Frühstück die Übung. Die Idee stammt aus der Forschung zu Gesundheitsverhalten. Eine Frist für musikalische Gewohnheiten folgt daraus nicht.',
    ),
    'source-167',
  ),
  term(
    240,
    'Transfer of learning',
    t('Transfer of learning', 'Перенос навыка', 'Lerntransfer'),
    t('Near transfer', 'Ближний перенос', 'Naher Transfer'),
    t(
      'Applying a skill in a changed context. Tracing the direction of a different melody is a near transfer task. Recalling the same melody after a break checks retention.',
      'Применение навыка в изменившихся условиях. Определить направление в другой мелодии — задание на ближний перенос. Воспроизведение прежней мелодии после перерыва проверяет сохранение в памяти.',
      'Eine Fertigkeit in verändertem Zusammenhang anwenden. Die Richtung in einer anderen Melodie zu erkennen ist eine Aufgabe zum nahen Transfer. Dieselbe Melodie nach einer Pause abzurufen prüft das Behalten.',
    ),
    'source-168',
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'F12',
    prerequisites: ['durations', 'scales', 'cadences'],
    roadmapIds: ['062', '063', '064', '065', '066', '067', '068'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-practice-plan'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sound'],
    title: t(
      'Plan, try and check again',
      'Спланируйте занятие и проверьте результат',
      'Plane, probiere aus und prüfe erneut',
    ),
    category: t(
      'Practice with feedback',
      'Практика с обратной связью',
      'Üben mit Rückmeldung',
    ),
    summary: t(
      'Make a small plan, compare two practice orders and check a skill after a break.',
      'Составьте короткий план, сравните два порядка занятий и проверьте навык после паузы.',
      'Erstelle einen kurzen Übeplan, vergleiche zwei Reihenfolgen und prüfe eine Fertigkeit nach einer Pause.',
    ),
    formula: t(
      'Goal → attempt → evidence → next step',
      'Цель → попытка → наблюдение → следующий шаг',
      'Ziel → Versuch → Beobachtung → nächster Schritt',
    ),
    paragraphs: [
      t(
        'Choose a phrase you want to remember. What would count as progress? Try tracing its contour, the sequence of rises and falls. With four notes, compare three pairs of neighbours. Higher means ↑ and lower means ↓. We check direction only. Duration, interval size and tone quality are separate goals.',
        'Выберите фразу, которую хочется запомнить. Что будет признаком успеха? Попробуйте восстановить её контур — последовательность подъёмов и спусков. У четырёх звуков три пары соседей. Следующий звук выше — ↑, ниже — ↓. Проверяем только направление. Длительность, величина интервалов и тембр — отдельные цели.',
        'Wähle eine Phrase, die du dir merken möchtest. Woran würdest du Fortschritt erkennen? Zeichne ihre Kontur aus Aufwärts- und Abwärtsbewegungen nach. Vier Töne ergeben drei benachbarte Paare. Ein höherer Folgeton ergibt ↑, ein tieferer ↓. Wir prüfen nur die Richtung. Dauer, Intervallgröße und Klangfarbe sind eigene Ziele.',
      ),
      t(
        'Give the task a clear target. After hiding each model, reproduce all three directions. Predict which pair needs care. If your attention drifts, isolate that pair or take a break. Then put it back between its neighbours and try the whole phrase. Keep the same target when you compare attempts.',
        'Задайте проверяемую цель. Скрыв каждый образец, восстановите все три направления. Предскажите, какая пара потребует внимания. Если отвлекаетесь, выделите эту пару или сделайте паузу. Затем соедините её с соседними звуками и попробуйте всю фразу. При сравнении попыток сохраните ту же цель.',
        'Setze ein prüfbares Ziel. Gib nach dem Verdecken jeder Vorlage alle drei Richtungen wieder. Vermute zuerst, welches Paar besondere Aufmerksamkeit braucht. Schweifst du ab, übe das Paar für sich oder mache eine Pause. Verbinde es wieder mit den Nachbartönen und versuche die ganze Phrase. Behalte beim Vergleich dasselbe Ziel.',
      ),
      t(
        'For a block, do A twice and then B twice. For interleaving, switch every time. Both orders give two tries per pattern. Carter and Grahn studied ten advanced clarinetists. Ratings differed across judges. Test both orders for yourself. Familiarity on the second run, fatigue or a longer pause could change the result.',
        'Для блоковой практики выполните A дважды, затем B дважды. При чередовании каждый раз меняйте рисунок. В обоих случаях у вас по две попытки на рисунок. Картер и Гран изучали десять опытных кларнетистов. Эксперты оценивали исполнения по-разному. Сравните оба порядка сами. Знакомство с материалом во втором круге, усталость или более длинная пауза могут повлиять на результат.',
        'Übe im Block zweimal A und dann zweimal B. Beim verschachtelten Üben wechselst du jedes Mal. Beide Folgen bieten je zwei Versuche pro Muster. Carter und Grahn untersuchten zehn fortgeschrittene Klarinettisten. Die Bewertungen fielen je nach Fachperson unterschiedlich aus. Vergleiche beide Folgen selbst. Vertrautheit im zweiten Durchgang, Müdigkeit oder eine längere Pause können das Ergebnis beeinflussen.',
      ),
      t(
        'Spacing is another choice. Leave time between sessions, even if both use blocks. Katz and colleagues found better recall of a sung text with music after spaced practice. They left open what happens with wordless tunes. Pick a return cue, perhaps tomorrow after breakfast. Try A from memory before looking again. Then trace a different melody to probe transfer.',
        'Отдельное решение — распределить занятия во времени, даже если оба идут блоками. В исследовании Каца и коллег распределённые занятия помогли вспомнить песню со словами. Вопрос о мелодиях без слов остался открытым. Выберите момент возврата, например завтра после завтрака. Вспомните A до повторного просмотра. Затем определите контур другой мелодии для проверки переноса.',
        'Unabhängig von der Reihenfolge kannst du die Einheiten zeitlich verteilen, auch bei zwei Blöcken. Bei Katz und Kollegen ließ sich ein Lied mit Text nach verteiltem Üben besser abrufen. Für Melodien ohne Worte blieb die Frage offen. Wähle einen Anlass zur Rückkehr, etwa morgen nach dem Frühstück. Rufe A vor dem Nachsehen ab. Bestimme dann die Kontur einer anderen Melodie als Transferaufgabe.',
      ),
      t(
        'Self-regulation connects your plan, what you notice and the change you make next. Check your prediction against the actual error. This reflection on your own learning is metacognition. Write down what drew you to the phrase and one small action for the next session. If you miss a day, start again at the next cue. A routine can be tried without setting a deadline for forming a habit.',
        'Саморегуляция связывает план, наблюдение и следующее изменение. Сверьте прогноз с реальной ошибкой. Такое размышление о собственном обучении называют метапознанием. Запишите, чем привлекла фраза и с какого небольшого действия начнёте в следующий раз. Пропустив день, вернитесь к занятию при ближайшем удобном сигнале. Пробуйте свой распорядок без обязательного срока формирования привычки.',
        'Selbstregulation verbindet deinen Plan, deine Beobachtung und die nächste Änderung. Vergleiche deine Vermutung mit dem tatsächlichen Fehler. Dieses Nachdenken über das eigene Lernen heißt Metakognition. Notiere, warum dich die Phrase interessiert und mit welcher kleinen Handlung du wieder beginnst. Fällt ein Tag aus, nutze den nächsten passenden Anlass. Probiere einen Rhythmus ohne feste Frist für die Gewohnheitsbildung aus.',
      ),
    ],
    guide: {
      question: t(
        'How can one pair of notes explain a different contour?',
        'Как одна пара звуков меняет контур?',
        'Wie verändert ein einziges Tonpaar die Kontur?',
      ),
      example: [
        t(
          'Take A, C–D–E–D. Read or listen, hide it, then draw ↑ ↑ ↓.',
          'Возьмите A, [[до]] – [[ре]] – [[ми]] – [[ре]]. Прочитайте или послушайте, скройте образец и запишите ↑ ↑ ↓.',
          'Nimm A, C–D–E–D. Lies oder höre das Muster, verdecke es und zeichne ↑ ↑ ↓.',
        ),
        t(
          'Try B, C–E–D–C. A first answer of ↑ ↑ ↓ has the right beginning and end.',
          'Попробуйте B, [[до]] – [[ми]] – [[ре]] – [[до]]. В ответе ↑ ↑ ↓ верны начало и конец.',
          'Versuche B, C–E–D–C. Bei der Antwort ↑ ↑ ↓ stimmen Anfang und Ende.',
        ),
        t(
          'Isolate notes 2 and 3. E falls to D. Rejoin the phrase as ↑ ↓ ↓.',
          'Выделите звуки 2 и 3. От [[ми]] к [[ре]] идём вниз. Соберите фразу заново — ↑ ↓ ↓.',
          'Isoliere Ton 2 und 3. E fällt zu D. Setze die Phrase als ↑ ↓ ↓ zusammen.',
        ),
        t(
          'Log the middle pair as your next focus. After the break recall A unaided. Use the same three comparisons on a fresh phrase.',
          'Отметьте в дневнике среднюю пару как цель следующей попытки. После паузы вспомните A без подсказки. В новой фразе выполните те же три сравнения.',
          'Notiere das mittlere Paar als nächsten Schwerpunkt. Rufe nach der Pause A ohne Hilfe ab. Vergleiche in einer neuen Phrase wieder die drei Paare.',
        ),
      ],
      listen: t(
        'Compare the second move in A and B. The first and last moves agree.',
        'Сравните второй ход в A и B. Первый и последний ходы совпадают.',
        'Vergleiche die zweite Bewegung in A und B. Die erste und die letzte stimmen überein.',
      ),
      mistake: t(
        'A good score just after reading says little about recall tomorrow. Check before revealing the example.',
        'Удачная попытка сразу после чтения мало говорит о том, что вспомнится завтра. Проверьте себя до показа примера.',
        'Ein guter Versuch direkt nach dem Lesen sagt wenig über den Abruf morgen. Prüfe dich vor dem Aufdecken.',
      ),
      takeaways: [
        t(
          'Name one observable change and a way to check it.',
          'Назовите одно наблюдаемое изменение и способ проверки.',
          'Nenne eine beobachtbare Veränderung und eine Prüfmöglichkeit.',
        ),
        t(
          'Keep the number of attempts equal when comparing orders.',
          'При сравнении порядка сохраните равное число попыток.',
          'Vergleiche Reihenfolgen mit gleich vielen Versuchen.',
        ),
        t(
          'Separate recall of A from transfer to a different phrase.',
          'Отделяйте воспроизведение A по памяти от переноса на другую фразу.',
          'Trenne den Abruf von A vom Transfer auf eine andere Phrase.',
        ),
      ],
    },
    sourceId: 'source-165',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'triangle' },
    instructions: t(
      'Set your goal. Try both orders in separate rounds, then return to a diary entry after a pause. Compare recall and transfer separately.',
      'Поставьте цель. Попробуйте оба порядка в отдельных сериях, затем после паузы вернитесь к записи дневника. Сопоставьте воспроизведение и перенос по отдельности.',
      'Setze dein Ziel. Probiere beide Reihenfolgen in getrennten Runden und öffne nach einer Pause deinen Eintrag. Vergleiche Abruf und Transfer getrennt.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-practice-plan',
      label: t(
        'Choose the next practice step',
        'Выберите следующий шаг занятия',
        'Wähle den nächsten Übeschritt',
      ),
      sourceIds: [
        'source-160',
        'source-161',
        'source-162',
        'source-163',
        'source-164',
        'source-165',
        'source-166',
        'source-167',
        'source-168',
      ],
    },
  ],
  concepts,
};
export default content;
