import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  scopeId: 'acoustics',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'strings';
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
    relatedTopics: ['timbre', 'beats', 'tuning'],
  };
}

const concepts = [
  term(
    361,
    'concept-361',
    t('Mersenne’s laws', 'Законы Мерсенна', 'Mersennesche Gesetze'),
    t('Vibrating string law', 'Закон колебаний струны', 'Saitengesetz'),
    t(
      'Relations named after Marin Mersenne for small vibrations of a uniform flexible string with fixed ends. The fundamental varies inversely with length, directly with the square root of tension and inversely with the square root of mass per unit length. Change one variable at a time.',
      'Зависимости, названные в честь Марена Мерсенна, для малых колебаний однородной гибкой струны с закреплёнными концами. Основная частота обратно пропорциональна длине, прямо пропорциональна корню из силы натяжения и обратно пропорциональна корню из массы единицы длины. Меняйте по одной величине.',
      'Nach Marin Mersenne benannte Beziehungen für kleine Schwingungen einer gleichförmigen biegsamen Saite mit festen Enden. Die Grundfrequenz ist umgekehrt proportional zur Länge, proportional zur Wurzel aus der Zugkraft und umgekehrt proportional zur Wurzel aus der Masse pro Länge. Ändere jeweils nur eine Größe.',
    ),
    'source-291',
    ['source-292', 'source-293'],
  ),
  term(
    362,
    'concept-362',
    t(
      'Linear mass density',
      'Линейная плотность струны',
      'Längendichte einer Saite',
    ),
    t('Mass per unit length', 'Масса единицы длины', 'Masse je Längeneinheit'),
    t(
      'Mass of a uniform segment divided by its length, denoted μ. Use kg/m in the wave speed formula. A string of 1 g/m has μ = 0.001 kg/m. Shortening its vibrating section leaves this ratio unchanged.',
      'Масса однородного участка, делённая на его длину. В формулу скорости волны подставляйте μ в кг/м. Для струны массой 1 г на метр μ = 0,001 кг/м. При укорочении звучащего участка это отношение сохраняется.',
      'Masse eines gleichförmigen Abschnitts geteilt durch seine Länge, bezeichnet mit μ. Setze in die Formel für die Wellengeschwindigkeit kg/m ein. Bei 1 g/m gilt μ = 0,001 kg/m. Beim Verkürzen des schwingenden Abschnitts bleibt dieses Verhältnis gleich.',
    ),
    'source-292',
    ['source-291'],
  ),
  term(
    363,
    'concept-363',
    t('String mode', 'Собственная мода струны', 'Eigenschwingung einer Saite'),
    t(
      'Standing wave on a string',
      'Стоячая волна на струне',
      'Stehende Welle auf einer Saite',
    ),
    t(
      'A possible pattern of vibration. In mode n of the ideal string, n half-waves fit between the ends. The ends and the n − 1 interior nodes remain still. The lowest mode has no interior node.',
      'Один из возможных рисунков колебания. Для моды n идеальной струны между концами укладывается n полуволн. Концы и n − 1 внутренних узлов остаются неподвижными. У самой низкой моды внутренних узлов нет.',
      'Ein mögliches Schwingungsmuster. Bei Mode n der idealen Saite liegen n Halbwellen zwischen den Enden. Beide Enden und die n − 1 inneren Knoten ruhen. Die tiefste Mode hat keinen inneren Knoten.',
    ),
    'source-293',
    ['source-294'],
  ),
  term(
    364,
    'concept-364',
    t(
      'String inharmonicity',
      'Ингармоничность струны',
      'Inharmonizität einer Saite',
    ),
    t(
      'Inharmonic partials',
      'Инхармоничность, негармоничность',
      'Unharmonische Teiltöne',
    ),
    t(
      'Deviation of partial frequencies from integer multiples of the actual first partial. In the pinned stiff-string model, a positive dimensionless coefficient B puts higher partials above those multiples. Other sound sources can have different patterns.',
      'Отклонение частот частичных тонов от целых кратных фактической частоты первого тона. В модели жёсткой струны с шарнирными опорами при положительном безразмерном коэффициенте B верхние составляющие выше этих кратных. Для других источников возможны иные закономерности.',
      'Abweichung der Teiltonfrequenzen von ganzzahligen Vielfachen des tatsächlichen Grundtons. Bei der gelenkig gelagerten steifen Saite liegen die höheren Teiltöne für einen positiven dimensionslosen Koeffizienten B über diesen Vielfachen. Andere Schallquellen können andere Muster zeigen.',
    ),
    'source-294',
    ['source-295'],
  ),
  term(
    365,
    'concept-365',
    t('Stretched octave', 'Растянутая октава', 'Gespreizte Oktave'),
    t('Octave stretch', 'Расширение октавы', 'Oktavspreizung'),
    t(
      'Here an octave whose fundamental frequency ratio exceeds 2. A tuner can align the second partial of a lower piano note with the first of the upper note. Matching a different pair can give a different width.',
      'Здесь так называется октава с отношением основных частот больше двух. Можно совместить второй частичный тон нижнего звука фортепиано с первым частичным тоном верхнего. Другая пара составляющих может потребовать иной ширины.',
      'Hier eine Oktave mit einem Grundfrequenzverhältnis größer als zwei. Man kann den zweiten Teilton des unteren Klaviertons mit dem ersten des oberen zur Deckung bringen. Für ein anderes Teiltonpaar kann sich eine andere Weite ergeben.',
    ),
    'source-296',
    ['source-294', 'source-074'],
  ),
  term(
    366,
    'concept-366',
    t('Railsback curve', 'Кривая Рейлсбека', 'Railsback-Kurve'),
    t(
      'Piano tuning curve',
      'Кривая растянутой настройки фортепиано',
      'Stimmkurve des Klaviers',
    ),
    t(
      'A graph of piano tuning deviations from equal temperament, by key. The historical average associated with Railsback’s 1930s measurements bends down in the bass and up in the treble. An individual instrument can differ from this average.',
      'График отклонений настройки фортепиано по клавишам от равномерной темперации. Историческая средняя кривая по измерениям Рейлсбека 1930-х годов изгибается вниз в басу и вверх в верхнем регистре. У конкретного инструмента она может выглядеть иначе.',
      'Grafik der Abweichungen einer Klavierstimmung von der gleichstufigen Stimmung nach Tasten. Die historische Mittelkurve nach Railsbacks Messungen in den 1930er Jahren biegt im Bass nach unten und im Diskant nach oben ab. Ein einzelnes Instrument kann davon abweichen.',
    ),
    'source-297',
    ['source-296', 'source-040'],
  ),
];
const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T04',
    prerequisites: ['timbre', 'beats'],
    roadmapIds: ['093', '094'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-strings'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['timbre', 'beats'],
    title: t(
      'From a vibrating string to piano tuning',
      'От колебаний струны к настройке фортепиано',
      'Von der schwingenden Saite zur Klavierstimmung',
    ),
    category: t(
      'Strings and tuning',
      'Струны и настройка',
      'Saiten und Stimmung',
    ),
    summary: t(
      'Predict the fundamental, compare partials and explain why a piano octave may be wider than 2:1.',
      'Предскажите основную частоту, сопоставьте частичные тоны и объясните, почему октава на фортепиано может быть шире 2:1.',
      'Sage die Grundfrequenz voraus, vergleiche Teiltöne und erkläre, warum eine Klavieroktave weiter als 2:1 sein kann.',
    ),
    formula: t(
      'f° = √(T/μ) / (2L)',
      'f° = √(T/μ) / (2L)',
      'f° = √(T/μ) / (2L)',
    ),
    paragraphs: [
      t(
        'Imagine a uniform flexible string held at both ends. Pluck it gently. A wave travels along the string and reflects at the ends. In a standing wave the nodes stay still. The simplest pattern fits one half-wave between the ends. Its wavelength is twice the vibrating length L. Divide the wave speed by 2L to find the ideal fundamental f°.',
        'Представьте однородную гибкую струну, закреплённую с обоих концов. Слегка оттяните её и отпустите. Волна бежит по струне и отражается от концов. У стоячей волны узлы неподвижны. В простейшем случае между концами укладывается одна полуволна. Длина волны равна удвоенной длине звучащего участка L. Разделите скорость волны на 2L и получите идеальную основную частоту f°.',
        'Stell dir eine gleichförmige biegsame Saite mit festen Enden vor. Zupfe sie leicht an. Eine Welle läuft entlang der Saite und wird an den Enden reflektiert. Bei einer stehenden Welle ruhen die Knoten. Im einfachsten Fall passt eine halbe Welle zwischen die Enden. Die Wellenlänge ist zweimal die schwingende Länge L. Teile die Wellengeschwindigkeit durch 2L, um die ideale Grundfrequenz f° zu finden.',
      ),
      t(
        'Measure L in metres, tension T in newtons and linear density μ in kilograms per metre. The wave speed is √(T/μ) in metres per second. These relations are called Mersenne’s laws. Holding everything else fixed, halving L doubles f°. Four times the tension also doubles f°. Four times the mass per metre halves it.',
        'Измеряйте L в метрах, силу натяжения T в ньютонах и линейную плотность μ в килограммах на метр. Скорость волны равна √(T/μ) в метрах в секунду. Эти зависимости называют законами Мерсенна. При прочих равных сокращение L вдвое удваивает f°. Такой же эффект даёт увеличение натяжения вчетверо. При увеличении массы на метр вчетверо частота падает вдвое.',
        'Miss L in Metern, die Zugkraft T in Newton und die Längendichte μ in Kilogramm pro Meter. Die Wellengeschwindigkeit beträgt √(T/μ) in Metern pro Sekunde. Diese Beziehungen heißen Mersennesche Gesetze. Bei sonst gleichen Bedingungen verdoppelt eine Halbierung von L die Frequenz f°. Die vierfache Zugkraft verdoppelt sie ebenfalls. Die vierfache Masse pro Meter halbiert sie.',
      ),
      t(
        'Mode n fits n half-waves on the string. The ideal frequencies are f°, 2f°, 3f° and so on. A piano string also resists bending. For a simplified stiff string whose ends can pivot we use fₙ = n f° √(1 + Bn²). The dimensionless coefficient B represents the effect of stiffness. On a real string B depends on its material, dimensions and tension. The lab lets you vary B independently to isolate its effect.',
        'В моде с номером n вдоль струны укладывается n полуволн. У идеальной струны получаются частоты f°, 2f°, 3f° и так далее. Струна фортепиано сопротивляется и изгибу. В упрощённой модели жёсткой струны с шарнирными опорами fₙ = n f° √(1 + Bn²). Безразмерный коэффициент B отражает влияние жёсткости. У настоящей струны B зависит от материала, размеров и натяжения. В лаборатории можно независимо менять B и наблюдать его действие.',
        'Bei Mode n liegen n Halbwellen auf der Saite. Die idealen Frequenzen sind f°, 2f°, 3f° und so weiter. Eine Klaviersaite widersetzt sich auch der Biegung. Für eine vereinfachte steife Saite mit gelenkigen Lagern gilt fₙ = n f° √(1 + Bn²). Der dimensionslose Koeffizient B beschreibt den Einfluss der Steifigkeit. Bei einer echten Saite hängt B von Material, Abmessungen und Zugkraft ab. Im Labor kannst du B getrennt verändern, um seine Wirkung zu untersuchen.',
      ),
      t(
        'With B greater than zero even the first partial moves up to f₁ = f° √(1 + B). To check inharmonicity, compare each fₙ with n times this actual f₁. The second partial lies above 2f₁. Try sounding that partial next to an upper note set at 2f₁. The small gap gives beats. Raising the upper note to f₂ removes beating for that pair. Other partials may still disagree.',
        'При B больше нуля даже первый частичный тон повышается до f₁ = f° √(1 + B). Чтобы проверить ингармоничность, сравните каждую fₙ с величиной n × f₁, используя фактический первый тон. Второй частичный тон выше 2f₁. Сопоставьте его с верхним звуком, настроенным на 2f₁. Небольшая разность даёт биения. Поднимите верхний звук до f₂, и биения этой пары исчезнут. У других пар могут остаться расхождения.',
        'Bei B größer als null steigt schon der erste Teilton auf f₁ = f° √(1 + B). Prüfe die Inharmonizität, indem du jedes fₙ mit dem n-Fachen dieses tatsächlichen f₁ vergleichst. Der zweite Teilton liegt über 2f₁. Vergleiche ihn mit einem oberen Ton bei 2f₁. Der kleine Abstand erzeugt Schwebungen. Hebe den oberen Ton auf f₂ an. Dann verschwinden die Schwebungen dieses Paares. Andere Paare können weiter voneinander abweichen.',
      ),
      t(
        'We can now measure octave stretch in cents. A 2:1 octave spans 1200 cents. For an upper frequency u the excess is 1200 log₂(u / (2f₁)). A positive value widens the octave. On a piano, matching the second lower partial to the first upper partial is one choice. A tuner can also compare the fourth lower partial with the second upper partial.',
        'Теперь можно измерить растяжение октавы в центах. Октава 2:1 содержит 1200 центов. Для верхней частоты u добавка равна 1200 log₂(u / (2f₁)). Положительная добавка расширяет октаву. На фортепиано можно сопоставить второй частичный тон нижнего звука с первым тоном верхнего. Другой вариант — сравнить четвёртый частичный тон нижнего звука со вторым частичным тоном верхнего.',
        'Nun lässt sich die Oktavspreizung in Cent angeben. Eine Oktave von 2:1 umfasst 1200 Cent. Bei der oberen Frequenz u beträgt der Zuschlag 1200 log₂(u / (2f₁)). Ein positiver Wert weitet die Oktave. Am Klavier kannst du den zweiten Teilton der unteren Note mit dem ersten der oberen vergleichen. Eine weitere Möglichkeit ist der Vergleich des vierten unteren mit dem zweiten oberen Teilton.',
      ),
      t(
        'Read a tuning curve from bass to treble. Zero means equal temperament at the same reference pitch. The historical Railsback curve summarizes measurements on 16 upright pianos. It tends below zero in the bass and above zero in the treble. The lab builds its own eight-point example by stacking octaves around A4 at 440 Hz. Individual instruments, partials and tuning decisions can produce other curves.',
        'Читайте кривую настройки от баса к верхнему регистру. Ноль означает совпадение с равномерной темперацией при той же опорной частоте. Историческая кривая Рейлсбека обобщает измерения на 16 пианино. В басу она обычно ниже нуля, в верхнем регистре — выше. Лаборатория строит собственный пример по восьми точкам, откладывая октавы от [[ля]] первой октавы на 440 Гц. Другие инструменты, пары составляющих и решения настройщика могут дать другие кривые.',
        'Lies die Stimmkurve vom Bass zum Diskant. Null bedeutet Übereinstimmung mit der gleichstufigen Stimmung beim selben Kammerton. Die historische Railsback-Kurve fasst Messungen an 16 Klavieren in aufrechter Bauweise zusammen. Im Bass liegt sie meist unter null und im Diskant darüber. Das Labor baut ein eigenes Beispiel aus acht Punkten auf, indem es von a′ bei 440 Hz aus Oktaven aneinanderreiht. Je nach Instrument, Teiltonpaar und Stimmziel sind andere Kurven möglich.',
      ),
    ],
    guide: {
      question: t(
        'Why do beats remain when you double the lower frequency exactly?',
        'Почему при точном удвоении нижней частоты остаются биения?',
        'Warum bleiben trotz genauer Verdopplung der unteren Frequenz Schwebungen?',
      ),
      example: [
        t(
          'Use L = 1 m, T = 160 N and 1 g/m. Convert the last value to 0.001 kg/m. The wave speed is √160000 = 400 m/s.',
          'Возьмите L = 1 м, T = 160 Н и 1 г/м. Переведите последнее значение в 0,001 кг/м. Скорость волны равна √160000 = 400 м/с.',
          'Wähle L = 1 m, T = 160 N und 1 g/m. Rechne den letzten Wert in 0,001 kg/m um. Die Wellengeschwindigkeit ist √160000 = 400 m/s.',
        ),
        t(
          'Divide 400 by twice the length. The flexible string gives 200 Hz, then 400 Hz.',
          'Разделите 400 на удвоенную длину. Гибкая струна даёт сначала 200 Гц, затем 400 Гц.',
          'Teile 400 durch die doppelte Länge. Die biegsame Saite liefert zuerst 200 Hz und dann 400 Hz.',
        ),
        t(
          'Set B = 0.001. The first partial is about 200.100 Hz. Twice that is 400.200 Hz. The second partial is about 400.799 Hz.',
          'Задайте B = 0,001. Первый частичный тон даёт примерно 200,100 Гц. Удвоенная частота — 400,200 Гц. Второй частичный тон даёт примерно 400,799 Гц.',
          'Setze B = 0,001. Der erste Teilton liegt bei etwa 200,100 Hz. Das Doppelte ist 400,200 Hz. Der zweite Teilton liegt bei etwa 400,799 Hz.',
        ),
        t(
          'The gap is about 0.599 Hz. Raise the upper note by about 2.59 cents. The selected partials coincide. Set B to zero and check again.',
          'Разность около 0,599 Гц. Поднимите верхний звук примерно на 2,59 цента. Выбранные составляющие совпадут. Установите B равным нулю и повторите проверку.',
          'Der Abstand beträgt etwa 0,599 Hz. Hebe den oberen Ton um etwa 2,59 Cent an. Die ausgewählten Teiltöne fallen zusammen. Setze B auf null und prüfe erneut.',
        ),
      ],
      listen: t(
        'Compare the two isolated partials before and after alignment. These sine pairs leave out the piano attack and decay.',
        'Сопоставьте две выделенные составляющие до и после совмещения. В парах синусоид опущены атака и затухание фортепиано.',
        'Vergleiche die isolierten Teiltöne vor und nach dem Abgleich. Bei den Sinuspaaren fehlen Anschlag und Ausklang des Klaviers.',
      ),
      mistake: t(
        'Check the reference. The flexible f° and the actual f₁ differ whenever B is positive.',
        'Проверьте точку отсчёта. Частота гибкой струны f° и фактическая f₁ различны при положительном B.',
        'Prüfe den Bezug. Das ideale f° und das tatsächliche f₁ unterscheiden sich bei positivem B.',
      ),
      takeaways: [
        t(
          'Keep two variables fixed when testing Mersenne’s laws.',
          'При проверке законов Мерсенна оставляйте две величины неизменными.',
          'Halte beim Prüfen der Saitengesetze zwei Größen fest.',
        ),
        t(
          'Name the partials whose beats you are checking.',
          'Назовите частичные тоны, биения которых проверяете.',
          'Benenne die Teiltöne, deren Schwebungen du prüfst.',
        ),
        t(
          'Distinguish a computed curve from a measured tuning.',
          'Отличайте расчётную кривую от измеренной настройки.',
          'Unterscheide eine berechnete Kurve von einer gemessenen Stimmung.',
        ),
      ],
    },
    sourceId: 'source-294',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 200, wave: 'sine' },
    instructions: t(
      'Halve the length. Restore it and compare B = 0 with B = 0.001. Adjust the upper note to reduce the gap, then explore the octave curve.',
      'Сократите длину вдвое. Верните её и сравните B = 0 с B = 0,001. Настройте верхний звук, уменьшая разность частот, затем исследуйте кривую октав.',
      'Halbiere die Länge. Stelle sie zurück und vergleiche B = 0 mit B = 0,001. Verkleinere den Abstand durch Stimmen des oberen Tons und untersuche dann die Oktavkurve.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-strings',
      label: t(
        'Predict a frequency or a tuning change',
        'Предскажите частоту или изменение настройки',
        'Sage eine Frequenz oder Stimmänderung voraus',
      ),
      sourceIds: [
        'source-291',
        'source-292',
        'source-293',
        'source-294',
        'source-295',
        'source-296',
        'source-297',
        'source-040',
        'source-074',
      ],
    },
  ],
  concepts,
};
export default content;
