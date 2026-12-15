import { localizedText as t } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const terms: Concept[] = [
  {
    id: 'Major scale',
    order: 160,
    sourceId: 'source-090',
    title: t('Major scale', 'Мажорная гамма', 'Durtonleiter'),
    body: t(
      'Seven degrees followed by the tonic an octave higher. The half steps fall between 3 and 4 and between 7 and 8. In D major this places F♯ on 3 and C♯ on 7.',
      'Семь ступеней и повтор тоники октавой выше. Полутоны приходятся на III–IV и VII–VIII ступени. В [[ре]] мажоре поэтому на III ступени стоит [[фа-диез]], на VII — [[до-диез]].',
      'Sieben Stufen, gefolgt vom Grundton eine Oktave höher. Die Halbtonschritte liegen zwischen 3 und 4 sowie 7 und 8. In D-Dur stehen dadurch Fis auf Stufe 3 und Cis auf Stufe 7.',
    ),
  },
  {
    id: 'Natural minor scale',
    order: 161,
    sourceId: 'source-091',
    title: t('Natural minor scale', 'Натуральный минор', 'Natürliches Moll'),
    body: t(
      'The form of minor given by the key signature. Half steps fall between 2 and 3 and between 5 and 6. In A minor the last step from G up to A is a whole tone.',
      'Вид минора, соответствующий ключевым знакам. Полутоны лежат между II и III, V и VI ступенями. В [[ля]] миноре от [[соль]] вверх к [[ля]] — целый тон.',
      'Diese Mollform entspricht der Vorzeichnung. Halbtonschritte liegen zwischen 2 und 3 sowie 5 und 6. In a-Moll liegt zwischen G und dem höheren A ein Ganzton.',
    ),
  },
  {
    id: 'Harmonic minor scale',
    order: 162,
    sourceId: 'source-091',
    title: t(
      'Harmonic minor scale',
      'Гармонический минор',
      'Harmonisches Moll',
    ),
    body: t(
      'Raising degree 7 of natural minor by a semitone creates a leading tone. In A harmonic minor F to G♯ spans three semitones, an augmented second. G♯ to A spans one.',
      'VII ступень натурального минора повышают на полутон. В гармоническом [[ля]] миноре между [[фа]] и [[соль-диез]] — увеличенная секунда, три полутона. От [[соль-диез]] к [[ля]] остаётся полутон.',
      'Die siebte Stufe von natürlichem Moll wird um einen Halbton zum Leitton erhöht. In harmonischem a-Moll bilden F und Gis eine übermäßige Sekunde von drei Halbtönen. Von Gis bis A bleibt ein Halbton.',
    ),
  },
  {
    id: 'Melodic minor scale',
    order: 163,
    sourceId: 'source-091',
    furtherSourceIds: ['source-099'],
    title: t('Melodic minor scale', 'Мелодический минор', 'Melodisches Moll'),
    body: t(
      'In the classical scale exercise, degrees 6 and 7 rise by a semitone on the way up. The natural form returns on the way down. In A minor compare E–F♯–G♯–A with A–G–F–E.',
      'В классическом упражнении при движении вверх VI и VII ступени повышают на полутон. Вниз возвращается натуральный вид. В [[ля]] миноре сравните [[ми]]–[[фа-диез]]–[[соль-диез]]–[[ля]] и [[ля]]–[[соль]]–[[фа]]–[[ми]].',
      'In der klassischen Tonleiterübung sind aufwärts Stufe 6 und 7 um einen Halbton erhöht. Abwärts gilt natürliches Moll. Vergleiche in a-Moll E–Fis–Gis–A mit A–G–F–E.',
    ),
  },
  {
    id: 'Circle of fifths',
    order: 164,
    sourceId: 'source-090',
    furtherSourceIds: ['source-091', 'source-096'],
    title: t('Circle of fifths', 'Квинтовый круг', 'Quintenzirkel'),
    aliases: t(
      'Circle of fourths when read in reverse',
      'Кварто-квинтовый круг',
      'Quartenzirkel in Gegenrichtung',
    ),
    body: t(
      'A map of keys ordered by perfect fifths. C–G–D major adds F♯ and then C♯. Neighbouring major scales share six of seven notes before enharmonic respelling. In equal temperament twelve steps return to the starting pitch class.',
      'Тональности расположены по чистым квинтам. В ряду [[до]]–[[соль]]–[[ре]] мажор прибавляются [[фа-диез]], затем [[до-диез]]. У соседних мажорных гамм шесть общих звуков из семи до энгармонической замены. В равномерной темперации за двенадцать шагов возвращаемся к исходному классу высоты.',
      'Anordnung von Tonarten in reinen Quinten. Von C-Dur über G-Dur nach D-Dur kommen Fis und dann Cis hinzu. Vor einer enharmonischen Umdeutung haben benachbarte Durtonleitern sechs von sieben Tönen gemeinsam. Zwölf Schritte führen in gleichstufiger Stimmung zur selben Tonklasse zurück.',
    ),
  },
  {
    id: 'Relative keys',
    order: 165,
    sourceId: 'source-091',
    furtherSourceIds: ['source-096'],
    title: t('Relative keys', 'Параллельные тональности', 'Paralleltonarten'),
    body: t(
      'One major and one minor key sharing a signature. The minor tonic lies a minor third below the major tonic. G major and E minor share F♯. Parallel keys in English instead share a tonic, as in G major and G minor.',
      'Мажор и минор с одинаковыми ключевыми знаками. Тоника минора на малую терцию ниже тоники мажора. У [[соль]] мажора и [[ми]] минора при ключе [[фа-диез]]. [[Соль]] мажор и [[соль]] минор с общей тоникой называются одноимёнными.',
      'Eine Dur- und eine Molltonart mit gleicher Vorzeichnung. Der Mollgrundton liegt eine kleine Terz unter dem Durgrundton. G-Dur und e-Moll teilen sich Fis. G-Dur und g-Moll heißen gleichnamige Tonarten.',
    ),
  },
  {
    id: 'Tonic',
    order: 166,
    sourceId: 'source-091',
    furtherSourceIds: ['source-094'],
    title: t('Tonic', 'Тоника', 'Grundton einer Tonart'),
    body: t(
      'Degree 1 and the tonal centre in these melodies. Try singing it after the phrase stops. A repeated point of rest is a clue. The opening note alone is insufficient evidence.',
      'Первая ступень и ладовая опора в этих мелодиях. Попробуйте спеть её после остановки фразы. Прислушайтесь, к какому звуку возвращается мелодия в местах покоя. Одной начальной ноты для вывода мало.',
      'Erste Stufe und tonales Zentrum dieser Melodien. Singe sie nach dem Ende der Phrase. Achte auf wiederkehrende Ruhepunkte. Der erste Ton allein reicht als Beleg nicht aus.',
    ),
  },
  {
    id: 'Solmization',
    order: 167,
    sourceId: 'source-093',
    furtherSourceIds: ['source-090', 'source-091', 'source-094', 'source-095'],
    title: t('Solmization', 'Сольмизация', 'Solmisation'),
    body: t(
      'Singing with syllables. Around 1032 Guido of Arezzo described a six-syllable method beginning with ut. This workshop uses modern movable do with seven degrees. Do follows the tonic, so it names D in D major.',
      'Пение на слоги. Около 1032 года Гвидо Аретинский описал метод с шестью слогами, начиная с ut. В упражнении с подвижным do слоги называют семь ступеней. В [[ре]] мажоре слог do соответствует звуку [[ре]]. Русские названия нот остаются неизменными.',
      'Singen mit Silben. Um 1032 beschrieb Guido von Arezzo eine Methode mit sechs Silben, beginnend mit ut. In der heutigen relativen Solmisation dieser Übung bezeichnet do die erste von sieben Stufen. In D-Dur steht do also für D.',
    ),
  },
  {
    id: 'Leading tone',
    order: 168,
    sourceId: 'source-090',
    furtherSourceIds: ['source-091'],
    title: t('Leading tone', 'Нижний вводный тон', 'Leitton'),
    body: t(
      'Here the seventh degree a semitone below the tonic. Sing B–C in C major, then G♯–A in A harmonic minor. In A natural minor G is a whole tone below A.',
      'Здесь рассматриваем VII ступень на полутон ниже тоники. Спойте [[си]]–[[до]] в [[до]] мажоре и [[соль-диез]]–[[ля]] в гармоническом [[ля]] миноре. В натуральном [[ля]] миноре [[соль]] ниже [[ля]] на целый тон.',
      'Hier die siebte Stufe einen Halbton unter dem Grundton. Singe H–C in C-Dur und Gis–A in harmonischem a-Moll. In natürlichem a-Moll liegt G einen Ganzton unter A.',
    ),
  },
].map(
  (term): Concept => ({
    ...term,
    version: 1,
    scopeId: 'western-notation',
    prerequisites: [],
    locales: ['en', 'ru', 'de'],
    topicId: 'scales',
    reference: false,
    relatedTopics: ['intervals', 'accidental-scope'],
  }),
);

const content: TopicBundle = {
  topic: {
    id: 'scales',
    version: 3,
    scopeId: 'western-notation',
    prerequisites: ['sound', 'enharmonics', 'tempo'],
    locales: ['en', 'ru', 'de'],
    kind: 'concept',
    module: 'F07',
    roadmapIds: ['033', '034', '035', '036', '037', '038'],
    lessonIds: ['scales'],
    experimentIds: ['scales'],
    exerciseIds: ['study-scales'],
    conceptIds: ['Scale', ...terms.map((term) => term.id)],
  },
  lesson: {
    id: 'scales',
    version: 4,
    scopeId: 'western-notation',
    prerequisites: [],
    locales: ['en', 'ru', 'de'],
    topicId: 'scales',
    title: {
      en: 'Scales & modes',
      ru: 'Гаммы и лады',
      de: 'Tonleitern & Modi',
    },
    category: {
      en: 'Melody',
      ru: 'Мелодия',
      de: 'Melodie',
    },
    summary: {
      en: 'Build major and minor scales, read key signatures and sing a degree from a remembered tonic.',
      ru: 'Стройте мажорные и минорные гаммы, определяйте ключевые знаки и пойте ступени, удерживая в памяти тонику.',
      de: 'Bilde Dur- und Molltonleitern, lies Vorzeichnungen und singe Stufen mit dem Grundton im Gedächtnis.',
    },
    formula: {
      en: 'Major scale steps, in semitones: 2 – 2 – 1 – 2 – 2 – 2 – 1',
      ru: 'Шаги мажорной гаммы в полутонах: 2 – 2 – 1 – 2 – 2 – 2 – 1',
      de: 'Schritte der Durtonleiter in Halbtönen: 2 – 2 – 1 – 2 – 2 – 2 – 1',
    },
    paragraphs: [
      {
        en: 'A scale orders a collection of pitches. A major scale follows a repeating pattern of whole tones and semitones. A mode also concerns how a tonal centre and characteristic notes are heard; it is more than starting a familiar scale on another note.',
        ru: 'Звукоряд — это ряд звуков, расположенных по высоте. Мажорная гамма следует определённой последовательности тонов и полутонов. Лад связан также с ощущением опоры и характерных ступеней: это больше, чем начало знакомой гаммы с другой ноты.',
        de: 'Eine Tonleiter ordnet eine Auswahl von Tonhöhen. Die Durtonleiter folgt einer wiederkehrenden Folge von Ganz- und Halbtonschritten. Ein Modus betrifft auch die Wahrnehmung eines tonalen Zentrums und charakteristischer Töne; er ist mehr als eine bekannte Tonleiter mit einem anderen Anfangston.',
      },
      {
        en: 'Try major, natural minor, Dorian and pentatonic collections in the lab. The blues example is a six-note equal-tempered simplification. Expressive blue notes are not restricted to fixed piano-key pitches.',
        ru: 'Сравните мажор, натуральный минор, дорийский лад и пентатонику. Блюзовый пример — упрощённый шестиступенный звукоряд в равномерной темперации. Выразительные блюзовые ноты не ограничены фиксированными высотами клавиш.',
        de: 'Probiere Dur, natürliches Moll, Dorisch und pentatonische Tonleitern im Labor aus. Das Bluesbeispiel ist eine gleichstufige Vereinfachung mit sechs Tönen. Ausdrucksvolle Blue Notes sind nicht auf feste Klaviertonhöhen beschränkt.',
      },
      {
        en: 'Use each letter once before repeating the tonic. In D major the first two whole steps lead from D through E to F♯. G♭ would sound the same in equal temperament, but it would skip F and repeat G when the fourth degree arrives.',
        ru: 'До повторения тоники используйте каждую ступень один раз. В ре мажоре первые два тона ведут от ре через ми к фа-диез. На равномерно темперированном фортепиано соль-бемоль прозвучит так же, но тогда вы пропустите фа и дважды напишете соль.',
        ruMarkup:
          'До повторения тоники используйте каждую ступень один раз. В [[ре]] мажоре первые два тона ведут от [[ре]] через [[ми]] к [[фа-диез]]. На равномерно темперированном фортепиано [[соль-бемоль]] прозвучит так же, но тогда вы пропустите [[фа]] и дважды напишете [[соль]].',
        de: 'Verwende jeden Stammton einmal, bevor sich der Grundton wiederholt. In D-Dur führen zwei Ganztonschritte von D über E zu Fis. Ges klingt in gleichstufiger Stimmung genauso, doch dann fehlt der Stammton F und G tritt zweimal auf.',
      },
      t(
        'Number the degrees from the tonic, the note that sounds like a point of rest. In major, steps 3–4 and 7–8 span one semitone. The others span two. In D major this gives D E F♯ G A B C♯ D. F♯ and C♯ are the key signature. The last sharp lies a semitone below the tonic.',
        'Считайте ступени от тоники — звука, к которому мелодия приходит как к опоре. В мажоре между III и IV, VII и VIII ступенями по полутону. Остальные шаги равны тону. В [[ре]] мажоре получаем [[ре]], [[ми]], [[фа-диез]], [[соль]], [[ля]], [[си]], [[до-диез]], [[ре]]. При ключе два знака, [[фа-диез]] и [[до-диез]]. Последний диез на полутон ниже тоники.',
        'Zähle die Stufen vom Grundton, dem Ruhepunkt der Melodie. In Dur liegt je ein Halbton zwischen 3 und 4 sowie 7 und 8. Alle anderen Schritte sind Ganztöne. D-Dur ergibt D E Fis G A H Cis D. Die Vorzeichnung enthält Fis und Cis. Das letzte Kreuz bezeichnet den Ton einen Halbton unter dem Grundton.',
      ),
      t(
        'The circle of fifths groups keys by signature. From C major go up a perfect fifth to G major and then D major. Each step clockwise adds one sharp or removes one flat. The order of sharps is F C G D A E B. Go the other way to add flats in reverse order, B E A D G C F. C major has no signs. F major has B♭ alone. With two or more flats, the next-to-last flat names the major tonic.',
        'Квинтовый круг связывает тональности по ключевым знакам. От [[до]] мажора поднимитесь на чистую квинту к [[соль]] мажору и ещё на квинту к [[ре]] мажору. Шаг по часовой стрелке добавляет диез или убирает бемоль. Порядок диезов — [[фа]], [[до]], [[соль]], [[ре]], [[ля]], [[ми]], [[си]]. В обратном направлении добавляйте бемоли в порядке [[си]], [[ми]], [[ля]], [[ре]], [[соль]], [[до]], [[фа]]. В [[до]] мажоре знаков нет, в [[фа]] мажоре один [[си-бемоль]]. При двух и более бемолях предпоследний называет тонику мажора.',
        'Der Quintenzirkel ordnet Tonarten nach Vorzeichnungen. Gehe von C-Dur eine reine Quinte aufwärts nach G-Dur, dann weiter nach D-Dur. Im Uhrzeigersinn kommt ein Kreuz dazu oder ein Be fällt weg. Die Kreuze stehen in der Reihenfolge F C G D A E H. In Gegenrichtung kommen die Be-Zeichen in umgekehrter Reihenfolge hinzu, H E A D G C F. C-Dur hat keine Vorzeichen, F-Dur nur B. Bei mindestens zwei Be-Zeichen nennt das vorletzte den Durgrundton.',
      ),
      t(
        'A signature alone cannot settle the tonic. C major and A minor share an empty signature. Find the relative minor on degree 6 of major, a minor third below the upper tonic. Compare points of rest at several phrase endings. An opening or closing note is a clue, never a guarantee.',
        'По одним ключевым знакам тонику не определить. В [[до]] мажоре и [[ля]] миноре знаков нет. Тоника параллельного минора — VI ступень мажора, на малую терцию ниже верхней тоники. Найдите места покоя в окончаниях нескольких фраз. Первая или последняя нота даёт подсказку, но сама по себе ничего не доказывает.',
        'Die Vorzeichnung allein verrät den Grundton nicht. C-Dur und a-Moll haben keine Vorzeichen. Der Grundton der parallelen Molltonart liegt auf Stufe 6 der Durtonleiter, eine kleine Terz unter dem oberen Grundton. Vergleiche die Ruhepunkte mehrerer Phrasen. Der erste oder letzte Ton ist ein Hinweis, kein Beweis.',
      ),
      t(
        'Natural minor rises by 2–1–2–2–1–2–2 semitones. A minor ends E F G A. Raise degree 7 for harmonic minor and sing E F G♯ A. The three semitones from F to G♯ lead to a single semitone from G♯ to A. These changes use local accidentals. The key signature stays the same.',
        'Натуральный минор идёт вверх шагами 2–1–2–2–1–2–2 в полутонах. В [[ля]] миноре последние звуки — [[ми]], [[фа]], [[соль]], [[ля]]. Для гармонического минора повысьте VII ступень на полутон и спойте [[ми]], [[фа]], [[соль-диез]], [[ля]]. После трёх полутонов от [[фа]] к [[соль-диез]] остаётся один до [[ля]]. Повышение обозначают случайным знаком. Ключевые знаки сохраняются.',
        'Natürliches Moll steigt in Halbtonschritten von 2–1–2–2–1–2–2. In a-Moll endet es mit E F G A. Erhöhe für harmonisches Moll Stufe 7 um einen Halbton und singe E F Gis A. Auf drei Halbtöne von F bis Gis folgt ein Halbton von Gis bis A. Die Erhöhung steht als Versetzungszeichen vor der Note. Die Vorzeichnung bleibt gleich.',
      ),
      t(
        'For melodic minor in this classical exercise, raise both 6 and 7 going up. E F♯ G♯ A gives two whole steps and a semitone. Descend A G F E as in natural minor. Composed melodies can use these degrees more freely. Compare all three forms on one tonic.',
        'Для мелодического минора в этом классическом упражнении вверх повысьте VI и VII ступени. В ряду [[ми]], [[фа-диез]], [[соль-диез]], [[ля]] два тона и полутон. Вниз спойте [[ля]], [[соль]], [[фа]], [[ми]], как в натуральном миноре. В произведениях эти ступени встречаются и в других сочетаниях. Сравните три вида минора от одной тоники.',
        'Erhöhe in dieser klassischen Übung für melodisches Moll aufwärts die Stufen 6 und 7. E Fis Gis A ergibt zwei Ganztöne und einen Halbton. Singe abwärts A G F E wie in natürlichem Moll. Komponierte Melodien verwenden diese Stufen auch in anderen Kombinationen. Vergleiche die drei Formen vom selben Grundton aus.',
      ),
      t(
        'Sing in a comfortable octave. First sing along, then hear only the tonic. Keep it in mind while you sing 1–3–5–3–2 and finish on 1. In movable-do solfège, do always means degree 1. In D major sing do–mi–sol–mi–re–do on D–F♯–A–F♯–E–D. Use the numbers or follow the notes silently if you prefer.',
        'Пойте в удобной октаве. Сначала подпевайте, затем оставьте для опоры только тонику. Удерживайте её в памяти, пока поёте 1–3–5–3–2, и закончите на 1. В относительной сольмизации слог do всегда означает I ступень. В [[ре]] мажоре на звуках [[ре]]–[[фа-диез]]–[[ля]]–[[фа-диез]]–[[ми]]–[[ре]] спойте do–mi–sol–mi–re–do. Можно считать ступени или молча проследить их по схеме.',
        'Singe in einer bequemen Oktave. Singe erst mit, höre dann nur den Grundton. Behalte ihn im Gedächtnis, singe 1–3–5–3–2 und ende auf 1. In der relativen Solmisation steht do immer für Stufe 1. Singe in D-Dur do–mi–sol–mi–re–do auf D–Fis–A–Fis–E–D. Du kannst auch Stufen zählen oder den Tönen stumm folgen.',
      ),
    ],
    guide: {
      question: {
        en: 'Why do C major and C Dorian sound different when both run from C up to the next C?',
        ru: 'Почему до мажор и дорийский лад от до звучат по-разному, хотя оба начинаются и заканчиваются нотой до?',
        de: 'Warum klingen C-Dur und Dorisch auf C verschieden, obwohl beide von C bis zum nächsten C laufen?',
        ruMarkup:
          'Почему [[до]] мажор и дорийский лад от [[до]] звучат по-разному, хотя оба начинаются и заканчиваются нотой [[до]]?',
      },
      example: [
        {
          en: 'Start on C. The major scale begins with two steps of 2 semitones each: two semitones above C is D, and two more bring you to E.',
          ru: 'Начните с ноты до. Мажорная гамма начинается с двух шагов по 2 полутона: на два полутона выше до находится ре, ещё на два выше — ми.',
          de: 'Beginne bei C. Die Durtonleiter beginnt mit zwei Schritten von je 2 Halbtönen: Zwei Halbtöne über C liegt D, zwei weitere führen zu E.',
          ruMarkup:
            'Начните с ноты [[до]]. Мажорная гамма начинается с двух шагов по 2 полутона: на два полутона выше [[до]] находится [[ре]], ещё на два выше — [[ми]].',
        },
        {
          en: 'The third step is 1 semitone: from E to F. The next three steps, 2 – 2 – 2, give G, A and B.',
          ru: 'Третий шаг равен одному полутону: от ми к фа. Следующие три шага, 2 – 2 – 2, дают соль, ля и си.',
          de: 'Der dritte Schritt ist 1 Halbton: von E nach F. Die nächsten drei Schritte, 2 – 2 – 2, ergeben G, A und H.',
          ruMarkup:
            'Третий шаг равен одному полутону: от [[ми]] к [[фа]]. Следующие три шага, 2 – 2 – 2, дают [[соль]], [[ля]] и [[си]].',
        },
        {
          en: 'The last step is 1 semitone again: from B to C. You now have the C major scale: C D E F G A B C.',
          ru: 'Последний шаг снова равен одному полутону: от си к до. Получилась гамма до мажор: до, ре, ми, фа, соль, ля, си, до.',
          de: 'Der letzte Schritt ist wieder 1 Halbton: von H nach C. Damit hast du die C-Dur-Tonleiter: C D E F G A H C.',
          ruMarkup:
            'Последний шаг снова равен одному полутону: от [[си]] к [[до]]. Получилась гамма [[до]] мажор: [[до]], [[ре]], [[ми]], [[фа]], [[соль]], [[ля]], [[си]], [[до]].',
        },
        {
          en: 'Number the degrees from the tonic, C. The third degree is E and the seventh degree is B.',
          ru: 'Пронумеруйте ступени, начиная с тоники до. Третья ступень — ми, седьмая — си.',
          de: 'Nummeriere die Stufen vom Grundton C aus. Die dritte Stufe ist E, die siebte H.',
          ruMarkup:
            'Пронумеруйте ступени, начиная с тоники [[до]]. Третья ступень — [[ми]], седьмая — [[си]].',
        },
        {
          en: 'In the C Dorian example exactly these two degrees are a semitone lower, E♭ and B♭. The tonic is still C.',
          ru: 'В примере «Дорийский лад от до» именно эти две ступени звучат на полутон ниже: ми-бемоль и си-бемоль. Тоника по-прежнему до.',
          de: 'Im Beispiel „Dorisch auf C“ liegen genau diese beiden Stufen einen Halbton tiefer: Es und B. Der Grundton bleibt C.',
          ruMarkup:
            'В примере «Дорийский лад от [[до]]» именно эти две ступени звучат на полутон ниже: [[ми-бемоль]] и [[си-бемоль]]. Тоника по-прежнему [[до]].',
        },
      ],
      listen: {
        en: 'Play C major, then C Dorian. Both run from C4 up to C5. Listen especially to the third and seventh degrees: C major has E and B there, C Dorian has E♭ and B♭. All the other notes are the same.',
        ru: 'Послушайте «До мажор», затем «Дорийский лад от до». Оба примера поднимаются от до первой октавы к до второй. Особенно вслушайтесь в третью и седьмую ступени: в до мажоре это ми и си, в дорийском ладу — ми-бемоль и си-бемоль. Остальные звуки совпадают.',
        de: 'Spiele C-Dur und danach Dorisch auf C. Beide laufen von c′ bis c″. Achte besonders auf die dritte und siebte Stufe: In C-Dur sind es E und H, in Dorisch auf C sind es Es und B. Alle übrigen Töne sind gleich.',
        ruMarkup:
          'Послушайте «[[До]] мажор», затем «Дорийский лад от [[до]]». Оба примера поднимаются от [[до]] первой октавы к [[до]] второй. Особенно вслушайтесь в третью и седьмую ступени: в [[до]] мажоре это [[ми]] и [[си]], в дорийском ладу — [[ми-бемоль]] и [[си-бемоль]]. Остальные звуки совпадают.',
      },
      mistake: {
        en: 'It is easy to think a mode is just a familiar scale started on another note. It is more than that: a mode also concerns how a tonal centre and characteristic notes are heard. In the two examples the tonic stays C, and the third and seventh degrees change.',
        ru: 'Лад легко принять за знакомую гамму, просто начатую с другой ноты. Но лад — это больше: он связан также с ощущением опоры и характерных ступеней. В двух примерах тоника остаётся прежней, до, а меняются третья и седьмая ступени.',
        de: 'Es liegt nahe, einen Modus für eine bekannte Tonleiter zu halten, die bloß mit einem anderen Ton beginnt. Er ist mehr: Ein Modus betrifft auch die Wahrnehmung eines tonalen Zentrums und charakteristischer Töne. In den beiden Beispielen bleibt der Grundton C, und die dritte und siebte Stufe ändern sich.',
        ruMarkup:
          'Лад легко принять за знакомую гамму, просто начатую с другой ноты. Но лад — это больше: он связан также с ощущением опоры и характерных ступеней. В двух примерах тоника остаётся прежней, [[до]], а меняются третья и седьмая ступени.',
      },
      takeaways: [
        {
          en: 'A scale is an ordered collection of pitches; on its own it does not describe a complete musical tradition.',
          ru: 'Звукоряд — это ряд звуков, расположенных по высоте; сам по себе он не описывает музыкальную традицию целиком.',
          de: 'Eine Tonleiter ist eine geordnete Auswahl von Tonhöhen; allein beschreibt sie keine vollständige musikalische Tradition.',
        },
        {
          en: 'The major scale follows the steps 2 – 2 – 1 – 2 – 2 – 2 – 1 in semitones; from C that gives C D E F G A B C.',
          ru: 'Шаги мажорной гаммы в полутонах: 2 – 2 – 1 – 2 – 2 – 2 – 1; от до получается до, ре, ми, фа, соль, ля, си, до.',
          de: 'Die Durtonleiter folgt in Halbtönen den Schritten 2 – 2 – 1 – 2 – 2 – 2 – 1; von C aus ergibt das C D E F G A H C.',
          ruMarkup:
            'Шаги мажорной гаммы в полутонах: 2 – 2 – 1 – 2 – 2 – 2 – 1; от [[до]] получается [[до]], [[ре]], [[ми]], [[фа]], [[соль]], [[ля]], [[си]], [[до]].',
        },
        {
          en: 'A mode is more than a familiar scale started on another note: it also concerns the tonal centre and characteristic notes.',
          ru: 'Лад — это больше, чем знакомая гамма, начатая с другой ноты: он связан также с ощущением опоры и характерных ступеней.',
          de: 'Ein Modus ist mehr als eine bekannte Tonleiter mit einem anderen Anfangston: Er betrifft auch das tonale Zentrum und charakteristische Töne.',
        },
        {
          en: 'In the examples, C major and C Dorian share the tonic C and differ in the third and seventh degrees.',
          ru: 'В примерах до мажор и дорийский лад от до имеют общую тонику и различаются третьей и седьмой ступенями.',
          de: 'In den Beispielen haben C-Dur und Dorisch auf C denselben Grundton und unterscheiden sich in der dritten und siebten Stufe.',
          ruMarkup:
            'В примерах [[до]] мажор и дорийский лад от [[до]] имеют общую тонику и различаются третьей и седьмой ступенями.',
        },
      ],
    },
    sourceId: 'source-046',
    experimentId: 'scales',
  },
  experiment: {
    id: 'scales',
    version: 1,
    scopeId: 'western-notation',
    prerequisites: [],
    locales: ['en', 'ru', 'de'],
    topicId: 'scales',
    instructions: {
      en: 'Use the same tonic for major and Dorian. Listen especially to the third and seventh scale degrees.',
      ru: 'Сравните мажор и дорийский лад от одной тоники. Обратите внимание на третью и седьмую ступени.',
      de: 'Wähle für Dur und Dorisch denselben Grundton. Achte besonders auf die dritte und siebte Stufe.',
    },
    engine: 'sound-lab',
    preset: {
      hz: 261.625565,
      wave: 'triangle',
    },
  },
  exercises: [
    {
      id: 'study-scales',
      version: 2,
      scopeId: 'western-notation',
      prerequisites: [],
      locales: ['en', 'ru', 'de'],
      topicId: 'scales',
      kind: 'study',
      label: {
        en: 'Complete a major scale',
        ru: 'Дополните мажорную гамму',
        de: 'Ergänze die Durtonleiter',
      },
      sourceIds: [
        'source-046',
        'source-090',
        'source-091',
        'source-092',
        'source-093',
        'source-094',
        'source-095',
        'source-096',
        'source-097',
        'source-098',
        'source-099',
      ],
    },
  ],
  concepts: [
    {
      id: 'Scale',
      version: 3,
      scopeId: 'western-notation',
      prerequisites: [],
      locales: ['en', 'ru', 'de'],
      topicId: 'scales',
      order: 53,
      reference: false,
      sourceId: 'source-046',
      furtherSourceIds: [
        'source-090',
        'source-091',
        'source-092',
        'source-097',
        'source-098',
      ],
      title: {
        en: 'Scale',
        ru: 'Звукоряд',
        de: 'Tonleiter',
      },
      body: {
        en: 'An ordered collection of pitches. A scale alone does not describe a complete musical tradition.',
        ru: 'Ряд звуков, расположенных по высоте. Сам по себе звукоряд не описывает музыкальную традицию целиком.',
        de: 'Eine geordnete Auswahl von Tonhöhen. Eine Tonleiter allein beschreibt keine vollständige musikalische Tradition.',
      },
    },
    ...terms,
  ],
};
export default content;
