import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'psychoacoustics',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'hearing';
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
    relatedTopics: ['timbre', 'beats', 'sound'],
  };
}
const concepts = [
  term(
    421,
    'concept-421',
    t('Auditory filter', 'Слуховой фильтр', 'Auditives Filter'),
    t(
      'Frequency selectivity',
      'Частотная избирательность слуха',
      'Frequenzselektivität',
    ),
    t(
      'Model of the ear’s selective response to a range of frequencies. Following Helmholtz, Fletcher described overlapping filters. Each responds most near its centre and less to distant components. Critical bandwidth describes a range of interaction. There is no abrupt border.',
      'Модель избирательной реакции слуха на диапазон частот. Вслед за Гельмгольцем Флетчер описал перекрывающиеся фильтры. Отклик сильнее вблизи центра и слабее вдали от него. Ширина критической полосы характеризует область взаимодействия без резкой границы.',
      'Modell der selektiven Reaktion des Gehörs auf einen Frequenzbereich. In Anlehnung an Helmholtz beschrieb Fletcher überlappende Filter. Die Reaktion ist nahe der Mitte am stärksten und nimmt nach außen ab. Die Frequenzgruppenbreite beschreibt einen Bereich der Wechselwirkung ohne scharfe Grenze.',
    ),
    'source-351',
    ['source-231'],
  ),
  term(
    422,
    'concept-422',
    t('Simultaneous masking', 'Одновременная маскировка', 'Simultanverdeckung'),
    t(
      'Auditory masking, masker',
      'Слуховая маскировка, маскер',
      'Simultane Maskierung, Maskierer',
    ),
    t(
      'A concurrent sound raises the level at which a probe becomes detectable. Nearby frequencies often mask more effectively. This differs from roughness, which describes a texture. A single comparison cannot determine a threshold.',
      'Одновременно звучащий маскер повышает порог обнаружения пробного сигнала. Близкие частоты часто маскируют сильнее. Шероховатость описывает другое свойство — фактуру звучания. Одного сравнения недостаточно для определения порога.',
      'Ein gleichzeitig erklingender Maskierer hebt die Schwelle für die Wahrnehmung eines Testtons an. Benachbarte Frequenzen verdecken oft stärker. Rauigkeit beschreibt dagegen eine Klangqualität. Ein einzelner Vergleich liefert keine Schwelle.',
    ),
    'source-351',
    ['source-231'],
  ),
  term(
    423,
    'concept-423',
    t(
      'Missing fundamental',
      'Отсутствующий основной тон',
      'Fehlender Grundton',
    ),
    t(
      'Virtual pitch, residue pitch',
      'Отсутствующая основная частота, виртуальная высота, остаточный тон',
      'Virtuelle Tonhöhe, Residualton',
    ),
    t(
      'The pitch of a harmonic complex may correspond to a fundamental component absent from its spectrum. Schouten called this low pitch the residue. A 440, 660, 880 Hz mixture can suggest 220 Hz. That impression alone does not demonstrate a spectral line at 220 Hz.',
      'Высота сложного гармонического звука может соответствовать отсутствующему в спектре основному тону. Схаутен назвал эту низкую высоту остаточной. Сочетание 440, 660 и 880 Гц может дать ощущение 220 Гц. По одному ощущению нельзя установить наличие линии 220 Гц в спектре.',
      'Die Tonhöhe eines harmonischen Klangs kann einem Grundton entsprechen, der im Spektrum fehlt. Schouten bezeichnete diese tiefe Tonhöhe als Residualton. Die Mischung aus 440, 660 und 880 Hz kann 220 Hz nahelegen. Der Eindruck allein belegt keine Spektrallinie bei 220 Hz.',
    ),
    'source-351',
    ['source-206'],
  ),
  term(
    424,
    'concept-424',
    t(
      'Equal-loudness contour',
      'Кривая равной громкости',
      'Kurve gleicher Lautstärke',
    ),
    t(
      'Equal-loudness-level contour, isophone',
      'Изофона, кривая равного уровня громкости',
      'Isophone, Gleichlautstärkekurve',
    ),
    t(
      'A line connecting frequencies and sound pressure levels of equally loud pure tones under stated conditions. Fletcher and Munson studied such curves in the 1930s. ISO 226:2023 specifies reference conditions. The bass end usually rises more steeply on quieter contours.',
      'Линия, соединяющая точки с частотами и уровнями звукового давления одинаково громких чистых тонов в заданных условиях. Флетчер и Мансон изучали такие кривые в 1930-е годы. Условия сравнения задаёт ISO 226:2023. На более тихих кривых подъём в области баса обычно круче.',
      'Linie durch Frequenzen und Schalldruckpegel gleich lauter Sinustöne bei vorgegebenen Bedingungen. Fletcher und Munson untersuchten solche Kurven in den 1930er Jahren. ISO 226:2023 legt Bezugsbedingungen fest. Bei leiseren Kurven ist der Anstieg zum Bass hin meist steiler.',
    ),
    'source-352',
    ['source-353', 'source-351', 'source-208'],
  ),
  term(
    425,
    'concept-425',
    t('Phon', 'Фон', 'Phon'),
    t(
      'Unit of loudness level',
      'Единица уровня громкости',
      'Einheit des Lautstärkepegels',
    ),
    t(
      'Loudness level in phons equals the sound pressure level in dB SPL of an equally loud 1000 Hz pure tone. Doubling a phon value does not imply twice the subjective loudness. A digital gain setting gives neither quantity.',
      'Уровень громкости в фонах численно равен уровню звукового давления в децибелах у столь же громкого чистого тона 1000 Гц. Удвоение числа фонов не означает удвоения воспринимаемой громкости. Цифровое усиление само по себе не даёт ни одной из этих величин.',
      'Der Lautstärkepegel in Phon hat denselben Zahlenwert wie der Schalldruckpegel in dB SPL eines gleich lauten Sinustons von 1000 Hz. Der doppelte Phonwert bedeutet keine doppelte empfundene Lautheit. Die digitale Verstärkung allein gibt keine dieser Größen an.',
    ),
    'source-352',
    ['source-351', 'source-353'],
  ),
  term(
    426,
    'concept-426',
    t('Absolute pitch', 'Абсолютный слух', 'Absolutes Gehör'),
    t('Perfect pitch, AP', 'Абсолютное узнавание высоты', 'Absoluthören'),
    t(
      'Here, the ability to name an isolated pitch without an external reference. Many Western studies score the note name across octaves. Some require the octave too. Results depend on timbre, response time and scoring. This ability is not required for musicianship.',
      'Здесь — способность назвать отдельный звук по высоте без внешней опоры. Во многих исследованиях западной традиции засчитывают название ноты в любой октаве. Иногда нужно назвать и октаву. На результат влияют тембр, время ответа и критерии оценки. Музыкант может обходиться без абсолютного слуха.',
      'Hier die Fähigkeit, einen einzeln erklingenden Ton ohne äußeren Bezugston zu benennen. Viele westliche Studien werten den Tonnamen über Oktaven hinweg. Manche verlangen auch die Oktavlage. Klangfarbe, Antwortzeit und Wertung beeinflussen das Ergebnis. Musizieren ist auch ohne absolutes Gehör möglich.',
    ),
    'source-354',
    ['source-355'],
  ),
  term(
    427,
    'concept-427',
    t('Relative pitch', 'Относительный слух', 'Relatives Gehör'),
    t('Interval hearing', 'Интервальный слух', 'Intervallhören'),
    t(
      'Recognizing relations between pitches. Given the starting note, identifying the next one by its interval uses relative pitch. Transposing a melody preserves those intervals. Someone who also has absolute pitch can use either cue.',
      'Способность воспринимать отношения высот. Если начальная нота известна, следующую можно назвать по интервалу от неё. При переносе мелодии в другую тональность эти интервалы сохраняются. Слушатель с абсолютным слухом тоже может опираться на интервалы.',
      'Fähigkeit, Beziehungen zwischen Tonhöhen zu erfassen. Ist der Anfangston bekannt, lässt sich der nächste Ton über sein Intervall bestimmen. Beim Transponieren bleiben diese Intervalle erhalten. Auch wer absolut hört, kann Intervalle nutzen.',
    ),
    'source-354',
    ['source-355'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T07',
    prerequisites: ['timbre', 'beats'],
    roadmapIds: ['100', '101', '102', '103'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-hearing'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['timbre', 'beats'],
    title: t(
      'What we hear in a mixture',
      'Что мы слышим в смеси звуков',
      'Was wir in einem Klanggemisch hören',
    ),
    category: t(
      'Pitch, masking and loudness',
      'Высота, маскировка и громкость',
      'Tonhöhe, Verdeckung und Lautstärke',
    ),
    summary: t(
      'Trace a quiet tone through a mixture, infer a missing fundamental and read an equal-loudness contour. Check what a study of pitch naming actually measured.',
      'Проследите за слабым тоном в смеси, восстановите отсутствующую основную частоту и прочтите кривую равной громкости. Проверьте, что измеряли в исследовании абсолютного слуха.',
      'Verfolge einen leisen Ton in einer Mischung, erschließe eine fehlende Grundfrequenz und lies eine Kurve gleicher Lautstärke. Prüfe, was eine Studie zum absoluten Gehör gemessen hat.',
    ),
    formula: t(
      '440, 660, 880, 1100 Hz → 2, 3, 4, 5 × 220 Hz',
      '440, 660, 880, 1100 Гц → 2, 3, 4, 5 × 220 Гц',
      '440, 660, 880, 1100 Hz → 2, 3, 4, 5 × 220 Hz',
    ),
    paragraphs: [
      t(
        'A quiet flute may be hard to pick out in an ensemble. If the level needed to detect a sound rises because another sound overlaps it in time, this is simultaneous masking. A rough texture and a hidden tone are different observations. Ask first whether you can follow the flute separately.',
        'В ансамбле тихую флейту бывает трудно выделить. Если из-за одновременного звучания другого звука для обнаружения сигнала нужен более высокий уровень, возникает одновременная маскировка. Шероховатость звучания и различимость флейты — разные наблюдения. Для начала спросите себя, удаётся ли проследить партию флейты.',
        'Eine leise Flöte im Ensemble ist mitunter schwer herauszuhören. Steigt durch einen gleichzeitig erklingenden Klang der Pegel, bei dem ein Signal wahrnehmbar wird, spricht man von Simultanverdeckung. Rauigkeit und Erkennbarkeit der Flöte sind verschiedene Beobachtungen. Frage zuerst, ob du der Flöte einzeln folgen kannst.',
      ),
      t(
        'Imagine overlapping auditory filters. Each passes a band of frequencies, with weaker responses toward the edges. Critical bandwidth describes the scale of this interaction and varies with frequency. A filter centred at 1000 Hz responds more to a background near 1000 Hz than to a similar one near 1700 Hz. More background gets through alongside the quiet tone, making it harder to pick out.',
        'Представьте перекрывающиеся слуховые фильтры. Каждый пропускает полосу частот, а к краям отклик слабеет. Масштаб взаимодействия характеризует ширина критической полосы. Она меняется с частотой. Фильтр с центром на 1000 Гц сильнее реагирует на фон вблизи 1000 Гц, чем на похожий фон вблизи 1700 Гц. Вместе со слабым тоном проходит больше фона, и выделить тон труднее.',
        'Stell dir überlappende Hörfilter vor. Jedes lässt einen Frequenzbereich durch, zum Rand hin nimmt die Reaktion ab. Die Frequenzgruppenbreite beschreibt das Ausmaß dieser Wechselwirkung und hängt von der Frequenz ab. Ein Filter mit der Mitte bei 1000 Hz reagiert auf einen Hintergrund um 1000 Hz stärker als auf einen ähnlichen um 1700 Hz. Neben dem leisen Ton gelangt mehr Hintergrund durch, sodass der Ton schwerer herauszuhören ist.',
      ),
      t(
        'Now look for a pitch with no matching line in the spectrum. The four frequencies 440, 660, 880 and 1100 Hz fit harmonics 2 through 5 of 220 Hz. The steady wave repeats 220 times a second. You may hear one pitch near 220 Hz, called a virtual pitch. You might also notice individual tones. The first harmonic is absent from the synthesized mixture either way.',
        'Теперь найдите высоту, которой не соответствует ни одна линия спектра. Частоты 440, 660, 880 и 1100 Гц — гармоники со второй по пятую для 220 Гц. Установившаяся волна повторяется 220 раз в секунду. Может возникнуть ощущение единой высоты около 220 Гц. Её называют виртуальной. Можно заметить и отдельные тоны. В любом случае в синтезируемой смеси нет первой гармоники.',
        'Suche nun eine Tonhöhe ohne passende Spektrallinie. Die Frequenzen 440, 660, 880 und 1100 Hz sind die Harmonischen 2 bis 5 von 220 Hz. Die gleichmäßige Welle wiederholt sich 220-mal pro Sekunde. Eine gemeinsame Tonhöhe nahe 220 Hz kann entstehen, die virtuelle Tonhöhe. Vielleicht hörst du auch einzelne Töne heraus. In beiden Fällen fehlt die erste Harmonische im erzeugten Gemisch.',
      ),
      t(
        'Test the pattern with only the even ranks 2, 4, 6 and 8. Now the shortest cycle repeats 440 times per second. For these integer frequencies, find the largest number that divides every frequency exactly. It gives the repetition rate in hertz. Divide 1000 by that rate for the period in milliseconds. This calculation describes the signal. Several impressions are possible.',
        'Оставьте только чётные номера 2, 4, 6 и 8. Кратчайший цикл повторится уже 440 раз в секунду. Для целых значений частоты найдите наибольшее число, на которое каждое из них делится без остатка. Оно даёт частоту повторения в герцах. Разделите 1000 на эту частоту, чтобы получить период в миллисекундах. Расчёт описывает сигнал. Впечатления могут различаться.',
        'Lass nur die geraden Ordnungen 2, 4, 6 und 8 stehen. Nun wiederholt sich der kürzeste Zyklus 440-mal pro Sekunde. Suche bei ganzzahligen Frequenzen die größte Zahl, durch die jede Frequenz ohne Rest teilbar ist. Sie ergibt die Wiederholrate in Hertz. Teile 1000 durch diese Zahl für die Periodendauer in Millisekunden. Die Rechnung beschreibt das Signal. Der Höreindruck kann verschieden ausfallen.',
      ),
      t(
        'What if the question is how loud a tone seems? Read frequency horizontally and sound pressure level in decibels (dB SPL) vertically. All points on one equal-loudness contour represent equally loud pure tones. A 40-phon contour crosses 1000 Hz at 40 dB SPL. Toward the bass it rises. The bass needs a higher pressure level for the same loudness. The rise is generally less steep on louder contours.',
        'Как прочесть график громкости? По горизонтали отложена частота, по вертикали — уровень звукового давления в децибелах (дБ SPL). Все точки одной кривой соответствуют одинаково громким чистым тонам. Кривая 40 фон проходит через 40 дБ SPL при 1000 Гц. В сторону баса кривая поднимается. При той же громкости басу нужен более высокий уровень звукового давления. На кривых большей громкости подъём обычно положе.',
        'Wie laut erscheint ein Ton? Lies waagerecht die Frequenz und senkrecht den Schalldruckpegel in Dezibel (dB SPL). Alle Punkte einer Kurve gleicher Lautstärke stehen für gleich laute Sinustöne. Die 40-Phon-Kurve verläuft bei 1000 Hz durch 40 dB SPL. Zum Bass hin steigt sie an. Für gleiche Lautheit braucht der Bass einen höheren Schalldruckpegel. Bei lauteren Kurven ist der Anstieg meist flacher.',
      ),
      t(
        'ISO 226:2023 describes continuous pure tones from the front in a free field, heard with both ears by 18–25-year-olds with normal hearing. Treat the curves as references for those conditions. The position of your volume slider cannot tell us the pressure at your ears. Use the diagrams or a low comfortable volume. Leave it low even if the effect is unclear.',
        'ISO 226:2023 описывает непрерывные чистые тоны, предъявляемые спереди в свободном звуковом поле. Их слушают обоими ушами люди 18–25 лет с нормальным слухом. Эти кривые служат ориентиром для указанных условий. Положение регулятора не показывает звуковое давление у ваших ушей. Используйте схемы или тихий комфортный звук. Если эффект неясен, оставьте громкость низкой.',
        'ISO 226:2023 beschreibt kontinuierliche Sinustöne von vorn im freien Schallfeld. Normalhörende im Alter von 18 bis 25 Jahren hören dabei mit beiden Ohren. Die Kurven gelten als Bezug für diese Bedingungen. Die Reglerstellung verrät den Schalldruck am Ohr nicht. Nutze das Schaubild oder höre leise und angenehm. Lass die Lautstärke niedrig, auch wenn der Effekt unklar bleibt.',
      ),
      t(
        'Naming an isolated note without an external reference is one definition of absolute pitch. Using an interval from a known note draws on relative pitch. Absolute pitch often runs in families and is associated with an early start in music. These associations alone cannot separate inheritance from experience or establish an age after which learning is impossible.',
        'Один из признаков абсолютного слуха — способность назвать отдельную ноту без внешней опоры. Определение по интервалу от известной ноты опирается на относительный слух. Абсолютный слух чаще встречается у родственников и связан с ранним началом занятий музыкой. По таким связям нельзя отделить наследственность от опыта или установить возраст, после которого обучение невозможно.',
        'Einen Einzelton ohne äußeren Bezugston benennen zu können ist ein Merkmal des absoluten Gehörs. Wer das Intervall von einem bekannten Ton aus nutzt, hört relativ. Absolutes Gehör tritt familiär gehäuft auf und hängt mit frühem Musikunterricht zusammen. Solche Zusammenhänge allein trennen Vererbung und Erfahrung nicht und belegen keine Altersgrenze für das Lernen.',
      ),
      t(
        'In 2025 Wong and colleagues reported eight weeks of training. Of 48 starters, 12 adult musicians entered the analysis. They named notes across three octaves, choosing from 12 pitch classes. For the trained timbre their average exact score rose from 13.9% to 31.7%. With a new timbre the size of errors fell, while an increase in exact hits was statistically inconclusive. Smaller errors can still be misses.',
        'В 2025 году Вонг и коллеги описали восьминедельную тренировку. Из 48 начавших в анализ вошли 12 взрослых музыкантов. Они определяли ноты в трёх октавах, выбирая из 12 названий. Для знакомого по тренировке тембра средняя доля точных ответов выросла с 13,9 до 31,7 %. Для нового тембра уменьшилась величина ошибки, а рост доли точных ответов статистически не подтвердился. Меньшая ошибка всё ещё может быть промахом.',
        '2025 berichteten Wong und Mitarbeitende über ein achtwöchiges Training. Von 48 Personen gingen 12 Erwachsene mit musikalischer Vorbildung in die Auswertung ein. Für Töne aus drei Oktaven wählten sie unter 12 Tonnamen. Bei der geübten Klangfarbe stieg die mittlere Trefferquote von 13,9 auf 31,7 %. Bei einer neuen Klangfarbe sank die Fehlergröße, ein Anstieg der Trefferquote war statistisch nicht gesichert. Auch ein kleinerer Fehler bleibt ein Fehler.',
      ),
      t(
        'A review of 160 studies found wide differences in scoring. Among the 95 studies with an accuracy cutoff, the values ranged from 20% to 100%. Some tasks even give partial credit for semitone errors. Before accepting a training claim, check who finished, what earned credit and whether it worked on a new sound. The results show room for learning in some adults. They cannot promise an outcome for any one learner.',
        'В обзоре 160 исследований оценки сильно различались. В 95 работах с порогом точности границы варьировали от 20 до 100 %. За ошибку на полутон иногда давали часть балла. Прежде чем доверять обещанию курса, проверьте, кто дошёл до конца, за что давали баллы и сохранился ли результат на новом звуке. Некоторые взрослые могут улучшить навык. Предсказать успех отдельного ученика по этим данным нельзя.',
        'Eine Übersicht über 160 Studien zeigte große Unterschiede bei der Wertung. In den 95 Arbeiten mit einem Grenzwert für die Trefferquote lag dieser zwischen 20 und 100 %. Manche Aufgaben gaben Teilpunkte für Fehler von einem Halbton. Prüfe bei einem Trainingsversprechen, wer bis zum Ende dabei war, was zählte und ob es bei neuen Klängen gelang. Manche Erwachsene können sich verbessern. Der Erfolg einer einzelnen Person lässt sich daraus nicht vorhersagen.',
      ),
    ],
    guide: {
      question: t(
        'Can a mixture contain a tone you miss and suggest a pitch it does not contain?',
        'Может ли тон из смеси остаться незаметным, а высота отсутствующего тона — ощущаться?',
        'Kann ein Ton in einer Mischung unbemerkt bleiben und zugleich eine Tonhöhe ohne eigene Spektrallinie entstehen?',
      ),
      example: [
        t(
          'Find the quiet 1000 Hz tone in the diagram. Compare the background near 1000 Hz with the one near 1700 Hz.',
          'Найдите на схеме слабый тон 1000 Гц. Сравните фон вблизи 1000 Гц и фон вблизи 1700 Гц.',
          'Suche den leisen Ton von 1000 Hz im Schaubild. Vergleiche den Hintergrund um 1000 Hz mit dem um 1700 Hz.',
        ),
        t(
          'The probe stays in both mixtures. Predict which background passes more strongly through its auditory filter.',
          'В обеих смесях сигнал остаётся. Предскажите, какой фон сильнее пройдёт через соответствующий слуховой фильтр.',
          'Der Testton bleibt in beiden Mischungen. Sage voraus, welcher Hintergrund stärker durch das zugehörige Hörfilter gelangt.',
        ),
        t(
          'Now examine 440, 660, 880 and 1100 Hz. Their spacing is 220 Hz. That frequency is missing from the list but fits every harmonic.',
          'Теперь рассмотрите 440, 660, 880 и 1100 Гц. Шаг равен 220 Гц. Этого числа в списке нет, но все частоты ему кратны.',
          'Betrachte nun 440, 660, 880 und 1100 Hz. Der Abstand beträgt 220 Hz. Diese Frequenz fehlt in der Liste, alle anderen sind Vielfache davon.',
        ),
        t(
          'Compare the even ranks. The first is still 440 Hz, but now 440 Hz also divides all the others.',
          'Сравните с чётными номерами. Нижний тон по-прежнему 440 Гц, но теперь и остальные частоты делятся на 440.',
          'Vergleiche die geraden Ordnungen. Der tiefste Ton bleibt bei 440 Hz, doch nun sind auch alle anderen Frequenzen durch 440 teilbar.',
        ),
      ],
      listen: t(
        'Compare the first four harmonics with harmonics 2–5. The first line drops out and a fifth appears. Does the pitch seem to stay while the tone colour changes? Try even ranks only. Use the same low volume or follow the lines silently.',
        'Сравните первые четыре гармоники с гармониками со второй по пятую. Первая линия исчезла, добавилась пятая. Меняется ли тембр при ощущении прежней высоты? Перейдите к чётным номерам. Оставьте громкость низкой или следите за линиями без звука.',
        'Vergleiche die ersten vier Harmonischen mit den Harmonischen 2 bis 5. Die erste Linie entfällt und die fünfte kommt hinzu. Ändert sich die Klangfarbe bei ähnlich empfundener Tonhöhe? Probiere nur gerade Ordnungen. Höre gleichbleibend leise oder folge den Linien ohne Ton.',
      ),
      mistake: t(
        'The spacing of a harmonic series can suggest a pitch, but a listener need not hear that pitch. Nothing here measures hearing or musical ability.',
        'Шаг гармонического ряда подсказывает возможную высоту. Слушатель не обязан её услышать. Здесь мы не измеряем слух или музыкальные способности.',
        'Der Abstand einer harmonischen Reihe kann eine Tonhöhe nahelegen. Niemand muss diese Tonhöhe hören. Hier werden weder Hörvermögen noch musikalische Fähigkeiten gemessen.',
      ),
      takeaways: [
        t(
          'Separate spectral content from detectability.',
          'Отличайте состав спектра от различимости тона.',
          'Unterscheide Spektrum und Erkennbarkeit eines Tons.',
        ),
        t(
          'Check the shortest repeating cycle.',
          'Проверьте кратчайший повторяющийся цикл.',
          'Prüfe den kürzesten wiederkehrenden Zyklus.',
        ),
        t(
          'Read phons at the 1000 Hz reference.',
          'Читайте фоны по опорной точке на 1000 Гц.',
          'Lies den Phonwert beim Bezugston von 1000 Hz ab.',
        ),
        t(
          'Check transfer to a new timbre and how errors were scored.',
          'Проверяйте перенос на новый тембр и способ оценки ошибок.',
          'Prüfe den Transfer auf neue Klangfarben und die Fehlerwertung.',
        ),
      ],
    },
    sourceId: 'source-351',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 220, wave: 'sine' },
    instructions: t(
      'Move the background away from the probe. Switch to harmonics and compare the shortest cycles. Read two equal-loudness contours and check what transferred to a new timbre.',
      'Отодвиньте фон от сигнала. Переключитесь на гармоники и сравните кратчайшие циклы. Прочтите две кривые равной громкости и проверьте, что перенеслось на новый тембр.',
      'Rücke den Hintergrund vom Testton weg. Wechsle zu den Harmonischen und vergleiche die kürzesten Zyklen. Lies zwei Kurven gleicher Lautstärke und prüfe den Transfer auf eine neue Klangfarbe.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-hearing',
      label: t(
        'Explain a listening comparison or a study result',
        'Объясните слуховое наблюдение или результат исследования',
        'Erkläre einen Hörvergleich oder ein Studienergebnis',
      ),
      sourceIds: [
        'source-351',
        'source-352',
        'source-353',
        'source-354',
        'source-355',
        'source-206',
        'source-208',
        'source-231',
        'source-062',
      ],
    },
  ],
  concepts,
};
export default content;
