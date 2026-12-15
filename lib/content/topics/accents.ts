import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  version: 1,
  scopeId: 'western-notation',
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'accents';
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
    relatedTopics: ['beat-division', 'dots-ties', 'dynamics'],
  };
}
const concepts = [
  term(
    561,
    'concept-561',
    t('Anacrusis', 'Затакт', 'Auftakt'),
    t(
      'Pickup, pickup measure',
      'Затактовое начало, неполный начальный такт',
      'Auftaktiger Beginn, unvollständiger Anfangstakt',
    ),
    t(
      'Notes leading into the first downbeat. In a notated pickup, count from the end of an imagined preceding bar. A quarter before 3/4 starts on 3. A complementary short final bar is common, but check the actual ending.',
      'Звуки, ведущие к первой сильной доле. Записанный затакт считайте от конца предполагаемого предыдущего такта. Четверть перед полным тактом 3/4 начинается на «три». Заключительный такт часто сокращён на величину затакта. Сверяйтесь с записью окончания.',
      'Töne vor dem ersten Taktschwerpunkt. Zähle den notierten Auftakt vom Ende eines gedachten vorigen Taktes her. Eine Viertel vor dem vollen 3/4-Takt beginnt auf drei. Der letzte Takt ist oft entsprechend verkürzt. Prüfe den notierten Schluss.',
    ),
    'source-491',
    ['source-497'],
  ),
  term(
    562,
    'concept-562',
    t('General upbeat', 'Генеральный затакт', 'Generalauftakt'),
    t(
      'Large-scale upbeat, Riemann',
      'Затакт к целому построению, Риман',
      'Auftakt zu einer größeren Einheit, Riemann',
    ),
    t(
      'In Hugo Riemann’s analysis an opening can prepare a larger formal unit, even if it is as short as a motivic pickup. Ask what it introduces. In Russian writing Nazaykinsky uses the term for the lead-in to the dance tune in Glinka’s Kamarinskaya.',
      'В анализе Гуго Римана начальный оборот может иметь функцию затакта к целому построению, даже если по длине сравним с затактом мотива. Важно, что он подготавливает. Е. В. Назайкинский применяет термин к началу плясовой мелодии в «Камаринской» Глинки.',
      'Bei Hugo Riemann kann der Beginn eine größere Formeinheit vorbereiten, selbst wenn er nur so lang wie ein Motivauftakt ist. Entscheidend ist, was er einleitet. Nasajkinski verwendet den Begriff für die Einleitung der Tanzmelodie in Glinkas Kamarinskaja.',
    ),
    'source-496',
    ['source-497'],
  ),
  term(
    563,
    'concept-563',
    t('Metrical weight', 'Метрический вес', 'Metrisches Gewicht'),
    t(
      'Strong and weak beats, metrical accent',
      'Сильная и слабая доли, тяжёлая и лёгкая доли, метрический акцент',
      'Schwere und leichte Zählzeiten, metrischer Akzent',
    ),
    t(
      'The relative prominence a position has in a given meter. In ordinary 3/4 the first beat carries more weight than the second. Beat 2 can still be stronger than the preceding eighth division. A performer may emphasize a weak position.',
      'Относительная опорность позиции в данном метре. В обычном 3/4 первая доля тяжелее второй. Сама вторая доля при этом весомее предшествующего «и». Исполнитель может акцентировать и слабое время.',
      'Das relative Gewicht einer Stelle in einer Taktordnung. Im üblichen 3/4-Takt ist die erste Zählzeit schwerer als die zweite. Die Zwei ist wiederum schwerer als das vorangehende „und“. Auch eine leichte Stelle kann beim Spielen betont werden.',
    ),
    'source-498',
    ['source-491', 'source-499'],
  ),
  term(
    564,
    'concept-564',
    t('Syncopation', 'Синкопа', 'Synkope'),
    t(
      'Offbeat accent, tied syncopation',
      'Синкопирование, междутактовая синкопа',
      'Synkopierung, taktübergreifende Synkope',
    ),
    t(
      'A rhythmic emphasis at a weaker position against an established meter. Holding a sound from an offbeat over a stronger beat is one way. A rest or a dynamic accent can also contribute. A tie wholly within a beat need not produce syncopation.',
      'Ритмическое выделение более слабого времени на фоне установленного метра. Один способ — продлить начавшийся на слабом времени звук на более сильное. Синкопа бывает связана и с паузой или динамическим акцентом. Сама по себе лига внутри доли ещё не создаёт синкопы.',
      'Rhythmische Betonung einer leichteren Stelle gegen ein etabliertes Metrum. Ein Ton kann von einer leichten Stelle über eine schwerere hinweg gehalten werden. Auch Pausen oder dynamische Akzente können beitragen. Ein Haltebogen innerhalb einer Zählzeit ergibt nicht zwangsläufig eine Synkope.',
    ),
    'source-499',
    ['source-493', 'source-011'],
  ),
  term(
    565,
    'concept-565',
    t('Hemiola', 'Гемиола', 'Hemiole'),
    t(
      'Hemiolia, three against two',
      'Гемиолия, три против двух',
      'Hemiola, drei gegen zwei',
    ),
    t(
      'An interplay of groups of two and three over a common span. Here it means a temporary reinterpretation. Near a Baroque cadence, two bars of 3/4 may suggest three half-note pulses. Earlier repertories also layer different groupings in separate voices.',
      'Взаимодействие групп по два и по три на общем отрезке времени. Здесь рассматриваем временную перегруппировку. Перед барочной каденцией два такта 3/4 могут восприниматься как три половинные доли. В более ранней музыке встречается и наложение разных групп в отдельных голосах.',
      'Zusammenspiel von Zweier- und Dreiergruppen über dieselbe Zeitspanne. Hier geht es um eine vorübergehende Umgruppierung. Vor einer barocken Kadenz können zwei 3/4-Takte wie drei Halbeschläge wirken. In früherer Musik überlagern sich auch verschiedene Gruppierungen in einzelnen Stimmen.',
    ),
    'source-494',
    ['source-500'],
  ),
  term(
    566,
    'concept-566',
    t('Change of time signature', 'Смена размера', 'Taktwechsel'),
    t(
      'Changing meter, meter change',
      'Переменный размер, переменный метр',
      'Taktartwechsel, Taktartänderung',
    ),
    t(
      'A new written signature changes how the following bars are organized. In a move from 6/8 to 3/4 with unchanged eighth duration, a bar keeps its length but changes from two dotted-quarter beats to three quarter beats. Perceived grouping can differ from notation.',
      'Новый знак размера задаёт организацию следующих тактов. При переходе с 6/8 на 3/4 с неизменной восьмой длина такта сохраняется. Вместо двух четвертей с точкой долями становятся три четверти. На слух группировка может отличаться от записи.',
      'Eine neue Taktangabe ordnet die folgenden Takte. Beim Übergang von 6/8 zu 3/4 mit gleich langer Achtel bleibt die Taktdauer gleich. Auf zwei punktierte Viertelschläge folgen drei Viertelschläge pro Takt. Die gehörte Gruppierung kann von der Notation abweichen.',
    ),
    'source-495',
    ['source-491', 'source-492'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'N01',
    prerequisites: ['beat-division', 'chords'],
    roadmapIds: ['119', '120', '121', '122', '123'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-accents'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['beat-division', 'dots-ties'],
    title: t(
      'Where does the accent fall?',
      'Куда падает акцент?',
      'Wo liegt der Akzent?',
    ),
    category: t(
      'Pickup, syncopation and hemiola',
      'Затакт, синкопа и гемиола',
      'Auftakt, Synkope und Hemiole',
    ),
    summary: t(
      'Keep six eighths steady while changing the grouping. Write a syncopation inside a bar and across a barline. Use the surrounding bars to tell a hemiola from a written meter change.',
      'Сохраните шесть ровных восьмых и измените их группировку. Запишите синкопу внутри такта и через черту. Отличите гемиолу от смены размера по соседним тактам.',
      'Gruppiere sechs gleich lange Achtel neu. Schreibe eine Synkope im Takt und über den Taktstrich. Unterscheide anhand der Nachbartakte eine Hemiole von einem notierten Taktwechsel.',
    ),
    formula: t(
      '6 eighths = 3 + 3 or 2 + 2 + 2',
      '6 восьмых = 3 + 3 или 2 + 2 + 2',
      '6 Achtel = 3 + 3 oder 2 + 2 + 2',
    ),
    paragraphs: [
      t(
        'Count a bar of 2/4 aloud, “1 and 2 and”. Each number begins a quarter beat, each “and” its second eighth. Now start on the final “and” before 1. This eighth is a pickup, also called an anacrusis. A quarter pickup in 3/4 would start on 3. The last bar is often shorter by the amount of the pickup. Read what is written before completing it.',
        'Посчитайте такт 2/4 вслух «раз и два и». На каждое число начинается четвертная доля, на «и» приходится её вторая восьмая. Теперь начните с последнего «и» перед «раз». Эта восьмая — затакт. Затактовая четверть в 3/4 началась бы на «три». Последний такт часто короче на величину затакта. Проверьте запись, прежде чем дополнять его.',
        'Zähle einen 2/4-Takt laut „eins und zwei und“. Jede Zahl beginnt einen Viertelschlag, jedes „und“ dessen zweite Achtel. Beginne nun auf dem letzten „und“ vor eins. Diese Achtel ist ein Auftakt. Eine Auftaktviertel im 3/4-Takt begänne auf drei. Der letzte Takt ist oft um den Auftakt verkürzt. Prüfe die Notation, bevor du ihn ergänzt.',
      ),
      t(
        'A pickup can lead to just one motive. Imagine a short call that prepares the entry of an entire dance tune. In Riemann’s approach that larger role can justify the term general upbeat. The decisive question is what begins after the call. A short opening bar alone cannot settle it.',
        'Затакт может вести к одному мотиву. Представьте короткий призыв, который подготавливает вступление всей плясовой мелодии. В подходе Римана такая роль даёт основание говорить о генеральном затакте. Важно, что начинается после призыва. Одной неполноты первого такта для вывода мало.',
        'Ein Auftakt kann nur zu einem Motiv führen. Stell dir einen kurzen Ruf vor, der eine ganze Tanzmelodie einleitet. Diese größere Funktion kann bei Riemann die Bezeichnung Generalauftakt begründen. Entscheidend ist, was nach dem Ruf beginnt. Ein kurzer erster Takt allein reicht zur Bestimmung nicht aus.',
      ),
      t(
        'In the Western bars used here, beat 1 is the downbeat. Its strong or heavy quality means a place of expected emphasis. Beat 2 in 2/4 is lighter, yet it is stronger than the “and” before it. This is a relative hierarchy. Try whispering 1 and stressing 2. The bar still begins on 1. The sign > asks for an actual accent on a note.',
        'В рассматриваемой западной тактовой записи первая доля сильная, или тяжёлая. Здесь ожидается опора. Вторая доля в 2/4 легче, но весомее предшествующего «и». Так проявляется относительность метрических качеств. Произнесите «раз» шёпотом, а «два» выделите. Начало такта осталось на «раз». Знак > просит исполнителя подчеркнуть конкретную ноту.',
        'In der hier betrachteten westlichen Taktordnung liegt der Schwerpunkt auf eins. An dieser schweren Stelle wird eine Betonung erwartet. Im 2/4-Takt ist die Zwei leichter, aber schwerer als das „und“ davor. Dieses Gewicht ist relativ. Flüstere eins und betone zwei. Der Takt beginnt weiterhin auf eins. Das Zeichen > fordert einen hörbaren Akzent auf einem Ton.',
      ),
      t(
        'Number the four eighths in 2/4 from 1 to 4. Tie positions 2 and 3 at the same pitch. Attack on “1”, again on “and”, hold through “2” and attack on the last “and”. Three attacks fill four eighths. The weaker position carries over the stronger one. This is a syncopation. A rest on a strong position or an accent on an offbeat can also shift the emphasis.',
        'Пронумеруйте четыре восьмые в 2/4 от 1 до 4. Соедините связующей лигой позиции 2 и 3 на одной высоте. Вступите на «раз», ещё раз на «и», удержите звук на «два» и вновь вступите на последнее «и». Четыре восьмые заполнены тремя атаками. Звук со слабого времени перешёл на более сильное. Получилась синкопа. Пауза на сильном времени или акцент между долями тоже могут сместить ударение.',
        'Nummeriere die vier Achtel im 2/4-Takt von 1 bis 4. Verbinde die Positionen 2 und 3 auf gleicher Tonhöhe mit einem Haltebogen. Setze auf „eins“ ein, nochmals auf „und“, halte über „zwei“ und setze auf dem letzten „und“ wieder ein. Drei Einsätze füllen vier Achtel. Die leichtere Stelle klingt über die schwerere hinweg. Das ist eine Synkope. Auch eine Pause auf schwerer Zeit oder ein Akzent zwischen Schlägen kann die Betonung verschieben.',
      ),
      t(
        'Transfer the same idea to a pickup. Tie its eighth across the barline to the first eighth of the full bar. Draw both noteheads to show where 1 falls. Count the downbeat without attacking again. A tie binds equal pitches and can cross the barline. A rest has no sound to extend.',
        'Перенесите тот же приём на затакт. Свяжите его восьмую через тактовую черту с первой восьмой полного такта. Напишите обе головки, чтобы было видно место первой доли. Считайте «раз» без новой атаки. Связующая лига соединяет ноты одной высоты и может пересекать черту. У паузы нет звука, который можно продлить.',
        'Übertrage das Verfahren auf einen Auftakt. Binde seine Achtel über den Taktstrich an die erste Achtel des vollen Taktes. Schreibe beide Köpfe, damit die Eins sichtbar bleibt. Zähle sie ohne neuen Einsatz. Ein Haltebogen verbindet gleiche Tonhöhen auch über den Taktstrich. Eine Pause hat keinen Ton zum Verlängern.',
      ),
      t(
        'Now keep six eighths equally spaced. In the usual 6/8, beam them in two groups of three. Dotted-quarter beats begin at positions 1 and 4. In 3/4, beam three pairs. Quarter beats begin at 1, 3 and 5. At the same eighth duration these bars last equally long. Beams show the grouping in this exercise. They do not prescribe how loudly to play.',
        'Теперь возьмите шесть равномерных восьмых. В обычном 6/8 соедините их рёбрами в две группы по три. Доли длительностью в четверть с точкой начинаются на позициях 1 и 4. В 3/4 соедините три пары. Четвертные доли начинаются на 1, 3 и 5. При неизменной восьмой оба такта длятся одинаково. Рёбра в этом опыте показывают группировку и не предписывают громкость.',
        'Nimm sechs gleichmäßige Achtel. Im üblichen 6/8-Takt stehen zwei Balkengruppen zu je drei Achteln. Die punktierten Viertel beginnen an den Positionen 1 und 4. Im 3/4-Takt stehen drei Paare. Die Viertelschläge beginnen auf 1, 3 und 5. Bei unveränderter Achteldauer dauern beide Takte gleich lang. Die Balken zeigen hier die Gruppierung und schreiben keine Lautstärke vor.',
      ),
      t(
        'Keep 6/8 on the page but emphasize 1, 3 and 5 for one bar. Three pairs sound against two groups of three. In this context we hear a hemiola, a temporary 3:2 regrouping. Another familiar example near a Baroque cadence spans two bars of 3/4. Six quarters can then suggest three half-note pulses, with accents on quarters 1, 3 and 5 across the two bars.',
        'Оставьте в записи 6/8, но на один такт выделите 1, 3 и 5. Три пары звучат на фоне двух троек. Здесь можно услышать гемиолу — временную перегруппировку в отношении 3:2. Другой знакомый пример перед барочной каденцией занимает два такта 3/4. Шесть четвертей могут дать ощущение трёх половинных долей, если выделить четверти 1, 3 и 5 при сквозном счёте двух тактов.',
        'Behalte die Angabe 6/8 bei, betone aber einen Takt lang 1, 3 und 5. Drei Paare erklingen über zwei Dreiergruppen. Hier lässt sich eine Hemiole hören, eine vorübergehende Umgruppierung im Verhältnis 3:2. Ein weiteres Beispiel vor einer barocken Kadenz umfasst zwei 3/4-Takte. Sechs Viertel können drei Halbeschläge nahelegen, wenn beim Durchzählen beider Takte die Viertel 1, 3 und 5 betont sind.',
      ),
      t(
        'Compare a written move from 6/8 to 3/4 that continues into the next bars. The same six eighths with accents on 1, 3 and 5 can fit that new meter. An isolated recording may leave the choice open. Read the signature, check the accompaniment and follow what happens next. These conventions apply to the examples here. Other musical traditions can organize pulse and accent differently.',
        'Сравните с переходом от 6/8 к записанному 3/4, который сохраняется и в следующих тактах. Те же шесть восьмых с выделенными 1, 3 и 5 подходят и к новому размеру. По одной звукозаписи ответ может быть неоднозначным. Проверьте знак размера, сопровождение и продолжение. В других музыкальных традициях пульс и акценты могут организовываться иначе.',
        'Vergleiche damit einen notierten Wechsel von 6/8 zu 3/4, der in den Folgetakten bestehen bleibt. Dieselben sechs Achtel mit Betonung auf 1, 3 und 5 passen auch zum neuen Takt. Ein isolierter Höreindruck kann mehrdeutig bleiben. Prüfe Taktangabe, Begleitung und Fortsetzung. Andere Musiktraditionen können Puls und Betonung anders ordnen.',
      ),
    ],
    guide: {
      question: t(
        'Can the same six sounds show either a hemiola or a new time signature?',
        'Могут ли одни и те же шесть звуков соответствовать и гемиоле, и смене размера?',
        'Können dieselben sechs Töne sowohl zu einer Hemiole als auch zu einem Taktwechsel passen?',
      ),
      example: [
        t(
          'Start with 6/8. Count six equal eighths. Mark the beginning of each dotted-quarter beat on 1 and 4.',
          'Начните с 6/8. Посчитайте шесть ровных восьмых. Отметьте начало каждой четверти с точкой на 1 и 4.',
          'Beginne mit 6/8. Zähle sechs gleich lange Achtel. Markiere den Beginn der punktierten Viertel auf 1 und 4.',
        ),
        t(
          'Keep the beams. Move the accents to 1, 3 and 5 for one bar. Compare the three pairs you hear with the two groups you see.',
          'Сохраните рёбра. На один такт перенесите акценты на 1, 3 и 5. Сопоставьте три звучащие пары с двумя записанными группами.',
          'Behalte die Balken. Verschiebe die Akzente für einen Takt auf 1, 3 und 5. Vergleiche die drei gehörten Paare mit den zwei notierten Gruppen.',
        ),
        t(
          'Keep the accents and change the signature to 3/4. The beams now show the pairs directly. The six attacks sound as before.',
          'Сохраните акценты и смените размер на 3/4. Рёбра теперь показывают пары. Шесть атак звучат по-прежнему.',
          'Behalte die Akzente und ändere die Taktangabe auf 3/4. Die Balken zeigen jetzt die Paare. Die sechs Einsätze klingen wie zuvor.',
        ),
      ],
      listen: t(
        'Compare the two groups of three with three pairs. The next 3/4 version sounds identical to the pairs. In the 2/4 example locate the missing attack on beat 2 by following the tie.',
        'Сравните две тройки с тремя парами. Вариант 3/4 звучит точно так же, как пары. В примере 2/4 найдите по лиге место пропущенной атаки на второй доле.',
        'Vergleiche zwei Dreiergruppen mit drei Paaren. Die Version in 3/4 klingt genau wie die Paare. Finde im 2/4-Beispiel am Haltebogen den ausbleibenden Einsatz auf zwei.',
      ),
      mistake: t(
        'Position 2 among four eighths in 2/4 is still part of beat 1. Beat 2 starts on the third eighth.',
        'Вторая из четырёх восьмых в 2/4 ещё относится к первой доле. Вторая доля начинается на третьей восьмой.',
        'Die zweite von vier Achteln im 2/4-Takt gehört noch zum ersten Schlag. Der zweite Schlag beginnt auf der dritten Achtel.',
      ),
      takeaways: [
        t(
          'Count the pickup back from 1.',
          'Отсчитайте затакт назад от «раз».',
          'Zähle den Auftakt von eins zurück.',
        ),
        t(
          'Compare metrical weight with actual emphasis.',
          'Сопоставляйте метрический вес с реальным акцентом.',
          'Vergleiche metrisches Gewicht und tatsächliche Betonung.',
        ),
        t(
          'Keep counting through a tie.',
          'Не прерывайте счёт под лигой.',
          'Zähle unter dem Haltebogen weiter.',
        ),
        t(
          'Check the bars before and after a regrouping.',
          'Проверьте такты до и после перегруппировки.',
          'Prüfe die Takte vor und nach einer Umgruppierung.',
        ),
      ],
    },
    sourceId: 'source-491',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Start in 6/8. Change only the accents, then only the signature. Write a tied rhythm and transfer the tie across the barline.',
      'Начните в 6/8. Измените только акценты, затем только размер. Запишите ритм со связующей лигой и перенесите её через черту.',
      'Beginne in 6/8. Ändere zuerst nur die Akzente, dann nur die Taktangabe. Notiere einen gebundenen Rhythmus und übertrage den Bogen über den Taktstrich.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-accents',
      label: t(
        'Read accents in context',
        'Определите роль акцентов в контексте',
        'Deute die Akzente im Zusammenhang',
      ),
      sourceIds: [
        'source-491',
        'source-492',
        'source-493',
        'source-494',
        'source-495',
        'source-496',
        'source-497',
        'source-498',
        'source-499',
        'source-500',
        'source-011',
        'source-012',
        'source-062',
      ],
    },
  ],
  concepts,
};
export default content;
