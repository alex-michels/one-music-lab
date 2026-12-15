'use client';
import { useId, useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  bearings,
  channelPlan,
  classSequence,
  delaySteps,
  echoSteps,
  panSteps,
  scenePlan,
  shepardComponents,
  type SpatialExample,
} from '@/lib/spatial';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './spatial-lab.module.css';

const hz = t('Hz', 'Гц', 'Hz');
const ms = t('ms', 'мс', 'ms');
const left = t('Left', 'Слева', 'Links');
const right = t('Right', 'Справа', 'Rechts');
const options = [
  t('Amplitude pan', 'Панорама по уровню', 'Pegelpanorama'),
  t('Channel delay', 'Задержка канала', 'Kanalverzögerung'),
  t('HRTF filter', 'Фильтр HRTF', 'HRTF-Filter'),
  t('Lead and copy', 'Звук и его копия', 'Erster Schall und Kopie'),
];
const num = (n: number, lang: Lang) =>
  n
    .toLocaleString(lang, { maximumFractionDigits: 3, useGrouping: false })
    .replace('-', '−');
function Choice({
  label,
  value,
  labels,
  values,
  change,
}: {
  label: string;
  value: number;
  labels: string[];
  values?: readonly number[];
  change: (n: number) => void;
}) {
  return (
    <label>
      {label}
      <select
        value={value}
        onChange={(event) => change(Number(event.target.value))}
      >
        {labels.map((item, i) => (
          <option key={item} value={values?.[i] ?? i}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}
type Stereo = Extract<SpatialExample, { mono: boolean }>;
function ChannelReadout({ example, lang }: { example: Stereo; lang: Lang }) {
  const plan = channelPlan(example);
  if (example.kind === 'hrtf') {
    const angle = (example.azimuth * Math.PI) / 180;
    return (
      <figure className="workshop-score">
        <figcaption>
          {
            t(
              'Requested horizontal direction',
              'Заданное направление по горизонтали',
              'Gewünschte horizontale Richtung',
            )[lang]
          }{' '}
          · {num(example.azimuth, lang)}°
        </figcaption>
        <svg viewBox="0 0 260 132" className={styles.chart} aria-hidden="true">
          <path
            d="M20 118A110 110 0 0 1 240 118H20M130 118V8"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 3"
          />
          <circle cx="130" cy="118" r="5" />
          <line
            x1="130"
            y1="118"
            x2={130 + 110 * Math.sin(angle)}
            y2={118 - 110 * Math.cos(angle)}
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx={130 + 110 * Math.sin(angle)}
            cy={118 - 110 * Math.cos(angle)}
            r="8"
          />
        </svg>
        <p>
          {left[lang]} −90° · {t('Ahead', 'Спереди', 'Vorn')[lang]} 0° ·{' '}
          {right[lang]} +90°
        </p>
        <p>
          {
            t(
              'The browser chooses a filter for each ear. Your anatomy and head motion are not measured. If HRTF playback fails, play the dry mono reference.',
              'Браузер выбирает фильтр для каждого уха. Анатомия и повороты головы не измеряются. Если HRTF не запустилась, включите исходный моносигнал.',
              'Der Browser wählt je Ohr einen Filter. Anatomie und Kopfbewegung werden nicht gemessen. Falls HRTF ausfällt, spiele das ungefilterte Monosignal.',
            )[lang]
          }
        </p>
      </figure>
    );
  }
  return (
    <figure className="workshop-score">
      <figcaption>
        {
          t(
            'Start time and amplitude factor per channel',
            'Время начала и множитель амплитуды по каналам',
            'Beginn und Amplitudenfaktor je Kanal',
          )[lang]
        }
      </figcaption>
      {plan.map((p, i) => (
        <div key={i}>
          {example.kind === 'echo' && (
            <strong>
              {i === 0
                ? t('First burst', 'Первый импульс', 'Erster Impuls')[lang]
                : t('Copy', 'Копия', 'Kopie')[lang]}
            </strong>
          )}
          {[
            [p.leftMs, p.left],
            [p.rightMs, p.right],
          ].map(([start, gain], side) => (
            <div key={side} className={styles.row}>
              <span>
                {[left, right][side][lang]} · {num(start, lang)} {ms[lang]} · ×
                {num(gain, lang)}
              </span>
              <span className={styles.track} aria-hidden="true">
                <span style={{ width: 100 * gain + '%' }} />
              </span>
            </div>
          ))}
        </div>
      ))}
      <p>
        {
          t(
            'The bars show channel multipliers. Each gesture plays three repetitions. Mono averages the channels. Compare timing even if both channels sound centred.',
            'Полосы показывают множители каналов. При запуске пример повторяется трижды. В моно каналы усредняются. Сравните время начала, даже если всё звучит по центру.',
            'Die Balken zeigen Kanalfaktoren. Bei jedem Start erklingt das Beispiel dreimal. Mono mittelt beide Kanäle. Vergleiche die Zeiten, auch wenn alles mittig klingt.',
          )[lang]
        }
      </p>
    </figure>
  );
}

function Channels(props: WorkshopProps) {
  const { lang } = props;
  const [mode, setMode] = useState(0);
  const [position, setPosition] = useState(-50);
  const [delayUs, setDelay] = useState(500);
  const [azimuth, setAzimuth] = useState(45);
  const [lagMs, setLag] = useState(2);
  const [first, setFirst] = useState(0);
  const examples: Stereo[] = [
    { kind: 'pan', position, mono: false },
    { kind: 'itd', delayUs, mono: false },
    { kind: 'hrtf', azimuth, mono: false },
    { kind: 'echo', lead: first === 0 ? 'left' : 'right', lagMs, mono: false },
  ];
  const example = examples[mode];
  const tasks = [
    t(
      'Start at zero. Compare −50 and +50. Which channel changes level? Does its start time move?',
      'Начните с нуля. Сравните −50 и +50. Как меняется уровень каждого канала? Сдвигается ли начало?',
      'Beginne bei null. Vergleiche −50 und +50. Wie ändern sich die Pegel? Verschiebt sich der Beginn?',
    ),
    t(
      'Positive values mean the right channel starts earlier. Change the sign at equal amplitude. Compare an early channel with a louder channel in the previous setting.',
      'Положительное значение означает, что правый канал начинается раньше. Смените знак при равных амплитудах. Сопоставьте ранний канал с более сильным каналом предыдущего опыта.',
      'Positive Werte bedeuten, dass der rechte Kanal früher einsetzt. Wechsle das Vorzeichen bei gleicher Amplitude. Vergleiche den früheren Kanal mit dem lauteren im vorigen Versuch.',
    ),
    t(
      'Compare the front and a side. Notice whether the sound seems inside or outside your head. A different impression is possible on another device.',
      'Сравните положение перед собой и сбоку. Звук кажется внутри головы или снаружи? На другом устройстве впечатление может измениться.',
      'Vergleiche vorn und seitlich. Erscheint der Klang im Kopf oder außerhalb? Auf anderen Geräten kann der Eindruck abweichen.',
    ),
    t(
      'Compare 2 and 100 ms. For each repetition ask separately how many events you hear and where. At zero delay both copies start together. Change the leading side.',
      'Сравните 2 и 100 мс. Для каждого повтора отметьте отдельно число событий и их направление. При нулевой задержке обе копии начинаются вместе. Смените ведущую сторону.',
      'Vergleiche 2 und 100 ms. Frage für jede Wiederholung getrennt nach Zahl und Richtung der Ereignisse. Bei null beginnen beide Kopien gleichzeitig. Wechsle die führende Seite.',
    ),
  ];
  return (
    <fieldset>
      <legend>
        {
          t(
            '1 · Direction and reflections',
            '1 · Направление и отражения',
            '1 · Richtung und Reflexionen',
          )[lang]
        }
      </legend>
      <div className="workshop-controls">
        <Choice
          label={t('Comparison', 'Сравнение', 'Vergleich')[lang]}
          value={mode}
          change={setMode}
          labels={options.map((o) => o[lang])}
        />
        {mode === 0 && (
          <Choice
            label={
              t('Pan position', 'Положение панорамы', 'Panoramaposition')[lang]
            }
            value={position}
            change={setPosition}
            values={panSteps}
            labels={panSteps.map((n) => num(n, lang))}
          />
        )}
        {mode === 1 && (
          <Choice
            label={
              t(
                'Left time minus right',
                'Время слева минус справа',
                'Zeit links minus rechts',
              )[lang]
            }
            value={delayUs}
            change={setDelay}
            values={delaySteps}
            labels={delaySteps.map(
              (n) => num(n, lang) + ' ' + t('µs', 'мкс', 'µs')[lang],
            )}
          />
        )}
        {mode === 2 && (
          <Choice
            label={t('Azimuth', 'Азимут', 'Azimut')[lang]}
            value={azimuth}
            change={setAzimuth}
            values={bearings}
            labels={bearings.map((n) => num(n, lang) + '°')}
          />
        )}
        {mode === 3 && (
          <>
            <Choice
              label={
                t(
                  'First burst stronger on',
                  'Первый импульс сильнее',
                  'Erster Impuls stärker',
                )[lang]
              }
              value={first}
              change={setFirst}
              labels={[left[lang], right[lang]]}
            />
            <Choice
              label={
                t('Copy delay', 'Задержка копии', 'Verzögerung der Kopie')[lang]
              }
              value={lagMs}
              change={setLag}
              values={echoSteps}
              labels={echoSteps.map((n) => n + ' ' + ms[lang])}
            />
          </>
        )}
      </div>
      <p>{tasks[mode][lang]}</p>
      <ChannelReadout example={example} lang={lang} />
      <WorkshopPlayback
        {...props}
        key={JSON.stringify(example)}
        steps={[
          {
            label: t('Stereo example', 'Стереопример', 'Stereobeispiel'),
            spatial: example,
          },
          {
            label:
              mode === 2
                ? t('Dry mono', 'Моно без фильтра', 'Mono ohne Filter')
                : t('Mono mix', 'Моносумма', 'Monomischung'),
            spatial: { ...example, mono: true },
          },
        ]}
      />
    </fieldset>
  );
}

function Scene(props: WorkshopProps) {
  const { lang } = props;
  const [speed, setSpeed] = useState(0);
  const [span, setSpan] = useState(1);
  const spatial = {
    kind: 'scene',
    fast: speed === 1,
    wide: span === 1,
  } as const;
  const { low, high, slotMs } = scenePlan(spatial);
  return (
    <fieldset>
      <legend>
        {
          t(
            '2 · One line or two?',
            '2 · Одна линия или две?',
            '2 · Eine Linie oder zwei?',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Keep the pitches fixed and increase the rate. Then bring the pitches closer. You may follow the alternating line or group the upper and lower notes separately.',
            'Сохраните высоты и ускорьте чередование. Затем сблизьте звуки по высоте. Можно следить за всей линией или объединять отдельно высокие и низкие звуки.',
            'Behalte die Tonhöhen und beschleunige den Wechsel. Verkleinere dann den Tonabstand. Verfolge die ganze Linie oder gruppiere hohe und tiefe Töne getrennt.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <Choice
          label={
            t(
              'Time between onsets',
              'Между началами звуков',
              'Zeit zwischen Einsätzen',
            )[lang]
          }
          value={speed}
          change={setSpeed}
          labels={['300 ' + ms[lang], '120 ' + ms[lang]]}
        />
        <Choice
          label={
            t('Higher frequency', 'Верхняя частота', 'Höhere Frequenz')[lang]
          }
          value={span}
          change={setSpan}
          labels={['494 ' + hz[lang], '880 ' + hz[lang]]}
        />
      </div>
      <figure className="workshop-score">
        <figcaption>
          {low} ↔ {high} {hz[lang]} · {t('6 pairs', '6 пар', '6 Paare')[lang]} ·{' '}
          {slotMs} {ms[lang]}
        </figcaption>
        <svg viewBox="0 0 300 82" aria-hidden="true" className={styles.chart}>
          {Array.from({ length: 12 }, (_, i) => (
            <rect
              key={i}
              x={(i * slotMs) / 12}
              y={i % 2 === 0 ? 66 : spatial.wide ? 6 : 56}
              width={7.5}
              height={6}
              rx={2}
            />
          ))}
        </svg>
        <p>
          {
            t(
              'Time runs to the right on a fixed scale. Twelve notes alternate, starting low. Each lasts 90 ms. This sequence is mono.',
              'Время идёт вправо в одном масштабе. Чередуются двенадцать звуков, начиная с нижнего. Каждый длится 90 мс. Последовательность звучит в моно.',
              'Die Zeit läuft mit fester Skala nach rechts. Zwölf Töne wechseln sich ab, der tiefe beginnt. Jeder dauert 90 ms. Die Folge ist mono.',
            )[lang]
          }
        </p>
      </figure>
      <WorkshopPlayback
        {...props}
        key={JSON.stringify(spatial)}
        steps={[
          {
            label: t('Alternating tones', 'Чередование звуков', 'Wechseltöne'),
            spatial,
          },
        ]}
      />
    </fieldset>
  );
}

const impressions = [
  t('No listening report', 'Без оценки на слух', 'Ohne Höreindruck'),
  t('Up', 'Вверх', 'Aufwärts'),
  t('Down', 'Вниз', 'Abwärts'),
  t('Unclear or variable', 'Неясно или по-разному', 'Unklar oder wechselnd'),
];
function Report({
  lang,
  classes,
  pair,
}: {
  lang: Lang;
  classes: number[];
  pair: boolean;
}) {
  const [picked, setPicked] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [i, setIndex] = useState(0);
  const controls = useId();
  return (
    <>
      <Choice
        label={
          t(
            'My impression (optional)',
            'Моё впечатление (по желанию)',
            'Mein Eindruck (freiwillig)',
          )[lang]
        }
        value={picked}
        change={setPicked}
        labels={impressions.map((x) => x[lang])}
      />
      <p>
        {
          t(
            'Any report is accepted. It stays here until the pattern changes. Open the diagram to work without sound.',
            'Любой ответ допустим. Он остаётся здесь до смены примера. Для работы без звука откройте схему.',
            'Jede Angabe ist möglich. Sie bleibt bis zum Musterwechsel hier. Öffne für den stillen Weg die Grafik.',
          )[lang]
        }
      </p>
      <button
        type="button"
        className="secondary-button"
        aria-expanded={reveal}
        aria-controls={controls}
        onClick={() => setReveal(!reveal)}
      >
        {
          t(
            'Show or hide construction',
            'Показать или скрыть устройство сигнала',
            'Aufbau ein- oder ausblenden',
          )[lang]
        }
      </button>
      <div id={controls} hidden={!reveal}>
        <p>
          {
            t(
              'Pitch classes in order. Class 0 contains 440 Hz.',
              'Порядок высотных классов. Частота 440 Гц входит в класс 0.',
              'Reihenfolge der Tonklassen. 440 Hz gehört zur Klasse 0.',
            )[lang]
          }
        </p>
        <p>{classes.join(' → ')}</p>
        <Choice
          label={t('Tone number', 'Номер звука', 'Tonnummer')[lang]}
          value={i}
          change={setIndex}
          labels={classes.map((_, k) => String(k + 1))}
        />
        <figure className="workshop-score">
          <figcaption>
            {
              t(
                'Component and amplitude share',
                'Частота и доля амплитуды',
                'Frequenz und Amplitudenanteil',
              )[lang]
            }
          </figcaption>
          {shepardComponents(classes[i]).map(({ hz: f, weight }) => (
            <div key={f} className={styles.row}>
              <span>
                {num(f, lang)} {hz[lang]} · {num(100 * weight, lang)} %
              </span>
              <span aria-hidden="true" className={styles.track}>
                <span style={{ width: weight * 100 + '%' }} />
              </span>
            </div>
          ))}
        </figure>
        <p>
          {pair
            ? t(
                'Count six semitones either way. The two paths are equal. The signal cannot settle which direction you personally heard.',
                'В обе стороны по шесть полутонов. Пути равны. По одному сигналу нельзя решить, какое направление услышали вы.',
                'Zähle sechs Halbtöne in jeder Richtung. Die Wege sind gleich lang. Aus dem Signal allein folgt nicht, welche Richtung du gehört hast.',
              )[lang]
            : t(
                'Compare tones 1 and 13. Every component returns with the same weight. The cycle ends after twelve steps.',
                'Сопоставьте звуки 1 и 13. Все составляющие вернулись с прежними весами. Цикл заканчивается после двенадцати шагов.',
                'Vergleiche die Töne 1 und 13. Jede Komponente kehrt mit gleichem Gewicht zurück. Nach zwölf Schritten endet der Zyklus.',
              )[lang]}
        </p>
      </div>
    </>
  );
}
const patterns: LocalText[] = [
  t('Cycle A', 'Цикл A', 'Zyklus A'),
  t('Cycle B', 'Цикл B', 'Zyklus B'),
  t('Tritone pair', 'Пара на тритон', 'Tritonuspaar'),
];
function Illusions(props: WorkshopProps) {
  const { lang } = props;
  const [pattern, setPattern] = useState(0);
  const [start, setStart] = useState(0);
  const spatial: SpatialExample =
    pattern === 2
      ? { kind: 'tritone', start }
      : { kind: 'shepard', start, direction: pattern === 0 ? 1 : -1 };
  const key = JSON.stringify(spatial);
  return (
    <fieldset>
      <legend>
        {
          t(
            '3 · Which way did it go?',
            '3 · В какую сторону?',
            '3 · In welche Richtung?',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Compare the two short cycles. For the tritone try a new starting class and describe your impression before opening the diagram. All these signals are mono.',
            'Сравните два коротких цикла. Для тритона смените начальный класс и опишите впечатление до открытия схемы. Все эти сигналы звучат в моно.',
            'Vergleiche die beiden kurzen Zyklen. Ändere beim Tritonus die erste Tonklasse und beschreibe den Eindruck vor dem Öffnen der Grafik. Alle diese Signale sind mono.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <Choice
          label={t('Pattern', 'Пример', 'Muster')[lang]}
          value={pattern}
          change={setPattern}
          labels={patterns.map((p) => p[lang])}
        />
        <Choice
          label={
            t('First pitch class', 'Начальный класс', 'Erste Tonklasse')[lang]
          }
          value={start}
          change={setStart}
          labels={Array.from({ length: 12 }, (_, i) => String(i))}
        />
      </div>
      <WorkshopPlayback
        {...props}
        key={'audio' + key}
        steps={[{ label: patterns[pattern], spatial }]}
      />
      <Report
        lang={lang}
        key={key}
        classes={classSequence(spatial)}
        pair={pattern === 2}
      />
    </fieldset>
  );
}
export function SpatialLab(props: WorkshopProps) {
  const id = useId();
  return (
    <section className="pitch-workshop" aria-labelledby={id}>
      <h2 id={id}>
        {
          t(
            'Position, streams and pitch',
            'Направление, потоки и высота',
            'Richtung, Hörströme und Tonhöhe',
          )[props.lang]
        }
      </h2>
      <p>
        {
          t(
            'Headphones are optional. Start with the diagrams or listen briefly at low volume. Speakers mix channels at the ears. A mono device cannot preserve separate cues. These examples do not test hearing.',
            'Наушники необязательны. Начните со схем или ненадолго включите примеры на небольшой громкости. У каждого уха смешивается звук обеих колонок. Устройство с монофоническим выходом не сохранит разделение каналов. Эти опыты не проверяют слух.',
            'Kopfhörer sind freiwillig. Beginne mit den Grafiken oder höre kurz und leise. Beide Lautsprecher erreichen jedes Ohr. Bei Monoausgabe bleiben die Kanäle nicht getrennt. Diese Beispiele sind kein Hörtest.',
          )[props.lang]
        }
      </p>
      <Channels {...props} />
      <Scene {...props} />
      <Illusions {...props} />
    </section>
  );
}
