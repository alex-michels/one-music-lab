import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'western-notation',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'cadences';
const common = { ...shared, topicId };
function term(
  order: number,
  id: string,
  title: LocalText,
  body: LocalText,
  sourceId: string,
  aliases: LocalText,
): Concept {
  return {
    ...common,
    id,
    order,
    title,
    body,
    sourceId,
    aliases,
    reference: true,
    relatedTopics: ['scales', 'chords'],
  };
}
const concepts = [
  term(
    180,
    'Roman numeral analysis',
    t('Roman numeral analysis', 'Ступеневый анализ', 'Stufenanalyse'),
    t(
      'In the tonal convention used here a Roman numeral locates the root in the key. Uppercase denotes a major triad, lowercase a minor one. A small circle marks a diminished triad.',
      'В принятой здесь записи римская цифра показывает ступень основного тона. Прописные буквы обозначают мажорное трезвучие, строчные — минорное. Кружок при строчной цифре обозначает уменьшённое трезвучие.',
      'In dieser tonalen Schreibweise bezeichnet eine römische Ziffer die Stufe des Grundtons. Großbuchstaben stehen für Dur, Kleinbuchstaben für Moll. Ein kleiner Kreis kennzeichnet einen verminderten Dreiklang.',
    ),
    'source-110',
    t(
      'Roman numeral chord symbol',
      'Римская цифра ступени',
      'Stufenbezeichnung',
    ),
  ),
  term(
    181,
    'Diatonic triad',
    t('Diatonic triad', 'Диатоническое трезвучие', 'Leitereigener Dreiklang'),
    t(
      'A triad formed from one scale by taking alternate degrees. In major, the seven results are I, ii, iii, IV, V, vi and vii°. Name the form of minor before applying the same procedure.',
      'Трезвучие из звуков одной гаммы, взятых через ступень. В мажоре получаются I, ii, iii, IV, V, vi и vii°. Для минора сначала уточните вид гаммы.',
      'Ein Dreiklang aus jeder zweiten Stufe einer Tonleiter. In Dur ergeben sich I, ii, iii, IV, V, vi und vii°. In Moll ist zuerst die Form der Tonleiter zu bestimmen.',
    ),
    'source-111',
    t('Scale triad', 'Трезвучие ступени', 'Diatonischer Dreiklang'),
  ),
  term(
    182,
    'Harmonic function',
    t('Harmonic function', 'Гармоническая функция', 'Harmonische Funktion'),
    t(
      'The role a chord plays in a progression in a given style. In this account of Western tonality, IV can prepare V, while IV leading back to I can prolong the tonic.',
      'Роль аккорда в конкретной последовательности и стиле. В рассматриваемой модели западной тональности IV может подготовить V, а в обороте IV–I — продлить действие тоники.',
      'Die Rolle eines Akkords im Verlauf eines bestimmten Stils. In diesem Modell westlicher Tonalität kann IV die V vorbereiten oder in IV–I den Tonikabereich verlängern.',
    ),
    'source-113',
    t('Chord function', 'Функция аккорда', 'Akkordfunktion'),
  ),
  term(
    183,
    'Tonic triad',
    t('Tonic triad', 'Тоническое трезвучие', 'Tonikadreiklang'),
    t(
      'A triad on degree 1, written I in major and i in minor. It can act as a point of rest in these tonal phrases.',
      'Трезвучие I ступени. В выбранной записи это I в мажоре и i в миноре. В этих тональных фразах оно может служить точкой покоя.',
      'Dreiklang auf Stufe 1, hier I in Dur und i in Moll. In diesen tonalen Phrasen kann er als Ruhepunkt dienen.',
    ),
    'source-113',
    t('Tonic chord', 'Аккорд тоники', 'Tonikaakkord'),
  ),
  term(
    184,
    'Dominant triad',
    t('Dominant triad', 'Доминантовое трезвучие', 'Dominantdreiklang'),
    t(
      'The triad on degree 5. The major V in these examples contains the leading tone and can lead to the tonic. In minor we raise degree 7 to form it.',
      'Трезвучие V ступени. Мажорная доминанта в этих примерах содержит вводный тон и может перейти в тонику. В миноре для этого повышаем VII ступень.',
      'Dreiklang der 5. Stufe. Die Durdominante enthält hier den Leitton und kann zur Tonika führen. In Moll erhöhen wir dafür die 7. Stufe.',
    ),
    'source-113',
    t('Dominant chord', 'Доминанта', 'Dominante'),
  ),
  term(
    185,
    'Subdominant triad',
    t('Subdominant triad', 'Субдоминантовое трезвучие', 'Subdominantdreiklang'),
    t(
      'The triad on degree 4, IV in major and iv in natural minor. Before V it can prepare the dominant. Other chords such as ii in major can share this role.',
      'Трезвучие IV ступени, IV в мажоре и iv в натуральном миноре. Перед V оно может готовить доминанту. Та же роль бывает у других аккордов, например у ii в мажоре.',
      'Dreiklang der 4. Stufe, IV in Dur und iv in natürlichem Moll. Vor V kann er die Dominante vorbereiten. Auch andere Akkorde wie ii in Dur können diese Rolle übernehmen.',
    ),
    'source-113',
    t('Subdominant chord', 'Субдоминанта', 'Subdominante'),
  ),
  term(
    186,
    'Cadence',
    t('Cadence', 'Каденция', 'Kadenz'),
    t(
      'A point of harmonic arrival in a phrase. In this lesson the phrase boundary is given. Two adjacent chords in the middle of a passage do not by themselves establish a cadence.',
      'Гармоническое завершение или остановка во фразе. В уроке граница фразы задана заранее. Совпадения двух соседних аккордов посреди музыки недостаточно для определения каденции.',
      'Harmonischer Ruhepunkt einer Phrase. Hier ist die Phrasengrenze vorgegeben. Zwei benachbarte Akkorde mitten im Verlauf belegen für sich noch keinen Schluss.',
    ),
    'source-114',
    t('Harmonic close', 'Каданс', 'Harmonischer Schluss'),
  ),
  term(
    187,
    'Perfect authentic cadence',
    t(
      'Perfect authentic cadence',
      'Совершенная автентическая каденция',
      'Vollkommener authentischer Ganzschluss',
    ),
    t(
      'Here a phrase closes with V moving to the tonic chord. Both chords are in root position and the top voice ends on degree 1.',
      'В принятой модели фраза заканчивается ходом доминанты в тонику. Оба аккорда в основном виде, в верхнем голосе в конце I ступень.',
      'Hier endet die Phrase mit einem Schritt von V zur Tonika. Beide Akkorde stehen in Grundstellung und die Oberstimme endet auf Stufe 1.',
    ),
    'source-115',
    t('PAC', 'Совершенный автентический каданс', 'Vollkommener Ganzschluss'),
  ),
  term(
    188,
    'Half cadence',
    t('Half cadence', 'Половинная каденция', 'Halbschluss'),
    t(
      'A phrase pauses on V in this model. The lab approaches V from the subdominant. Other approaches are possible.',
      'В этой модели фраза останавливается на доминанте. В лаборатории перед ней звучит субдоминанта. Возможны и другие подходы.',
      'Hier hält die Phrase auf V inne. Im Labor geht die Subdominante voraus. Auch andere Wege zur Dominante sind möglich.',
    ),
    'source-114',
    t('HC', 'Половинный каданс', 'Halbkadenz'),
  ),
  term(
    189,
    'Plagal cadence',
    t('Plagal cadence', 'Плагальная каденция', 'Plagalschluss'),
    t(
      'In this introductory classification the subdominant closes a phrase by moving directly to the tonic, IV–I in major or iv–i in minor.',
      'В принятой здесь вводной классификации фразу завершает ход субдоминанты прямо в тонику, IV–I в мажоре или iv–i в миноре.',
      'In dieser einführenden Einteilung führt die Subdominante am Phrasenende direkt zur Tonika, IV–I in Dur oder iv–i in Moll.',
    ),
    'source-114',
    t('PC', 'Плагальный каданс', 'Plagalkadenz'),
  ),
  term(
    190,
    'Deceptive cadence',
    t('Deceptive cadence', 'Прерванная каденция', 'Trugschluss'),
    t(
      'The expected tonic after V is replaced. Here the chord on degree 6 takes its place, vi in major or VI in minor. Other deceptions lie outside the exercise.',
      'Ожидаемую после доминанты тонику заменяет другой аккорд. Здесь это трезвучие VI ступени, vi в мажоре или VI в миноре. Возможны и другие варианты.',
      'Die nach V erwartete Tonika wird ersetzt. Hier tritt der Dreiklang auf Stufe 6 an ihre Stelle, vi in Dur oder VI in Moll. Andere Varianten bleiben außerhalb der Übung.',
    ),
    'source-114',
    t('Interrupted cadence', 'Прерванный каданс', 'Trugkadenz'),
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'F09',
    prerequisites: ['sound', 'enharmonics', 'tempo'],
    roadmapIds: ['044', '045', '046', '047', '048', '049', '050'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-cadences'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['scales', 'chords'],
    title: t(
      'How a phrase ends',
      'Чем заканчивается фраза',
      'Wie eine Phrase endet',
    ),
    category: t('Cadences', 'Каденции', 'Kadenzen'),
    summary: t(
      'Trace two voices across four different endings.',
      'Проследите за двумя голосами в четырёх вариантах окончания.',
      'Verfolge zwei Stimmen in vier unterschiedlichen Schlüssen.',
    ),
    formula: t('I – IV – V – I', 'I – IV – V – I', 'I – IV – V – I'),
    paragraphs: [
      t(
        'Try a short phrase in C major. Stop on the G major chord and then add C major. Which version feels more settled to you? Keep your impression. We will use Robert Hutchinson’s introductory model of Western tonal harmony.',
        'Возьмите короткую фразу в [[до]] мажоре. Остановитесь на мажорном трезвучии от [[соль]], затем добавьте мажорное трезвучие от [[до]]. В каком варианте вы ощущаете больший покой? Запомните своё впечатление. Разберём аккорды по вводной модели западной тональной гармонии из учебника Роберта Хатчинсона.',
        'Probiere eine kurze Phrase in C-Dur aus. Halte auf dem G-Dur-Akkord inne und füge dann C-Dur hinzu. Welche Fassung wirkt auf dich ruhiger? Merke dir deinen Eindruck. Wir folgen Robert Hutchinsons einführendem Modell westlicher tonaler Harmonik.',
      ),
      t(
        'Build a triad on each step by skipping one scale note at a time. In major the result is I, ii, iii, IV, V, vi, vii°. The Roman numeral gives the scale degree of the root. Capitals mean major, lowercase means minor and the circle in vii° marks diminished. Thus C–E–G is I in C major and IV in G major.',
        'От каждой ступени гаммы возьмите три звука через один. В мажоре получатся I, ii, iii, IV, V, vi, vii°. Римская цифра обозначает ступень основного тона. Прописные буквы указывают на мажор, строчные — на минор, кружок у vii° — на уменьшённое трезвучие. Поэтому [[до]] – [[ми]] – [[соль]] будет I в [[до]] мажоре и IV в [[соль]] мажоре.',
        'Bilde auf jeder Stufe einen Dreiklang, indem du jeweils einen Ton der Tonleiter überspringst. In Dur ergeben sich I, ii, iii, IV, V, vi, vii°. Die römische Ziffer nennt die Stufe des Grundtons. Großbuchstaben stehen für Dur, Kleinbuchstaben für Moll, der Kreis bei vii° für vermindert. C–E–G ist also I in C-Dur und IV in G-Dur.',
      ),
      t(
        'A function describes what a chord does here. I establishes the tonic. The subdominant IV prepares V, the dominant. V can lead back to I. In this same model ii can prepare V and vii° can have dominant function. IV moving straight to I can extend the tonic area. A degree alone does not settle the function.',
        'Функция описывает роль аккорда в данном обороте. I устанавливает тонику. Субдоминанта IV готовит доминанту V. Доминанта может привести обратно к I. В той же модели ii тоже может готовить V, а vii° — выполнять доминантовую функцию. При переходе IV прямо в I возможно продление тоники. Для определения функции важен контекст.',
        'Die Funktion beschreibt die Rolle im Verlauf. I stellt die Tonika vor. Die Subdominante IV bereitet die Dominante V vor. V kann zur I zurückführen. Auch ii kann V vorbereiten und vii° kann Dominantfunktion übernehmen. Der direkte Schritt IV–I kann den Tonikabereich verlängern. Die Funktion hängt vom Zusammenhang ab.',
      ),
      t(
        'Here each example ends a phrase. Stopping on V gives a half cadence. IV–I gives a plagal cadence. In a deceptive cadence we use V–vi instead of the expected V–I. For a perfect authentic cadence we require V–I in root position with 1 on top at the end. A V–I in mid-phrase alone cannot tell you where the phrase ends.',
        'В каждом примере граница фразы задана. Остановка на V даёт половинную каденцию. Оборот IV–I даёт плагальную. Для прерванной берём V–vi вместо ожидаемого V–I. Для совершенной автентической нужны V–I в основном виде и I ступень в верхнем голосе в конце. Само сочетание V–I в середине музыки ещё не указывает границу фразы.',
        'Jedes Beispiel hat eine feste Phrasengrenze. Der Halt auf V ergibt einen Halbschluss, IV–I einen Plagalschluss. Für den Trugschluss verwenden wir V–vi anstelle von V–I. Der vollkommene authentische Ganzschluss verlangt hier V–I in Grundstellung mit Stufe 1 in der Oberstimme am Ende. Die Folge V–I allein bestimmt noch keine Phrasengrenze.',
      ),
      t(
        'Compare A minor. Natural minor gives E–G–B on 5. Raising G to G♯ makes E–G♯–B, the major V with a leading tone to A. We use i, iv, V and VI. The four endings now stop on V, move iv–i, V–VI or V–i. The lab combines forms of minor. Changing mode keeps the key signature.',
        'Сравните с [[ля]] минором. В натуральном миноре на V ступени получаем [[ми]] – [[соль]] – [[си]]. Повысив [[соль]] до [[соль-диез]], получим [[ми]] – [[соль-диез]] – [[си]], мажорную доминанту с вводным тоном к [[ля]]. Мы используем i, iv, V и VI. Четыре окончания теперь дают остановку на V, ходы iv–i, V–VI или V–i. В лаборатории сочетаются разные виды минора. При смене лада сохраняются ключевые знаки.',
        'Vergleiche a-Moll. In natürlichem Moll entsteht auf Stufe 5 E–G–H. Erhöhe G zu Gis und du erhältst E–Gis–H, die Durdominante mit dem Leitton zu A. Wir verwenden i, iv, V und VI. Die vier Schlüsse ergeben einen Halt auf V oder die Folgen iv–i, V–VI und V–i. Das Labor kombiniert Mollformen. Beim Wechsel des Tongeschlechts bleibt die Vorzeichnung erhalten.',
      ),
    ],
    guide: {
      question: t(
        'Can the top voice reach the tonic while the bass goes elsewhere?',
        'Может ли верхний голос прийти к тонике, пока бас идёт в другое место?',
        'Kann die Oberstimme den Grundton der Tonart erreichen, während der Bass woanders hingeht?',
      ),
      example: [
        t(
          'In C major start with C–E–G and F–A–C. Their roots are degrees 1 and 4.',
          'В [[до]] мажоре начните с [[до]] – [[ми]] – [[соль]] и [[фа]] – [[ля]] – [[до]]. Их основные тоны — I и IV ступени.',
          'Beginne in C-Dur mit C–E–G und F–A–C. Die Grundtöne dieser Akkorde liegen auf Stufe 1 und 4.',
        ),
        t(
          'Add G–B–D. G is degree 5. B is a semitone below C.',
          'Добавьте [[соль]] – [[си]] – [[ре]]. [[соль]] — V ступень. От [[си]] до [[до]] вверх полутон.',
          'Füge G–H–D hinzu. G ist Stufe 5. H liegt einen Halbton unter C.',
        ),
        t(
          'Take the upper B to C and move the bass from G to C. Both arrive on 1, an authentic close in our example.',
          'Ведите верхнее [[си]] в [[до]], а бас от [[соль]] к [[до]]. Оба голоса пришли на I ступень. Получилась автентическая каденция.',
          'Führe das obere H nach C und den Bass von G nach C. Beide erreichen Stufe 1. So entsteht hier ein authentischer Ganzschluss.',
        ),
        t(
          'Keep that upper C and replace the last chord with A–C–E. A in the bass makes the last chord vi. This is the deceptive ending.',
          'Сохраните верхнее [[до]] и замените последний аккорд трезвучием [[ля]] – [[до]] – [[ми]]. Теперь в басу [[ля]], звучит vi. Это прерванная каденция.',
          'Behalte das obere C und ersetze den Schlussakkord durch A–C–E. Mit A im Bass steht am Ende vi. Das ist der Trugschluss.',
        ),
      ],
      listen: t(
        'Compare the last bass note. The two longer examples have the same top line.',
        'Сравните последние ноты баса. В двух длинных примерах верхний голос одинаков.',
        'Vergleiche den letzten Basston. Die beiden längeren Beispiele haben dieselbe Oberstimme.',
      ),
      mistake: t(
        'A high tonic alone does not prove a return to the tonic chord. Read the bass and identify the chord too.',
        'Одна тоника в верхнем голосе ещё не доказывает возвращения тонического трезвучия. Проверьте бас и состав аккорда.',
        'Der Grundton der Tonart in der Oberstimme allein belegt keine Rückkehr zum Tonikaakkord. Prüfe Bass und Akkordtöne.',
      ),
      takeaways: [
        t(
          'Locate the root in the key before naming the chord’s role.',
          'Найдите ступень основного тона, затем объясните роль аккорда.',
          'Bestimme die Stufe des Grundtons und erkläre dann die Rolle des Akkords.',
        ),
        t(
          'Check the phrase boundary and compare the last two chords.',
          'Уточните границу фразы и сравните два последних аккорда.',
          'Prüfe die Phrasengrenze und vergleiche die letzten beiden Akkorde.',
        ),
        t(
          'Repeat in another key. Keep the degrees and change the note names.',
          'Повторите в другой тональности. Сохраните ступени и поменяйте названия нот.',
          'Wiederhole in einer anderen Tonart. Behalte die Stufen bei und ändere die Tonnamen.',
        ),
      ],
    },
    sourceId: 'source-114',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 261.6255653005986, wave: 'triangle' },
    instructions: t(
      'Compare the authentic and deceptive endings, then reconstruct the bass in a new key. The four voices are a model for listening, not a rule for writing a chorale.',
      'Сравните автентическую и прерванную каденции, затем восстановите бас в другой тональности. Четыре голоса здесь служат для сравнения на слух. Правила сочинения хорала изучаются отдельно.',
      'Vergleiche Ganzschluss und Trugschluss. Bilde dann den Bass in einer anderen Tonart nach. Die vier Stimmen dienen dem Hörvergleich. Die Regeln des Choralsatzes sind ein eigenes Thema.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId: 'cadences',
      kind: 'study',
      id: 'study-cadences',
      label: t(
        'Identify the ending',
        'Определите каденцию',
        'Bestimme den Schluss',
      ),
      sourceIds: [
        'source-110',
        'source-111',
        'source-112',
        'source-113',
        'source-114',
        'source-115',
        'source-116',
      ],
    },
  ],
  concepts,
};
export default content;
