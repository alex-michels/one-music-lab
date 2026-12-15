import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'modal-center';
const shared = {
  version: 1,
  scopeId: 'pitch-collections',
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
    relatedTopics: ['scales', 'listening-context', 'neumes'],
  };
}
const concepts = [
  term(
    661,
    'concept-661',
    t('Tetrachord', 'Тетрахорд', 'Tetrachord'),
    t('four-note segment', 'четыре соседние ступени', 'Viertonausschnitt'),
    t(
      'Four consecutive notes of a scale in a common modern teaching usage. The stricter definition requires a perfect fourth between the outer notes. C–D–E–F qualifies under both definitions. C–D–E–F♯ spans an augmented fourth.',
      'В одном из современных учебных значений это четыре соседние ступени гаммы. Более строгое определение требует между крайними звуками чистую кварту. [[До]]–[[ре]]–[[ми]]–[[фа]] подходит в обоих случаях. От [[до]] до [[фа-диез]] кварта увеличенная.',
      'In einer heutigen Unterrichtspraxis vier aufeinanderfolgende Töne einer Skala. Die engere Definition verlangt eine reine Quarte zwischen den Außentönen. C–D–E–F erfüllt beide Bedingungen. Von C bis Fis ist es eine übermäßige Quarte.',
    ),
    'source-591',
    ['source-592'],
  ),
  term(
    662,
    'concept-662',
    t(
      'Diatonic collection',
      'Диатонический звукосостав',
      'Diatonischer Tonvorrat',
    ),
    t('diatonic set', 'набор звуков диатоники', 'diatonische Tonmenge'),
    t(
      'Here, the seven pitch classes of a major scale in any order. D Dorian and C major use the same seven. To identify the mode you also need a centre.',
      'Здесь семь высотных классов мажорной гаммы в любом порядке. У дорийского от [[ре]] и [[до]] мажора все семь совпадают. Для определения лада нужен ещё и центр.',
      'Hier die sieben Tonklassen einer Durtonleiter in beliebiger Reihenfolge. D-Dorisch und C-Dur teilen alle sieben. Um den Modus zu bestimmen, brauchst du auch ein Zentrum.',
    ),
    'source-593',
    ['source-092'],
  ),
  term(
    663,
    'concept-663',
    t('Modal centre', 'Ладовый центр', 'Modales Zentrum'),
    t(
      'centricity, pitch centre',
      'центральный тон, устой',
      'Zentralton, Bezugston',
    ),
    t(
      'A pitch that other pitches seem to refer back to. Long values, returns and a prominent register can draw attention to it. A listener can hear a centre even without a major or minor cadence.',
      'Звук, с которым соотносятся остальные. Его могут выделять длительность, возвращения и заметный регистр. Центр можно услышать и без мажорной или минорной каденции.',
      'Ein Ton, auf den andere Töne bezogen wirken. Dauer, Wiederkehr und eine auffällige Lage können ihn hervorheben. Ein Zentrum kann auch ohne Dur- oder Mollkadenz hörbar sein.',
    ),
    'source-595',
    ['source-594', 'source-602'],
  ),
  term(
    664,
    'concept-664',
    t(
      'Modern diatonic mode',
      'Современный диатонический лад',
      'Moderner diatonischer Modus',
    ),
    t('modal scale', 'модус, ладовая гамма', 'Modalskala'),
    t(
      'One of seven ways to relate a diatonic collection to a centre. Rotating the steps gives its scale. To analyse a melody, look for the actual emphasis. Earlier chant modes have their own criteria.',
      'Один из семи способов соотнести диатонический набор звуков с центром. Циклический сдвиг шагов даст гамму. Для разбора мелодии выясните, что в ней выделено. У исторических церковных ладов свои признаки.',
      'Eine von sieben Möglichkeiten, einen diatonischen Vorrat auf ein Zentrum zu beziehen. Zyklische Verschiebung der Schritte ergibt die Skala. Untersuche bei einer Melodie ihre Schwerpunkte. Historische Kirchentöne haben eigene Kriterien.',
    ),
    'source-092',
    ['source-593', 'source-596'],
  ),
  term(
    665,
    'concept-665',
    t('Ionian mode', 'Ионийский лад', 'Ionischer Modus'),
    t(
      'Ionian, major scale',
      'ионийский, натуральный мажор',
      'Ionisch, Durtonleiter',
    ),
    t(
      'The major scale pattern. On white keys the centre is C. Look for half steps from 3 to 4 and 7 to 8. This pattern alone tells you little about the chords of a piece.',
      'Рисунок натурального мажора. На белых клавишах центр [[до]]. Проверьте полутоны 3–4 и 7–8. По одному этому рисунку трудно судить об аккордах пьесы.',
      'Das Muster der Durtonleiter. Auf den weißen Tasten liegt das Zentrum auf C. Prüfe die Halbtonschritte 3–4 und 7–8. Das Muster allein verrät wenig über die Akkorde eines Stücks.',
    ),
    'source-092',
    ['source-593'],
  ),
  term(
    666,
    'concept-666',
    t('Dorian mode', 'Дорийский лад', 'Dorischer Modus'),
    t(
      'Dorian, raised sixth of natural minor',
      'дорийский, высокая шестая ступень минора',
      'Dorisch, hohe Mollsexte',
    ),
    t(
      'A minor third and a major sixth above the centre. On white keys listen for F and B against D. Lowering B to B♭ here gives the natural minor pattern.',
      'От центра малая терция и большая секста. На белых клавишах сравните [[фа]] и [[си]] с опорой [[ре]]. Замените [[си]] на [[си-бемоль]] и получите рисунок натурального минора.',
      'Kleine Terz und große Sexte über dem Zentrum. Beziehe auf den weißen Tasten F und H auf D. Setzt du B an die Stelle von H, erhältst du das Muster von natürlichem Moll.',
    ),
    'source-092',
    ['source-593'],
  ),
  term(
    667,
    'concept-667',
    t('Phrygian mode', 'Фригийский лад', 'Phrygischer Modus'),
    t(
      'Phrygian, low second',
      'фригийский, низкая вторая ступень',
      'Phrygisch, tiefe zweite Stufe',
    ),
    t(
      'Compared with natural minor, degree 2 is a semitone lower. On white keys E to F is the opening half step. B gives a perfect fifth above E.',
      'В сравнении с натуральным минором вторая ступень на полтона ниже. На белых клавишах первый полутон от [[ми]] до [[фа]]. От [[ми]] до [[си]] чистая квинта.',
      'Gegenüber natürlichem Moll liegt die zweite Stufe einen Halbton tiefer. Auf den weißen Tasten ist E–F der erste Halbtonschritt. H liegt eine reine Quinte über E.',
    ),
    'source-092',
    ['source-593'],
  ),
  term(
    668,
    'concept-668',
    t('Lydian mode', 'Лидийский лад', 'Lydischer Modus'),
    t(
      'Lydian, raised fourth',
      'лидийский, высокая четвёртая ступень',
      'Lydisch, erhöhte vierte Stufe',
    ),
    t(
      'Raise degree 4 of major a semitone. On white keys F–G–A–B gives three whole steps. Those four notes span an augmented fourth.',
      'Повысьте четвёртую ступень мажора на полтона. На белых клавишах [[фа]]–[[соль]]–[[ля]]–[[си]] дают подряд три тона. Четвёрка охватывает увеличенную кварту.',
      'Erhöhe die vierte Durstufe um einen Halbton. Auf den weißen Tasten hat F–G–A–H drei Ganztonschritte. Die vier Töne umfassen eine übermäßige Quarte.',
    ),
    'source-092',
    ['source-593', 'source-592'],
  ),
  term(
    669,
    'concept-669',
    t('Mixolydian mode', 'Миксолидийский лад', 'Mixolydischer Modus'),
    t(
      'Mixolydian, lowered seventh',
      'миксолидийский, низкая седьмая ступень',
      'Mixolydisch, tiefe siebte Stufe',
    ),
    t(
      'A major third and a lowered seventh relative to the major scale. With G as centre, the white keys give B for degree 3 and F for degree 7. F to G is a whole step.',
      'Большая терция и пониженная по сравнению с мажором седьмая ступень. От [[соль]] на белых клавишах третья ступень [[си]], седьмая [[фа]]. От [[фа]] до [[соль]] целый тон.',
      'Große Terz und gegenüber Dur erniedrigte siebte Stufe. Auf den weißen Tasten mit Zentrum G ist H die dritte und F die siebte Stufe. Von F nach G geht es einen Ganzton aufwärts.',
    ),
    'source-092',
    ['source-593'],
  ),
  term(
    670,
    'concept-670',
    t('Aeolian mode', 'Эолийский лад', 'Äolischer Modus'),
    t(
      'Aeolian, natural minor scale',
      'эолийский, натуральный минор',
      'Äolisch, natürliches Moll',
    ),
    t(
      'The natural minor pattern. With A as centre, the white keys give a minor sixth up to F. Compare Dorian on A, where F♯ makes the sixth major.',
      'Рисунок натурального минора. От [[ля]] на белых клавишах вверх до [[фа]] малая секста. В дорийском от [[ля]] на месте [[фа]] появляется [[фа-диез]], и секста становится большой.',
      'Das Muster von natürlichem Moll. Auf den weißen Tasten liegt F eine kleine Sexte über A. Vergleiche A-Dorisch mit Fis als großer Sexte.',
    ),
    'source-092',
    ['source-593'],
  ),
  term(
    671,
    'concept-671',
    t('Locrian mode', 'Локрийский лад', 'Lokrischer Modus'),
    t(
      'Locrian, diminished fifth',
      'локрийский, уменьшённая квинта',
      'Lokrisch, verminderte Quinte',
    ),
    t(
      'A minor second and diminished fifth above the centre. With B as centre, C is a semitone away and F is six semitones away. The upper segment F–G–A–B also spans six semitones.',
      'От центра малая секунда и уменьшённая квинта. От [[си]] до [[до]] полутон, от [[си]] до [[фа]] шесть полутонов. Столько же в верхнем отрезке [[фа]]–[[соль]]–[[ля]]–[[си]].',
      'Kleine Sekunde und verminderte Quinte über dem Zentrum. Von H bis C ist es ein Halbton, bis F sind es sechs. Der obere Abschnitt F–G–A–H umfasst ebenfalls sechs Halbtöne.',
    ),
    'source-092',
    ['source-593'],
  ),
  term(
    672,
    'concept-672',
    t('Modern modality', 'Современная модальность', 'Moderne Modalität'),
    t('modal organization', 'модальная организация', 'modale Ordnung'),
    t(
      'Here, a way to describe a line by its centre and characteristic degrees. If D is the point of return, F and B can suggest Dorian. The presence of C among the notes does not also put the tune in C major.',
      'Здесь способ описать мелодию через центр и характерные ступени. При возвращениях к [[ре]] звуки [[фа]] и [[си]] могут подсказать дорийский лад. Одно присутствие [[до]] ещё не даёт второй тональности [[до]] мажор.',
      'Hier eine Beschreibung der Melodie durch Zentrum und prägende Stufen. Bei Rückkehr zu D können F und H auf Dorisch hinweisen. Das Vorkommen von C begründet noch keine zweite Tonart C-Dur.',
    ),
    'source-593',
    ['source-092', 'source-595'],
  ),
  term(
    673,
    'concept-673',
    t(
      'Major–minor tonality',
      'Мажорно-минорная тональность',
      'Dur-Moll-Tonalität',
    ),
    t('tonality, key', 'тональность, тональная система', 'Tonalität, Tonart'),
    t(
      'In this historical usage, a system in which major or minor keys organize the music. A cadence can confirm a tonic. In a wider usage tonality may simply refer to the presence of a key. State which sense you intend.',
      'В этом историческом значении система, где музыку организуют мажорные или минорные тональности. Тонику может подтвердить каденция. В более широком употреблении термин может указывать на само наличие тонального центра. Уточняйте смысл.',
      'In dieser historischen Bedeutung ein System, in dem Dur- und Molltonarten die Musik ordnen. Eine Kadenz kann die Tonika bestätigen. Im weiteren Gebrauch kann Tonalität allein auf das Vorliegen einer Tonart verweisen. Kläre die Bedeutung.',
    ),
    'source-597',
    ['source-602'],
  ),
  term(
    674,
    'concept-674',
    t('Polytonality', 'Политональность', 'Polytonalität'),
    t('simultaneous keys', 'совмещение тональностей', 'gleichzeitige Tonarten'),
    t(
      'Several distinct keys operating at once. This course includes two. Some references reserve the word for more than two. A change of key in succession alone does not meet either definition.',
      'Одновременное действие разных тональностей. Здесь достаточно двух. В части справочников термин оставляют для числа тональностей больше двух. Одна лишь последовательная смена тональностей не отвечает ни одному определению.',
      'Mehrere gleichzeitig wirksame Tonarten. Hier zählen schon zwei. Manche Nachschlagewerke verlangen mehr als zwei. Ein bloßer Wechsel nacheinander erfüllt keine der beiden Definitionen.',
    ),
    'source-598',
    ['source-599'],
  ),
  term(
    675,
    'concept-675',
    t('Bitonality', 'Битональность', 'Bitonalität'),
    t(
      'two concurrent keys',
      'две тональности одновременно',
      'zwei Tonarten zugleich',
    ),
    t(
      'Two different keys at the same time. In the exercise, follow the return to C major in one layer and D major in the other. Different registers alone do not suffice.',
      'Две разные тональности в одно время. В опыте проследите за возвращениями к [[до]] мажору в одном слое и [[ре]] мажору в другом. Различия регистров недостаточно.',
      'Zwei verschiedene Tonarten zur selben Zeit. Verfolge hier die Rückkehr nach C-Dur in einer Schicht und nach D-Dur in der anderen. Verschiedene Register allein genügen nicht.',
    ),
    'source-599',
    ['source-598'],
  ),
  term(
    676,
    'concept-676',
    t('Polychord', 'Полиаккорд', 'Polychord'),
    t('superposed chords', 'наложение аккордов', 'Akkordschichtung'),
    t(
      'A sonority formed by sounding two or more chords together. Two superposed triads describe one moment. To argue for two keys, follow each layer over time.',
      'Созвучие, в котором одновременно звучат несколько аккордов. Два наложенных трезвучия описывают один момент. Чтобы обосновать две тональности, проследите за каждым слоем во времени.',
      'Ein Zusammenklang aus mehreren gleichzeitig erklingenden Akkorden. Zwei übereinandergeschichtete Dreiklänge beschreiben einen Augenblick. Verfolge beide Schichten im Verlauf, um zwei Tonarten zu begründen.',
    ),
    'source-600',
    ['source-598'],
  ),
  term(
    677,
    'concept-677',
    t('Atonality', 'Атональность', 'Atonalität'),
    t('atonal music', 'атональная музыка', 'atonale Musik'),
    t(
      'Here, a cautious description when a governing tonic fails to explain a passage. The term has disputed limits. A local triad or prominent pitch may still occur. One dissonant chord is insufficient evidence.',
      'Здесь осторожная характеристика музыки, где общая тоника не объясняет организацию фрагмента. Границы термина спорны. Возможны отдельное трезвучие и местная опора. Одного диссонанса для вывода мало.',
      'Hier eine vorsichtige Beschreibung, wenn eine übergreifende Tonika den Abschnitt nicht erklärt. Die Grenzen des Begriffs sind umstritten. Lokale Dreiklänge oder hervorgehobene Töne bleiben möglich. Eine Dissonanz allein genügt als Beleg nicht.',
    ),
    'source-601',
    ['source-595', 'source-602'],
  ),
  term(
    678,
    'concept-678',
    t(
      'Authentic and plagal modes',
      'Автентический и плагальный лады',
      'Authentischer und plagaler Kirchenton',
    ),
    t('eight chant modes', 'восемь церковных ладов', 'acht Kirchentöne'),
    t(
      'In the eightfold classification of Western chant, each pair shares a final. The model authentic range runs up an octave from it. The plagal range reaches down a fourth and up a fifth. Actual melodies can exceed these bounds. Consult the reciting tone too.',
      'В системе восьми ладов западного церковного пения у каждой пары общий финалис. Типовой автентический диапазон идёт от него на октаву вверх. Плагальный — на кварту вниз и квинту вверх. Мелодия может выходить за эти границы. Сверьте и тон речитации.',
      'In der Achtteilung des westlichen Kirchengesangs teilen zwei Modi jeweils eine Finalis. Der authentische Modellumfang reicht von ihr eine Oktave hinauf, der plagale eine Quarte hinunter und eine Quinte hinauf. Melodien können darüber hinausgehen. Beachte auch den Rezitationston.',
    ),
    'source-596',
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'V01',
    prerequisites: ['scales', 'listening-context'],
    roadmapIds: ['143', '144', '145'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-modal-center'],
    conceptIds: concepts.map((c) => c.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['scales', 'listening-context'],
    title: t(
      'Find the centre of a melody',
      'Как найти центр мелодии',
      'Das Zentrum einer Melodie finden',
    ),
    category: t(
      'Tetrachords and modes',
      'Тетрахорды и лады',
      'Tetrachorde und Modi',
    ),
    summary: t(
      'Compare seven modern modes. Use long arrivals to support a centre, count the steps in each group of four notes and follow two keys at once.',
      'Сравните семь современных ладов. Обоснуйте центр по долгим звукам, измерьте отрезки из четырёх ступеней и проследите за двумя тональностями одновременно.',
      'Vergleiche sieben moderne Modi. Begründe ein Zentrum mit langen Zieltönen, miss die Abstände in jeder Vierergruppe und verfolge zwei Tonarten gleichzeitig.',
    ),
    formula: t(
      'Major · (2 + 2 + 1) + 2 + (2 + 2 + 1) = 12 semitones',
      'Мажор · (2 + 2 + 1) + 2 + (2 + 2 + 1) = 12 полутонов',
      'Dur · (2 + 2 + 1) + 2 + (2 + 2 + 1) = 12 Halbtöne',
    ),
    paragraphs: [
      t(
        'Imagine a melody on all seven white keys. Write each note name once. This gives a diatonic collection, regardless of octave. Arrange those notes in steps from C to the next C and you have a major scale. For a melody you still need to ask where it comes to rest. A scale and a tune can use the same seven notes and suggest different centres.',
        'Представьте мелодию на всех семи белых клавишах. Выпишите каждое название ноты один раз, независимо от октавы. Получится диатонический набор звуков. Расположите их по ступеням от [[до]] до следующего [[до]] и получите мажорную гамму. Для мелодии ещё предстоит выяснить, к какому звуку она возвращается как к опоре. При одинаковом наборе звуков центры могут различаться.',
        'Stell dir eine Melodie auf allen sieben weißen Tasten vor. Schreibe jeden Tonnamen einmal auf, unabhängig von der Oktave. Das ergibt einen diatonischen Tonvorrat. Ordne die Töne stufenweise von C bis zum nächsten C und du erhältst die Durtonleiter. Für die Melodie bleibt die Frage, auf welchem Ton sie zur Ruhe kommt. Trotz gleichem Tonvorrat können sich die Zentren unterscheiden.',
      ),
      t(
        'Divide C major after F. C–D–E–F and G–A–B–C each have three steps of 2, 2 and 1 semitones. The outer notes of each group form a perfect fourth. Count the whole step F–G too. Together you get 5 + 2 + 5 = 12. Some teachers call any four consecutive scale notes a tetrachord. A stricter definition requires that perfect fourth.',
        'Разделите гамму [[до]] мажор после [[фа]]. В отрезках [[до]]–[[ре]]–[[ми]]–[[фа]] и [[соль]]–[[ля]]–[[си]]–[[до]] по три шага — два целых тона и полутон. Крайние звуки каждой группы образуют чистую кварту. Учтите и целый тон [[фа]]–[[соль]]. Всего 5 + 2 + 5 = 12 полутонов. Некоторые учебники называют тетрахордом любые четыре соседние ступени гаммы. Более строгое определение требует чистой кварты между крайними звуками.',
        'Teile C-Dur nach F. C–D–E–F und G–A–H–C haben je drei Schritte von 2, 2 und 1 Halbton. Die Außentöne jeder Gruppe bilden eine reine Quarte. Zähle den Ganzton F–G dazu. Insgesamt sind es 5 + 2 + 5 = 12. Im Unterricht heißen manchmal vier aufeinanderfolgende Skalentöne Tetrachord. Eine engere Definition verlangt die reine Quarte.',
      ),
      t(
        'Keep the seven white keys and move the centre. In order from C to B, the modern modes are Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian and Locrian. Write each scale from its centre up to the octave. On F the lower group F–G–A–B spans six semitones. On B the same group appears in the upper half. In both cases the connecting step is just one semitone. Call this group a four-note segment when using the strict definition.',
        'Сохраните белые клавиши и меняйте центр. От [[до]] до [[си]] по порядку получатся современные лады — ионийский, дорийский, фригийский, лидийский, миксолидийский, эолийский и локрийский. Запишите каждый ряд от центра вверх до октавы. В лидийском от [[фа]] нижняя группа [[фа]]–[[соль]]–[[ля]]–[[си]] охватывает шесть полутонов. В локрийском от [[си]] та же группа наверху. В обоих случаях соединительный шаг равен полутону. При строгом определении такую группу называйте отрезком из четырёх ступеней.',
        'Behalte die weißen Tasten und verschiebe das Zentrum. Von C bis H ergeben sich der Reihe nach die modernen Modi Ionisch, Dorisch, Phrygisch, Lydisch, Mixolydisch, Äolisch und Lokrisch. Schreibe jede Skala vom Zentrum bis zur Oktave. Auf F umfasst die untere Gruppe F–G–A–H sechs Halbtöne. Auf H erscheint dieselbe Gruppe oben. In beiden Fällen verbindet ein Halbton die Gruppen. Bei enger Definition nenne diese Gruppe einen Viertonausschnitt.',
      ),
      t(
        'Now keep D as centre. D major uses F♯ and C♯. D Dorian has F and C instead, the third and seventh lowered by one semitone each. Compared with D natural minor, Dorian has B in place of B♭. The major sixth above D helps you tell them apart. A degree marked ♭3 means a semitone below degree 3 of major on the same centre. The resulting note can be a natural.',
        'Теперь сохраните центр [[ре]]. В [[ре]] мажоре стоят [[фа-диез]] и [[до-диез]]. В дорийском от [[ре]] на их месте [[фа]] и [[до]]. Третья и седьмая ступени ниже на полтона. Сравните с натуральным [[ре]] минором. Здесь дорийский узнаётся по [[си]] вместо [[си-бемоль]], большой сексте от [[ре]]. Обозначение ♭3 означает ступень на полтона ниже третьей ступени мажора с тем же центром. Полученный звук может быть и без знака.',
        'Behalte nun D als Zentrum. D-Dur hat Fis und Cis. In D-Dorisch stehen dafür F und C, die dritte und siebte Stufe liegen je einen Halbton tiefer. Vergleiche mit natürlichem d-Moll. Dorisch hat H anstelle von B. Die große Sexte über D hilft beim Unterscheiden. Die Angabe ♭3 meint einen Halbton unter der dritten Durstufe desselben Zentrums. Das Ergebnis kann ein Stammton sein.',
      ),
      t(
        'For a quick comparison use major as your starting point. Ionian keeps it intact, Lydian raises 4, Mixolydian lowers 7. Start the other four from natural minor, the Aeolian pattern. Dorian raises 6, Phrygian lowers 2, Locrian lowers 2 and 5. Each change is one semitone. Check the full pattern if your fragment omits a distinctive note.',
        'Для быстрого сравнения возьмите мажор. В ионийском все ступени сохраняются, в лидийском повышается четвёртая, в миксолидийском понижается седьмая. Для остальных четырёх начните с натурального минора, то есть эолийского рисунка. В дорийском повышается шестая, во фригийском понижается вторая, в локрийском понижаются вторая и пятая. Каждый сдвиг на полтона. Если характерного звука во фрагменте нет, поищите его в продолжении.',
        'Nimm zum schnellen Vergleich Dur. Ionisch bleibt gleich, Lydisch erhöht die vierte Stufe, Mixolydisch erniedrigt die siebte. Nimm für die übrigen vier natürliches Moll, also das äolische Muster. Dorisch erhöht die sechste Stufe, Phrygisch erniedrigt die zweite, Lokrisch die zweite und fünfte. Jede Änderung beträgt einen Halbton. Fehlt im Ausschnitt ein prägender Ton, suche ihn im weiteren Verlauf.',
      ),
      t(
        'In the first exercise play or read F–E–D | G–A–B | C–A–D | F–E–D. Hold each third note twice as long as the preceding ones. D receives three long arrivals and B one. That gives a reason to choose D Dorian. Our exercises deliberately mark the centre this way. In other music, compare repetitions, register, bass and cadences. Allow more than one reading when clues disagree.',
        'В первом упражнении сыграйте или прочитайте [[фа]]–[[ми]]–[[ре]] | [[соль]]–[[ля]]–[[си]] | [[до]]–[[ля]]–[[ре]] | [[фа]]–[[ми]]–[[ре]]. Каждую третью ноту держите вдвое дольше предыдущих. На [[ре]] приходятся три долгие остановки, на [[си]] одна. Это довод в пользу дорийского от [[ре]]. В наших заданиях центр намеренно выделен таким способом. В другой музыке сравните повторы, регистр, бас и каденции. При противоречии признаков оставьте несколько версий.',
        'Spiele oder lies in der ersten Aufgabe F–E–D | G–A–H | C–A–D | F–E–D. Halte jeden dritten Ton doppelt so lange wie die vorherigen. D ist dreimal langer Zielton, H einmal. Das spricht für D-Dorisch. In diesen Übungen ist das Zentrum bewusst so hervorgehoben. Vergleiche in anderer Musik Wiederholungen, Lage, Bass und Kadenzen. Lass bei widersprüchlichen Hinweisen mehrere Deutungen offen.',
      ),
      t(
        'For medieval Western chant use the historical framework. In the eight-mode classification each final D, E, F or G has an authentic and a plagal partner. With final D the model ranges are D up to D and A below the final up to the A above it. Real ranges vary. Check the reciting tone, used to sing stretches of text on one pitch. Our seven modern patterns cannot settle that distinction.',
        'Для средневекового западного распева нужна историческая система. В восьмиладовой классификации каждому конечному тону, финалису [[ре]], [[ми]], [[фа]] или [[соль]], соответствует пара ладов, автентический и плагальный. Для [[ре]] типовые диапазоны идут от [[ре]] вверх до [[ре]] и от нижнего [[ля]] до верхнего [[ля]]. Реальный диапазон может отклоняться. Проверьте и тон речитации, на котором поют фрагменты текста. Различить эту пару по семи современным рисункам нельзя.',
        'Für mittelalterlichen westlichen Kirchengesang gilt das historische System. In der achtteiligen Einordnung hat jede Finalis D, E, F oder G einen authentischen und einen plagalen Modus. Bei D reichen die Modellumfänge von D bis zum höheren D und vom A unter der Finalis bis zum A darüber. Der tatsächliche Umfang variiert. Prüfe auch den Rezitationston, auf dem längere Textstellen gesungen werden. Die sieben modernen Muster entscheiden diese Frage nicht.',
      ),
      t(
        'A modal reading relates characteristic degrees to a centre. The narrower historical sense of tonality concerns major and minor keys. Chords approaching a tonic can confirm a key. In the two-layer model, I–V–I means a move from a tonic chord to the chord on degree 5 and back. The lower layer keeps just the roots and thirds C–E, G–B, C–E. Doubling these pairs an octave higher still suggests one key.',
        'При модальном чтении соотносят характерные ступени с центром. В узком историческом смысле тональность связана с системой мажора и минора. Утвердить тонику может ход аккордов. В опыте с двумя слоями I–V–I означает переход от тонического аккорда к аккорду пятой ступени и обратно. Внизу оставлены основные тоны и терции — [[до]] с [[ми]], [[соль]] с [[си]], [[до]] с [[ми]]. Если удвоить эти пары октавой выше, тональность останется одна.',
        'Eine modale Lesart bezieht prägende Stufen auf ein Zentrum. Tonalität im engeren historischen Sinn betrifft Dur- und Molltonarten. Eine Akkordfolge kann die Tonika bestätigen. Im Versuch mit zwei Schichten bedeutet I–V–I den Weg vom Tonikaakkord zum Akkord der fünften Stufe und zurück. Unten bleiben Grundtöne und Terzen stehen, C–E, G–H, C–E. Die Verdopplung eine Oktave höher legt weiter eine einzige Tonart nahe.',
      ),
      t(
        'Change only the upper layer to D–F♯, A–C♯, D–F♯. The two layers outline C major and D major simultaneously. We use polytonality for several concurrent keys and bitonality for exactly two. Some authors reserve polytonality for more than two. Follow both returns over time. One isolated polychord, two chords sounding together, cannot establish that the music sustains two keys.',
        'Замените только верхний слой парами [[ре]] с [[фа-диез]], [[ля]] с [[до-диез]], [[ре]] с [[фа-диез]]. Одновременно намечены [[до]] мажор и [[ре]] мажор. Здесь политональностью называем сочетание нескольких одновременных тональностей, битональностью — ровно двух. Некоторые авторы оставляют термин политональность для трёх и более. Проследите за обеими линиями во времени. Один полиаккорд, наложение нескольких аккордов, ещё не доказывает постоянство двух тональностей.',
        'Ersetze nur die obere Schicht durch D–Fis, A–Cis, D–Fis. Die Schichten umreißen gleichzeitig C-Dur und D-Dur. Polytonalität meint hier mehrere gleichzeitige Tonarten, Bitonalität genau zwei. Manche Quellen verwenden Polytonalität erst ab drei. Verfolge beide Rückkehrbewegungen im Verlauf. Ein einzelner Polychord aus übereinandergeschichteten Akkorden belegt noch keine zwei durchgehenden Tonarten.',
      ),
      t(
        'What if no governing tonic explains the passage? Atonality is one possible description, with disputed limits. A local triad or an emphasized note can still appear. Before using the term, name the passage you studied and say what a proposed tonic fails to explain. If you have only one unfamiliar chord, ask for more music.',
        'Если общая тоника не объясняет связей между звуками, фрагмент иногда описывают как атональный. Границы термина спорны. Отдельное трезвучие или выделенный тон возможны и здесь. Перед выводом укажите границы фрагмента и покажите, где версия с тоникой даёт сбой. Если дан один непривычный аккорд, нужен более длинный отрывок.',
        'Erklärt keine übergreifende Tonika den Abschnitt, kommt die Bezeichnung Atonalität infrage. Ihre Grenzen sind umstritten. Ein lokaler Dreiklang oder hervorgehobener Ton kann dennoch vorkommen. Benenne den untersuchten Abschnitt und erkläre, was die vermutete Tonika offenlässt. Bei einem einzigen ungewohnten Akkord brauchst du einen längeren Ausschnitt.',
      ),
    ],
    guide: {
      question: t(
        'How can seven white keys suggest a centre other than C?',
        'Как мелодия на семи белых клавишах может опираться на звук, отличный от [[до]]?',
        'Wie können sieben weiße Tasten ein anderes Zentrum als C nahelegen?',
      ),
      example: [
        t(
          'In the first phrase find the longer note in each bar. In order they are D, B, D and D.',
          'В первой фразе найдите более длинную ноту каждого такта. По порядку это [[ре]], [[си]], [[ре]] и [[ре]].',
          'Suche in der ersten Phrase den längeren Ton jedes Taktes. Die Reihenfolge ist D, H, D und D.',
        ),
        t(
          'Mark bars 1, 3 and 4. They support D. Starting from C, the same seven notes spell the major scale.',
          'Отметьте такты 1, 3 и 4. Они поддерживают [[ре]]. Те же семь нот, выстроенные от [[до]], дают мажорную гамму.',
          'Markiere die Takte 1, 3 und 4. Sie stützen D. Von C aus bilden dieselben sieben Töne die Durtonleiter.',
        ),
        t(
          'From D count the semitones 2–1–2–2–2–1–2. The minor third F and major sixth B support Dorian.',
          'От [[ре]] сосчитайте шаги в полутонах 2–1–2–2–2–1–2. Малая терция до [[фа]] и большая секста до [[си]] подтверждают дорийский лад.',
          'Zähle von D aus die Halbtonschritte 2–1–2–2–2–1–2. Die kleine Terz F und die große Sexte H sprechen für Dorisch.',
        ),
        t(
          'Try the next phrase. Its last note differs from the pitch held at three bar endings. Name the supporting bars before deciding.',
          'Перейдите к следующей фразе. Её последняя нота отличается от звука в конце трёх тактов. Перед ответом назовите такты с опорой.',
          'Gehe zur nächsten Phrase. Ihr letzter Ton weicht vom langen Ton an drei Taktenden ab. Nenne vor der Entscheidung die stützenden Takte.',
        ),
      ],
      listen: t(
        'Compare the two scales. In the phrase follow the quarter notes. In the last example trace each of the two layers from the first pair to its return.',
        'Сопоставьте две гаммы. Во фразе проследите за четвертями. В последнем примере проведите каждый из двух слоёв от первой пары до её возвращения.',
        'Vergleiche die beiden Skalen. Verfolge in der Phrase die Viertelnoten. Verfolge im letzten Beispiel beide Schichten vom ersten Tonpaar bis zu seiner Rückkehr.',
      ),
      mistake: t(
        'The same notes can occur in C major and D Dorian. Naming both scales does not give evidence for two simultaneous keys. Look for independent returns in separate layers.',
        'Те же звуки встречаются в [[до]] мажоре и дорийском от [[ре]]. Два названия гамм ещё не доказывают одновременности двух тональностей. Поищите независимые возвращения в разных слоях.',
        'Dieselben Töne kommen in C-Dur und D-Dorisch vor. Zwei Skalennamen belegen noch keine gleichzeitigen Tonarten. Suche unabhängige Rückkehrbewegungen in verschiedenen Schichten.',
      ),
      takeaways: [
        t(
          'Measure the outer interval before calling a four-note group a tetrachord in the strict sense.',
          'Измерьте интервал между крайними звуками, прежде чем называть четвёрку тетрахордом в строгом смысле.',
          'Miss den Abstand der Außentöne, bevor du eine Vierergruppe im engen Sinn Tetrachord nennst.',
        ),
        t(
          'Name the seven notes and support the centre with details from the phrase.',
          'Назовите семь звуков и обоснуйте центр деталями фразы.',
          'Nenne die sieben Töne und begründe das Zentrum mit Einzelheiten der Phrase.',
        ),
        t(
          'Check historical context for chant. Check the course of each layer before arguing for two simultaneous keys.',
          'Для распева уточните исторический контекст. Для двух одновременных тональностей проследите за каждым слоем.',
          'Prüfe beim Choral den historischen Kontext. Verfolge für zwei gleichzeitige Tonarten jede Schicht im Verlauf.',
        ),
      ],
    },
    sourceId: 'source-092',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'triangle' },
    instructions: t(
      'Keep the notes or the centre fixed. Check a phrase by its long notes and compare the return of two simultaneous layers.',
      'Сохраните набор звуков или центр. Разберите фразу по долгим нотам и сопоставьте возвращения в двух одновременных слоях.',
      'Halte die Töne oder das Zentrum fest. Untersuche die langen Phrasentöne und vergleiche die Rückkehr in zwei gleichzeitigen Schichten.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-modal-center',
      topicId: 'modal-center',
      kind: 'study',
      label: t(
        'Modes, centres and evidence',
        'Лады, центры и их признаки',
        'Modi, Zentren und Belege',
      ),
      sourceIds: [
        'source-092',
        'source-591',
        'source-592',
        'source-593',
        'source-594',
        'source-595',
        'source-596',
        'source-597',
        'source-598',
        'source-599',
        'source-600',
        'source-601',
        'source-602',
      ],
    },
  ],
  concepts,
};
export default content;
