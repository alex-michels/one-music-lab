import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';

const shared = {
  version: 1,
  scopeId: 'digital-audio',
  prerequisites: [],
  locales: ['en', 'ru', 'de'],
} satisfies Partial<Concept>;
const topicId = 'sampling';
const common = { ...shared, topicId };
function term(
  order: number,
  id: string,
  title: LocalText,
  aliases: LocalText,
  body: LocalText,
  sourceId: string,
  ...furtherSourceIds: string[]
): Concept {
  return {
    ...common,
    id,
    order,
    title,
    aliases,
    body,
    reference: true,
    relatedTopics: ['timbre', 'sound'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    461,
    'concept-461',
    t('Sampling', 'Дискретизация', 'Abtastung'),
    t('Time sampling', 'Выборка по времени', 'Zeitliche Abtastung'),
    t(
      'Taking a signal value at each chosen instant. Uniform sampling at 1200 samples per second means a time step of 1/1200 second. Rounding those values is a separate operation.',
      'Взятие значения сигнала в определённые моменты времени. При равномерной дискретизации с частотой 1200 Гц отсчёты разделены промежутком 1/1200 секунды. Округление значений выполняют отдельно.',
      'Ein Signalwert wird zu jedem festgelegten Zeitpunkt erfasst. Bei 1200 gleichmäßig verteilten Werten pro Sekunde beträgt der Abstand 1/1200 Sekunde. Die Rundung ist ein eigener Vorgang.',
    ),
    'source-391',
    'source-393',
  ),
  term(
    462,
    'concept-462',
    t('Sample rate', 'Частота дискретизации', 'Abtastrate'),
    t('Sampling frequency, fs', 'Частота выборки, fs', 'Abtastfrequenz, fs'),
    t(
      'Number of samples taken per second per channel. A 300 Hz cosine at 1200 samples/s has four samples per cycle. The signal frequency counts cycles and the sample rate counts measurements.',
      'Число отсчётов за секунду в одном канале. При 1200 отсчётах в секунду на период косинуса частотой 300 Гц приходится четыре отсчёта. Частота тона считает циклы, частота дискретизации — измерения.',
      'Anzahl der Abtastwerte je Sekunde und Kanal. Bei 1200 Werten pro Sekunde hat ein Kosinus mit 300 Hz vier Werte pro Periode. Die Tonfrequenz zählt Schwingungen, die Abtastrate Messungen.',
    ),
    'source-391',
  ),
  term(
    463,
    'concept-463',
    t('Nyquist frequency', 'Частота Найквиста', 'Nyquist-Frequenz'),
    t('Half sample rate', 'Половина частоты дискретизации', 'Halbe Abtastrate'),
    t(
      'Half the sample rate, marking the upper boundary of our baseband. A sine starting at zero exactly at this frequency can yield only zeros, so keep the highest wanted component below the boundary.',
      'Половина частоты дискретизации, верхняя граница основной полосы. Синус с нулевой начальной фазой ровно на этой частоте может дать одни нули. Оставляйте верхнюю нужную составляющую ниже границы.',
      'Halbe Abtastrate und obere Grenze unseres Basisbands. Ein Sinus mit Anfangsphase null kann genau dort nur Nullen liefern. Halte die höchste gewünschte Komponente unter der Grenze.',
    ),
    'source-392',
    'source-391',
  ),
  term(
    464,
    'concept-464',
    t('Sampling theorem', 'Теорема отсчётов', 'Abtasttheorem'),
    t(
      'Nyquist–Shannon theorem',
      'Теорема Котельникова, Найквиста и Шеннона',
      'Nyquist-Shannon-Abtasttheorem',
    ),
    t(
      'For an ideal signal limited to frequencies below F, uniform sampling faster than 2F allows reconstruction from exact samples. Whittaker, Kotelnikov, Nyquist and Shannon are among the names associated with this result.',
      'Сигнал с частотами ниже F в идеальной модели можно восстановить по точным равномерным отсчётам при частоте дискретизации выше 2F. С результатом связаны имена Уиттекера, Котельникова, Найквиста и Шеннона.',
      'Ein ideal auf Frequenzen unter F begrenztes Signal lässt sich bei gleichmäßiger Abtastung mit mehr als 2F aus exakten Werten rekonstruieren. Mit diesem Resultat sind unter anderem Whittaker, Kotelnikow, Nyquist und Shannon verbunden.',
    ),
    'source-392',
    'source-400',
  ),
  term(
    465,
    'concept-465',
    t('Aliasing', 'Алиасинг', 'Aliasing'),
    t('Frequency folding', 'Наложение спектров', 'Frequenzspiegelung'),
    t(
      'Different waves can give identical samples. At 1200 samples/s, cosines of 900 and 300 Hz starting at a peak agree at every sample. The samples alone cannot tell which was present.',
      'Разные волны могут иметь одинаковые отсчёты. При 1200 отсчётах в секунду косинусы 900 и 300 Гц с началом в максимуме совпадают во всех отсчётах. По ним одним нельзя узнать исходную частоту.',
      'Verschiedene Wellen können dieselben Werte liefern. Bei 1200 Werten pro Sekunde stimmen bei einem Maximum beginnende Kosinuswellen von 900 und 300 Hz an jedem Abtastpunkt überein. Die Werte allein verraten die Quelle nicht.',
    ),
    'source-391',
    'source-392',
  ),
  term(
    466,
    'concept-466',
    t('Anti-aliasing filter', 'Антиалиасинговый фильтр', 'Antialiasing-Filter'),
    t(
      'Pre-sampling low-pass filter',
      'Входной фильтр нижних частот',
      'Tiefpass vor der Abtastung',
    ),
    t(
      'For baseband audio, a low-pass filter limits frequencies before sampling. It reduces components that could fold down into the useful range. Allow room for the transition band of the filter.',
      'В звуковом тракте фильтр нижних частот перед дискретизацией ослабляет составляющие, способные отразиться в полезную полосу. Для переходной полосы фильтра оставляют запас.',
      'Bei Audiosignalen im Basisband schwächt ein Tiefpass vor der Abtastung Anteile ab, die in den Nutzbereich gespiegelt würden. Plane Platz für den Übergangsbereich des Filters ein.',
    ),
    'source-392',
    'source-401',
  ),
  term(
    467,
    'concept-467',
    t('Quantization', 'Квантование', 'Quantisierung'),
    t(
      'Rounding to discrete levels',
      'Округление до уровней',
      'Rundung auf Stufen',
    ),
    t(
      'Mapping sample values to a finite set of codes. In our uniform model 0.14 rounds to 0.125 with four bits. The error is the resulting value minus the original.',
      'Представление значений отсчётов конечным набором кодов. В нашей равномерной модели при четырёх битах значение 0,14 округляется до 0,125. Ошибка равна результату за вычетом исходного значения.',
      'Zuordnung von Abtastwerten zu einer endlichen Zahl von Codes. In unserem gleichmäßigen Vier-Bit-Modell wird 0,14 auf 0,125 gerundet. Der Fehler ist das Ergebnis abzüglich des Ausgangswerts.',
    ),
    'source-393',
    'source-394',
  ),
  term(
    468,
    'concept-468',
    t('Bit depth', 'Разрядность', 'Bittiefe'),
    t('Bits per sample', 'Биты на отсчёт', 'Bit pro Abtastwert'),
    t(
      'Bits available for one sample in one channel. In integer PCM each extra bit doubles the number of codes. Four bits allow 16 codes even if a quiet tone uses just three.',
      'Число бит для одного отсчёта в одном канале. В целочисленной импульсно-кодовой модуляции каждый бит удваивает число кодов. Четыре бита допускают 16 кодов, даже если тихий тон использует только три.',
      'Bitzahl für einen Wert in einem Kanal. Bei ganzzahliger PCM verdoppelt jedes weitere Bit die Codezahl. Vier Bit erlauben 16 Codes, selbst wenn ein leiser Ton nur drei nutzt.',
    ),
    'source-393',
  ),
  term(
    469,
    'concept-469',
    t('Quantization step', 'Шаг квантования', 'Quantisierungsschritt'),
    t('One LSB', 'Единица младшего разряда', 'Ein LSB'),
    t(
      'The spacing of neighbouring amplitude levels in a uniform quantizer. For our signed four-bit codes it is 2/16 or 0.125. Without clipping or dither, rounding to nearest misses by at most half a step.',
      'Расстояние между соседними уровнями амплитуды при равномерном квантовании. Для наших знаковых четырёхбитных кодов оно равно 2/16, то есть 0,125. Без перегрузки и дизеринга округление до ближайшего уровня даёт ошибку не больше половины шага.',
      'Abstand benachbarter Amplitudenstufen bei gleichmäßiger Quantisierung. Bei unseren vorzeichenbehafteten vier Bit sind es 2/16 oder 0,125. Ohne Übersteuerung und Dither beträgt der Rundungsfehler höchstens einen halben Schritt.',
    ),
    'source-393',
    'source-394',
  ),
  term(
    470,
    'concept-470',
    t('Dither', 'Дизеринг', 'Dither'),
    t(
      'Triangular dither, TPDF',
      'Треугольный дизер, TPDF',
      'Dreiecksverteiltes Dither, TPDF',
    ),
    t(
      'Small noise added before quantization to reduce signal-dependent distortion. In the ideal non-subtractive model, adding two independent uniform noises each one step wide gives a triangular distribution. Its cost is a higher noise floor.',
      'Небольшой шум перед квантованием для уменьшения искажений, зависящих от сигнала. В идеальной модели без вычитания сумма двух независимых равномерных шумов шириной в один шаг даёт треугольное распределение. Цена — повышение шумового фона.',
      'Kleines Rauschen vor der Quantisierung, das signalabhängige Verzerrungen mindern kann. Im idealen Modell ohne nachträglichen Abzug ergibt die Summe zweier unabhängiger Gleichverteilungen von je einer Stufe Breite eine Dreiecksverteilung. Der Rauschpegel steigt.',
    ),
    'source-395',
  ),
  term(
    471,
    'concept-471',
    t(
      'Digital dynamic range',
      'Динамический диапазон цифрового тракта',
      'Digitaler Dynamikumfang',
    ),
    t(
      'Full scale to noise floor',
      'От полного уровня до шумового фона',
      'Vollaussteuerung bis Rauschpegel',
    ),
    t(
      'Here the span in dB from full level to the noise floor under stated conditions. Each extra integer bit gives roughly 6 dB in a simple quantization model. Actual performance depends on noise, bandwidth and the measurement method.',
      'Здесь это интервал в дБ между полным уровнем и шумовым фоном при оговорённых условиях. В простой целочисленной модели каждый дополнительный бит даёт около 6 дБ. Реальный результат зависит от шума, полосы и способа измерения.',
      'Hier der Abstand in dB zwischen Vollaussteuerung und Rauschpegel unter angegebenen Bedingungen. Im einfachen ganzzahligen Modell bringt jedes weitere Bit rund 6 dB. Das reale Ergebnis hängt von Rauschen, Bandbreite und Messverfahren ab.',
    ),
    'source-393',
    'source-394',
  ),
  term(
    472,
    'concept-472',
    t(
      'Discrete Fourier transform',
      'Дискретное преобразование Фурье',
      'Diskrete Fourier-Transformation',
    ),
    t('DFT', 'ДПФ', 'DFT'),
    t(
      'A comparison of N samples with a grid of sinusoids. Each complex result carries magnitude and phase. A magnitude plot alone does not show all the information in the transform.',
      'Сопоставление N отсчётов с сеткой синусоид. Каждое комплексное число результата несёт информацию о величине и фазе. График модулей показывает лишь часть этих данных.',
      'Vergleich von N Abtastwerten mit einem Raster von Sinusschwingungen. Jeder komplexe Wert enthält Betrag und Phase. Ein Betragsdiagramm zeigt nur einen Teil dieser Information.',
    ),
    'source-396',
  ),
  term(
    473,
    'concept-473',
    t(
      'Fast Fourier transform',
      'Быстрое преобразование Фурье',
      'Schnelle Fourier-Transformation',
    ),
    t('FFT, radix 2', 'БПФ по основанию 2', 'FFT, Radix 2'),
    t(
      'An efficient way to compute a DFT. The radix-2 Cooley–Tukey method combines smaller transforms of even and odd samples. Our implementation uses lengths that are powers of two.',
      'Эффективный способ вычисления ДПФ. Алгоритм Кули и Тьюки по основанию 2 объединяет меньшие преобразования чётных и нечётных отсчётов. В этой реализации длины равны степеням двойки.',
      'Effizientes Verfahren zur Berechnung einer DFT. Das Radix-2-Verfahren von Cooley und Tukey verbindet kleinere Transformationen gerader und ungerader Abtastwerte. Unsere Längen sind Zweierpotenzen.',
    ),
    'source-397',
    'source-396',
  ),
  term(
    474,
    'concept-474',
    t('Frequency bin', 'Частотная ячейка', 'Frequenzbin'),
    t(
      'DFT bin, analysis frequency',
      'Бин ДПФ, частота анализа',
      'DFT-Rasterpunkt',
    ),
    t(
      'An indexed point on the DFT frequency grid. With sample rate fs and transform length N, bin k is at k × fs/N on the positive side. Grid spacing alone cannot guarantee that two nearby tones will be resolved.',
      'Точка сетки частот ДПФ со своим номером. При частоте дискретизации fs и длине преобразования N ячейка k на положительной полуоси соответствует k × fs/N. Сам по себе шаг сетки не гарантирует различимости близких тонов.',
      'Nummerierter Punkt im Frequenzraster der DFT. Bei Abtastrate fs und Transformationslänge N liegt Bin k auf der positiven Seite bei k × fs/N. Der Rasterabstand allein garantiert keine Trennung naher Töne.',
    ),
    'source-396',
    'source-398',
  ),
  term(
    475,
    'concept-475',
    t('Spectral leakage', 'Спектральная утечка', 'Spektraler Leckeffekt'),
    t(
      'Leakage across bins',
      'Растекание спектра',
      'Verteilung auf mehrere Bins',
    ),
    t(
      'A finite analysis frame can spread one sinusoid across many frequency bins, especially between grid points. Changing the window can change the pattern even for an identical source.',
      'При анализе конечного кадра одна синусоида может дать вклад во множество ячеек, особенно между частотами сетки. Замена окна способна изменить рисунок при неизменном источнике.',
      'In einem endlichen Abschnitt kann sich eine Sinusschwingung auf viele Bins verteilen, besonders zwischen Rasterfrequenzen. Ein Fensterwechsel kann das Muster bei gleicher Quelle verändern.',
    ),
    'source-398',
  ),
  term(
    476,
    'concept-476',
    t('Analysis window', 'Оконная функция', 'Analysefenster'),
    t(
      'Rectangular and Hann windows',
      'Прямоугольное окно и окно Ханна',
      'Rechteckfenster und Hann-Fenster',
    ),
    t(
      'Weights applied to the samples of one frame. A rectangular window keeps each value. The periodic Hann window weights sample n by sin²(πn/N), reducing distant leakage at the cost of a wider central peak.',
      'Множители для отсчётов кадра. Прямоугольное окно сохраняет каждое значение. Периодическое окно Ханна умножает отсчёт n на sin²(πn/N), ослабляя дальние боковые лепестки ценой расширения главного пика.',
      'Gewichte für die Werte eines Abschnitts. Ein Rechteckfenster lässt jeden Wert stehen. Das periodische Hann-Fenster gewichtet Wert n mit sin²(πn/N). Ferne Nebenkeulen werden schwächer und die zentrale Spitze breiter.',
    ),
    'source-398',
  ),
  term(
    477,
    'concept-477',
    t('Spectrogram', 'Спектрограмма', 'Spektrogramm'),
    t(
      'Time-frequency display',
      'Частотно-временное представление',
      'Zeit-Frequenz-Darstellung',
    ),
    t(
      'A sequence of short spectra. Here time increases to the right, frequency in Hz increases upwards, and darker marks on light paper mean larger linear magnitudes. One column can include parts of two notes.',
      'Последовательность коротких спектров. Здесь время растёт вправо, частота в герцах — вверх. На светлом фоне более тёмная отметка означает больший модуль. В одном столбце могут оказаться части двух нот.',
      'Folge kurzer Spektren. Hier wächst die Zeit nach rechts und die Frequenz in Hz nach oben. Auf hellem Grund stehen dunklere Flächen für größere lineare Beträge. Eine Spalte kann Teile zweier Töne enthalten.',
    ),
    'source-399',
  ),
  term(
    478,
    'concept-478',
    t(
      'Short-time Fourier transform',
      'Оконное преобразование Фурье',
      'Kurzzeit-Fourier-Transformation',
    ),
    t(
      'STFT, frame and hop',
      'STFT, кадр и шаг сдвига',
      'STFT, Rahmen und Schrittweite',
    ),
    t(
      'A Fourier transform repeated on moving frames. The hop is the distance between consecutive starts. A smaller hop adds more time positions. The frame length still controls how much signal contributes to each result.',
      'Преобразование Фурье для последовательных кадров. Шаг сдвига — расстояние между их началами. Чем меньше шаг, тем чаще получаем результат. Длина кадра по-прежнему определяет, сколько сигнала попадает в один расчёт.',
      'Fourier-Transformation in aufeinanderfolgenden Abschnitten. Die Schrittweite ist der Abstand zwischen den Anfängen. Ein kleinerer Schritt liefert mehr Zeitpunkte. Die Abschnittslänge bestimmt weiterhin, wie viel Signal in jeden Wert eingeht.',
    ),
    'source-399',
    'source-396',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T09',
    roadmapIds: ['107', '108', '109'],
    prerequisites: ['timbre'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-sampling'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['timbre'],
    title: t(
      'From samples to a spectrogram',
      'От отсчётов к спектрограмме',
      'Von Abtastwerten zum Spektrogramm',
    ),
    category: t('Digital audio', 'Цифровой звук', 'Digitaler Klang'),
    summary: t(
      'Predict a false pitch, change the rounding step and check whether extra peaks really belong to a tone.',
      'Предскажите ложную частоту, измените шаг округления и проверьте, принадлежат ли лишние пики самому звуку.',
      'Sage eine falsche Frequenz voraus, ändere die Rundungsstufe und prüfe, ob zusätzliche Spitzen zum Ton gehören.',
    ),
    formula: t(
      'Nyquist fs/2 · b bits → 2ᵇ codes · DFT spacing fs/N',
      'Граница Найквиста fs/2 · b бит → 2ᵇ кодов · шаг ДПФ fs/N',
      'Nyquist-Grenze fs/2 · b Bit → 2ᵇ Codes · DFT-Abstand fs/N',
    ),
    paragraphs: [
      t(
        'Imagine measuring the height of a wave at regular instants. Each reading is a sample. The sample rate fs tells us how many readings we make per second. A cosine starts at a peak. At 1200 samples/s a 300 Hz cosine makes a quarter turn between readings. From its peak of 1 the values run 1, 0, −1, 0, then repeat.',
        'Представьте, что вы измеряете высоту волны через равные промежутки времени. Каждое измеренное значение — отсчёт. Частота дискретизации fs показывает, сколько таких значений получаем за секунду. Косинус начинается с максимума. При 1200 отсчётах в секунду волна 300 Гц за один шаг проходит четверть периода. Значения 1, 0, −1, 0 повторяются.',
        'Stell dir vor, du misst die Höhe einer Welle in gleichmäßigen Abständen. Jede Messung liefert einen Abtastwert. Die Abtastrate fs zählt die Werte pro Sekunde. Ein Kosinus beginnt im Maximum. Bei 1200 Werten pro Sekunde legt eine Welle mit 300 Hz pro Schritt eine Viertelperiode zurück. Die Werte 1, 0, −1, 0 wiederholen sich.',
      ),
      t(
        'A 900 Hz cosine moves three quarters of a turn per step and gives exactly the same readings. This ambiguity is aliasing. To find the low equivalent of any cosine, divide its frequency by fs and keep the remainder r in Hz. Choose the smaller of r and fs − r. For a tone below fs but above fs/2, just subtract its frequency from fs.',
        'Косинус 900 Гц за шаг проходит три четверти периода и даёт те же значения. Такая неоднозначность называется алиасингом. Чтобы найти низкочастотный эквивалент косинуса, возьмите остаток r от деления частоты на fs в герцах. Выберите меньшее из r и fs − r. Если тон выше fs/2, но ниже fs, просто вычтите его частоту из fs.',
        'Ein Kosinus mit 900 Hz legt pro Schritt drei Viertel einer Periode zurück und liefert dieselben Werte. Diese Mehrdeutigkeit heißt Aliasing. Für die tiefe Entsprechung eines Kosinus teile seine Frequenz durch fs und nimm den Rest r in Hz. Wähle den kleineren Wert von r und fs − r. Bei einem Ton oberhalb von fs/2 und unterhalb von fs genügt die Differenz zur Abtastrate.',
      ),
      t(
        'The sampling theorem gives a safe rule for ideal reconstruction from exact uniform samples. Keep all components of the real audio signal strictly below the Nyquist frequency fs/2. At the boundary, a sine starting at zero can be sampled at zero every time. In practice choose extra room and filter out high components before sampling. The lab deliberately omits that filter.',
        'Теорема отсчётов даёт достаточное условие идеального восстановления звука по точным равномерным отсчётам. Все составляющие вещественного сигнала должны лежать строго ниже частоты Найквиста fs/2. На самой границе синус с нулевой начальной фазой может каждый раз давать ноль. На практике оставляют запас и ослабляют высокие частоты фильтром до дискретизации. В опыте фильтр намеренно пропущен.',
        'Das Abtasttheorem liefert eine hinreichende Regel für die ideale Rekonstruktion aus exakten gleichmäßigen Werten. Halte alle Komponenten des reellen Tonsignals strikt unter der Nyquist-Frequenz fs/2. Genau an der Grenze kann ein Sinus mit Anfangsphase null jedes Mal null ergeben. Plane in der Praxis Reserve ein und filtere hohe Anteile vor dem Abtasten heraus. Im Versuch fehlt dieser Filter absichtlich.',
      ),
      t(
        'Now keep the instants fixed and round each amplitude. In integer pulse-code modulation (PCM), b bits give 2ᵇ codes. We divide the span from −1 to 1 into equal steps of 2/2ᵇ, starting at −1 and stopping one step below 1. Four bits give 16 codes spaced 0.125 apart. A sample of 0.14 rounds to 0.125. The error is −0.015.',
        'Теперь оставьте моменты отсчётов прежними и округлите амплитуду. При целочисленной импульсно-кодовой модуляции (PCM) b бит дают 2ᵇ кодов. Разделим диапазон от −1 до 1 на шаги по 2/2ᵇ. Первый код соответствует −1, последний на шаг ниже 1. Четыре бита дают 16 кодов с шагом 0,125. Значение 0,14 округлится до 0,125. Ошибка равна −0,015.',
        'Halte nun die Zeitpunkte fest und runde die Amplituden. Bei ganzzahliger Pulscodemodulation (PCM) ergeben b Bit genau 2ᵇ Codes. Wir teilen die Spanne von −1 bis 1 in Schritte der Größe 2/2ᵇ. Der erste Wert ist −1, der letzte liegt einen Schritt unter 1. Vier Bit ergeben 16 Codes mit Abstand 0,125. Aus 0,14 wird 0,125. Der Fehler beträgt −0,015.',
      ),
      t(
        'Dynamic range here spans the distance from full level to the noise floor. One extra bit halves the step, gaining about 6 dB under a simple noise model. A related estimate of signal-to-noise ratio is 6.02b + 1.76 dB for a full-scale sine, an ideal converter and error spread uniformly over one step, measured across the whole Nyquist band. A quiet periodic example may behave quite differently.',
        'Динамический диапазон здесь измеряют от шумового фона до полного уровня. Дополнительный бит вдвое уменьшает шаг и в простой модели шума даёт около 6 дБ. Близкая оценка отношения сигнал/шум равна 6,02b + 1,76 дБ для синусоиды полного уровня и идеального преобразователя. Ошибка предполагается равномерно распределённой в пределах шага, измерение ведут по всей полосе до частоты Найквиста. Тихий периодический сигнал может вести себя иначе.',
        'Der Dynamikumfang reicht hier vom Rauschpegel bis zur Vollaussteuerung. Ein zusätzliches Bit halbiert die Stufe und bringt im einfachen Rauschmodell rund 6 dB. Eine verwandte Schätzung für den Signal-Rausch-Abstand lautet 6,02b + 1,76 dB für einen voll ausgesteuerten Sinus und einen idealen Wandler. Der Fehler wird über eine Stufe als gleichverteilt angenommen, gemessen wird über das ganze Nyquist-Band. Ein leiser periodischer Ton kann sich anders verhalten.',
      ),
      t(
        'A very quiet wave can round to zero throughout. Add a little noise just before rounding and some samples reach adjacent codes. This is dither. We combine two independent uniform noise sources in the ideal model to make a triangular distribution. This reduces systematic distortion at the cost of background noise. Listen for that trade-off at the same volume.',
        'Очень тихая волна после округления может целиком обратиться в ноль. Если перед округлением добавить немного шума, часть отсчётов попадёт на соседние уровни. Приём называется дизерингом. В идеальной модели два независимых равномерных шума в сумме дают треугольное распределение. Зависимые от сигнала искажения уменьшаются ценой шумового фона. Сравните варианты при одной громкости.',
        'Eine sehr leise Welle kann durch Rundung vollständig zu null werden. Mit etwas Rauschen vor der Rundung erreichen einige Werte benachbarte Stufen. Das nennt man Dither. Zwei unabhängige gleichverteilte Rauschsignale ergeben im idealen Modell zusammen eine Dreiecksverteilung. Signalabhängige Verzerrungen nehmen ab, der Rauschpegel steigt. Vergleiche bei gleicher Lautstärke.',
      ),
      t(
        'To inspect a short frame of N samples, the discrete Fourier transform (DFT) compares it with sinusoids. A fast Fourier transform (FFT) computes the same result efficiently. Our display shows magnitudes. Adjacent analysis frequencies differ by fs/N. At 4096 samples/s and N = 128 that is 32 Hz. A 512 Hz tone fits 16 cycles, while 528 Hz fits 16.5.',
        'Дискретное преобразование Фурье (ДПФ) сравнивает короткий кадр из N отсчётов с синусоидами. Быстрое преобразование Фурье (БПФ) эффективно вычисляет тот же результат. На графике показаны модули. Шаг сетки частот равен fs/N. При 4096 отсчётах в секунду и N = 128 получаем 32 Гц. Тон 512 Гц укладывается в кадр 16 раз, а тон 528 Гц — 16,5 раза.',
        'Die diskrete Fourier-Transformation (DFT) vergleicht einen Abschnitt aus N Werten mit Sinusschwingungen. Die schnelle Fourier-Transformation (FFT) berechnet dasselbe Ergebnis effizient. Wir zeigen die Beträge. Der Rasterabstand ist fs/N. Bei 4096 Werten pro Sekunde und N = 128 ergibt das 32 Hz. Von 512 Hz passen 16 Perioden hinein, von 528 Hz genau 16,5.',
      ),
      t(
        'A rectangular window keeps the frame unchanged. A tone between grid points spreads across many bins. This leakage can look like extra pitches. A Hann window fades the edges, reducing distant leakage while broadening the central peak. Change the frame length as another check. For 256 samples the spacing is 16 Hz and 528 Hz fits 33 cycles.',
        'Прямоугольное окно сохраняет кадр без изменений. Если тон между точками сетки, его вклад распределяется по многим ячейкам. Такая утечка похожа на дополнительные тоны. Окно Ханна ослабляет края кадра, уменьшая далёкие боковые пики и расширяя центральный. Для проверки смените длину кадра. При 256 отсчётах шаг равен 16 Гц и помещаются 33 периода тона 528 Гц.',
        'Ein Rechteckfenster lässt den Abschnitt unverändert. Ein Ton zwischen Rasterpunkten verteilt sich auf viele Bins. Dieser Leckeffekt kann wie zusätzliche Töne aussehen. Das Hann-Fenster schwächt die Ränder ab. Entfernte Nebenkeulen werden kleiner, die zentrale Spitze breiter. Prüfe auch die Länge. Bei 256 Werten beträgt der Abstand 16 Hz und von 528 Hz passen 33 Perioden hinein.',
      ),
      t(
        'Slide the frame along a phrase and place each spectrum beside the last. This spectrogram reads from left to right in time and upwards in Hz. Shading gives magnitude. A longer frame brings frequencies closer on the grid but can blur a quick change. The hop between starts sets how often a new column appears.',
        'Сдвигайте кадр вдоль фразы и ставьте спектры рядом. На такой спектрограмме время идёт слева направо, частота в герцах растёт вверх. Оттенок показывает величину. Длинный кадр сгущает сетку частот, но может размыть быструю смену звука. От сдвига между началами кадров зависит, как часто появляется новый столбец.',
        'Verschiebe den Abschnitt entlang einer Phrase und stelle die Spektren nebeneinander. Im Spektrogramm läuft die Zeit nach rechts, die Frequenz steigt in Hz nach oben. Die Schattierung zeigt den Betrag. Ein längeres Fenster verfeinert das Frequenzraster, kann aber einen schnellen Wechsel verwischen. Der Abstand der Anfänge legt fest, wie oft eine neue Spalte erscheint.',
      ),
    ],
    guide: {
      question: t(
        'How can two different tones leave exactly the same sample values?',
        'Как два разных тона могут дать совершенно одинаковые отсчёты?',
        'Wie können zwei verschiedene Töne genau dieselben Abtastwerte liefern?',
      ),
      example: [
        t(
          'Start both cosines at their maximum. Take 1200 readings per second. The Nyquist boundary is 600 Hz.',
          'Начните оба косинуса с максимума. Берите 1200 отсчётов в секунду. Граница Найквиста равна 600 Гц.',
          'Beginne beide Kosinuswellen im Maximum. Nimm 1200 Werte pro Sekunde. Die Nyquist-Grenze liegt bei 600 Hz.',
        ),
        t(
          'At 300 Hz the wave completes one quarter of a cycle per step. At 900 Hz it completes three quarters. At the next instant both values are zero.',
          'При 300 Гц волна за шаг проходит четверть периода, при 900 Гц — три четверти. В следующий момент отсчёта оба значения равны нулю.',
          'Bei 300 Hz durchläuft die Welle pro Schritt eine Viertelperiode, bei 900 Hz drei Viertel. Am nächsten Abtastpunkt sind beide Werte null.',
        ),
        t(
          'Both continue to −1, then 0, then 1 again. Reflecting 900 Hz across 600 Hz gives the same answer by subtraction, 1200 − 900 = 300 Hz.',
          'Дальше обе волны дадут −1, затем 0 и снова 1. Отражение частоты 900 Гц относительно 600 Гц даёт тот же результат, что и вычитание 1200 − 900 = 300 Гц.',
          'Beide liefern dann −1, danach 0 und wieder 1. Die Spiegelung von 900 Hz an 600 Hz ergibt dieselbe Antwort wie die Rechnung 1200 − 900 = 300 Hz.',
        ),
        t(
          'Raise the sample rate to 2400. The boundary moves to 1200 Hz. The 900 Hz source is now below it and the folded result stays at 900 Hz.',
          'Поднимите частоту дискретизации до 2400 Гц. Теперь граница равна 1200 Гц. Исходный тон 900 Гц ниже неё и остаётся на частоте 900 Гц.',
          'Erhöhe die Abtastrate auf 2400 Hz. Die Grenze steigt auf 1200 Hz. Der Eingangston mit 900 Hz liegt jetzt darunter und bleibt bei 900 Hz.',
        ),
      ],
      listen: t(
        'Compare the two candidate tones first. The last two buttons use a separate quiet 300 Hz sine at four bits. Compare the roughness and noise or inspect how many codes the two versions use.',
        'Сначала сравните два возможных тона. В последних двух примерах отдельно взята тихая синусоида 300 Гц при четырёх битах. Сравните шероховатость и шум или проверьте число задействованных кодов.',
        'Vergleiche zuerst die zwei möglichen Töne. Die letzten beiden Tasten verwenden einen eigenen leisen Sinus von 300 Hz mit vier Bit. Vergleiche Rauheit und Rauschen oder prüfe die Zahl verwendeter Codes.',
      ),
      mistake: t(
        'Adding bits refines the amplitude steps. Two frequencies that have already given identical samples will remain indistinguishable by this change alone.',
        'Добавление битов делает шаг амплитуды мельче. Если две частоты уже дали одинаковые отсчёты, одним увеличением разрядности различить их не получится.',
        'Mehr Bit verfeinern die Amplitudenstufen. Zwei Frequenzen, die bereits dieselben Werte ergeben haben, bleiben durch diese Änderung allein ununterscheidbar.',
      ),
      takeaways: [
        t(
          'Check the input band and sample rate before recording.',
          'Проверьте полосу входного сигнала и частоту дискретизации до записи.',
          'Prüfe vor der Aufnahme das Eingangsband und die Abtastrate.',
        ),
        t(
          'Compare dithering at one bit depth and the same playback volume.',
          'Сравнивайте варианты дизеринга при одной разрядности и громкости.',
          'Vergleiche Dither bei gleicher Bittiefe und Lautstärke.',
        ),
        t(
          'Read the axes and try another window before attributing a peak to the instrument.',
          'Прочитайте оси и проверьте другое окно, прежде чем приписывать пик инструменту.',
          'Lies die Achsen und prüfe ein anderes Fenster, bevor du eine Spitze dem Instrument zuschreibst.',
        ),
      ],
    },
    sourceId: 'source-392',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 300, wave: 'sine' },
    instructions: t(
      'Match two waves at sample instants, change bit depth and follow a frequency change across overlapping frames.',
      'Совместите волны в точках отсчёта, измените разрядность и проследите за сменой частоты в перекрывающихся кадрах.',
      'Vergleiche zwei Wellen an den Abtastpunkten, ändere die Bittiefe und verfolge einen Tonwechsel in überlappenden Abschnitten.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-sampling',
      label: t(
        'Predict the alias and read the axes',
        'Предскажите алиас и прочитайте оси',
        'Bestimme die Spiegelfrequenz und lies die Achsen',
      ),
      sourceIds: [
        'source-391',
        'source-392',
        'source-393',
        'source-394',
        'source-395',
        'source-396',
        'source-397',
        'source-398',
        'source-399',
        'source-400',
        'source-401',
      ],
    },
  ],
  concepts,
};
export default content;
