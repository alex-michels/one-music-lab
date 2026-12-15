'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  type AcousticExample,
  type Surface,
  acousticRate,
  axialMode,
  axialPressure,
  displacement,
  lengths,
  reflectionDelays,
  reverberationTimes,
  roomImpulse,
  squareMode,
  surfaces,
  tailOffsetMs,
} from '@/lib/modes';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const orders = [1, 2, 3];
const places = [0, 0.25, 0.5, 0.75, 1];
const ticks = Array.from({ length: 101 }, (_, i) => i / 100);

function SurfacePlot({ m, n }: { m: number; n: number }) {
  const { regions, vertical, horizontal } = squareMode('membrane', m, n);
  return (
    <svg aria-hidden="true" viewBox="-4 -4 248 248" width={220}>
      {Array.from({ length: 24 * 24 }, (_, i) => {
        const x = i % 24,
          y = Math.floor(i / 24);
        const v = displacement(m, n, (x + 0.5) / 24, (y + 0.5) / 24);
        return (
          <rect
            key={i}
            x={10 * x}
            y={10 * y}
            width={10}
            height={10}
            opacity={Math.abs(v) * 0.46}
            fill={v > 0 ? 'var(--c-link)' : 'currentColor'}
          />
        );
      })}
      <rect
        width={240}
        height={240}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      />
      {Array.from({ length: vertical }, (_, i) => (
        <path
          key={i}
          d={`M ${(240 * (i + 1)) / m} 0 v240`}
          stroke="currentColor"
          strokeWidth={2}
          strokeDasharray="5 3"
        />
      ))}
      {Array.from({ length: horizontal }, (_, i) => (
        <path
          key={i}
          d={`M0 ${(240 * (i + 1)) / n} h240`}
          stroke="currentColor"
          strokeWidth={2}
          strokeDasharray="5 3"
        />
      ))}
      {Array.from({ length: regions }, (_, i) => {
        const x = i % m,
          y = Math.floor(i / m);
        return (
          <g
            key={i}
            transform={`translate(${(240 * (x + 0.5)) / m} ${(240 * (y + 0.5)) / n})`}
          >
            <circle r={15} fill="var(--c-surface)" />
            <path
              d={(x + y) % 2 ? 'M-8 0h16' : 'M-8 0h16 M0 -8v16'}
              stroke="currentColor"
              strokeWidth={3}
            />
          </g>
        );
      })}
    </svg>
  );
}

function PressurePlot({ k, position }: { k: number; position: number }) {
  const y = (x: number) => 64 - 50 * axialPressure(k, x);
  return (
    <svg aria-hidden="true" width={440} viewBox="-8 0 416 128">
      <path d="M0 5v118 M400 5v118" stroke="currentColor" strokeWidth={4} />
      <path d="M0 64h400" stroke="currentColor" strokeDasharray="5 4" />
      <polyline
        points={ticks.map((x) => `${400 * x},${y(x)}`).join(' ')}
        stroke="var(--c-link)"
        strokeWidth={3}
        fill="none"
      />
      {Array.from({ length: k }, (_, i) => (
        <rect
          key={i}
          x={(400 * (i + 0.5)) / k - 5}
          y={59}
          width={10}
          height={10}
          fill="currentColor"
        />
      ))}
      <path
        d={`M${400 * position} 5v118`}
        stroke="currentColor"
        strokeDasharray="3 4"
        strokeWidth={2}
      />
      <circle
        cx={400 * position}
        cy={y(position)}
        r={7}
        stroke="currentColor"
        strokeWidth={3}
        fill="var(--c-surface)"
      />
    </svg>
  );
}

/** Same time scale for all tails. Magnitudes above, dB change below. */
function ResponsePlot({ example }: { example: AcousticExample }) {
  const impulse = roomImpulse(example);
  const start = (example.delayMs + tailOffsetMs) * 0.3;
  const end = start + 300 * example.rt60;
  const lines: string[] = [];
  for (let i = 0; i < impulse.length; i++) {
    const h = Math.abs(impulse[i]);
    if (h) lines.push(`M${(300 * i) / acousticRate} 99v${-90 * h}`);
  }
  return (
    <svg aria-hidden="true" width={440} viewBox="-6 0 410 203">
      <path
        d="M0 99H390 M0 119H390 M0 154H390 M0 189H390"
        stroke="currentColor"
        strokeDasharray="4 4"
      />
      <path
        d={lines.join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      />
      <path
        d={`M${start} 119L${end} 189`}
        fill="none"
        stroke="var(--c-link)"
        strokeWidth={3}
      />
      {[0, 0.5, 1].map((x) => (
        <circle
          key={x}
          cx={start + (end - start) * x}
          cy={119 + 70 * x}
          r={5}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function ModeLab(props: WorkshopProps) {
  const { lang } = props;
  const [surface, setSurface] = useState<Surface>('membrane');
  const [m, setM] = useState(2);
  const [n, setN] = useState(1);
  const [length, setLength] = useState<number>(3.4);
  const [k, setK] = useState(1);
  const [position, setPosition] = useState(0.5);
  const [delayMs, setDelay] = useState<AcousticExample['delayMs']>(45);
  const [rt60, setTime] = useState<AcousticExample['rt60']>(0.6);
  const [generation, setGeneration] = useState(0);
  const [choice, choose] = useState<number | null>(null);
  const mode = squareMode(surface, m, n);
  const axis = axialMode(length, k);
  const pressure = axialPressure(k, position);
  const example = { hz: mode.hz, delayMs, rt60, wet: true };
  const fmt = (value: number) =>
    value.toLocaleString(lang, {
      maximumFractionDigits: 2,
      useGrouping: false,
    });
  const name = surfaces[surface === 'membrane' ? 0 : 1][lang];
  const hz = t('Hz', 'Гц', 'Hz')[lang];
  const metre = t('m', 'м', 'm')[lang];
  const ms = t('ms', 'мс', 'ms')[lang];
  const seconds = t('s', 'с', 's')[lang];
  const db = t('dB', 'дБ', 'dB')[lang];
  const nodes = axis.nodes.map((x) => fmt(x)).join(' · ');
  const reset = () => {
    setSurface('membrane');
    setM(2);
    setN(1);
    setLength(3.4);
    setK(1);
    setPosition(0.5);
    setDelay(45);
    setTime(0.6);
    choose(null);
    setGeneration((i) => i + 1);
  };
  const harmonics = t(
    'An integer multiple of the lowest frequency.',
    'Частота кратна частоте низшей моды.',
    'Ganzzahliges Vielfaches der tiefsten Frequenz.',
  );
  const other = t(
    'Between harmonics of 160 Hz.',
    'Между гармониками основной частоты 160 Гц.',
    'Zwischen Harmonischen von 160 Hz.',
  );
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'What vibrates and what lingers?',
            'Что колеблется и как затихает звук?',
            'Was schwingt und was klingt nach?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Work from left to right in each diagram. You can complete all three experiments without playing sound.',
            'Читайте схемы слева направо. Все три опыта можно пройти без звука.',
            'Lies jede Skizze von links nach rechts. Alle drei Versuche funktionieren auch ohne Ton.',
          )[lang]
        }
      </p>
      <fieldset>
        <legend>
          {
            t(
              '1 · Map the moving regions',
              '1 · Найдите подвижные области',
              '1 · Bewegte Felder finden',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Keep (2,1) and switch surfaces. Then swap the indices. Which change moves a nodal line and which changes pitch?',
              'Оставьте (2,1) и смените поверхность. Затем поменяйте индексы местами. Когда повернулась узловая линия, а когда изменилась высота?',
              'Lass (2,1) stehen und wechsle die Fläche. Vertausche dann die Indizes. Wann dreht sich eine Knotenlinie und wann ändert sich die Tonhöhe?',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Square', 'Квадрат', 'Quadrat')[lang]}
            <select
              value={surface}
              onChange={(e) => setSurface(e.target.value as Surface)}
            >
              <option value="membrane">{surfaces[0][lang]}</option>
              <option value="plate">{surfaces[1][lang]}</option>
            </select>
          </label>
          <label>
            {t('m · across', 'm · по горизонтали', 'm · nebeneinander')[lang]}
            <select value={m} onChange={(e) => setM(Number(e.target.value))}>
              {orders.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('n · rows', 'n · ряды', 'n · Reihen')[lang]}
            <select value={n} onChange={(e) => setN(Number(e.target.value))}>
              {orders.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              setM(n);
              setN(m);
            }}
          >
            {t('Swap m and n', 'Поменять m и n', 'm und n tauschen')[lang]}
          </button>
        </div>
        <figure className="workshop-score">
          <SurfacePlot m={m} n={n} />
          <figcaption>
            {
              t(
                'Top left starts positive. Adjacent fields move in opposite directions (+ and −). Dashed lines stay still. On a plate these are places to look for sand.',
                'Сверху слева стоит плюс. Соседние области движутся в противоположных направлениях (+ и −). Пунктиром показаны неподвижные линии. На пластине там стоит искать песчинки.',
                'Links oben steht ein Plus. Benachbarte Felder schwingen gegensinnig (+ und −). Die gestrichelten Linien ruhen. Suche bei der Platte dort nach Sand.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          {name} ({m},{n}) · 160 × {surface === 'membrane' ? '√' : ''}
          {fmt((m * m + n * n) / 2)} ≈ {fmt(mode.hz)} {hz}.{' '}
          {(mode.harmonic ? harmonics : other)[lang]}{' '}
          {
            t(
              `Moving regions · ${mode.regions}. Interior lines · ${mode.vertical} vertical, ${mode.horizontal} horizontal.`,
              `Областей — ${mode.regions}. Внутренних вертикалей — ${mode.vertical}, горизонталей — ${mode.horizontal}.`,
              `Bewegte Felder · ${mode.regions}. Innenlinien · ${mode.vertical} senkrecht, ${mode.horizontal} waagerecht.`,
            )[lang]
          }
        </output>
        <p>
          {
            (surface === 'membrane'
              ? t(
                  'Uniform membrane fixed along all edges. Try (2,2) for twice the lowest frequency.',
                  'Однородная мембрана закреплена по всему краю. Для удвоения низшей частоты попробуйте (2,2).',
                  'Gleichmäßige Membran mit festem Rand. Probiere (2,2) für die doppelte Grundfrequenz.',
                )
              : t(
                  'Thin plate with all four sides simply supported. The sand on a differently mounted plate can draw another pattern.',
                  'Тонкая пластина с шарнирным опиранием вдоль всех сторон. При другом креплении песок может дать иной узор.',
                  'Dünne Platte mit vier gelenkig gelagerten Seiten. Bei anderer Lagerung kann der Sand ein anderes Muster bilden.',
                ))[lang]
          }
        </p>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              '2 · Find a pressure node',
              '2 · Найдите узел давления',
              '2 · Einen Druckknoten finden',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Keep the receiver midway between rigid walls. Predict what happens there if you switch from k = 1 to k = 2. This diagram models one axis of a rectangular room at 340 m/s.',
              'Оставьте приёмник посередине между жёсткими стенами. Предскажите результат перехода от k = 1 к k = 2. Здесь показана одна ось прямоугольной комнаты при скорости звука 340 м/с.',
              'Lass den Empfänger in der Mitte zwischen starren Wänden. Was passiert dort beim Wechsel von k = 1 zu k = 2? Das Bild zeigt eine Achse eines quaderförmigen Raums bei 340 m/s.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Wall spacing', 'Между стенами', 'Wandabstand')[lang]}
            <select
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            >
              {lengths.map((v) => (
                <option key={v} value={v}>
                  {fmt(v)} {metre}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('k · half waves', 'k · полуволны', 'k · Halbwellen')[lang]}
            <select value={k} onChange={(e) => setK(Number(e.target.value))}>
              {orders.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('From the left wall', 'От левой стены', 'Von links')[lang]}
            <select
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
            >
              {places.map((v) => (
                <option key={v} value={v}>
                  {v * 100} %
                </option>
              ))}
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <PressurePlot k={k} position={position} />
          <figcaption>
            {
              t(
                'Pressure at one instant. Squares mark nodes and the circle marks the receiver. Signs show opposite phases. Compare absolute values for strength.',
                'Давление в один момент. Квадраты отмечают узлы, кружок — приёмник. Разные знаки означают противоположные фазы. Сравнивайте величины по модулю.',
                'Momentaufnahme des Drucks. Quadrate zeigen Knoten, der Kreis zeigt den Empfänger. Die Vorzeichen stehen für Gegenphase. Vergleiche die Beträge für die Stärke.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          340 × {k} ÷ (2 × {fmt(length)}) = {fmt(axis.hz)} {hz}.{' '}
          {
            t('Nodes from the left', 'Узлы от левой стены', 'Knoten von links')[
              lang
            ]
          }{' '}
          — {nodes} {metre}.{' '}
          {
            t(
              'Relative pressure at receiver',
              'Относительное давление у приёмника',
              'Relativer Druck am Empfänger',
            )[lang]
          }{' '}
          {fmt(pressure)}.{' '}
          {
            (pressure === 0
              ? t(
                  'A node for this mode alone.',
                  'Это узел данной моды.',
                  'Knoten dieser einzelnen Mode.',
                )
              : Math.abs(pressure) === 1
                ? t(
                    'Maximum amplitude.',
                    'Максимальная амплитуда.',
                    'Maximale Amplitude.',
                  )
                : t(
                    'Between node and maximum.',
                    'Между узлом и максимумом.',
                    'Zwischen Knoten und Maximum.',
                  ))[lang]
          }
        </output>
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              '3 · Add reflections to the strike',
              '3 · Добавьте отражения к удару',
              '3 · Reflexionen ergänzen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Use the mode from step 1 as a 72 ms sine strike. This separate experiment convolves it with a synthetic impulse response. Wall spacing and receiver position from step 2 have no effect here.',
              'Возьмите моду из шага 1 для короткого синусоидального удара длительностью 72 мс. В этом отдельном опыте к нему применяется свёртка с синтетическим откликом. Расстояние между стенами и положение приёмника из шага 2 сюда не переносятся.',
              'Nutze die Mode aus Schritt 1 für einen 72 ms kurzen Sinusanschlag. In diesem eigenen Versuch wird er mit einer synthetischen Impulsantwort gefaltet. Wandabstand und Empfangsort aus Schritt 2 spielen hier keine Rolle.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('First reflection', 'Первое отражение', 'Erste Reflexion')[lang]}
            <select
              value={delayMs}
              onChange={(e) =>
                setDelay(reflectionDelays[e.target.selectedIndex])
              }
            >
              {reflectionDelays.map((v) => (
                <option key={v} value={v}>
                  {v} {ms}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Tail RT60', 'RT60 затухания', 'RT60 des Nachhalls')[lang]}
            <select
              value={rt60}
              onChange={(e) =>
                setTime(reverberationTimes[e.target.selectedIndex])
              }
            >
              {reverberationTimes.map((v) => (
                <option key={v} value={v}>
                  {fmt(v)} {seconds}
                </option>
              ))}
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <ResponsePlot example={example} />
          <figcaption>
            {
              t(
                'Left to right, 0 to 1.3 seconds. Above, impulse magnitudes. Below, the envelope level of the later copies relative to their start. The three dots mark 0, −30 and −60 dB.',
                'Слева направо проходит 1,3 с. Вверху показаны модули импульсов, внизу — уровень огибающей поздних копий относительно её начала. Точки отмечают 0, −30 и −60 дБ.',
                'Von links nach rechts vergehen 1,3 Sekunden. Oben siehst du die Impulsbeträge, unten den Pegel der Hüllkurve späterer Kopien relativ zu ihrem Beginn. Die Punkte markieren 0, −30 und −60 dB.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          {name} ({m},{n}) · {fmt(mode.hz)} {hz}.{' '}
          {t('Direct', 'Прямой звук', 'Direktschall')[lang]} 0 {ms} × 1 ·{' '}
          {t('Reflection', 'Отражение', 'Reflexion')[lang]} {delayMs} {ms} ×{' '}
          {fmt(0.48)}.{' '}
          {
            t(
              'Tail begins at',
              'Начало поздних отражений через',
              'Nachhall ab',
            )[lang]
          }{' '}
          {delayMs + tailOffsetMs} {ms}.{' '}
          {t('From there', 'От этого момента', 'Ab dann')[lang]} · −30 {db} /{' '}
          {fmt(rt60 / 2)} {seconds} · −60 {db} / {fmt(rt60)} {seconds}.
        </output>
        <WorkshopPlayback
          {...props}
          key={[surface, m, n, delayMs, rt60, generation].join('-')}
          steps={[
            {
              label: t(
                'Dry strike',
                'Удар без отражений',
                'Trockener Anschlag',
              ),
              acoustic: { ...example, wet: false },
            },
            {
              label: t('With reflections', 'С отражениями', 'Mit Reflexionen'),
              acoustic: example,
            },
          ]}
        />
        <p>
          {
            t(
              'Set 20 ms, then 75 ms. The later copies move too. Keep 75 ms and change RT60. The slope changes while the first reflection stays put. Real rooms can have denser reflections and different rates in each band.',
              'Установите 20 мс, затем 75 мс. Поздние копии тоже сдвинутся. Оставьте 75 мс и измените RT60. Наклон изменится при том же времени первого отражения. В реальной комнате отражения могут идти гуще, а скорость спада зависит от полосы частот.',
              'Wähle erst 20 ms, dann 75 ms. Die späteren Kopien verschieben sich mit. Lass 75 ms stehen und ändere RT60. Die Steigung ändert sich, die erste Reflexion bleibt an ihrem Platz. Im echten Raum können Reflexionen dichter folgen und je nach Frequenzband unterschiedlich abklingen.',
            )[lang]
          }
        </p>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              'Try it on a second strike',
              'Проверьте на двух ударах',
              'Zwei Anschläge vergleichen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Two strikes are 0.3 seconds apart. You want the envelope of the first tail to drop by 60 dB before the second tail begins or just as it starts. Which RT60 works?',
              'Между ударами 0,3 с. Вы хотите, чтобы к началу поздних отражений второго удара огибающая поздних отражений первого успела упасть на 60 дБ. Какое RT60 подойдёт?',
              'Zwei Anschläge liegen 0,3 Sekunden auseinander. Die Hüllkurve des ersten Nachhalls soll bis zum Beginn des zweiten Nachhalls um 60 dB fallen. Welche Nachhallzeit passt?',
            )[lang]
          }
        </p>
        <details>
          <summary>{t('Hint', 'Подсказка', 'Hinweis')[lang]}</summary>
          <p>
            {
              t(
                'Both tails start with the same delay after their strike. Compare the time between the two starts with each proposed decay time.',
                'У обоих ударов поздние отражения начинаются с одной и той же задержкой. Сравните промежуток между их началами с каждым вариантом времени спада.',
                'Der Nachhall beginnt nach beiden Anschlägen mit derselben Verzögerung. Vergleiche den zeitlichen Abstand beider Anfänge mit jeder vorgeschlagenen Abklingzeit.',
              )[lang]
            }
          </p>
        </details>
        <div className="workshop-actions">
          {reverberationTimes.map((v) => (
            <button
              type="button"
              className="secondary-button"
              key={v}
              aria-pressed={choice === v}
              onClick={() => choose(v)}
            >
              {fmt(v)} {seconds}
            </button>
          ))}
        </div>
        <output aria-atomic="true">
          {choice !== null &&
            (choice === 0.3
              ? t(
                  'Yes. Both tails start 0.3 seconds apart. Exactly one RT60 has passed, so the drop is 60 dB.',
                  'Верно. Между началами затуханий проходит ровно одно RT60, то есть 0,3 с. Спад равен 60 дБ.',
                  'Richtig. Zwischen beiden Einsätzen liegen genau 0,3 Sekunden, also eine RT60. Der Pegel ist um 60 dB gefallen.',
                )
              : t(
                  `In 0.3 seconds the drop is only ${(60 * 0.3) / choice} dB. Try a faster decay.`,
                  `За 0,3 с спад составит лишь ${(60 * 0.3) / choice} дБ. Выберите более быстрое затухание.`,
                  `In 0,3 Sekunden fällt der Pegel nur um ${(60 * 0.3) / choice} dB. Versuche ein schnelleres Abklingen.`,
                ))[lang]}
        </output>
      </fieldset>
      <div className="workshop-actions">
        <button type="button" className="secondary-button" onClick={reset}>
          {
            t('Reset experiments', 'Сбросить опыты', 'Versuche zurücksetzen')[
              lang
            ]
          }
        </button>
      </div>
    </section>
  );
}
