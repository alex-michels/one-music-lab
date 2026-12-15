import { localizedText as t, type LocalText } from '../../i18n';
import type { Concept, TopicBundle } from '../schema';

const topicId = 'resonance';
const shared = {
  version: 1,
  scopeId: 'acoustics',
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
    relatedTopics: ['timbre', 'strings'],
  };
}
const concepts = [
  term(
    381,
    'concept-381',
    t('Air column', 'Воздушный столб', 'Luftsäule'),
    t('air inside a tube', 'воздух в трубе', 'Luft im Rohr'),
    t(
      'The air inside a tube. Pressure waves travel along it and reflect at its boundaries. Their superposition can form standing waves.',
      'Воздух внутри трубы. Волны давления распространяются вдоль неё и отражаются на границах. При сложении могут возникнуть стоячие волны.',
      'Die Luft in einem Rohr. Druckwellen laufen darin und werden an den Grenzen reflektiert. Durch Überlagerung können stehende Wellen entstehen.',
    ),
    'source-312',
    ['source-311'],
  ),
  term(
    382,
    'concept-382',
    t('Acoustic resonance', 'Акустический резонанс', 'Akustische Resonanz'),
    t('resonant frequency', 'резонансная частота', 'Resonanzfrequenz'),
    t(
      'A strong response to excitation near a natural frequency. A tube can have many resonances. They can exist even if no tone is currently sounding.',
      'Сильный отклик при возбуждении вблизи собственной частоты. У трубы может быть много резонансных частот. Они определены и тогда, когда звука нет.',
      'Starke Reaktion auf Anregung nahe einer Eigenfrequenz. Ein Rohr kann viele Resonanzfrequenzen haben, auch wenn gerade kein Ton erklingt.',
    ),
    'source-311',
    ['source-317'],
  ),
  term(
    383,
    'concept-383',
    t(
      'Air column mode',
      'Мода воздушного столба',
      'Schwingungsmode der Luftsäule',
    ),
    t(
      'normal mode, standing wave',
      'собственное колебание, стоячая волна',
      'Eigenschwingung, stehende Welle',
    ),
    t(
      'A standing-wave pattern that fits the boundaries, with its own frequency. Modes are numbered here from the lowest upwards. In a cylinder closed at one end, mode 2 has three times the lowest frequency.',
      'Рисунок стоячей волны, удовлетворяющий условиям на концах трубы. Ему соответствует собственная частота. Здесь моды пронумерованы снизу вверх. В цилиндре с одним закрытым концом частота второй моды втрое выше первой.',
      'Muster einer stehenden Welle, das zu den Randbedingungen passt und eine Eigenfrequenz hat. Wir zählen die Moden von unten. Beim einseitig geschlossenen Zylinder hat Mode 2 die dreifache Frequenz von Mode 1.',
    ),
    'source-311',
  ),
  term(
    384,
    'concept-384',
    t('Pressure node', 'Узел давления', 'Druckknoten'),
    t(
      'zero pressure variation',
      'минимум колебаний давления',
      'Minimum der Druckschwankung',
    ),
    t(
      'A place in an ideal standing wave where the pressure stays at its mean value. In a cylindrical tube the motion of the air has an antinode there.',
      'Место идеальной стоячей волны, где давление сохраняет среднее значение. В цилиндрической трубе здесь пучность смещения воздуха.',
      'Ort einer idealen stehenden Welle, an dem der Druck beim Mittelwert bleibt. Im zylindrischen Rohr liegt dort ein Schwingungsbauch der Luftbewegung.',
    ),
    'source-313',
  ),
  term(
    385,
    'concept-385',
    t('Pressure antinode', 'Пучность давления', 'Druckbauch'),
    t(
      'maximum pressure variation',
      'максимум колебаний давления',
      'Maximum der Druckschwankung',
    ),
    t(
      'A place where the amplitude of the pressure oscillation is greatest. At a rigid closed end of an ideal tube the pressure has an antinode and the air displacement a node.',
      'Место с наибольшей амплитудой колебаний давления. У жёсткого закрытого конца идеальной трубы находится пучность давления и узел смещения воздуха.',
      'Ort mit größter Amplitude der Druckschwankung. Am starren geschlossenen Rohrende liegen ein Druckbauch und ein Knoten der Luftauslenkung.',
    ),
    'source-313',
  ),
  term(
    386,
    'concept-386',
    t(
      'Open cylindrical tube',
      'Открытая цилиндрическая труба',
      'Offenes Zylinderrohr',
    ),
    t('open–open pipe', 'два открытых конца', 'beidseitig offenes Rohr'),
    t(
      'An ideal cylinder open at both ends. The lowest mode fits half a wavelength inside. Its resonances are proportional to 1, 2, 3, 4 and so on. This approximates a flute at low frequencies.',
      'Идеальный цилиндр с двумя открытыми концами. В первой моде внутри укладывается половина длины волны. Частоты резонансов относятся как 1, 2, 3, 4 и далее. При низких частотах это приближение для флейты.',
      'An beiden Enden offener idealer Zylinder. Die tiefste Mode umfasst eine halbe Wellenlänge. Die Resonanzfrequenzen verhalten sich wie 1, 2, 3, 4 und so weiter. Bei tiefen Frequenzen ein Modell für die Flöte.',
    ),
    'source-311',
    ['source-313'],
  ),
  term(
    387,
    'concept-387',
    t(
      'Stopped cylindrical tube',
      'Цилиндрическая труба с закрытым концом',
      'Gedacktes Zylinderrohr',
    ),
    t('closed–open pipe', 'один конец открыт', 'einseitig geschlossenes Rohr'),
    t(
      'A cylinder closed at one end and open at the other. The lowest mode fits a quarter wavelength. In the ideal model resonances follow the odd multiples. A conical bore can behave differently.',
      'Цилиндр с одним закрытым и одним открытым концом. В первой моде укладывается четверть длины волны. В идеальной модели резонансы следуют нечётным кратным основной частоты. У конического канала ряд может быть другим.',
      'Zylinder mit einem geschlossenen und einem offenen Ende. Die tiefste Mode umfasst eine Viertelwellenlänge. Im Idealmodell liegen Resonanzen bei ungeraden Vielfachen der Grundfrequenz. Bei konischer Bohrung kann die Reihe anders aussehen.',
    ),
    'source-311',
    ['source-313'],
  ),
  term(
    388,
    'concept-388',
    t(
      'Effective acoustic length',
      'Эффективная акустическая длина',
      'Wirksame akustische Länge',
    ),
    t('end correction', 'концевая поправка', 'Endkorrektur'),
    t(
      'Length used in the resonance calculation. Reflection at an open end acts as if it occurred slightly outside the tube. For a simple open pipe this increases effective length and lowers the predicted frequency.',
      'Длина, с которой рассчитывают резонансы. У открытого конца отражение происходит как бы немного за пределами трубы. Для простой открытой трубы эта поправка увеличивает эффективную длину и снижает расчётную частоту.',
      'Länge für die Resonanzrechnung. Am offenen Ende wirkt es, als erfolge die Reflexion etwas außerhalb des Rohrs. Diese Korrektur erhöht beim einfachen offenen Rohr die wirksame Länge und senkt die berechnete Frequenz.',
    ),
    'source-312',
  ),
  term(
    389,
    'concept-389',
    t('Voiced sound source', 'Источник звонкого звука', 'Stimmquelle'),
    t(
      'vocal folds, glottal flow',
      'голосовые складки, голосовая щель',
      'Stimmlippen, Glottis',
    ),
    t(
      'During regular voicing, vibrating vocal folds modulate the airflow through the glottis, the gap between them. The repetition rate sets the spacing of the harmonic components.',
      'При регулярном голосообразовании колебания голосовых складок меняют поток воздуха через голосовую щель между ними. Частота повторения задаёт расстояние между гармониками.',
      'Bei regelmäßiger Stimmgebung verändern schwingende Stimmlippen den Luftstrom durch die Stimmritze. Die Wiederholungsfrequenz bestimmt den Abstand der Harmonischen.',
    ),
    'source-314',
    ['source-315'],
  ),
  term(
    390,
    'concept-390',
    t('Vocal tract', 'Голосовой тракт', 'Vokaltrakt'),
    t(
      'vocal tract resonance',
      'резонанс голосового тракта',
      'Ansatzrohr, Resonanz',
    ),
    t(
      'The air passages above the vocal folds. Tongue position and mouth opening change how the tract favours different frequencies. Its resonances help shape vowels.',
      'Воздушные полости выше голосовых складок. От положения языка и раскрытия рта зависит, какие частоты выделяются сильнее. Резонансы тракта участвуют в формировании гласных.',
      'Lufträume oberhalb der Stimmlippen. Zungenstellung und Mundöffnung beeinflussen, welche Frequenzen hervortreten. Resonanzen des Trakts prägen die Vokale.',
    ),
    'source-314',
  ),
  term(
    391,
    'concept-391',
    t(
      'Source–filter model',
      'Модель «источник — фильтр»',
      'Quelle-Filter-Modell',
    ),
    t(
      'source spectrum, filter response',
      'спектр источника, характеристика фильтра',
      'Quellspektrum, Filterkurve',
    ),
    t(
      'The elementary linear model multiplies each input amplitude by the filter gain at the same frequency. A fixed filter changes spectral balance. Real vocal folds and the tract can also influence each other.',
      'Простая линейная модель умножает амплитуду каждой составляющей на коэффициент фильтра на той же частоте. Постоянный фильтр меняет баланс спектра. В живом голосе складки и тракт могут влиять друг на друга.',
      'Das einfache lineare Modell multipliziert jede Eingangsamplitude mit dem Filterfaktor bei derselben Frequenz. Ein fester Filter ändert die spektrale Gewichtung. Stimmlippen und Vokaltrakt können sich auch gegenseitig beeinflussen.',
    ),
    'source-315',
    ['source-314'],
  ),
  term(
    392,
    'concept-392',
    t('Formant', 'Форманта', 'Formant'),
    t(
      'vowel spectrum, F₁, F₂',
      'спектральная огибающая, F₁, F₂',
      'Spektralhüllkurve, F₁, F₂',
    ),
    t(
      'Here a broad maximum in the envelope of the output spectrum. Titze and colleagues trace this usage to Hermann in the 1890s. Some authors also call tract resonances formants. We distinguish the resonance R from the output maximum F.',
      'Здесь это широкий максимум огибающей выходного спектра. Титце и соавторы прослеживают это значение до работ Германа 1890-х годов. В некоторых трудах формантами называют и резонансы тракта. Мы различаем резонанс R и максимум выходной огибающей F.',
      'Hier ein breites Maximum der Hüllkurve des Ausgangsspektrums. Titze und Kollegen führen diese Bedeutung auf Hermann in den 1890er Jahren zurück. Manche Autoren nennen auch Traktresonanzen Formanten. Wir unterscheiden Resonanz R und Ausgangsmaximum F.',
    ),
    'source-316',
    ['source-315'],
  ),
  term(
    393,
    'concept-393',
    t('Lip reed', 'Губной вибратор', 'Lippenventil'),
    t(
      'vibrating lips, brass',
      'колеблющиеся губы, медные духовые',
      'schwingende Lippen, Blechbläser',
    ),
    t(
      'In brass playing the vibrating lips act as a valve for the air. Pressure fluctuations inside the mouthpiece feed back on the lips. The note emerges from this interaction.',
      'При игре на медных духовых колеблющиеся губы работают как клапан для потока воздуха. Колебания давления в мундштуке в свою очередь действуют на губы. Это взаимодействие определяет звучание.',
      'Bei Blechbläsern wirken die schwingenden Lippen als Ventil für die Luft. Druckschwankungen im Mundstück wirken auf die Lippen zurück. Aus diesem Zusammenspiel entsteht der Ton.',
    ),
    'source-317',
  ),
  term(
    394,
    'concept-394',
    t(
      'Natural notes of brass instruments',
      'Натуральный звукоряд медных',
      'Naturtonreihe der Blechbläser',
    ),
    t(
      'harmonic series, natural horn',
      'натуральная валторна, натуральная труба',
      'Naturhorn, Naturtrompete',
    ),
    t(
      'Notes available at a fixed tube length, often close to members of a harmonic series. Natural trumpets and horns use this resource. The intervals between successive harmonics narrow as their numbers rise.',
      'Звуки, доступные при данной длине канала. Многие близки к членам гармонического ряда. Эту возможность используют натуральные трубы и валторны. Чем выше номера соседних гармоник, тем уже интервал между ними.',
      'Töne bei fester Rohrlänge. Viele liegen nahe an Gliedern einer harmonischen Reihe. Naturtrompeten und Naturhörner nutzen dies. Mit steigender Nummer werden die Intervalle zwischen benachbarten Harmonischen kleiner.',
    ),
    'source-317',
  ),
  term(
    395,
    'concept-395',
    t('Brass bell', 'Раструб медного духового', 'Schallbecher'),
    t(
      'flare, radiation',
      'расширение канала, излучение',
      'Schalltrichter, Abstrahlung',
    ),
    t(
      'The widening end of the bore. It changes reflection and radiation differently at different frequencies. Together with the mouthpiece it shifts resonances away from those of a uniform cylinder.',
      'Расширяющийся конец канала. На разных частотах он по-разному изменяет отражение и излучение звука. Вместе с мундштуком он смещает резонансы по сравнению с обычным цилиндром.',
      'Der sich erweiternde Teil am Ende der Bohrung. Er verändert Reflexion und Abstrahlung je nach Frequenz unterschiedlich. Zusammen mit dem Mundstück verschiebt er die Resonanzen gegenüber einem gleichförmigen Zylinder.',
    ),
    'source-317',
  ),
  term(
    396,
    'concept-396',
    t(
      'Pedal tone in brass',
      'Педальный звук медных',
      'Pedalton bei Blechbläsern',
    ),
    t(
      'pedal note, missing fundamental',
      'педальный тон, отсутствующая основная частота',
      'Pedalnote, fehlender Grundton',
    ),
    t(
      'A low note at the base of the harmonic series. On a trumpet, higher resonances can help sustain lip vibration at this rate even when the bore has no matching resonance there.',
      'Низкий звук в основании гармонического ряда. У трубы верхние резонансы могут поддерживать колебания губ с этой частотой, даже если у канала нет совпадающего с ней резонанса.',
      'Tiefer Ton an der Basis der harmonischen Reihe. Bei der Trompete können höhere Resonanzen die Lippenschwingung mit dieser Frequenz stützen, auch wenn die Bohrung dort keine passende Resonanz hat.',
    ),
    'source-317',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'tone',
    module: 'T05',
    prerequisites: ['timbre', 'beats'],
    roadmapIds: ['095', '096', '097'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-resonance'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['timbre', 'strings'],
    title: t(
      'Tubes, voices and brass',
      'Воздушный столб, голос и медные духовые',
      'Luftsäulen, Stimme und Blechbläser',
    ),
    category: t('Resonance', 'Резонанс', 'Resonanz'),
    summary: t(
      'Predict the resonances of a tube, compare a voice source with its filtered spectrum, and find where a harmonic series stops predicting trumpet notes.',
      'Рассчитайте резонансы трубы, сравните спектры источника и отфильтрованного звука. Выясните, где гармонический ряд перестаёт точно описывать медные духовые.',
      'Berechne Rohrresonanzen, vergleiche die Spektren vor und nach einem Stimmfilter und prüfe, wo die harmonische Reihe Trompetentöne nur annähert.',
    ),
    formula: t(
      'f = c / λ · f₁ = c / (2L) or c / (4L)',
      'f = c / λ · f₁ = c / (2L) или c / (4L)',
      'f = c / λ · f₁ = c / (2L) oder c / (4L)',
    ),
    paragraphs: [
      t(
        'An air column responds strongly at particular frequencies. Such a response is a resonance. A wave travelling along a tube and its reflection can make a standing wave. Each allowed pattern is a mode. Compare a string. There too the ends constrain the patterns that can fit.',
        'На определённых частотах воздушный столб откликается особенно сильно. Такой отклик называют резонансом. Бегущая вдоль трубы волна и её отражение могут образовать стоячую волну. Каждый допустимый рисунок колебаний называют модой. Вспомните струну. Там возможные рисунки тоже зависят от условий на концах.',
        'Bei bestimmten Frequenzen reagiert die Luftsäule besonders stark. Das ist Resonanz. Eine laufende Welle im Rohr und ihre Reflexion können eine stehende Welle bilden. Jedes mögliche Schwingungsmuster heißt Mode. Auch bei einer Saite begrenzen die Enden die möglichen Muster.',
      ),
      t(
        'Read the pressure diagram from the left. At an ideal open end the pressure stays close to the outside value while air moves freely. This is a pressure node. At a rigid closed end air cannot move through the wall, but the pressure can vary strongly. This is a pressure antinode. The positions of maximum air motion and maximum pressure variation are different.',
        'Читайте схему давления слева направо. На идеальном открытом конце давление остаётся близким к наружному, а воздух движется свободно. Это узел давления. Через жёсткий закрытый конец воздух пройти не может, зато давление меняется сильно. Это пучность давления. Максимумы движения воздуха и колебаний давления находятся в разных местах.',
        'Lies die Druckgrafik von links. Am ideal offenen Ende bleibt der Druck nahe dem Außendruck, während die Luft sich frei bewegt. Dort ist ein Druckknoten. Am starren geschlossenen Ende kann die Luft nicht durch die Wand strömen. Der Druck schwankt dort stark. Das ist ein Druckbauch. Die stärkste Luftbewegung und die größte Druckschwankung liegen an verschiedenen Orten.',
      ),
      t(
        'In a narrow cylinder of effective length L open at both ends, half of the longest resonant wavelength fits inside. So λ = 2L. At sound speed c the first frequency is c/(2L). Further modes fit two, three or more half wavelengths. Multiply that first frequency by 1, 2, 3, 4 and so on.',
        'В узком цилиндре эффективной длины L с двумя открытыми концами укладывается половина самой длинной резонансной волны. Значит, её длина λ = 2L. При скорости звука c первая частота равна c/(2L). В следующих модах умещаются две, три и более полуволны. Умножайте первую частоту на 1, 2, 3, 4 и далее.',
        'In einen schmalen beidseitig offenen Zylinder der wirksamen Länge L passt die Hälfte der längsten resonanten Wellenlänge. Also gilt λ = 2L. Bei Schallgeschwindigkeit c ist die erste Frequenz c/(2L). Weitere Moden fassen zwei, drei oder mehr Halbwellen. Multipliziere die erste Frequenz mit 1, 2, 3, 4 und so weiter.',
      ),
      t(
        'Close one end. A pressure antinode must now face a node. The shortest distance between them is one quarter wavelength, so λ = 4L and the first frequency is c/(4L). Each further mode adds two quarters. The multipliers are 1, 3, 5, 7. The second mode has the frequency of harmonic three. This predicts resonances, not the strength of the lines in a recording.',
        'Закройте один конец. Теперь напротив пучности давления должен быть узел. Кратчайшее расстояние между ними равно четверти длины волны. Поэтому λ = 4L, а первая частота равна c/(4L). Каждая следующая мода добавляет ещё две четверти волны. Получаем множители 1, 3, 5, 7. Частота второй моды равна частоте третьей гармоники. Формула предсказывает резонансы. Силу линий в записи по ней не найти.',
        'Schließe ein Ende. Einem Druckbauch muss nun ein Knoten gegenüberliegen. Ihr kleinster Abstand ist eine Viertelwellenlänge, also gilt λ = 4L und die erste Frequenz ist c/(4L). Jede weitere Mode fügt zwei Viertelwellen hinzu. Die Faktoren sind 1, 3, 5, 7. Die zweite Mode liegt bei der dritten Harmonischen. Damit erhältst du Resonanzfrequenzen. Die Stärke der Linien einer Aufnahme bleibt offen.',
      ),
      t(
        'At low frequencies a flute resembles the open cylinder and a clarinet the cylinder closed at one end. A conical bore, as on an oboe, changes the pattern. Tone holes and the shape of the opening matter too. Reflection at an open end acts slightly beyond the edge. That is why the length in our calculation is an effective length.',
        'На низких частотах флейта напоминает открытый цилиндр, а кларнет — цилиндр с одним закрытым концом. Конический канал, как у гобоя, меняет картину. Важны и игровые отверстия, и форма выходного отверстия. Отражение у открытого конца происходит как бы чуть дальше края. Поэтому для расчёта берут эффективную длину.',
        'Bei tiefen Frequenzen ähnelt die Flöte dem offenen und die Klarinette dem einseitig geschlossenen Zylinder. Eine konische Bohrung wie bei der Oboe ändert das Muster. Tonlöcher und die Form der Öffnung spielen ebenfalls mit. Die Reflexion am offenen Ende wirkt etwas über den Rand hinaus. Darum rechnen wir mit einer wirksamen Länge.',
      ),
      t(
        'Now separate the sound source from the filter. In a sustained voiced vowel, vibrating vocal folds vary the airflow. At a steady 220 cycles per second the harmonic frequencies start at 220, 440 and 660 Hz. Tongue position and mouth opening shape the vocal tract. Its resonances favour some frequency regions over others, helping distinguish vowels.',
        'Теперь разделите источник звука и фильтр. При произнесении протяжного гласного с голосом колебания голосовых складок меняют поток воздуха. При 220 регулярных колебаниях в секунду ряд гармоник начинается с 220, 440 и 660 Гц. Положение языка и раскрытие рта меняют форму голосового тракта. Его резонансы выделяют одни области частот сильнее других и помогают различать гласные.',
        'Trenne nun Schallquelle und Filter. Bei einem gehaltenen stimmhaften Vokal verändern die schwingenden Stimmlippen den Luftstrom. Bei regelmäßigen 220 Schwingungen pro Sekunde beginnt die Reihe der Harmonischen mit 220, 440 und 660 Hz. Zungenstellung und Mundöffnung gestalten den Vokaltrakt. Seine Resonanzen heben manche Frequenzbereiche hervor und helfen, Vokale zu unterscheiden.',
      ),
      t(
        'Trace a smooth outline through the strengths of the output spectrum. Its broad peaks are called formants here, F₁, F₂ and so on. They can lie near the resonances R₁, R₂ of the tract. A single strong harmonic is insufficient evidence of their positions. In a simple fixed linear filter the amplitude of each input line is multiplied by its own gain. A filter peak between the lines cannot create a missing frequency. In a real voice source and tract can influence one another.',
        'Мысленно проведите плавную огибающую спектра по амплитудам выходного звука. Её широкие максимумы здесь называются формантами F₁, F₂ и далее. Они могут быть близки к резонансам тракта R₁, R₂. Одной сильной гармоники недостаточно, чтобы определить их положение. В простом постоянном линейном фильтре у каждой входной линии свой множитель амплитуды. Если пик фильтра попадёт между линиями, новой частоты не возникнет. В живом голосе источник и тракт могут влиять друг на друга.',
        'Denke dir eine glatte Hüllkurve über den Amplituden des Ausgangsspektrums. Ihre breiten Maxima heißen hier Formanten F₁, F₂ und so weiter. Sie können nahe den Traktresonanzen R₁, R₂ liegen. Eine einzelne starke Harmonische genügt nicht zum Bestimmen ihrer Lage. Ein fester linearer Filter multipliziert jede Eingangsamplitude mit ihrem eigenen Faktor. Eine Filterspitze zwischen Linien erzeugt keine neue Frequenz. In der Stimme können sich Quelle und Trakt beeinflussen.',
      ),
      t(
        'In brass instruments the lips act like a vibrating valve. The air in the bore acts back on them. Valves or a slide change the length of the path. At a fixed length many playable notes lie near the harmonic series. The flaring bell and mouthpiece shift the resonances by different amounts. On a trumpet the lowest resonance can miss the base of the series. A pedal tone at that base may still be possible through interaction with higher resonances.',
        'У медных духовых губы действуют как колеблющийся клапан. Воздух в канале в свою очередь воздействует на них. Вентили или кулиса меняют длину пути воздуха. При фиксированной длине многие доступные звуки близки к гармоническому ряду. Раструб и мундштук сдвигают резонансы неодинаково. У трубы самый низкий резонанс может не совпадать с основанием ряда. Благодаря взаимодействию с верхними резонансами на этой частоте всё же возможен педальный звук.',
        'Bei Blechbläsern wirken die Lippen wie ein schwingendes Ventil. Die Luft in der Bohrung wirkt auf sie zurück. Ventile oder ein Zug verändern die Rohrlänge. Bei fester Länge liegen viele spielbare Töne nahe an der harmonischen Reihe. Schallbecher und Mundstück verschieben die Resonanzen unterschiedlich. Bei der Trompete kann die tiefste Resonanz neben der Basis der Reihe liegen. Durch Wechselwirkung mit höheren Resonanzen ist dort dennoch ein Pedalton möglich.',
      ),
      t(
        'On the natural horn or natural trumpet, compare neighbours in the ideal series based on 110 Hz. The second and third harmonics give 220 and 330 Hz, a fifth with ratio 3/2. The fourth and fifth give 440 and 550 Hz, a major third with ratio 5/4. The same 110 Hz gap makes a narrower interval higher up.',
        'Для натуральной валторны или трубы сравните соседние звуки идеального ряда от 110 Гц. Вторая и третья гармоники дают 220 и 330 Гц, квинту 3/2. Четвёртая и пятая дают 440 и 550 Гц, большую терцию 5/4. При той же разности 110 Гц выше по ряду интервал уже.',
        'Vergleiche für Naturhorn oder Naturtrompete benachbarte Töne der idealen Reihe über 110 Hz. Die zweite und dritte Harmonische ergeben 220 und 330 Hz, eine Quinte 3/2. Die vierte und fünfte ergeben 440 und 550 Hz, eine große Terz 5/4. Dieselbe Differenz von 110 Hz ergibt weiter oben ein kleineres Intervall.',
      ),
    ],
    guide: {
      question: t(
        'Why can closing one end of the same cylinder lower its first resonance by an octave?',
        'Почему при закрытии одного конца того же цилиндра первая резонансная частота может понизиться на октаву?',
        'Warum kann das Schließen eines Endes desselben Zylinders die erste Resonanz um eine Oktave senken?',
      ),
      example: [
        t(
          'Take an effective length of 50 cm, half a metre. Use 340 m/s for the speed of sound in this example.',
          'Возьмите эффективную длину 50 см, то есть полметра. Для примера примите скорость звука равной 340 м/с.',
          'Nimm eine wirksame Länge von 50 cm, also einen halben Meter. Rechne in diesem Beispiel mit 340 m/s Schallgeschwindigkeit.',
        ),
        t(
          'With two open ends the longest resonant wave is twice the length of the cylinder, one metre. Divide 340 by 1 to get 340 Hz. The next mode is at 680 Hz.',
          'При двух открытых концах самая длинная резонансная волна вдвое длиннее цилиндра, то есть один метр. Делим 340 на 1 и получаем 340 Гц. Следующая мода даёт 680 Гц.',
          'Bei zwei offenen Enden ist die längste resonante Welle doppelt so lang wie der Zylinder, also einen Meter lang. 340 geteilt durch 1 ergibt 340 Hz. Die nächste Mode liegt bei 680 Hz.',
        ),
        t(
          'With one end closed the longest resonant wave measures four tube lengths, two metres. The first frequency is 340 / 2 = 170 Hz. The next is 3 × 170 = 510 Hz.',
          'При одном закрытом конце самая длинная резонансная волна занимает четыре длины трубы, то есть два метра. Первая частота равна 340 / 2 = 170 Гц. Следующая равна 3 × 170 = 510 Гц.',
          'Bei einem geschlossenen Ende misst die längste resonante Welle vier Rohrlängen, also zwei Meter. Die erste Frequenz beträgt 340 / 2 = 170 Hz. Die nächste beträgt 3 × 170 = 510 Hz.',
        ),
        t(
          'Check the ratio 340/170 = 2. That accounts for the octave. Doubling the length while keeping the same ends also halves every mode frequency.',
          'Проверьте отношение 340/170 = 2. Получилась октава. Если оставить концы прежними и удвоить длину, частота каждой моды также уменьшится вдвое.',
          'Prüfe 340/170 = 2. Das ergibt die Oktave. Verdoppelst du bei gleichen Enden die Länge, halbiert sich ebenfalls jede Modenfrequenz.',
        ),
      ],
      listen: t(
        'Compare the four-frequency mixtures for the two tubes at low volume. Then compare the five source harmonics before and after the filter. Without sound, read the first two mode frequencies and check which output line becomes strongest.',
        'На небольшой громкости сравните смеси четырёх частот для каждой трубы. Затем сравните пять гармоник источника до и после фильтра. Без звука найдите частоты первых двух мод и проверьте, какая линия на выходе стала самой сильной.',
        'Vergleiche leise die Mischungen aus vier Frequenzen für beide Rohre. Vergleiche dann die fünf Harmonischen vor und nach dem Filter. Lies ohne Ton die Frequenzen der ersten beiden Moden ab und prüfe, welche Linie am Ausgang am stärksten wird.',
      ),
      mistake: t(
        'Do not equate the second mode with harmonic two in every tube. One closed end of a cylinder rules out that mode frequency in the ideal model.',
        'Вторая мода не всегда соответствует второй гармонике. При одном закрытом конце идеального цилиндра такой резонансной частоты нет.',
        'Die zweite Mode entspricht nicht in jedem Rohr der zweiten Harmonischen. Bei einem einseitig geschlossenen idealen Zylinder fehlt diese Resonanzfrequenz.',
      ),
      takeaways: [
        t(
          'At an open end pressure variation has a node and air motion an antinode.',
          'У открытого конца находится узел давления и пучность смещения воздуха.',
          'Am offenen Ende liegen ein Druckknoten und ein Bauch der Luftbewegung.',
        ),
        t(
          'A fixed linear filter changes the balance of existing frequencies.',
          'Постоянный линейный фильтр меняет соотношение амплитуд имеющихся частот.',
          'Ein fester linearer Filter verändert die Gewichtung vorhandener Frequenzen.',
        ),
        t(
          'The natural series gives targets for brass. The actual resonances depend on bore shape.',
          'Натуральный ряд даёт ориентиры для медных духовых. Реальные резонансы зависят от формы канала.',
          'Die Naturtonreihe gibt Blechbläsern Anhaltspunkte. Die wirklichen Resonanzen hängen von der Form der Bohrung ab.',
        ),
      ],
    },
    sourceId: 'source-311',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 340, wave: 'sine' },
    instructions: t(
      'Change one end of a 50 cm cylinder. Then move a filter peak without changing the source. Finish by comparing two adjacent pairs in a brass series. Check the diagrams before listening.',
      'Измените один конец цилиндра длиной 50 см. Затем сдвиньте пик фильтра, сохранив источник. Сравните две пары соседних звуков натурального ряда. Проверьте схемы до прослушивания.',
      'Ändere ein Ende eines 50 cm langen Zylinders. Verschiebe dann eine Filterspitze bei gleicher Quelle. Vergleiche zwei Paare benachbarter Naturtöne. Prüfe die Grafiken vor dem Hören.',
    ),
  },
  exercises: [
    {
      ...common,
      id: 'study-resonance',
      topicId: 'resonance',
      kind: 'study',
      label: t(
        'Compare modes and spectra',
        'Сравните моды и спектры',
        'Vergleiche Moden und Spektren',
      ),
      sourceIds: [
        'source-311',
        'source-312',
        'source-313',
        'source-314',
        'source-315',
        'source-316',
        'source-317',
      ],
    },
  ],
  concepts,
};
export default content;
