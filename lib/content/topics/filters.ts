import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  scopeId: 'digital-audio',
  version: 1,
  locales: ['en', 'ru', 'de'],
  prerequisites: [],
} satisfies Partial<Concept>;
const topicId = 'filters';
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
    relatedTopics: ['timbre', 'sampling', 'sound'],
  };
}
const concepts = [
  term(
    481,
    'concept-481',
    t('Additive synthesis', 'Аддитивный синтез', 'Additive Synthese'),
    t(
      'Synthesis by summation',
      'Синтез сложением',
      'Klangsynthese durch Addition',
    ),
    t(
      'Building a sound by adding independently controlled components. In early computer music, banks of sinusoidal oscillators allowed a composer to set individual partials. The frequencies may be harmonic or inharmonic. The editor uses six harmonic slots.',
      'Получение звука сложением независимо управляемых составляющих. В ранней компьютерной музыке группы синусоидальных генераторов позволяли задавать отдельные частичные тоны. Их частоты могут быть гармоническими и негармоническими. В редакторе предусмотрены шесть гармоник.',
      'Aufbau eines Klangs durch Addition einzeln steuerbarer Komponenten. In der frühen Computermusik ließen sich mit Sinusoszillatoren einzelne Teiltöne einstellen. Ihre Frequenzen können harmonisch oder unharmonisch sein. Der Editor bietet sechs harmonische Plätze.',
    ),
    'source-411',
    ['source-206'],
  ),
  term(
    482,
    'concept-482',
    t('Subtractive synthesis', 'Субтрактивный синтез', 'Subtraktive Synthese'),
    t(
      'Synthesis by filtering',
      'Синтез фильтрацией',
      'Klangsynthese durch Filterung',
    ),
    t(
      'Shaping an existing spectrum with a filter. Voltage-controlled filters helped popularize this technique in modular instruments in the 1960s. Attenuation is common. A resonant filter can also emphasize part of the spectrum.',
      'Изменение имеющегося спектра с помощью фильтра. В 1960-е годы метод получил распространение благодаря фильтрам с управлением напряжением в модульных инструментах. Часто часть спектра ослабляют. Резонансный фильтр может также усилить отдельную область.',
      'Formung eines vorhandenen Spektrums mit einem Filter. Spannungsgesteuerte Filter in modularen Instrumenten machten das Verfahren in den 1960er Jahren populär. Häufig werden Bereiche gedämpft. Ein resonantes Filter kann auch einen Bereich anheben.',
    ),
    'source-411',
    ['source-416'],
  ),
  term(
    483,
    'concept-483',
    t(
      'Magnitude response',
      'Амплитудно-частотная характеристика',
      'Betragsfrequenzgang',
    ),
    t(
      'Gain curve, amplitude response',
      'АЧХ, зависимость усиления от частоты',
      'Amplitudengang',
    ),
    t(
      'For each frequency, the ratio of output amplitude to input amplitude of a steady sinusoid. Read the gain of a linear time-invariant filter at a frequency, then multiply by the source amplitude there. Unit gain leaves that amplitude unchanged.',
      'Для каждой частоты — отношение амплитуды выходной синусоиды к амплитуде входной в установившемся режиме. У линейного фильтра с постоянными параметрами найдите этот коэффициент на нужной частоте и умножьте на него амплитуду источника. Единица сохраняет амплитуду.',
      'Für jede Frequenz das Verhältnis von Ausgangs- zu Eingangsamplitude eines eingeschwungenen Sinustons. Lies die Verstärkung des linearen zeitinvarianten Filters bei dieser Frequenz ab und multipliziere damit die Eingangsamplitude. Eins erhält die Amplitude.',
    ),
    'source-412',
    ['source-414'],
  ),
  term(
    484,
    'concept-484',
    t('Phase response', 'Фазочастотная характеристика', 'Phasenfrequenzgang'),
    t('Phase shift by frequency', 'ФЧХ, фазовая характеристика', 'Phasengang'),
    t(
      'Output phase minus input phase versus frequency for a steady sinusoidal test. One full turn is 360°. Unwrapped phase keeps track of successive turns. Where the filter cancels a sinusoid completely, the output has no defined phase.',
      'Разность фаз выходной и входной синусоид в зависимости от частоты в установившемся режиме. Полный оборот равен 360°. Развёрнутая фаза учитывает последовательные обороты. При полном подавлении синусоиды фаза выхода не определена.',
      'Ausgangsphase minus Eingangsphase in Abhängigkeit von der Frequenz bei einem eingeschwungenen Sinuston. Eine volle Drehung umfasst 360°. Die entfaltete Phase zählt weitere Drehungen mit. Bei vollständiger Auslöschung ist die Phase am Ausgang undefiniert.',
    ),
    'source-412',
    ['source-415'],
  ),
  term(
    485,
    'concept-485',
    t('Low-pass filter', 'Фильтр низких частот', 'Tiefpassfilter'),
    t('LPF, low-pass', 'ФНЧ, низкочастотный фильтр', 'Tiefpass'),
    t(
      'A filter that passes low frequencies more readily than high frequencies. A simple example averages two consecutive samples. Near the Nyquist frequency they nearly cancel. Real responses change across a transition region.',
      'Фильтр, лучше пропускающий низкие частоты. Простой пример — среднее двух соседних отсчётов. Вблизи частоты Найквиста отсчёты почти компенсируют друг друга. У реального фильтра есть переходная область.',
      'Ein Filter, das tiefe Frequenzen besser durchlässt als hohe. Ein einfaches Beispiel mittelt zwei aufeinanderfolgende Abtastwerte. Nahe der Nyquist-Frequenz heben sie sich fast auf. Reale Filter besitzen einen Übergangsbereich.',
    ),
    'source-414',
    ['source-411', 'source-413'],
  ),
  term(
    486,
    'concept-486',
    t('High-pass filter', 'Фильтр высоких частот', 'Hochpassfilter'),
    t('HPF, high-pass', 'ФВЧ, высокочастотный фильтр', 'Hochpass'),
    t(
      'A filter that passes high frequencies more readily than low frequencies. Subtract the average of two adjacent samples from the current one. This leaves half their difference and cancels constant input.',
      'Фильтр, лучше пропускающий высокие частоты. Вычтите из текущего отсчёта среднее двух соседних. Останется половина их разности. Постоянная составляющая исчезнет.',
      'Ein Filter, das hohe Frequenzen besser durchlässt als tiefe. Ziehe vom aktuellen Wert den Mittelwert aus ihm und dem vorigen Wert ab. Die halbe Differenz bleibt, ein Gleichanteil verschwindet.',
    ),
    'source-414',
    ['source-413'],
  ),
  term(
    487,
    'concept-487',
    t('Band-pass filter', 'Полосовой фильтр', 'Bandpassfilter'),
    t('BPF, band-pass', 'Полосно-пропускающий фильтр', 'Bandpass'),
    t(
      'A filter passing a middle range more strongly than frequencies on either side. The teaching example favours 3000 Hz at a sample rate of 12000 Hz. Other designs can have a different centre and bandwidth.',
      'Фильтр, лучше пропускающий промежуточную полосу частот и ослабляющий области с обеих сторон. В примере при 12000 отсчётах в секунду максимум на 3000 Гц. В других конструкциях центр и ширина полосы могут отличаться.',
      'Ein Filter, das einen mittleren Bereich stärker durchlässt als Frequenzen auf beiden Seiten. Im Beispiel liegt das Maximum bei 3000 Hz bei einer Abtastrate von 12000 Hz. Andere Entwürfe haben andere Mittenfrequenzen und Bandbreiten.',
    ),
    'source-416',
    ['source-411', 'source-414'],
  ),
  term(
    488,
    'concept-488',
    t('Pure delay', 'Чистая задержка', 'Reine Verzögerung'),
    t('Sample delay', 'Задержка на целое число отсчётов', 'Abtastverzögerung'),
    t(
      'An unchanged signal shifted later in time. For a delay of d samples at rate R and a tone at f hertz, the unwrapped phase shift is −360° × d × f / R. The magnitude remains one at every frequency.',
      'Сдвиг неизменённого сигнала на более позднее время. При задержке на d отсчётов, частоте дискретизации R и частоте тона f в герцах сдвиг развёрнутой фазы равен −360° × d × f / R. Модуль передачи равен единице на всех частотах.',
      'Verschiebung des unveränderten Signals zu einem späteren Zeitpunkt. Bei d Abtastschritten Verzögerung, Abtastrate R und Tonfrequenz f in Hertz beträgt die entfaltete Phasenverschiebung −360° × d × f / R. Der Betrag bleibt bei allen Frequenzen eins.',
    ),
    'source-415',
    ['source-412'],
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T10',
    prerequisites: ['timbre'],
    roadmapIds: ['110', '111', '112'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-filters'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sampling'],
    title: t(
      'Build a spectrum and shape it with a filter',
      'Собираем спектр и меняем его фильтром',
      'Ein Spektrum aufbauen und mit einem Filter formen',
    ),
    category: t(
      'Digital synthesis',
      'Цифровой синтез',
      'Digitale Klangsynthese',
    ),
    summary: t(
      'Choose six harmonic amplitudes. Use the gain and phase plots to predict what each filter does. Rebuild a target sound and explain your choice.',
      'Выберите амплитуды шести гармоник. Предскажите действие фильтра по графикам передачи и фазы. Соберите заданный звук и обоснуйте выбор.',
      'Wähle die Amplituden von sechs Harmonischen. Sage die Wirkung anhand von Betrags- und Phasengang voraus. Baue einen vorgegebenen Klang und begründe deine Wahl.',
    ),
    formula: t(
      'Output amplitude = input amplitude × gain',
      'Амплитуда выхода = амплитуда входа × коэффициент передачи',
      'Ausgangsamplitude = Eingangsamplitude × Verstärkung',
    ),
    paragraphs: [
      t(
        'Start with a pure tone at 500 Hz. Add a second oscillator at 1000 Hz, then one at 1500 Hz. They complete two and three cycles during one cycle of the first. Each oscillator contributes a sinusoid. Setting a weight to zero removes that component. Building a sound by summing these weighted signals is additive synthesis.',
        'Начните с чистого тона 500 Гц. Добавьте второй генератор на 1000 Гц, затем третий на 1500 Гц. За один период первого они совершают два и три колебания. Каждый генератор даёт синусоиду. Нулевой вес убирает составляющую. Получение звука сложением этих сигналов с заданными весами называют аддитивным синтезом.',
        'Beginne mit einem Sinuston von 500 Hz. Ergänze einen zweiten Oszillator mit 1000 Hz, dann einen dritten mit 1500 Hz. Sie durchlaufen zwei und drei Perioden während einer Periode des ersten. Jeder Oszillator liefert eine Sinusschwingung. Gewicht null entfernt eine Komponente. Die Summe solcher gewichteten Signale entsteht durch additive Synthese.',
      ),
      t(
        'Our reference f sets a grid. Harmonic k sits at k × f. With six slots at 500 Hz the last line is at 3000 Hz. Each level from 0 to 4 is a linear amplitude in common units. Doubling a level doubles the component amplitude. A missing first harmonic leaves the grid in place. At our sample rate R = 12000 Hz all selectable components stay below 6000 Hz, the Nyquist frequency.',
        'Опорная частота f задаёт сетку. Гармоника с номером k находится на частоте k × f. При 500 Гц шестая линия приходится на 3000 Гц. Шкала от 0 до 4 задаёт амплитуду в общих условных единицах. Удвоение уровня удваивает амплитуду составляющей. При отключении первой гармоники сетка остаётся. Частота дискретизации R = 12000 Гц. Все доступные составляющие ниже частоты Найквиста 6000 Гц.',
        'Die Bezugsfrequenz f legt ein Raster fest. Die Harmonische k liegt bei k × f. Bei 500 Hz liegt die sechste Linie bei 3000 Hz. Die Skala von 0 bis 4 gibt lineare Amplituden in gemeinsamen Einheiten an. Ein doppelter Wert verdoppelt die Amplitude. Auch ohne erste Harmonische bleibt das Raster bestehen. Bei der Abtastrate R = 12000 Hz liegen alle wählbaren Komponenten unter der Nyquist-Frequenz von 6000 Hz.',
      ),
      t(
        'Now send the mixture through a filter. Shaping a prepared spectrum this way is subtractive synthesis. Read the magnitude response from left to right in hertz. The height gives the gain G at that frequency. For an input amplitude of 4 and G = 0.5 the output is 2. At G = 1 the amplitude stays the same. Some filters can boost a band. The examples here have gains between zero and one.',
        'Теперь пропустите смесь через фильтр. Такое изменение готового спектра называют субтрактивным синтезом. На амплитудно-частотной характеристике (АЧХ) по горизонтали отложена частота в герцах. Высота кривой даёт коэффициент передачи G. При амплитуде входа 4 и G = 0,5 на выходе получится 2. При G = 1 амплитуда сохранится. Некоторые фильтры могут усилить часть спектра. Здесь G лежит между нулём и единицей.',
        'Schicke die Mischung nun durch ein Filter. Diese Formung eines vorhandenen Spektrums heißt subtraktive Synthese. Lies den Betragsfrequenzgang waagerecht in Hertz. Die Höhe der Kurve gibt die Verstärkung G an. Bei Eingangsamplitude 4 und G = 0,5 kommt 2 heraus. Bei G = 1 bleibt die Amplitude gleich. Manche Filter können Frequenzbereiche anheben. Hier liegt G zwischen null und eins.',
      ),
      t(
        'A low-pass favours low frequencies. Take the average of the current sample and the previous one. Slowly changing values nearly agree, so the average remains close to either one. Fast alternation makes them cancel. For a high-pass subtract that average from the current sample. Half the difference remains. A constant signal then gives zero.',
        'Фильтр низких частот (ФНЧ) лучше пропускает низкие частоты. Найдите среднее текущего и предыдущего отсчётов. При медленном изменении значения близки и среднее мало отличается от них. При быстром чередовании знаков отсчёты компенсируют друг друга. Для фильтра высоких частот (ФВЧ) вычтите это среднее из текущего отсчёта. Останется половина разности. Постоянный сигнал даст ноль.',
        'Ein Tiefpass lässt tiefe Frequenzen besser durch. Bilde den Mittelwert aus dem aktuellen und dem vorigen Abtastwert. Bei langsamer Änderung sind beide fast gleich und der Mittelwert weicht wenig ab. Bei schnellem Vorzeichenwechsel heben sie sich auf. Für einen Hochpass ziehe den Mittelwert vom aktuellen Wert ab. Die halbe Differenz bleibt. Ein konstanter Eingang ergibt null.',
      ),
      t(
        'Try a band-pass. Take half the difference between the current sample and the sample two steps back. At 3000 Hz a period lasts four steps. Two steps apart, the values have opposite signs and equal magnitudes. Half their difference restores the current value. Near zero and near 6000 Hz the two values are similar, so both ends are attenuated.',
        'Попробуйте полосовой фильтр. Возьмите половину разности текущего отсчёта и отсчёта двумя шагами ранее. При 3000 Гц период равен четырём шагам. Через два шага значения противоположны по знаку и равны по модулю. Половина разности вернёт текущее значение. Вблизи нуля и 6000 Гц два отсчёта схожи, поэтому оба края диапазона ослаблены.',
        'Probiere einen Bandpass. Nimm die halbe Differenz aus dem aktuellen Wert und dem Wert zwei Schritte zuvor. Bei 3000 Hz dauert eine Periode vier Schritte. Im Abstand von zwei Schritten sind die Werte entgegengesetzt gleich. Ihre halbe Differenz ergibt den aktuellen Wert. Nahe null und nahe 6000 Hz sind beide Werte ähnlich, daher werden beide Enden gedämpft.',
      ),
      t(
        'Where in its cycle does the wave start? Phase measures that position in degrees, with 360° for a full turn. The phase response gives the shift from input to output. At 3000 Hz the two-sample average has gain about 0.707 and shifts phase by −45°. A filter can change both quantities at once. Where the gain is zero there is no output phase to read.',
        'С какой точки цикла начинается волна? Фаза задаёт положение в цикле в градусах. Полный оборот равен 360°. Фазочастотная характеристика (ФЧХ) показывает сдвиг между входом и выходом. На 3000 Гц среднее двух соседних отсчётов даёт коэффициент около 0,707 и сдвиг −45°. Фильтр может менять обе величины сразу. При нулевой передаче фаза выхода не определена.',
        'Wo im Zyklus beginnt die Welle? Die Phase beschreibt diese Position in Grad, 360° entsprechen einer vollen Drehung. Der Phasengang zeigt die Verschiebung zwischen Eingang und Ausgang. Bei 3000 Hz ergibt der Mittelwert zweier Nachbarwerte etwa 0,707 und verschiebt die Phase um −45°. Ein Filter kann beide Größen zugleich ändern. Bei Verstärkung null ist die Ausgangsphase undefiniert.',
      ),
      t(
        'Add a delay of d sample intervals. A tone at frequency h acquires a further shift of −360° × d × h / R. One step at 3000 Hz gives −90°, a quarter cycle. The unwrapped graph continues below −180° to show accumulated turns. A pure delay preserves every amplitude. Look for its effect on the graph. You may hear no difference between isolated examples.',
        'Добавьте задержку на d интервалов дискретизации. Тон с частотой h получает дополнительный сдвиг −360° × d × h / R. При 3000 Гц один шаг даёт −90°, четверть периода. Развёрнутая кривая продолжается ниже −180°, сохраняя число оборотов. Чистая задержка сохраняет все амплитуды. Проследите её действие на графике. На слух различие отдельных примеров может быть незаметно.',
        'Ergänze eine Verzögerung um d Abtastschritte. Für einen Ton der Frequenz h kommt eine Verschiebung von −360° × d × h / R hinzu. Ein Schritt ergibt bei 3000 Hz −90°, eine Viertelperiode. Die entfaltete Phase reicht unter −180°, um weitere Drehungen zu zeigen. Eine reine Verzögerung erhält alle Amplituden. Beobachte ihre Wirkung in der Grafik. Einzeln gehört können die Beispiele gleich klingen.',
      ),
      t(
        'These predictions concern steady signals and linear filters with fixed settings. Each sinusoid keeps its frequency or disappears, so a gap in the input stays empty. To introduce a missing harmonic, return to the source. Changing a filter over time, nonlinear distortion and the short fades of the playback are outside this calculation.',
        'Расчёт относится к установившемуся сигналу и линейному фильтру с неизменными параметрами. Каждая синусоида сохраняет частоту или исчезает. Пробел на входе останется пустым. Чтобы добавить недостающую гармонику, вернитесь к источнику. Изменение фильтра во времени, нелинейные искажения и короткие плавные края звучания в расчёт не входят.',
        'Die Rechnung gilt für eingeschwungene Signale und lineare Filter mit festen Einstellungen. Jede Sinusschwingung behält ihre Frequenz oder verschwindet. Eine Lücke im Eingang bleibt leer. Ergänze eine fehlende Harmonische an der Quelle. Zeitlich veränderliche Filter, nichtlineare Verzerrung und das kurze Ein- und Ausblenden der Wiedergabe liegen außerhalb dieser Rechnung.',
      ),
    ],
    guide: {
      question: t(
        'How can you tell a change in the strength of the harmonics from a change in phase alone?',
        'Как отличить изменение амплитуд гармоник от сдвига одной только фазы?',
        'Wie unterscheidest du geänderte Teiltonamplituden von einer reinen Phasenverschiebung?',
      ),
      example: [
        t(
          'Choose 500 Hz and a source level of 3 at each rank. The sixth harmonic is 3000 Hz.',
          'Выберите 500 Гц и уровень 3 для каждой гармоники. Шестая гармоника окажется на 3000 Гц.',
          'Wähle 500 Hz und für jede Ordnung Stufe 3. Die sechste Harmonische liegt bei 3000 Hz.',
        ),
        t(
          'Select the low-pass. At 3000 Hz read G ≈ 0.707. The output is about 3 × 0.707 = 2.12.',
          'Выберите ФНЧ. На 3000 Гц считайте G ≈ 0,707. На выходе примерно 3 × 0,707 ≈ 2,12.',
          'Wähle den Tiefpass. Bei 3000 Hz liest du G ≈ 0,707 ab. Der Ausgang beträgt 3 × 0,707 ≈ 2,12.',
        ),
        t(
          'Switch to the high-pass. The sixth line keeps its amplitude. The lower lines now lose more.',
          'Переключите на ФВЧ. Шестая линия сохраняет амплитуду. Нижние линии теперь ослаблены сильнее.',
          'Wechsle zum Hochpass. Die sechste Linie behält ihre Amplitude. Die tieferen Linien werden stärker gedämpft.',
        ),
        t(
          'Return to the low-pass and delay one step. At 3000 Hz phase changes from −45° to −135°. The output still reads about 2.12.',
          'Верните ФНЧ и добавьте один шаг задержки. На 3000 Гц фаза меняется с −45° до −135°. Амплитуда выхода по-прежнему около 2,12.',
          'Kehre zum Tiefpass zurück und verzögere um einen Schritt. Bei 3000 Hz geht die Phase von −45° auf −135°. Die Ausgangsamplitude bleibt etwa 2,12.',
        ),
      ],
      listen: t(
        'Compare the same six equal input levels before filtering, after low-pass and after high-pass. Keep playback quiet. Follow the lower lines in the display even if you hear only a change of loudness.',
        'Сравните шесть одинаковых входных уровней до фильтрации, после ФНЧ и после ФВЧ. Слушайте тихо. Проследите за нижними линиями на экране, даже если на слух меняется только громкость.',
        'Vergleiche dieselben sechs gleich starken Komponenten vor der Filterung, nach dem Tiefpass und nach dem Hochpass. Höre leise. Folge den unteren Linien auch dann, wenn du nur eine Lautstärkeänderung hörst.',
      ),
      mistake: t(
        'The gain graph belongs to the filter. A gain of one over a missing harmonic still gives zero output.',
        'График передачи относится к фильтру. Даже при единичной передаче отсутствующая гармоника на выходе останется нулевой.',
        'Die Verstärkungskurve gehört zum Filter. Selbst bei Verstärkung eins bleibt eine fehlende Harmonische am Ausgang null.',
      ),
      takeaways: [
        t(
          'Set the harmonic frequencies and weights first.',
          'Сначала задайте частоты и веса гармоник.',
          'Stelle zuerst die Frequenzen und Gewichte ein.',
        ),
        t(
          'Multiply each input amplitude by the corresponding gain.',
          'Умножьте каждую входную амплитуду на её коэффициент передачи.',
          'Multipliziere jede Eingangsamplitude mit der zugehörigen Verstärkung.',
        ),
        t(
          'Check phase separately and describe what the filter favours.',
          'Проверьте фазу отдельно и объясните, что фильтр пропускает лучше.',
          'Prüfe die Phase getrennt und erkläre, was das Filter bevorzugt.',
        ),
      ],
    },
    sourceId: 'source-411',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 500, wave: 'sine' },
    instructions: t(
      'Edit six weights, select a filter, then add a delay. Compare input and output and solve four design tasks.',
      'Измените шесть весов, выберите фильтр и добавьте задержку. Сопоставьте вход и выход и решите четыре задачи на подбор.',
      'Ändere sechs Gewichte, wähle ein Filter und ergänze eine Verzögerung. Vergleiche Eingang und Ausgang und löse vier Gestaltungsaufgaben.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-filters',
      label: t(
        'Predict the spectrum and phase',
        'Предскажите спектр и фазу',
        'Sage Spektrum und Phase voraus',
      ),
      sourceIds: [
        'source-411',
        'source-412',
        'source-413',
        'source-414',
        'source-415',
        'source-416',
        'source-206',
        'source-392',
        'source-062',
      ],
    },
  ],
  concepts,
};
export default content;
