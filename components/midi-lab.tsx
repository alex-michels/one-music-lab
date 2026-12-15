'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  channels,
  durations,
  initialClip,
  pureThird,
  ranges,
  renderMidi,
  routes,
  sequence,
  shifts,
  starts,
  tempos,
  ticksToMs,
  velocities,
  type Clip,
  type Route,
} from '@/lib/midi';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const labels = {
  channel: t(
    'MIDI 1.0 · shared channel',
    'MIDI 1.0 · общий канал',
    'MIDI 1.0 · gemeinsamer Kanal',
  ),
  mpe: t(
    'MPE · two members',
    'MPE · два рабочих канала',
    'MPE · zwei Mitglieder',
  ),
  ump: t(
    'MIDI 2.0 · per note',
    'MIDI 2.0 · по номеру ноты',
    'MIDI 2.0 · pro Note',
  ),
};
const routing = {
  channel: t(
    'Both notes receive the same bend. The interval stays four semitones during the overlap.',
    'Сдвиг общий для двух нот. Когда они звучат вместе, между ними по-прежнему четыре полутона.',
    'Beide Töne folgen demselben Bend. Beim Zusammenklang bleiben es vier Halbtöne.',
  ),
  mpe: t(
    'Lower zone. Manager 1 stays centred. Each note has its own member channel. Here the zone is already configured.',
    'Нижняя зона. На управляющем канале 1 сдвиг нулевой. У каждой ноты свой рабочий канал. Зона уже настроена.',
    'Untere Zone. Manager 1 bleibt in der Mitte. Jede Note hat einen eigenen Mitgliedskanal. Die Zone ist bereits eingerichtet.',
  ),
  ump: t(
    'One channel in the first group. Each bend names a note number. Both numbers use one common sensitivity.',
    'Один канал в первой группе. У каждого сдвига указан номер ноты. Оба номера используют один диапазон.',
    'Ein Kanal in der ersten Gruppe. Jeder Bend nennt eine Notennummer. Beide Nummern nutzen denselben Bereich.',
  ),
};
const upper = t('C♯5', '[[до-диез]] второй октавы', 'cis″');
const lower = t('A4', '[[ля]] первой октавы', 'a′');

function PianoRoll({ clip }: { clip: Clip }) {
  return (
    <svg width={500} aria-hidden="true" viewBox="0 0 430 126">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path
            d={`M${42 + i * 92} 5v90`}
            stroke="currentColor"
            strokeDasharray={i % 2 ? '3 3' : 'none'}
            opacity={0.55}
          />
          <text
            x={42 + i * 92}
            y={118}
            fill="currentColor"
            textAnchor="middle"
            fontSize={16}
          >
            {i * 48}
          </text>
        </g>
      ))}
      <text x={4} y={34} fontSize={20} fill="currentColor">
        73
      </text>
      <text x={4} y={79} fontSize={20} fill="currentColor">
        69
      </text>
      <rect
        x={42 + (92 * clip.start) / 48}
        y={12}
        width={(92 * clip.length) / 48}
        height={30}
        fill="var(--c-link)"
        rx={3}
      />
      <rect x={42} y={57} width={368} height={30} fill="currentColor" rx={3} />
    </svg>
  );
}

export function MidiLab(props: WorkshopProps) {
  const { lang } = props;
  const [clip, setClip] = useState(initialClip);
  const [generation, setGeneration] = useState(0);
  const [check, setCheck] = useState(false);
  const { route, transmit, receive, start, length, bpm, cents, velocity } =
    clip;
  const {
    code,
    applied,
    events,
    rows,
    upperHz,
    lowerHz,
    lowerChannel,
    upperChannel,
  } = sequence(clip);
  const num = (value: number, digits = 2) =>
    value.toLocaleString(lang, {
      maximumFractionDigits: digits,
      useGrouping: false,
    });
  const hz = t('Hz', 'Гц', 'Hz')[lang];
  const cent = t('cents', 'центов', 'Cent')[lang];
  const ms = t('ms', 'мс', 'ms')[lang];
  const ch = t('Channel', 'Канал', 'Kanal')[lang];
  const tick = t('Tick', 'Тик', 'Tick')[lang];
  const channelMode = route === 'channel';
  const perNote = route === 'ump';
  function change(patch: Partial<Clip>) {
    setClip({ ...clip, ...patch });
    setCheck(false);
    setGeneration((i) => i + 1);
  }
  function reroute(next: Route) {
    const range = next === 'mpe' ? 48 : 2;
    change({ route: next, transmit: range, receive: range });
  }
  const target = () => {
    if (channelMode)
      return t(
        'The bass would move with the upper voice. Choose separate MPE members or a per-note message.',
        'Бас сдвинется вместе с верхним звуком. Выберите разные рабочие каналы MPE или управление по номеру ноты.',
        'Der Bass würde sich mitbewegen. Wähle getrennte MPE-Mitglieder oder eine Nachricht pro Note.',
      );
    if (transmit !== receive)
      return t(
        'Match the sender and receiver ranges first.',
        'Сначала согласуйте диапазоны передатчика и приёмника.',
        'Gleiche zuerst Sende- und Empfangsbereich ab.',
      );
    if (cents !== pureThird)
      return t(
        'Aim for 440 × 5/4. The equal-tempered upper note is about 13.69 cents too high.',
        'Цель — 440 × 5/4. Верхний звук в равномерном строе выше цели примерно на 13,69 цента.',
        'Ziel ist 440 × 5/4. Der gleichstufige obere Ton liegt etwa 13,69 Cent zu hoch.',
      );
    if (start !== 96 || length !== 48)
      return t(
        'The pitches fit. Beat two starts at tick 96. One eighth lasts 48 ticks.',
        'Высоты подошли. Вторая доля начинается на тике 96. Восьмая занимает 48 тиков.',
        'Die Tonhöhen passen. Schlag zwei beginnt bei Tick 96. Eine Achtel dauert 48 Ticks.',
      );
    return t(
      'Ready. The bass stays at 440 Hz, the upper note is within one cent of 550 Hz and its release is at tick 144.',
      'Получилось. Бас остался на 440 Гц, верхний звук отличается от 550 Гц меньше чем на цент и снимается на тике 144.',
      'Geschafft. Der Bass bleibt bei 440 Hz, die Oberstimme liegt weniger als ein Cent von 550 Hz entfernt und endet bei Tick 144.',
    );
  };
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'Two notes, one bend',
            'Две ноты и один сдвиг',
            'Zwei Töne, ein Pitch Bend',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'This local simulator sends nothing to hardware. Edit the clip, inspect its messages, then play it if you wish. Every result is also shown in numbers.',
            'Локальный симулятор ничего не отправляет на устройства. Измените фрагмент, проверьте сообщения и при желании послушайте. Все результаты приведены также в числах.',
            'Die lokale Simulation sendet nichts an Geräte. Bearbeite den Clip, prüfe die Nachrichten und höre ihn bei Bedarf an. Alle Ergebnisse stehen auch als Zahlen da.',
          )[lang]
        }
      </p>

      <fieldset>
        <legend>
          {
            t(
              '1 · Sequence a bar of 2/4',
              '1 · Соберите такт 2/4',
              '1 · Einen 2/4-Takt setzen',
            )[lang]
          }
        </legend>
        <p>
          69 · <NoteText text={lower} lang={lang} /> · 440 {hz}. 73 ·{' '}
          <NoteText text={upper} lang={lang} /> · {num(440 * 2 ** (4 / 12))}{' '}
          {hz}.{' '}
          {
            t(
              'These are the pitches before bending. The lower note fills the bar. Move the upper note by an eighth and compare release times.',
              'Это высоты до сдвига. Нижний звук длится весь такт. Сдвиньте вступление верхнего на восьмую и сравните моменты снятия.',
              'Das sind die Tonhöhen vor der Änderung. Der untere Ton dauert einen Takt. Verschiebe den oberen Einsatz um eine Achtel und vergleiche die Endzeiten.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {
              t(
                'Quarter notes per minute',
                'Четвертей в минуту',
                'Viertel pro Minute',
              )[lang]
            }
            <select
              value={bpm}
              onChange={(e) => change({ bpm: Number(e.target.value) })}
            >
              {tempos.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('73 · start tick', '73 · тик начала', '73 · Starttick')[lang]}
            <select
              value={start}
              onChange={(e) => change({ start: Number(e.target.value) })}
            >
              {starts.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                '73 · length in ticks',
                '73 · длина в тиках',
                '73 · Länge in Ticks',
              )[lang]
            }
            <select
              value={length}
              onChange={(e) => change({ length: Number(e.target.value) })}
            >
              {durations.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('73 · attack', '73 · скорость нажатия', '73 · Anschlag')[lang]}
            <select
              value={velocity}
              onChange={(e) => change({ velocity: Number(e.target.value) })}
            >
              {velocities.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <PianoRoll clip={clip} />
          <figcaption>
            {
              t(
                'Time in ticks from left to right. One quarter is 96 ticks. Vertical position shows note number before the bend. Attack controls the upper level in this synth.',
                'Слева направо — время в тиках. Четверть занимает 96 тиков. По вертикали — номер ноты до сдвига. Скорость нажатия здесь управляет уровнем верхнего звука.',
                'Von links nach rechts läuft die Zeit in Ticks. Ein Viertel hat 96 Ticks. Die Höhe zeigt die Notennummer vor dem Bend. Der Anschlag steuert hier den Pegel der Oberstimme.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          69 · {tick} 0–192 · 0–{ticksToMs(192, bpm)} {ms}. 73 · {tick} {start}–
          {start + length} · {ticksToMs(start, bpm)}–
          {ticksToMs(start + length, bpm)} {ms}.
        </output>
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              '2 · Route the upper bend',
              '2 · Назначьте адрес сдвига',
              '2 · Den Bend zuweisen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Compare all three routes. Watch the lower frequency while 73 is active. Switching routes sets matching ranges. For a deliberate mismatch, set the sender to ±2 and the receiver to ±12.',
              'Сравните три варианта. Следите за нижней частотой во время звучания 73. При смене режима диапазоны согласуются. Для намеренной ошибки задайте передатчику ±2, приёмнику ±12.',
              'Vergleiche alle drei Wege. Beobachte die untere Frequenz, solange 73 klingt. Ein Wechsel stellt passende Bereiche ein. Wähle für eine absichtliche Abweichung ±2 beim Sender und ±12 beim Empfänger.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Routing', 'Маршрутизация', 'Zuweisung')[lang]}
            <select
              value={route}
              onChange={(e) => reroute(e.target.value as Route)}
            >
              {routes.map((v) => (
                <option key={v} value={v}>
                  {labels[v][lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {ch} · 69
            <select
              value={lowerChannel}
              onChange={(e) => change({ lowerChannel: Number(e.target.value) })}
            >
              {channels.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('Target in cents', 'Цель в центах', 'Ziel in Cent')[lang]}
            <select
              value={cents}
              onChange={(e) => change({ cents: Number(e.target.value) })}
            >
              {shifts.map((v) => (
                <option key={v} value={v}>
                  {num(v)}
                  {v === pureThird ? ' · 5/4' : ''}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                'Sender · semitones',
                'Передатчик · полутоны',
                'Sender · Halbtöne',
              )[lang]
            }
            <select
              value={transmit}
              onChange={(e) => change({ transmit: Number(e.target.value) })}
            >
              {ranges.map((v) => (
                <option key={v} value={v}>
                  ±{v}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                'Receiver · semitones',
                'Приёмник · полутоны',
                'Empfänger · Halbtöne',
              )[lang]
            }
            <select
              value={receive}
              onChange={(e) => change({ receive: Number(e.target.value) })}
            >
              {ranges.map((v) => (
                <option key={v} value={v}>
                  ±{v}
                </option>
              ))}
            </select>
          </label>
        </div>
        <output aria-atomic="true">
          {routing[route][lang]} 69 → {ch} {lowerChannel} · {num(lowerHz)} {hz}.
          73 → {ch} {upperChannel} · {num(upperHz)} {hz}.{' '}
          {t('Bend code', 'Код сдвига', 'Bend-Wert')[lang]} {code} →{' '}
          {num(applied, 3)} {cent}.{' '}
          {
            (transmit === receive
              ? t(
                  'Ranges match. Small rounding differences are possible.',
                  'Диапазоны согласованы. Возможны небольшие расхождения из-за округления.',
                  'Bereiche stimmen überein. Kleine Rundungsabweichungen sind möglich.',
                )
              : t(
                  'Range mismatch. To fix it, match the receiver to the sender.',
                  'Диапазоны различаются. Задайте приёмнику диапазон передатчика.',
                  'Bereiche verschieden. Passe den Empfangsbereich an den Sender an.',
                ))[lang]
          }
        </output>
        <details>
          <summary>
            {
              t('Check the calculation', 'Проверить расчёт', 'Rechnung prüfen')[
                lang
              ]
            }
          </summary>
          <p>
            {
              (perNote
                ? t(
                    'In this model add the rounded product of 2147483648 and the target fraction of the sender range to the centre 2147483648. The receiver divides the signed difference by 2147483648 and applies its own range.',
                    'В этой модели к центру 2147483648 прибавьте округлённое произведение 2147483648 и доли диапазона передатчика. Приёмник делит разность со знаком на 2147483648 и применяет свой диапазон.',
                    'Addiere hier zur Mitte 2147483648 das gerundete Produkt aus 2147483648 und dem Anteil am Sendebereich. Der Empfänger teilt die vorzeichenbehaftete Differenz durch 2147483648 und nutzt seinen eigenen Bereich.',
                  )
                : t(
                    'Use the example in MPE Appendix C for both 14-bit routes. Send 8192 plus the rounded product of 8192 and the target fraction of the range, capped at 16383. Our receiver uses (code − 8192) ÷ 8191 times its range in cents.',
                    'Для обоих 14-битных режимов берём пример из приложения C к MPE. К 8192 прибавьте округлённое произведение 8192 и доли диапазона. Верхний предел — 16383. Приёмник умножает (код − 8192) ÷ 8191 на свой диапазон в центах.',
                    'Für beide 14-Bit-Wege nutzen wir das Beispiel aus MPE-Anhang C. Addiere zu 8192 das gerundete Produkt aus 8192 und dem Anteil am Bereich, begrenzt auf 16383. Der Empfänger rechnet (Wert − 8192) ÷ 8191 mal seinen Bereich in Cent.',
                  ))[lang]
            }
          </p>
        </details>
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              '3 · Read the monitor',
              '3 · Прочитайте монитор',
              '3 · Monitor lesen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Read down in time. At equal ticks use the displayed order. Each line gives absolute tick, channel, message and decimal value. Hexadecimal data follow on the next line.',
              'Читайте сверху вниз по времени. При одинаковом тике важен порядок строк. В каждой строке указаны абсолютный тик, канал, сообщение и десятичное значение. Ниже даны шестнадцатеричные данные.',
              'Lies von oben nach unten. Bei gleichem Tick gilt die angezeigte Reihenfolge. Jede Zeile nennt absoluten Tick, Kanal, Nachricht und Dezimalwert. Darunter folgen die Hexadezimaldaten.',
            )[lang]
          }
        </p>
        <p>
          {
            (perNote
              ? t(
                  'Each packet uses two 32-bit words. Our synth maps the attack setting to a 16-bit field by multiplying by 512. The group field is zero.',
                  'В каждом пакете два 32-битных слова. Модель переводит настройку атаки в 16-битное поле умножением на 512. Код группы равен нулю.',
                  'Jedes Paket hat zwei 32-Bit-Wörter. Unser Synthesizer multipliziert den Anschlagswert für das 16-Bit-Feld mit 512. Das Gruppenfeld ist null.',
                )
              : t(
                  'Each of these messages uses three bytes. Pitch Bend carries the low seven bits before the high seven. The range is already set and is absent from these bytes.',
                  'Каждое из этих сообщений занимает три байта. В Pitch Bend младшие семь бит стоят перед старшими. Диапазон уже задан, в этих байтах его нет.',
                  'Jede dieser Nachrichten hat drei Bytes. Bei Pitch Bend kommen die unteren sieben Bit vor den oberen. Der Bereich ist schon eingestellt und steht nicht in diesen Bytes.',
                ))[lang]
          }
        </p>
        <ol className="workshop-score">
          {events.map(({ kind, channel, value, note, tick: at, hex }, i) => (
            <li key={i}>
              {tick} {at} · {ch} {channel} ·{' '}
              {kind === 'bend'
                ? perNote
                  ? `Per-Note Pitch Bend ${note}`
                  : 'Pitch Bend'
                : `${kind === 'on' ? 'Note On' : 'Note Off'} ${note}`}{' '}
              · {value}
              <br />
              <code>{hex}</code>
            </li>
          ))}
        </ol>
        <p>
          {
            t(
              'Result in each eighth, lower voice first. A dash means the upper note is silent.',
              'Итог по восьмым, сначала нижний голос. Тире означает, что верхний голос молчит.',
              'Ergebnis pro Achtel, Unterstimme zuerst. Ein Strich bedeutet eine Pause der Oberstimme.',
            )[lang]
          }
        </p>
        <ul className="workshop-score">
          {rows.map((row) => (
            <li key={row.tick}>
              {row.ms} {ms} · {num(row.bass)} {hz} /{' '}
              {row.top ? `${num(row.top)} ${hz}` : '—'}
            </li>
          ))}
        </ul>
        <WorkshopPlayback
          {...props}
          key={generation}
          steps={[
            {
              label: t('Play this bar', 'Сыграть такт', 'Takt spielen'),
              synth: () => renderMidi(clip),
            },
          ]}
        />
        <p>
          {
            t(
              'We model two sine voices. Note Off ends a voice here. The monitor leaves out setup traffic, pedals, release tails and repeated note numbers. No file is written.',
              'В модели два синусоидальных голоса. Здесь Note Off завершает звук. В мониторе опущены настройка устройств, педали, послезвучие и повторы одного номера. Файл не создаётся.',
              'Das Modell nutzt zwei Sinusstimmen. Note Off beendet hier den Ton. Einrichtung, Pedale, Nachklang und wiederholte Notennummern bleiben außen vor. Es wird keine Datei geschrieben.',
            )[lang]
          }
        </p>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              'Make a pure third on beat two',
              'Настройте чистую терцию на второй доле',
              'Eine reine Terz auf Schlag zwei',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Use matching ranges and keep 69 at 440 Hz. Bring 73 within one cent of 550 Hz. Start it on beat two and hold it for one eighth. Check the notes and the release in the monitor.',
              'Согласуйте диапазоны и удержите 69 на частоте 440 Гц. Настройте 73 на 550 Гц с точностью до цента. Введите её на второй доле на одну восьмую. Проверьте ноты и снятие в мониторе.',
              'Gleiche die Bereiche ab und halte 69 bei 440 Hz. Stimme 73 bis auf einen Cent auf 550 Hz. Setze sie auf Schlag zwei für eine Achtel ein. Prüfe Noten und Ende im Monitor.',
            )[lang]
          }
        </p>
        <div className="workshop-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => setCheck(true)}
          >
            {t('Check clip', 'Проверить такт', 'Takt prüfen')[lang]}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => change(initialClip)}
          >
            {t('Reset clip', 'Сбросить такт', 'Takt zurücksetzen')[lang]}
          </button>
        </div>
        <output aria-atomic="true">{check && target()[lang]}</output>
      </fieldset>
    </section>
  );
}
