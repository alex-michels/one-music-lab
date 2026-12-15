import type { Concept, TopicBundle } from '../schema';
import { localizedText as t, type LocalText } from '../../i18n';
const shared = {
  version: 1,
  scopeId: 'digital-audio',
  prerequisites: [],
  locales: ['en', 'ru', 'de'],
} satisfies Partial<Concept>;
const topicId = 'midi';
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
    relatedTopics: ['scala', 'sampling', 'tuning'],
    sourceId,
    furtherSourceIds,
  };
}

const concepts = [
  term(
    541,
    'concept-541',
    t('MIDI messages', 'Сообщения MIDI', 'MIDI-Nachrichten'),
    t(
      'Musical Instrument Digital Interface',
      'Цифровой интерфейс музыкальных инструментов',
      'Digitale Musikinstrumentenschnittstelle',
    ),
    t(
      'Instructions to a musical device. A synthesizer can turn note starts, releases and controller values into sound. The same events can produce different timbres on different instruments.',
      'Команды музыкальному устройству. Синтезатор может превратить начало и снятие нот и значения регуляторов в звук. Одни события могут давать разные тембры на разных инструментах.',
      'Anweisungen an ein Musikinstrument. Ein Synthesizer kann aus Notenanfängen, Freigaben und Steuerwerten Klang erzeugen. Dieselben Ereignisse können auf verschiedenen Instrumenten anders klingen.',
    ),
    'source-473',
    'source-471',
  ),
  term(
    542,
    'concept-542',
    t('MIDI channel', 'Канал MIDI', 'MIDI-Kanal'),
    t('Channel number', 'Номер канала', 'Kanalnummer'),
    t(
      'A logical address shared by messages. In MIDI 1.0 the four channel bits encode 0–15. A player usually sees channels 1–16. Several notes on one channel can share a pitch bend.',
      'Логический адрес для сообщений. В MIDI 1.0 четыре бита канала кодируют числа 0–15. Исполнитель обычно видит каналы 1–16. Несколько нот одного канала могут подчиняться общему сдвигу высоты.',
      'Logische Adresse für Nachrichten. Vier Kanalbits codieren in MIDI 1.0 die Zahlen 0–15. Angezeigt werden meist die Kanäle 1–16. Mehrere Töne eines Kanals können sich einen Pitch Bend teilen.',
    ),
    'source-471',
    'source-474',
  ),
  term(
    543,
    'concept-543',
    t('MIDI note number', 'Номер ноты MIDI', 'MIDI-Notennummer'),
    t('Key number', 'Номер клавиши', 'Tastennummer'),
    t(
      'An integer address from 0 to 127. In our twelve-step equal tuning with A4 at 440 Hz, number 69 is A4 and number 73 is C♯5. A different tuning map can assign a different frequency to a number.',
      'Целочисленный адрес от 0 до 127. В нашем равномерном строе с 12 ступенями и частотой 440 Гц для [[ля]] первой октавы номер 69 означает эту ноту, а 73 — [[до-диез]] второй октавы. В другой таблице настройки номеру может соответствовать другая частота.',
      'Ganzzahlige Adresse von 0 bis 127. In unserer gleichstufigen Stimmung mit zwölf Stufen und a′ bei 440 Hz steht 69 für a′ und 73 für cis″. Eine andere Stimmungstabelle kann derselben Nummer eine andere Frequenz zuweisen.',
    ),
    'source-479',
    'source-471',
    'source-477',
  ),
  term(
    544,
    'concept-544',
    t(
      'Note On and Note Off',
      'Включение и снятие ноты',
      'Note On und Note Off',
    ),
    t(
      'MIDI note start and release',
      'Note On, Note Off',
      'Notenbeginn und Loslassen',
    ),
    t(
      'Note On initiates a note and Note Off releases it. A MIDI 1.0 Note On with velocity zero acts as Note Off. MIDI 2.0 Note On reserves no such function for zero velocity.',
      'Note On начинает ноту, Note Off её снимает. В MIDI 1.0 Note On с нулевой скоростью нажатия действует как Note Off. Для Note On в MIDI 2.0 нуль этой функции не имеет.',
      'Note On startet eine Note, Note Off gibt sie frei. In MIDI 1.0 wirkt Note On mit Velocity null wie Note Off. Bei MIDI 2.0 hat Velocity null in Note On diese Funktion nicht.',
    ),
    'source-473',
    'source-471',
    'source-476',
  ),
  term(
    545,
    'concept-545',
    t('Note velocity', 'Скорость нажатия MIDI', 'Anschlagstärke'),
    t(
      'Attack velocity',
      'Velocity, сила атаки',
      'Velocity, Anschlagsgeschwindigkeit',
    ),
    t(
      'A value associated with the attack in a Note On message. A sound generator can use it to shape the attack or level. The field has seven bits in MIDI 1.0 and sixteen in MIDI 2.0.',
      'Параметр атаки в сообщении Note On. Генератор звука может менять по нему атаку или уровень. Поле занимает семь бит в MIDI 1.0 и шестнадцать в MIDI 2.0.',
      'Ein Wert zum Anschlag in der Note-On-Nachricht. Ein Klangerzeuger kann damit Anschlag oder Pegel gestalten. Das Feld hat in MIDI 1.0 sieben und in MIDI 2.0 sechzehn Bit.',
    ),
    'source-471',
    'source-476',
    'source-480',
  ),
  term(
    546,
    'concept-546',
    t('Channel pitch bend', 'Канальный сдвиг высоты', 'Pitch Bend pro Kanal'),
    t('Pitch Bend Change', 'Pitch Bend, изменение высоты', 'Tonhöhenbeugung'),
    t(
      'A pitch offset addressed to a channel. In MIDI 1.0 two seven-bit fields carry a 14-bit number centred at 8192. The least significant part goes first. The musical effect depends on the receiver’s range.',
      'Смещение высоты для целого канала. В MIDI 1.0 два семибитных поля передают 14-битное число с центром 8192. Сначала идёт младшая часть. Музыкальный результат зависит от диапазона приёмника.',
      'Tonhöhenänderung für einen Kanal. In MIDI 1.0 übertragen zwei Felder mit je sieben Bit eine 14-Bit-Zahl mit Mitte 8192. Der niederwertige Teil kommt zuerst. Die Wirkung hängt vom eingestellten Empfangsbereich ab.',
    ),
    'source-471',
    'source-474',
  ),
  term(
    547,
    'concept-547',
    t(
      'Pitch bend sensitivity',
      'Диапазон изменения высоты',
      'Pitch-Bend-Bereich',
    ),
    t(
      'Pitch bend range',
      'Чувствительность Pitch Bend',
      'Pitch Bend Sensitivity',
    ),
    t(
      'The pitch span corresponding to full deflection from the centre. With a ±2 semitone range, one quarter of the upward travel raises pitch by roughly 50 cents. A range mismatch changes that result.',
      'Музыкальный интервал при полном отклонении от центра. При диапазоне ±2 полутона четверть хода вверх даёт около 50 центов. Несовпадение настроек диапазона меняет результат.',
      'Tonhöhenabstand bei voller Auslenkung von der Mitte aus. Bei ±2 Halbtönen hebt ein Viertel des Wegs nach oben die Tonhöhe um etwa 50 Cent. Unterschiedliche Bereiche verändern das Ergebnis.',
    ),
    'source-474',
    'source-472',
  ),
  term(
    548,
    'concept-548',
    t(
      'Registered Parameter Number',
      'Зарегистрированный параметр MIDI',
      'Registrierte Parameternummer',
    ),
    t('RPN, Data Entry', 'RPN, ввод данных', 'RPN, Dateneingabe'),
    t(
      'In MIDI 1.0 select a registered parameter with Control Change 101 and 100. Selecting 0 and 0 addresses pitch bend sensitivity. Data Entry 6 supplies semitones, 38 can supply cents.',
      'В MIDI 1.0 параметр выбирают сообщениями Control Change 101 и 100. Два нулевых значения выбирают диапазон сдвига высоты. Через Data Entry 6 вводят полутоны, через 38 можно добавить центы.',
      'In MIDI 1.0 wählen Control Change 101 und 100 den Parameter. Zweimal null wählt den Pitch-Bend-Bereich. Data Entry 6 überträgt Halbtöne, 38 kann Cent ergänzen.',
    ),
    'source-472',
    'source-474',
  ),
  term(
    549,
    'concept-549',
    t(
      'MIDI Polyphonic Expression',
      'Полифоническая экспрессия MIDI',
      'Polyphoner Ausdruck mit MIDI',
    ),
    t('MPE', 'MPE', 'MPE'),
    t(
      'A convention for individual expression using MIDI channels. Assigning simultaneous notes to different member channels lets one move without the other. The 2018 specification was clarified in revision 1.1 in 2022.',
      'Способ индивидуального управления звуками через каналы MIDI. Если одновременные ноты назначены разным рабочим каналам, можно менять одну независимо от другой. Спецификацию 2018 года уточнили в редакции 1.1 в 2022 году.',
      'Verfahren für individuellen Ausdruck über MIDI-Kanäle. Gleichzeitig gespielte Töne auf getrennten Mitgliedskanälen lassen sich unabhängig verändern. Die Spezifikation von 2018 wurde 2022 in Fassung 1.1 präzisiert.',
    ),
    'source-474',
    'source-475',
  ),
  term(
    550,
    'concept-550',
    t('MPE zone', 'Зона MPE', 'MPE-Zone'),
    t(
      'Manager and member channels',
      'Управляющий и рабочие каналы',
      'Manager- und Mitgliedskanäle',
    ),
    t(
      'A manager channel carries common controls for a group of member channels. The lower zone starts with manager 1 and members from 2 upwards. The upper zone uses manager 16 and members from 15 downwards.',
      'Управляющий канал передаёт общие команды группе рабочих каналов. В нижней зоне управляющий канал 1, рабочие — со 2 вверх. В верхней управляющий канал 16, рабочие — с 15 вниз.',
      'Ein Managerkanal überträgt gemeinsame Steuerwerte für eine Gruppe von Mitgliedskanälen. Unten beginnt die Zone mit Manager 1 und Mitgliedern ab 2 aufwärts. Oben nutzt sie Manager 16 und Mitglieder ab 15 abwärts.',
    ),
    'source-474',
  ),
  term(
    551,
    'concept-551',
    t(
      'MIDI Tuning Standard',
      'Стандарт настройки MIDI',
      'MIDI-Stimmungsstandard',
    ),
    t('MTS, tuning dump', 'MTS, передача настройки', 'MTS, Tuning Dump'),
    t(
      'Messages for transferring tuning data between compatible devices. A bulk table assigns pitches to keys. A real-time single-note tuning change can update a mapping. Some forms repeat offsets in every octave.',
      'Сообщения для передачи настроек между совместимыми устройствами. Полная таблица задаёт высоты клавиш. Изменение настройки отдельной ноты возможно в реальном времени. В некоторых форматах поправки повторяются в каждой октаве.',
      'Nachrichten zur Übertragung von Stimmungen zwischen kompatiblen Geräten. Eine Tabelle ordnet Tasten Tonhöhen zu. Einzelne Zuordnungen lassen sich in Echtzeit ändern. Manche Formate wiederholen Abweichungen in jeder Oktave.',
    ),
    'source-477',
    'source-478',
  ),
  term(
    552,
    'concept-552',
    t(
      'Universal MIDI Packet',
      'Универсальный пакет MIDI',
      'Universelles MIDI-Paket',
    ),
    t('UMP', 'UMP', 'UMP'),
    t(
      'A packet format built from 32-bit words. Our MIDI 2.0 Note On uses two words. The first includes group, channel and note number. The second contains velocity and space for an attribute.',
      'Формат пакета из 32-битных слов. В нашем Note On протокола MIDI 2.0 два слова. В первом есть группа, канал и номер ноты. Во втором — скорость нажатия и место для атрибута.',
      'Paketformat aus 32-Bit-Wörtern. Unser MIDI 2.0 Note On nutzt zwei Wörter. Das erste enthält Gruppe, Kanal und Notennummer. Das zweite enthält Velocity und Platz für ein Attribut.',
    ),
    'source-476',
  ),
  term(
    553,
    'concept-553',
    t(
      'Per-note pitch bend',
      'Изменение высоты отдельной ноты',
      'Pitch Bend pro Note',
    ),
    t(
      'MIDI 2.0 Per-Note Pitch Bend',
      'Per-Note Pitch Bend',
      'Einzelnotensteuerung',
    ),
    t(
      'A MIDI 2.0 pitch message aimed at a note number within a group and channel. Its 32-bit data centre is hexadecimal 80000000. Per-note bend sensitivity is shared by the note numbers on the channel.',
      'Сообщение MIDI 2.0 для конкретного номера ноты в группе и канале. Центр 32-битного поля данных в шестнадцатеричной записи равен 80000000. Диапазон таких сдвигов общий для номеров нот в канале.',
      'MIDI-2.0-Nachricht für eine bestimmte Notennummer innerhalb von Gruppe und Kanal. Die Mitte des 32-Bit-Datenfelds ist hexadezimal 80000000. Der Bereich gilt für alle Notennummern des Kanals.',
    ),
    'source-476',
  ),
  term(
    554,
    'concept-554',
    t('MIDI sequencer', 'MIDI-секвенсор', 'MIDI-Sequenzer'),
    t('Timed event sequence', 'Последовательность событий', 'Ereignisfolge'),
    t(
      'An editor or player for events arranged in time. Moving a note shifts its start and release together. Lengthening the note moves its release. The grid in this lab is a teaching model.',
      'Средство создания или воспроизведения событий во времени. При переносе ноты сдвигаются начало и снятие. При удлинении меняется время снятия. В опыте используется учебная сетка.',
      'Programm oder Gerät für zeitlich angeordnete Ereignisse. Beim Verschieben einer Note wandern Anfang und Ende zusammen. Beim Verlängern verschiebt sich das Ende. Das Raster hier ist ein Lernmodell.',
    ),
    'source-473',
    'source-480',
  ),
  term(
    555,
    'concept-555',
    t('Ticks per quarter note', 'Тики на четверть', 'Ticks pro Viertelnote'),
    t('PPQ, PPQN', 'PPQ, PPQN, временная сетка', 'PPQ, PPQN, Zeitraster'),
    t(
      'Number of timing subdivisions in a quarter note. With 96 ticks per quarter and 120 quarter notes per minute, 48 ticks last 250 ms. A change of tempo changes that duration.',
      'Число делений временной сетки в четверти. При 96 тиках на четверть и темпе 120 четвертей в минуту 48 тиков длятся 250 мс. Смена темпа изменяет эту длительность.',
      'Anzahl der Zeitunterteilungen einer Viertelnote. Bei 96 Ticks pro Viertel und 120 Vierteln pro Minute dauern 48 Ticks 250 ms. Eine Tempoänderung ändert diese Dauer.',
    ),
    'source-473',
  ),
];

const content: TopicBundle = {
  topic: {
    ...shared,
    id: topicId,
    kind: 'concept',
    module: 'T13',
    roadmapIds: ['117', '118'],
    prerequisites: ['timbre'],
    lessonIds: [topicId],
    experimentIds: [topicId],
    exerciseIds: ['study-midi'],
    conceptIds: concepts.map((entry) => entry.id),
  },
  lesson: {
    ...common,
    id: topicId,
    prerequisites: ['sampling', 'scala'],
    title: t(
      'Move one note of a chord',
      'Как изменить одну ноту аккорда',
      'Einen Akkordton verändern',
    ),
    category: t(
      'MIDI and sequencing',
      'MIDI и секвенсинг',
      'MIDI und Sequenzierung',
    ),
    summary: t(
      'Keep a bass note steady, tune the upper voice and read the event order that makes it work.',
      'Сохраните высоту баса, настройте верхний голос и прочитайте порядок событий, который для этого нужен.',
      'Halte den Basston fest, stimme die Oberstimme und lies die nötige Ereignisfolge.',
    ),
    formula: t(
      '96 ticks per quarter · 14-bit centre 8192 · 100 cents per semitone',
      '96 тиков на четверть · центр 14-битного кода 8192 · 100 центов в полутоне',
      '96 Ticks pro Viertel · 14-Bit-Mitte 8192 · 100 Cent pro Halbton',
    ),
    paragraphs: [
      t(
        'Imagine asking two players to sustain a major third. Only the upper player should raise the pitch by 50 cents, half a semitone. MIDI lets you send playing instructions to a synthesizer. To keep the lower note steady you must address the change to the right player.',
        'Представьте двух музыкантов, которые держат большую терцию. Только верхний голос должен подняться на 50 центов, половину полутона. Через MIDI синтезатору можно передать указания для исполнения. Чтобы нижняя нота осталась на месте, важно правильно выбрать адресата команды.',
        'Zwei Musiker halten eine große Terz. Nur die Oberstimme soll um 50 Cent steigen, einen halben Tonstufenschritt im Zwölftonsystem. Über MIDI erhält ein Synthesizer Spielanweisungen. Damit der untere Ton gleich bleibt, musst du die Änderung richtig adressieren.',
      ),
      t(
        'Note On starts a note. Its number identifies the key and velocity describes the attack. Note Off releases it. Our twelve-step equal tuning assigns A4 at 440 Hz to 69 and C♯5 at about 554.37 Hz to 73. A different mapping can change the frequencies. The synthesizer supplies the timbre.',
        'Note On начинает ноту. Номер указывает клавишу, параметр velocity описывает атаку. Note Off снимает ноту. В нашем равномерном двенадцатиступенном строе номер 69 означает [[ля]] первой октавы, 440 Гц, а 73 — [[до-диез]] второй октавы, около 554,37 Гц. Другая карта может изменить высоты. Тембр задаёт синтезатор.',
        'Note On startet eine Note. Ihre Nummer bezeichnet die Taste, Velocity beschreibt den Anschlag. Note Off gibt sie frei. In unserer gleichstufigen Stimmung mit zwölf Stufen ist 69 das a′ bei 440 Hz und 73 das cis″ bei etwa 554,37 Hz. Eine andere Zuordnung kann die Frequenzen ändern. Der Synthesizer erzeugt die Klangfarbe.',
      ),
      t(
        'The monitor writes bytes in hexadecimal. After 9 the digits A through F mean 10 through 15. Read 92 49 60 in MIDI 1.0. The first 9 means Note On. The 2 is a channel code counted from zero, so you see channel 3. Hex 49 is 4 × 16 + 9 = 73. Hex 60 gives velocity 96. A final 00 would release this note. MIDI 2.0 Note On has a different rule and accepts zero as a velocity.',
        'Монитор показывает байты в шестнадцатеричной записи. После 9 идут A–F со значениями 10–15. Разберите 92 49 60 в MIDI 1.0. Первая 9 означает Note On. Каналы в коде считают от нуля, поэтому 2 указывает канал 3. Число 49 здесь равно 4 × 16 + 9 = 73. Число 60 даёт скорость 96. Последний байт 00 означал бы снятие ноты. В MIDI 2.0 нуль в Note On допустим как значение скорости.',
        'Der Monitor zeigt Bytes hexadezimal. Nach 9 folgen A bis F mit den Werten 10 bis 15. Lies 92 49 60 in MIDI 1.0. Die erste 9 bedeutet Note On. Der Kanalcode beginnt bei null, daher steht 2 für Kanal 3. Hex 49 ist 4 × 16 + 9 = 73. Hex 60 bedeutet Velocity 96. Ein letztes Byte 00 würde die Note freigeben. Bei MIDI 2.0 ist null als Velocity in Note On zulässig.',
      ),
      t(
        'MIDI 1.0 Pitch Bend moves the channel. The low seven bits arrive first, then the high seven. Combine them as low + 128 × high. A centred wheel gives 8192. At ±2 semitones, 50 cents takes one quarter of the upward travel. The sender adds 2048 and gets 10240. An instrument expecting ±12 will move about 300 cents instead. Match the ranges before playing.',
        'Pitch Bend в MIDI 1.0 сдвигает высоту на канале. Сначала приходят младшие семь бит, потом старшие. К младшей части прибавьте старшую, умноженную на 128. Центр равен 8192. При диапазоне ±2 полутона для 50 центов нужна четверть хода вверх. Передатчик прибавит 2048 и получит 10240. Приёмник с диапазоном ±12 полутонов сдвинет звук примерно на 300 центов. Согласуйте диапазоны до игры.',
        'Pitch Bend in MIDI 1.0 verändert die Tonhöhe im Kanal. Zuerst kommen die unteren sieben Bit, dann die oberen. Addiere zum unteren Wert das 128-Fache des oberen. Die Mitte liegt bei 8192. Bei ±2 Halbtönen entsprechen 50 Cent einem Viertel des Wegs nach oben. Der Sender addiert 2048 und erhält 10240. Ein Empfänger mit ±12 verschiebt den Ton um etwa 300 Cent. Gleiche die Bereiche vor dem Spielen ab.',
      ),
      t(
        'MIDI Polyphonic Expression (MPE) can put the two notes on separate member channels. Use 2 and 3 in a lower zone. Channel 1 manages the zone as a whole. A fresh MPE configuration sets member ranges to ±48 semitones and manager range to ±2. To change member ranges, set registered parameter 0 on each member to the same value. Set the initial bend before Note On.',
        'В MIDI Polyphonic Expression (MPE) ноты можно развести по рабочим каналам. Возьмём 2 и 3 в нижней зоне. Канал 1 управляет всей зоной. При настройке зоны сообщением MPE рабочие каналы получают диапазон ±48 полутонов, управляющий — ±2. Для изменения задайте одно значение зарегистрированного параметра 0 на каждом рабочем канале. Начальный сдвиг передайте до Note On.',
        'MIDI Polyphonic Expression (MPE) kann die Töne auf getrennte Mitgliedskanäle legen. Nimm 2 und 3 in der unteren Zone. Kanal 1 steuert die ganze Zone. Eine neue MPE-Konfiguration stellt Mitglieder auf ±48 Halbtöne und den Manager auf ±2. Zum Ändern setze den registrierten Parameter 0 auf jedem Mitgliedskanal gleich. Sende den ersten Bend vor Note On.',
      ),
      t(
        'MIDI 2.0 Per-Note Pitch Bend names a note number within a group and channel. Its 32-bit value has hexadecimal centre 80000000. Our two different note numbers can now share one channel and bend separately. Both still use the same per-note range. Reusing the same number for overlapping notes requires extra management beyond this example.',
        'В MIDI 2.0 команда Per-Note Pitch Bend указывает номер ноты в группе и канале. Центр 32-битного значения равен 80000000 в шестнадцатеричной записи. Теперь ноты с разными номерами могут быть в одном канале и сдвигаться независимо. Диапазон таких сдвигов у них общий. Независимое управление пересекающимися нотами с одинаковым номером требует дополнительных команд за пределами опыта.',
        'MIDI 2.0 Per-Note Pitch Bend nennt die Notennummer in Gruppe und Kanal. Die Mitte des 32-Bit-Werts ist hexadezimal 80000000. Unsere verschiedenen Nummern können nun im selben Kanal getrennt verändert werden. Der Bereich für diese Änderungen bleibt gemeinsam. Überlappende Noten derselben Nummer erfordern für getrennte Steuerung weitere Maßnahmen außerhalb des Versuchs.',
      ),
      t(
        'To tune a pure third above 440 Hz, aim for 440 × 5/4 = 550 Hz. Lower number 73 by about 13.69 cents and keep 69 fixed. For a whole tuning map, the MIDI Tuning Standard (MTS) offers table transfers and single-note updates through System Exclusive messages. Check receiver support. Our monitor demonstrates only the bend approach.',
        'Для чистой терции над 440 Гц нужна частота 440 × 5/4 = 550 Гц. Понизьте 73 примерно на 13,69 цента, оставив 69 без изменения. Для передачи целой таблицы и обновления отдельных высот есть MIDI Tuning Standard (MTS) с сообщениями System Exclusive. Важна поддержка приёмником. Монитор показывает способ со сдвигом высоты.',
        'Für die reine Terz über 440 Hz brauchst du 440 × 5/4 = 550 Hz. Senke 73 um etwa 13,69 Cent und halte 69 fest. Für eine ganze Stimmung bietet der MIDI Tuning Standard (MTS) Tabellenübertragung und Einzeländerungen über System-Exclusive-Nachrichten. Prüfe die Unterstützung im Empfänger. Der Monitor zeigt die Methode mit Pitch Bend.',
      ),
      t(
        'A sequencer places events in time. Our bar of 2/4 has 96 ticks per quarter. At 120 quarter notes per minute a quarter lasts 60000 ÷ 120 = 500 ms. A note from tick 48 to tick 144 starts at 250 ms and lasts 500 ms. These are absolute positions from the start. In a standard MIDI file, delta times count from the previous event.',
        'Секвенсор расставляет события во времени. В нашем такте 2/4 на четверть приходится 96 тиков. При темпе 120 четвертей в минуту четверть длится 60000 ÷ 120 = 500 мс. Нота от тика 48 до тика 144 начинается через 250 мс и длится 500 мс. Здесь позиции отсчитаны от начала. В стандартном файле MIDI приращения времени отсчитываются от предыдущего события.',
        'Ein Sequenzer ordnet Ereignisse in der Zeit. Unser 2/4-Takt hat 96 Ticks pro Viertel. Bei 120 Vierteln pro Minute dauert ein Viertel 60000 ÷ 120 = 500 ms. Eine Note von Tick 48 bis Tick 144 beginnt nach 250 ms und dauert 500 ms. Diese Positionen zählen ab dem Anfang. In einer Standard-MIDI-Datei zählen Deltazeiten ab dem vorigen Ereignis.',
      ),
    ],
    guide: {
      question: t(
        'How can the upper note rise by 50 cents while the bass stays at 440 Hz?',
        'Как поднять верхний звук на 50 центов и оставить бас на 440 Гц?',
        'Wie steigt die Oberstimme um 50 Cent, während der Bass auf 440 Hz bleibt?',
      ),
      example: [
        t(
          'Hold number 69 from tick 0. Start 73 at tick 48. With a shared channel, the bend before the second attack moves the held note too.',
          'Держите 69 с нулевого тика. Введите 73 на тике 48. При общем канале сдвиг перед вторым вступлением изменит и удерживаемый звук.',
          'Halte 69 ab Tick 0. Lass 73 bei Tick 48 einsetzen. Im gemeinsamen Kanal verändert der Bend vor dem zweiten Einsatz auch den gehaltenen Ton.',
        ),
        t(
          'Assign 69 to member channel 2 and 73 to member channel 3. Send the bend only to 3. Keep the manager at its centre.',
          'Назначьте 69 рабочему каналу 2, а 73 каналу 3. Передайте сдвиг только на 3. Управляющий канал оставьте в центре.',
          'Lege 69 auf Mitgliedskanal 2 und 73 auf Mitgliedskanal 3. Sende die Änderung nur an Kanal 3. Lass den Manager in der Mitte.',
        ),
        t(
          'Set both ranges to ±2 semitones. A quarter of 8192 is 2048. Add it to the centre to get 10240. Check that the lower voice stays at 440 Hz.',
          'Задайте оба диапазона по ±2 полутона. Четверть от 8192 равна 2048. Прибавьте её к центру и получите 10240. Проверьте, остался ли нижний голос на 440 Гц.',
          'Setze beide Bereiche auf ±2 Halbtöne. Ein Viertel von 8192 ist 2048. Addiere es zur Mitte und erhalte 10240. Prüfe, ob die Unterstimme auf 440 Hz bleibt.',
        ),
        t(
          'Release 73 at tick 144. Return its bend to centre and release 69 at tick 192. Try the same timing with the 5/4 tuning target.',
          'Снимите 73 на тике 144. Верните сдвиг в центр и снимите 69 на тике 192. При том же ритме попробуйте настроить терцию 5/4.',
          'Gib 73 bei Tick 144 frei. Setze den Bend zurück und gib 69 bei Tick 192 frei. Probiere mit demselben Rhythmus die Stimmung 5/4.',
        ),
      ],
      listen: t(
        'Track the lower pitch in the first two examples. The next one uses a note address on one channel. In the last, compare the two frequencies with 440 and 550 Hz in the monitor.',
        'Проследите за нижним голосом в первых двух примерах. В третьем на одном канале указан адрес ноты. В последнем сравните частоты с 440 и 550 Гц в мониторе.',
        'Verfolge die Unterstimme in den ersten beiden Beispielen. Das dritte adressiert eine Note im selben Kanal. Vergleiche beim letzten die Frequenzen mit 440 und 550 Hz im Monitor.',
      ),
      mistake: t(
        'A bend code carries no semitone range of its own. Check the receiver as well as the sender before blaming the note number.',
        'Код сдвига не задаёт диапазон в полутонах. Прежде чем менять номер ноты, проверьте настройки передатчика и приёмника.',
        'Der Bend-Wert enthält keinen eigenen Halbtonbereich. Prüfe Sender und Empfänger, bevor du die Notennummer änderst.',
      ),
      takeaways: [
        t(
          'Read the channel, note number and velocity separately.',
          'Читайте отдельно канал, номер ноты и скорость нажатия.',
          'Lies Kanal, Notennummer und Anschlagstärke getrennt.',
        ),
        t(
          'Distinguish a shared bend, an MPE member channel and a per-note message.',
          'Различайте общий сдвиг, рабочий канал MPE и команду для номера ноты.',
          'Unterscheide gemeinsamen Bend, MPE-Mitgliedskanal und Nachricht für eine Notennummer.',
        ),
        t(
          'Pair each attack with its release and convert ticks to time at the chosen tempo.',
          'Найдите снятие для каждого вступления и переведите тики во время при заданном темпе.',
          'Ordne jedem Einsatz ein Ende zu und rechne die Ticks beim gewählten Tempo in Zeit um.',
        ),
      ],
    },
    sourceId: 'source-471',
    experimentId: topicId,
  },
  experiment: {
    ...common,
    id: topicId,
    engine: 'sound-lab',
    preset: { hz: 440, wave: 'sine' },
    instructions: t(
      'Route a two-note clip, compare bend ranges and align the second release with a grid point.',
      'Распределите две ноты по каналам, сравните диапазоны и поставьте снятие верхнего звука на точку сетки.',
      'Verteile zwei Noten auf Kanäle, vergleiche Bend-Bereiche und setze das Ende der Oberstimme auf einen Rasterpunkt.',
    ),
  },
  exercises: [
    {
      ...common,
      topicId,
      kind: 'study',
      id: 'study-midi',
      label: t(
        'Read events and predict their effect',
        'Прочитайте события и предскажите результат',
        'Lies Ereignisse und sage ihre Wirkung voraus',
      ),
      sourceIds: [
        'source-471',
        'source-472',
        'source-473',
        'source-474',
        'source-475',
        'source-476',
        'source-477',
        'source-478',
        'source-479',
        'source-480',
      ],
    },
  ],
  concepts,
};
export default content;
