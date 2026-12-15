import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'psychoacoustics',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'beats';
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
    relatedTopics: ['tuning', 'timbre', 'intervals'],
  };
}
const concepts = [
  term(
    301,
    'concept-301',
    t('Beat envelope', 'Огибающая биений', 'Schwebungshüllkurve'),
    t(
      'Amplitude envelope of a pair',
      'Огибающая двух тонов',
      'Hüllkurve zweier Töne',
    ),
    t(
      'The outline of the varying amplitude of two added sinusoids. With equal amplitudes and a common starting phase, the normalized outline is |cos(πΔft)|. Δf is the absolute frequency difference in hertz and t is time in seconds. A peak of 1 denotes full reinforcement.',
      'Контур изменения амплитуды суммы двух синусоид. При равных амплитудах и общей начальной фазе нормированная огибающая равна |cos(πΔft)|. Здесь Δf — модуль разности частот в герцах, t — время в секундах. Пик 1 означает полное усиление при совпадении фаз.',
      'Verlauf der Amplitude zweier addierter Sinustöne. Bei gleichen Amplituden und gleicher Anfangsphase ist die normierte Hüllkurve |cos(πΔft)|. Dabei ist Δf der Betrag der Frequenzdifferenz in Hertz und t die Zeit in Sekunden. Der Spitzenwert 1 bedeutet volle Verstärkung.',
    ),
    'source-074',
    ['source-235'],
  ),
  term(
    302,
    'concept-302',
    t('Beat period', 'Период биений', 'Schwebungsdauer'),
    t(
      'Time between beat peaks',
      'Время между максимумами биений',
      'Schwebungsperiode',
    ),
    t(
      'Time between successive maxima of a beat envelope. For unequal frequencies the period in seconds is 1 divided by the beat frequency in hertz. At equal frequencies the envelope is constant, so there is no next distinct peak.',
      'Время между соседними максимумами огибающей биений. При разных частотах период в секундах равен единице, делённой на частоту биений в герцах. При одинаковых частотах огибающая постоянна и следующего отдельного максимума нет.',
      'Zeit zwischen zwei benachbarten Maxima der Schwebungshüllkurve. Bei ungleichen Frequenzen ist die Dauer in Sekunden der Kehrwert der Schwebungsfrequenz in Hertz. Bei gleichen Frequenzen bleibt die Hüllkurve konstant. Es gibt kein nächstes einzelnes Maximum.',
    ),
    'source-074',
    ['source-073', 'source-235'],
  ),
  term(
    303,
    'concept-303',
    t('Auditory roughness', 'Слуховая шероховатость', 'Auditive Rauigkeit'),
    t('Sensory roughness', 'Шероховатость звучания', 'Rauheit des Klangs'),
    t(
      'A buzzing or grainy quality that can accompany rapid amplitude fluctuations. In the two-tone case it can arise when nearby frequencies interact in hearing. Frequency separation alone does not determine the sensation or whether someone enjoys it.',
      'Ощущение зернистости или жужжания при быстрых изменениях амплитуды. У двух тонов оно может возникнуть при взаимодействии близких по частоте составляющих в слуховой системе. Одной разности частот недостаточно, чтобы определить ощущение или предпочтение слушателя.',
      'Ein schwirrender oder körniger Klangeindruck, der bei raschen Amplitudenschwankungen auftreten kann. Bei zwei Tönen können nahe Frequenzen im Gehör zusammenwirken. Der Frequenzabstand allein bestimmt weder den Eindruck noch die Vorliebe.',
    ),
    'source-232',
    ['source-074', 'source-231', 'source-233'],
  ),
  term(
    304,
    'concept-304',
    t(
      'Critical bandwidth',
      'Ширина критической полосы',
      'Frequenzgruppenbreite',
    ),
    t('Critical band', 'Критическая полоса частот', 'Kritische Bandbreite'),
    t(
      'A measure of the frequency range over which components interact in hearing. Its width varies with frequency. In 1965 Plomp and Levelt used it to compare ratings of isolated tone pairs in different registers. Their curves summarize judgments under specific conditions.',
      'Мера диапазона частот, в котором составляющие звука взаимодействуют при восприятии. Ширина полосы зависит от частоты. В 1965 году Пломп и Левелт применили её для сопоставления оценок изолированных пар тонов в разных регистрах. Их кривые обобщают суждения в условиях опыта.',
      'Maß für den Frequenzbereich, in dem Komponenten im Gehör zusammenwirken. Seine Breite hängt von der Frequenz ab. Plomp und Levelt verglichen damit 1965 Urteile über isolierte Tonpaare in verschiedenen Lagen. Ihre Kurven fassen Urteile unter bestimmten Versuchsbedingungen zusammen.',
    ),
    'source-231',
    ['source-233'],
  ),
  term(
    305,
    'concept-305',
    t('Consonance', 'Консонанс', 'Konsonanz'),
    t(
      'Harmonic consonance',
      'Гармонический консонанс',
      'Harmonische Konsonanz',
    ),
    t(
      'In the strict two-voice exercise used here, simultaneous intervals classed as stable include perfect fifths and major or minor thirds. A third is an imperfect consonance. Some listening studies instead ask participants to rate pleasantness. Always specify the criterion.',
      'В нашем упражнении по строгому двухголосию к устойчивым созвучиям относят в том числе чистые квинты и большие или малые терции. Терция — несовершенный консонанс. В некоторых слуховых опытах участники оценивают приятность звучания. Уточняйте критерий.',
      'Im hier verwendeten strengen zweistimmigen Satz zählen unter anderem reine Quinten sowie große und kleine Terzen zu den stabilen Zusammenklängen. Die Terz ist eine unvollkommene Konsonanz. Manche Hörstudien erfragen das Wohlgefallen. Gib das Kriterium an.',
    ),
    'source-234',
    ['source-233', 'source-236'],
  ),
  term(
    306,
    'concept-306',
    t('Dissonance', 'Диссонанс', 'Dissonanz'),
    t(
      'Harmonic dissonance',
      'Гармонический диссонанс',
      'Harmonische Dissonanz',
    ),
    t(
      'In this model of strict two-voice writing, an interval whose use between simultaneous voices is restricted. Seconds, sevenths and the perfect fourth belong here. The label alone tells us neither the beat rate nor the listener’s preference.',
      'В данной модели строгого двухголосия так называют интервал, применение которого при одновременном звучании голосов особо ограничено. Сюда входят секунды, септимы и чистая кварта. По названию класса нельзя определить частоту биений или вкус слушателя.',
      'Im hier betrachteten strengen zweistimmigen Satz ein Zusammenklang, dessen Verwendung besonders eingeschränkt ist. Sekunden, Septimen und die reine Quarte zählen dazu. Daraus lassen sich weder Schwebungsfrequenz noch persönliche Vorliebe ablesen.',
    ),
    'source-234',
    ['source-231', 'source-233'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T01',
    prerequisites: ['tuning', 'timbre'],
    roadmapIds: ['084', '085', '086'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-beats'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['tuning', 'timbre'],
    title: t(
      'Beats and roughness',
      'Биения и шероховатость',
      'Schwebungen und Rauigkeit',
    ),
    category: t(
      'Sound and perception',
      'Звук и восприятие',
      'Klang und Wahrnehmung',
    ),
    summary: t(
      'Calculate a beat rate, describe the sound and tell a rule of part writing from a personal preference.',
      'Рассчитайте частоту биений, опишите звучание и отделите правило голосоведения от личного предпочтения.',
      'Berechne eine Schwebungsfrequenz, beschreibe den Klang und unterscheide eine Satzregel von einer persönlichen Vorliebe.',
    ),
    formula: t(
      'Δf = |f₂ − f₁|, T = 1/Δf for Δf > 0',
      'Δf = |f₂ − f₁|, T = 1/Δf при Δf > 0',
      'Δf = |f₂ − f₁|, T = 1/Δf für Δf > 0',
    ),
    paragraphs: [
      t(
        'In the tuning lesson you brought two pitches together. Now move them apart. Imagine two equal sine waves starting in step. The faster one gains on the slower. When the peaks of one line up with the troughs of the other, they cancel. When the peaks meet again, the waves reinforce each other. The changing outline of the amplitude is the beat envelope.',
        'В уроке о настройке вы сближали два тона. Теперь разведите их. Представьте две синусоиды равной амплитуды, начавшие колебаться в одной фазе. Более быстрая постепенно опережает другую. Когда вершины одной совпадают с впадинами другой, волны гасят друг друга. Когда вершины снова совпадают, волны усиливают друг друга. Контур изменения амплитуды — огибающая биений.',
        'Beim Stimmen hast du zwei Töne einander angenähert. Vergrößere nun den Abstand. Stell dir zwei Sinuswellen gleicher Amplitude vor, die in gleicher Phase beginnen. Die schnellere eilt voraus. Treffen ihre Wellenberge auf die Täler der anderen, löschen sie sich aus. Treffen die Berge wieder zusammen, verstärken sie sich. Der Verlauf der Amplitude ist die Schwebungshüllkurve.',
      ),
      t(
        'For two close tones, subtract their frequencies f₁ and f₂ in hertz and take the absolute value. This gives the beat rate Δf. For a nonzero difference, T is the time in seconds between successive peaks. The graph starts at a peak. Count the gaps. At unison the ideal envelope stays flat.',
        'Для двух близких тонов найдите модуль разности частот f₁ и f₂ в герцах. Это частота биений Δf. При ненулевой разности T показывает время в секундах между соседними вершинами. График начинается с вершины. Считайте промежутки. При унисоне идеальная огибающая остаётся горизонтальной.',
        'Bilde bei zwei nahen Tönen den Betrag der Differenz ihrer Frequenzen f₁ und f₂ in Hertz. Das ergibt die Schwebungsfrequenz Δf. Bei einem Abstand größer als null gibt T die Zeit zwischen benachbarten Maxima in Sekunden an. Die Kurve beginnt an einem Maximum. Zähle die Abstände. Beim Einklang bleibt die ideale Hüllkurve waagerecht.',
      ),
      t(
        'Compare 440 and 442 Hz with 440 and 472 Hz. Slow swells may give way to a grainy buzz called roughness. You might also hear two separate tones. Keep 32 Hz between the tones and change register. The range over which frequencies interact in hearing, called a critical band, varies with frequency. Plomp and Levelt found that the spacing associated with the lowest consonance ratings varied with register. There is no single cutoff here.',
        'Сравните пары 440 и 442 Гц, затем 440 и 472 Гц. Вместо отдельных волн громкости вы можете заметить зернистое жужжание — шероховатость. Возможно, вы различите два тона. Сохраните разность 32 Гц и смените регистр. Ширина области взаимодействия частот в слуховой системе, критической полосы, зависит от частоты. В опытах Пломпа и Левелта наименьшие оценки консонантности приходились на разные расстояния между тонами в разных регистрах. Общего порога здесь нет.',
        'Vergleiche 440 und 442 Hz mit 440 und 472 Hz. Aus einzelnen Lautstärkeschwankungen kann ein körniges Schwirren werden, die Rauigkeit. Vielleicht hörst du auch zwei getrennte Töne. Halte den Abstand bei 32 Hz und wechsle die Lage. Die Frequenzgruppenbreite beschreibt den Bereich, in dem Frequenzen im Gehör zusammenwirken. Sie hängt von der Frequenz ab. Bei Plomp und Levelt lagen die niedrigsten Konsonanzurteile je nach Lage bei anderen Abständen. Hier gilt keine feste Grenze.',
      ),
      t(
        'Return to 440 and 442 Hz. Give each fundamental a second harmonic at twice its frequency. The added components at 880 and 884 Hz differ by 4 Hz. A spectrum lists these components. Each graph in the lab follows just one pair. A single difference between fundamentals cannot describe the entire mixture.',
        'Вернитесь к 440 и 442 Гц. К каждому основному тону добавьте вторую гармонику с удвоенной частотой. Новые составляющие 880 и 884 Гц отличаются на 4 Гц. Спектр показывает состав звука. Каждый график огибающей в лаборатории относится к одной паре. Разности основных частот недостаточно для описания всей смеси.',
        'Kehre zu 440 und 442 Hz zurück. Ergänze jeden Grundton um den zweiten Teilton mit doppelter Frequenz. Die neuen Komponenten bei 880 und 884 Hz liegen 4 Hz auseinander. Das Spektrum zeigt diese Bestandteile. Jede Hüllkurve im Labor gilt für ein Paar. Der Abstand der Grundtöne allein beschreibt die Mischung nicht vollständig.',
      ),
      t(
        'Now change the question. In the strict two-voice model from Open Music Theory, a simultaneous C and the F above it form a dissonance. As a melodic move the same perfect fourth belongs to the allowed consonant intervals. A simultaneous C and the G above it form a perfect consonance, a fifth. These categories guide the writing of parts. The term “perfect” in an interval name alone cannot decide the category.',
        'Теперь смените вопрос. В модели строгого двухголосия из Open Music Theory одновременные [[до]] и [[фа]] над ним образуют диссонанс. В мелодии та же чистая кварта входит в список разрешённых консонантных ходов. Одновременные [[до]] и [[соль]] над ним образуют совершенный консонанс — чистую квинту. Эти категории направляют работу с голосами. Одного слова «чистая» в названии интервала для решения недостаточно.',
        'Wechsle nun die Fragestellung. Im strengen zweistimmigen Satz nach Open Music Theory bilden C und das darüberliegende F zusammen eine Dissonanz. Als melodischer Sprung zählt dieselbe reine Quarte dort zu den erlaubten konsonanten Intervallen. C und das darüberliegende G bilden zusammen eine vollkommene Konsonanz, die reine Quinte. Diese Kategorien dienen der Stimmführung. Das Wort „rein“ allein entscheidet die Einordnung nicht.',
      ),
      t(
        'Asking what sounds pleasant is another experiment. McDermott and colleagues found different patterns of preference among their Tsimane’ and US participants even though both groups responded to roughness. Harrison and Pearce proposed a model combining interference, harmonic relationships and cultural familiarity. Describe your own impression and name the context before generalizing.',
        'Вопрос о приятности звучания требует отдельного опыта. В исследовании Макдермотта и коллег у участников из народа цимане и из США различались предпочтения, хотя обе группы реагировали на шероховатость. Модель Харрисона и Пирса учитывает интерференцию, гармонические связи и то, насколько привычно созвучие в данной культуре. Опишите собственное впечатление и укажите контекст, прежде чем обобщать.',
        'Die Frage nach dem Wohlgefallen verlangt einen eigenen Versuch. McDermott und sein Team fanden bei den teilnehmenden Tsimane’ und den Personen aus den USA unterschiedliche Vorlieben, obwohl beide Gruppen auf Rauigkeit reagierten. Harrison und Pearce schlugen ein Modell aus Interferenz, harmonischen Beziehungen und kultureller Vertrautheit vor. Beschreibe deinen Eindruck und nenne den Kontext, bevor du verallgemeinerst.',
      ),
    ],
    guide: {
      question: t(
        'How can the measured difference stay the same while your impression changes?',
        'Как при той же разности частот может измениться впечатление?',
        'Wie kann sich der Höreindruck bei gleichem Frequenzabstand ändern?',
      ),
      example: [
        t(
          'For 440 and 442 Hz, subtract 440 from 442. The difference is 2 Hz.',
          'Для 440 и 442 Гц вычтите 440 из 442. Разность равна 2 Гц.',
          'Ziehe bei 440 und 442 Hz die kleinere Zahl von der größeren ab. Der Abstand beträgt 2 Hz.',
        ),
        t(
          'Divide 1 by 2. Peaks are 0.5 s apart. In two seconds the five peaks bound four gaps.',
          'Разделите 1 на 2. Между вершинами 0,5 с. За две секунды пять вершин ограничивают четыре промежутка.',
          'Teile 1 durch 2. Die Maxima liegen 0,5 s auseinander. Fünf Maxima begrenzen in zwei Sekunden vier Abstände.',
        ),
        t(
          'Change the difference to +32 Hz. Save the pair as A. Compare its short time window with the earlier one.',
          'Установите отклонение +32 Гц. Запомните пару как A. Сравните короткий участок графика с предыдущим.',
          'Stelle die Abweichung auf +32 Hz. Merke dir das Paar als A. Vergleiche den kurzen Zeitausschnitt mit dem vorherigen.',
        ),
        t(
          'Set the first frequency to 880 Hz. The second is now 912 Hz. The gap stays 32 Hz. Compare these pairs and report what you notice or what the graphs establish.',
          'Выберите для первого тона 880 Гц. Второй теперь равен 912 Гц. Разность по-прежнему 32 Гц. Сравните пары и опишите впечатление или вывод по графикам.',
          'Wähle für den ersten Ton 880 Hz. Der zweite liegt nun bei 912 Hz. Der Abstand bleibt 32 Hz. Vergleiche die Paare und beschreibe deinen Eindruck oder deinen Befund aus den Kurven.',
        ),
      ],
      listen: t(
        'Compare slow pulses with the faster pair. Then listen for a change in colour when the second harmonics enter.',
        'Сопоставьте медленную пульсацию и более быструю пару. Затем проследите за окраской звука при добавлении вторых гармоник.',
        'Vergleiche langsame Schwankungen mit dem schnelleren Paar. Achte danach auf die Klangfarbe mit den zweiten Teiltönen.',
      ),
      mistake: t(
        'A 32 Hz gap is a calculation. Roughness is a possible description. Liking that sound is a further judgment.',
        'Разность 32 Гц — результат вычисления. Шероховатость — возможное описание. Нравится ли вам звук — отдельная оценка.',
        '32 Hz Abstand sind ein Rechenergebnis. Rauigkeit ist eine mögliche Beschreibung. Ob dir der Klang gefällt, ist ein eigenes Urteil.',
      ),
      takeaways: [
        t(
          'Count gaps between peaks and check the time scale.',
          'Считайте промежутки между вершинами и сверяйте масштаб времени.',
          'Zähle die Abstände zwischen Maxima und prüfe die Zeitskala.',
        ),
        t(
          'Name the partials and register before comparing sounds.',
          'Перед сравнением назовите составляющие звука и регистр.',
          'Benenne vor dem Vergleich die Teiltöne und die Lage.',
        ),
        t(
          'Specify the style rule or the listener’s judgment.',
          'Уточняйте, о каком правиле стиля или суждении слушателя идёт речь.',
          'Benenne die Stilregel oder das Urteil der hörenden Person.',
        ),
      ],
    },
    sourceId: 'source-231',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Keep a pair as A, change one setting and compare A with the current pair. Read the spectra and envelopes or try the sound at low volume.',
      'Запомните пару как A, измените одну настройку и сравните A с текущей парой. Прочитайте спектры и огибающие или послушайте на небольшой громкости.',
      'Merke dir ein Paar als A, ändere eine Einstellung und vergleiche A mit dem aktuellen Paar. Lies die Spektren und Hüllkurven oder höre leise zu.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-beats',
      label: t(
        'Measure and describe a pair',
        'Измерьте и опишите пару',
        'Miss und beschreibe ein Tonpaar',
      ),
      sourceIds: [
        'source-073',
        'source-074',
        'source-231',
        'source-232',
        'source-233',
        'source-234',
        'source-235',
        'source-236',
      ],
    },
  ],
  concepts,
};
export default content;
