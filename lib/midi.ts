import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const routes = ['channel', 'mpe', 'ump'] as const;
export type Route = (typeof routes)[number];
export const channels = [2, 3];
export const ranges = [2, 12, 48];
export const tempos = [100, 120, 150];
export const starts = [0, 48, 96];
export const durations = [48, 96];
export const velocities = [48, 96, 120];
export const pureThird = 1200 * Math.log2(5 / 4) - 400;
export const shifts = [-50, pureThird, 0, 25, 50];
export type Clip = {
  route: Route;
  lowerChannel: number;
  transmit: number;
  receive: number;
  cents: number;
  start: number;
  length: number;
  velocity: number;
  bpm: number;
};
export const initialClip: Clip = {
  route: 'channel',
  lowerChannel: 2,
  transmit: 2,
  receive: 2,
  cents: 50,
  start: 48,
  length: 96,
  velocity: 96,
  bpm: 120,
};

export function ticksToMs(ticks: number, bpm: number) {
  if (
    !Number.isInteger(ticks) ||
    ticks < 0 ||
    ticks > 192 ||
    !tempos.includes(bpm)
  )
    throw new RangeError('Outside the two-beat clip');
  return (ticks * 60000) / (96 * bpm);
}

/** MIDI 1.0 uses the example sender/receiver in MPE v1.1 Appendix C.
 * The 32-bit receiver uses a documented local linear model. */
export function bendCode(cents: number, range: number, perNote: boolean) {
  if (
    !ranges.includes(range) ||
    !Number.isFinite(cents) ||
    Math.abs(cents) > range * 100
  )
    throw new RangeError('Bend exceeds the sender range');
  const neutral = perNote ? 2 ** 31 : 8192;
  return Math.min(
    2 * neutral - 1,
    neutral + Math.round((cents * neutral) / (100 * range)),
  );
}

export function bendCents(code: number, range: number, perNote: boolean) {
  const neutral = perNote ? 2 ** 31 : 8192;
  if (
    !ranges.includes(range) ||
    !Number.isInteger(code) ||
    code < 0 ||
    code >= 2 * neutral
  )
    throw new RangeError('Invalid pitch code');
  return (100 * range * (code - neutral)) / (perNote ? neutral : 8191);
}

type Kind = 'on' | 'off' | 'bend';
type Message = {
  tick: number;
  kind: Kind;
  channel: number;
  note: number;
  value: number;
  hex: string;
};

function hex(value: number, digits: number) {
  return value.toString(16).padStart(digits, '0').toUpperCase();
}

/** One UMP group (encoded 0), no note attributes. MIDI 1.0 channel
 * bend is not addressed to a note. The note field identifies its lane. */
function message(
  perNote: boolean,
  tick: number,
  kind: Kind,
  channel: number,
  note: number,
  value: number,
): Message {
  const isBend = kind === 'bend';
  const status = kind === 'on' ? 9 : kind === 'off' ? 8 : perNote ? 6 : 14;
  const type = 16 * status + channel - 1;
  const data = perNote && !isBend ? value * 512 : value;
  const bytes = perNote
    ? `40${hex(type, 2)}${hex(note, 2)}00 ${hex(isBend ? data : data * 65536, 8)}`
    : [type, isBend ? data % 128 : note, isBend ? Math.floor(data / 128) : data]
        .map((v) => hex(v, 2))
        .join(' ');
  return { tick, kind, channel, note, value: data, hex: bytes };
}

export function sequence(clip: Clip) {
  const {
    route,
    lowerChannel,
    transmit,
    receive,
    cents,
    start,
    length,
    velocity,
    bpm,
  } = clip;
  if (
    !routes.includes(route) ||
    !channels.includes(lowerChannel) ||
    !ranges.includes(transmit) ||
    !ranges.includes(receive) ||
    !shifts.includes(cents) ||
    !starts.includes(start) ||
    !durations.includes(length) ||
    !velocities.includes(velocity) ||
    !tempos.includes(bpm)
  )
    throw new RangeError('Unsupported MIDI clip');
  const perNote = route === 'ump';
  const upperChannel = route === 'mpe' ? 5 - lowerChannel : lowerChannel;
  const code = bendCode(cents, transmit, perNote);
  const neutral = bendCode(0, transmit, perNote);
  const applied = bendCents(code, receive, perNote);
  const lowerHz = 440 * 2 ** ((route === 'channel' ? applied : 0) / 1200);
  const upperHz = 440 * 2 ** ((400 + applied) / 1200);
  const stop = start + length;
  const events = [
    message(perNote, 0, 'bend', lowerChannel, 69, neutral),
    message(perNote, 0, 'on', lowerChannel, 69, 96),
    message(perNote, start, 'bend', upperChannel, 73, code),
    message(perNote, start, 'on', upperChannel, 73, velocity),
    message(perNote, stop, 'off', upperChannel, 73, 64),
    message(perNote, stop, 'bend', upperChannel, 73, neutral),
    message(perNote, 192, 'off', lowerChannel, 69, 64),
  ];
  const rows = [0, 48, 96, 144].map((tick) => {
    const active = tick >= start && tick < stop;
    return {
      tick,
      ms: ticksToMs(tick, bpm),
      bass: active ? lowerHz : 440,
      top: active ? upperHz : 0,
    };
  });
  return {
    lowerChannel,
    upperChannel,
    code,
    applied,
    lowerHz,
    upperHz,
    events,
    rows,
  };
}

/** Bounded, local synthesizer. Oscillator phase continues when a channel bends. */
export function renderMidi(clip: Clip) {
  const { rows } = sequence(clip);
  const samplesPerEighth = ticksToMs(48, clip.bpm) * 12;
  const first = (clip.start / 48) * samplesPerEighth;
  const last = first + (clip.length / 48) * samplesPerEighth;
  const pcm = new Float32Array(samplesPerEighth * 4);
  const fade = (i: number, n: number) => Math.min(1, i / 72, (n - 1 - i) / 72);
  let bass = 0,
    top = 0;
  for (let i = 0; i < pcm.length; i++) {
    const row = rows[Math.floor(i / samplesPerEighth)];
    let value = 0.12 * Math.sin(bass) * fade(i, pcm.length);
    if (row.top)
      value +=
        ((0.12 * clip.velocity) / 96) *
        Math.sin(top) *
        fade(i - first, last - first);
    pcm[i] = value;
    bass += (2 * Math.PI * row.bass) / 12000;
    top += (2 * Math.PI * row.top) / 12000;
  }
  return { pcm, sampleRate: 12000 };
}

export const midiListening: readonly ListenStep[] = [
  {
    label: t('Shared channel', 'Общий канал', 'Gemeinsamer Kanal'),
    synth: () => renderMidi(initialClip),
  },
  {
    label: t('Two MPE members', 'Два канала MPE', 'Zwei MPE-Mitgliedskanäle'),
    synth: () => renderMidi({ ...initialClip, route: 'mpe' }),
  },
  {
    label: t(
      'Per-note control',
      'Управление одной нотой',
      'Steuerung pro Note',
    ),
    synth: () => renderMidi({ ...initialClip, route: 'ump' }),
  },
  {
    label: t('Third near 5/4', 'Терция около 5/4', 'Terz nahe 5/4'),
    synth: () => renderMidi({ ...initialClip, route: 'ump', cents: pureThird }),
  },
];

function choice(
  prompt: LocalText,
  hints: [LocalText, LocalText],
  pairs: [LocalText, LocalText][],
  answer: number,
): StudyQuestion {
  return {
    prompt,
    hints,
    options: pairs.map(([label, feedback]) => ({ label, feedback })),
    answer,
  };
}

function scalar(n: number) {
  const en = String(Number(n.toFixed(2)));
  return t(en, en.replace('.', ','), en.replace('.', ','));
}

function timing(i: number) {
  const [tick, bpm] = [
    [48, 120],
    [96, 100],
    [144, 150],
    [192, 120],
  ][i];
  const ms = ticksToMs(tick, bpm);
  return choice(
    t(
      `At ${bpm} quarter notes per minute and 96 ticks per quarter, how many milliseconds from tick 0 to tick ${tick}?`,
      `При темпе ${bpm} четвертей в минуту и 96 тиках на четверть сколько миллисекунд пройдёт от тика 0 до тика ${tick}?`,
      `Bei ${bpm} Vierteln pro Minute und 96 Ticks pro Viertel, wie viele Millisekunden vergehen von Tick 0 bis Tick ${tick}?`,
    ),
    [
      t(
        'Find the duration of a quarter in milliseconds.',
        'Найдите длительность четверти в миллисекундах.',
        'Bestimme die Dauer einer Viertelnote in Millisekunden.',
      ),
      t(
        'Multiply 60000 divided by tempo by the fraction of a quarter.',
        'Умножьте 60000, делённое на темп, на число четвертей.',
        'Multipliziere 60000 geteilt durch das Tempo mit der Anzahl der Viertel.',
      ),
    ],
    [
      [
        scalar(2 * ms),
        t(
          'This counts only 48 ticks per quarter. That is one eighth here.',
          'Получилось при 48 тиках на четверть. У нас 48 тиков занимает восьмая.',
          'Das setzt 48 Ticks pro Viertel voraus. Hier sind das nur eine Achtel.',
        ),
      ],
      [
        scalar(ms),
        t(
          `${tick} ÷ 96 × 60000 ÷ ${bpm} = ${ms} ms.`,
          `${tick} ÷ 96 × 60000 ÷ ${bpm} = ${ms} мс.`,
          `${tick} ÷ 96 × 60000 ÷ ${bpm} ergibt ${ms} ms.`,
        ),
      ],
      [
        scalar(ms / 2),
        t(
          'This uses 192 ticks per quarter. Here 192 ticks cover two beats.',
          'Взято 192 тика на четверть. Здесь столько тиков приходится на две доли.',
          'Das rechnet mit 192 Ticks pro Viertel. Hier sind das zwei Schläge.',
        ),
      ],
    ],
    1,
  );
}

function bendTask(i: number) {
  const [code, range] = [
    [10240, 2],
    [6144, 2],
    [9216, 12],
    [8704, 48],
  ][i];
  const actual = Math.round(bendCents(code, range, false));
  return choice(
    t(
      `MIDI 1.0 bend ${code}, receiver range ±${range} semitones. About how many cents of change?`,
      `Код Pitch Bend в MIDI 1.0 равен ${code}, диапазон приёмника ±${range} (в полутонах). Примерно на сколько центов изменится высота?`,
      `MIDI 1.0 Pitch Bend ${code}, Empfangsbereich ±${range} Halbtöne. Wie viele Cent ändert sich die Tonhöhe ungefähr?`,
    ),
    [
      t(
        'Subtract 8192 first. Keep the sign.',
        'Сначала вычтите 8192. Сохраните знак.',
        'Ziehe zuerst 8192 ab. Behalte das Vorzeichen.',
      ),
      t(
        'Use our receiver rule. Multiply the difference by the range in cents and divide by 8191.',
        'Используйте правило нашего приёмника. Умножьте разность на диапазон в центах и разделите на 8191.',
        'Nutze unsere Empfangsregel. Multipliziere die Differenz mit dem Bereich in Cent und teile durch 8191.',
      ),
    ],
    [
      [
        scalar(-actual),
        t(
          'Reverse the direction. Codes below 8192 lower the pitch.',
          'Измените направление. Коды ниже 8192 понижают звук.',
          'Kehre die Richtung um. Werte unter 8192 senken die Tonhöhe.',
        ),
      ],
      [
        scalar(actual / 2),
        t(
          'Count the distance from the centre to one end. The whole code span is twice as wide.',
          'Считайте от центра до одного края. Полный размах кодов вдвое больше.',
          'Rechne von der Mitte zu einem Ende. Die volle Codespanne ist doppelt so breit.',
        ),
      ],
      [
        scalar(actual),
        t(
          `The signed distance is ${code - 8192}. With ±${range * 100} cents the result rounds to ${actual} cents.`,
          `Расстояние от центра со знаком равно ${code - 8192}. При ±${range * 100} центах получаем округлённо ${actual} центов.`,
          `Der Abstand mit Vorzeichen ist ${code - 8192}. Bei ±${range * 100} Cent ergibt das gerundet ${actual} Cent.`,
        ),
      ],
    ],
    2,
  );
}

const checks = [
  choice(
    t(
      'Two notes share channel 2 in MIDI 1.0. You send Pitch Bend to channel 2. Which pitch responds on our synth?',
      'В MIDI 1.0 две ноты звучат на канале 2. Туда пришло сообщение Pitch Bend. Чья высота изменится в нашем синтезаторе?',
      'Zwei Töne teilen sich MIDI-1.0-Kanal 2. Dorthin kommt Pitch Bend. Welche Tonhöhe ändert sich in unserem Synthesizer?',
    ),
    [
      t(
        'Find the target in the bend message.',
        'Найдите адресата сообщения.',
        'Suche das Ziel der Nachricht.',
      ),
      t(
        'The two data bytes give a bend value. Neither names a note.',
        'Оба байта данных задают величину сдвига. Номера ноты в них нет.',
        'Die beiden Datenbytes geben den Bend-Wert an. Keines nennt eine Note.',
      ),
    ],
    [
      [
        t('Both pitches.', 'Обе высоты.', 'Beide Tonhöhen.'),
        t(
          'Both notes listen to the same channel bend. Separate their addresses to move just one.',
          'У обеих нот общий канальный сдвиг. Для изменения одной разделите адреса.',
          'Beide Töne folgen demselben Kanalwert. Für getrennte Änderungen brauchen sie getrennte Ziele.',
        ),
      ],
      [
        t('Only the newest.', 'Только последней ноты.', 'Nur die neueste.'),
        t(
          'Channel bend has no rule selecting the latest onset.',
          'Канальный сдвиг не выбирает ноту по времени начала.',
          'Der Kanalwert wählt keinen Ton nach seinem Beginn aus.',
        ),
      ],
      [
        t('Only the louder one.', 'Только более громкой.', 'Nur die lautere.'),
        t(
          'Velocity cannot route this message.',
          'Скорость нажатия не меняет адрес сообщения.',
          'Die Anschlagstärke wählt das Ziel nicht aus.',
        ),
      ],
    ],
    0,
  ),
  choice(
    t(
      'MIDI 1.0 bytes 92 49 00 arrive in hexadecimal. Which note action is this?',
      'Пришли байты MIDI 1.0 в шестнадцатеричной записи 92 49 00. Какое это действие?',
      'Die MIDI-1.0-Bytes 92 49 00 kommen in Hexadezimalschreibweise an. Welche Aktion folgt?',
    ),
    [
      t(
        'The low digit 2 means displayed channel 3. Hex 49 is decimal 73.',
        'Младшая цифра 2 означает канал 3. Шестнадцатеричное 49 равно десятичному 73.',
        'Die niedrige Ziffer 2 bedeutet angezeigten Kanal 3. Hex 49 ist dezimal 73.',
      ),
      t(
        'Check velocity zero in MIDI 1.0.',
        'Вспомните смысл нулевой скорости в MIDI 1.0.',
        'Prüfe Velocity null bei MIDI 1.0.',
      ),
    ],
    [
      [
        t(
          'Start 73 on channel 3.',
          'Начать 73 на канале 3.',
          '73 auf Kanal 3 starten.',
        ),
        t(
          'The last byte is zero. In MIDI 1.0 this Note On acts as a release.',
          'Последний байт нулевой. В MIDI 1.0 такой Note On означает снятие.',
          'Das letzte Byte ist null. Dieses Note On bedeutet in MIDI 1.0 Loslassen.',
        ),
      ],
      [
        t(
          'Release 73 on channel 3.',
          'Снять 73 на канале 3.',
          '73 auf Kanal 3 loslassen.',
        ),
        t(
          'Correct for MIDI 1.0. MIDI 2.0 Note On has a different rule for zero velocity.',
          'Верно для MIDI 1.0. У Note On в MIDI 2.0 другое правило для нулевой скорости.',
          'Richtig für MIDI 1.0. Bei MIDI 2.0 gilt für Note On mit Velocity null eine andere Regel.',
        ),
      ],
      [
        t(
          'Release 49 on channel 2.',
          'Снять 49 на канале 2.',
          '49 auf Kanal 2 loslassen.',
        ),
        t(
          'Convert 49 from hex and add one to the encoded channel.',
          'Переведите 49 из шестнадцатеричной записи и прибавьте единицу к коду канала.',
          'Rechne Hex 49 um und addiere eins zum codierten Kanal.',
        ),
      ],
    ],
    1,
  ),
  choice(
    t(
      'A single channel carries two distinct note numbers. Which message can bend just number 73 without moving it to another channel?',
      'В одном канале звучат два разных номера нот. Что позволит изменить только высоту 73 без переноса на другой канал?',
      'Ein Kanal trägt zwei verschiedene Notennummern. Was kann nur Nummer 73 ohne Kanalwechsel verstimmen?',
    ),
    [
      t(
        'Look for a note number in the pitch message itself.',
        'Ищите номер ноты в самом сообщении о высоте.',
        'Suche die Notennummer in der Tonhöhennachricht selbst.',
      ),
      t(
        'In our MPE example, isolation comes from different member channels.',
        'В нашем опыте MPE ноты разделены по рабочим каналам.',
        'In unserem MPE-Beispiel entsteht die Trennung durch verschiedene Mitgliedskanäle.',
      ),
    ],
    [
      [
        t(
          'MPE Manager Pitch Bend.',
          'Pitch Bend управляющего канала MPE.',
          'Pitch Bend am MPE-Managerkanal.',
        ),
        t(
          'The manager affects the zone together.',
          'Управляющий канал меняет высоту всей зоны.',
          'Der Managerkanal beeinflusst die ganze Zone.',
        ),
      ],
      [
        t(
          'MIDI 1.0 Channel Pressure.',
          'Канальное давление MIDI 1.0.',
          'Kanaldruck in MIDI 1.0.',
        ),
        t(
          'It carries pressure for the channel. It has no note target.',
          'Это давление для канала. У него нет адреса ноты.',
          'Das ist Druck für den Kanal ohne Notennummer als Ziel.',
        ),
      ],
      [
        t(
          'MIDI 2.0 Per-Note Pitch Bend.',
          'Per-Note Pitch Bend в MIDI 2.0.',
          'MIDI 2.0 Per-Note Pitch Bend.',
        ),
        t(
          'The packet includes channel and note number. The receiver must support this message.',
          'В пакете указаны канал и номер ноты. Приёмник должен поддерживать это сообщение.',
          'Das Paket nennt Kanal und Notennummer. Das Empfangsgerät muss die Nachricht unterstützen.',
        ),
      ],
    ],
    2,
  ),
  choice(
    t(
      'A supported instrument should load a tuning table before a piece. Which option communicates the mapping itself?',
      'Нужно загрузить таблицу настройки перед пьесой. Что передаст само соответствие клавиш и высот на совместимый инструмент?',
      'Ein kompatibles Instrument soll vor einem Stück eine Stimmungstabelle laden. Was übermittelt die Zuordnung selbst?',
    ),
    [
      t(
        'A table specifies pitches for keys.',
        'Таблица задаёт высоты для клавиш.',
        'Eine Tabelle legt Tonhöhen für Tasten fest.',
      ),
      t(
        'Look for a tuning transfer rather than an expressive gesture.',
        'Найдите способ передачи настройки для набора нот.',
        'Suche ein Verfahren zur Übertragung einer Stimmung.',
      ),
    ],
    [
      [
        t(
          'MIDI Tuning Standard bulk dump.',
          'Передача таблицы MIDI Tuning Standard.',
          'Gesamtübertragung im MIDI Tuning Standard.',
        ),
        t(
          'A bulk tuning message can carry the mapping. Check the instrument’s support.',
          'Сообщение настройки может передать таблицу целиком. Проверьте поддержку на инструменте.',
          'Eine Sammelnachricht kann die Zuordnung übertragen. Prüfe die Unterstützung im Instrument.',
        ),
      ],
      [
        t(
          'Higher Note On velocity.',
          'Более высокая скорость Note On.',
          'Höhere Anschlagstärke.',
        ),
        t(
          'The attack value supplies no mapping of pitches.',
          'Параметр атаки не передаёт таблицу высот.',
          'Der Anschlagswert enthält keine Stimmungstabelle.',
        ),
      ],
      [
        t(
          'More ticks per quarter.',
          'Больше тиков на четверть.',
          'Mehr Ticks pro Viertel.',
        ),
        t(
          'Ticks refine time positions only.',
          'Тики уточняют только положение во времени.',
          'Ticks verfeinern nur die Zeitpositionen.',
        ),
      ],
    ],
    0,
  ),
];

export function midiQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Invalid question index');
  const i = Math.floor(index / 3) % 4;
  if (index % 3 === 0) return timing(i);
  if (index % 3 === 1) return bendTask(i);
  return checks[i];
}
