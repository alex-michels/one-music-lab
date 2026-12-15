'use client';

import { useId, useRef, useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { localizedText as t } from '@/lib/i18n';
import {
  applications,
  comparisons,
  digitalLevel,
  pressureModel,
  referenceTone,
  toneShape,
  toneStep,
  type Tone,
} from '@/lib/timbre-workshop';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './timbre-workshop.module.css';

function number(value: number, lang: Lang, digits = 2) {
  return value
    .toLocaleString(lang, { maximumFractionDigits: digits, useGrouping: false })
    .replace('-', '−');
}
const hz = t('Hz', 'Гц', 'Hz');
const ms = t('ms', 'мс', 'ms');
const db = t('dB', 'дБ', 'dB');
const pa = t('Pa', 'Па', 'Pa');
const metres = t('m', 'м', 'm');
const params = [
  { id: 'attack', values: [0.02, 0.1, 0.3, 0.6] },
  { id: 'decay', values: [0.1, 0.2, 0.4] },
  { id: 'sustain', values: [0.2, 0.5, 0.8, 1] },
  { id: 'release', values: [0.1, 0.4, 0.8] },
] as const;
const weightOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function Choice({
  label,
  values,
  value,
  change,
  format = String,
}: {
  label: string;
  values: readonly number[];
  value: number;
  change: (n: number) => void;
  format?: (n: number) => string;
}) {
  return (
    <label>
      {label}
      <select
        value={value}
        onChange={(event) => change(Number(event.target.value))}
      >
        {values.map((n) => (
          <option key={n} value={n}>
            {format(n)}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Both examples use the same time and amplitude axes. The text gives every vertex. */
function Diagram({ tone, lang }: { tone: Tone; lang: Lang }) {
  const { envelope, points, sum } = toneShape(tone);
  const labels = [
    t('Start', 'Начало', 'Beginn'),
    t('Peak', 'Пик', 'Maximum'),
    t('Plateau', 'Поддержка', 'Haltephase'),
    t('Key up', 'Отпускание', 'Loslassen'),
    t('End', 'Конец', 'Ende'),
  ];
  return (
    <figure className="workshop-score">
      <figcaption>
        {
          t(
            'Amplitude by frequency',
            'Амплитуда по частотам',
            'Amplitude je Frequenz',
          )[lang]
        }{' '}
        · {t('weight sum', 'сумма весов', 'Gewichtssumme')[lang]} {sum}
      </figcaption>
      <ul className={styles.bars}>
        {envelope.amplitudes.map((fraction, i) => (
          <li key={i}>
            <span>
              {220 * (i + 1)} {hz[lang]}
            </span>
            <span className={styles.track} aria-hidden="true">
              <span style={{ width: `${100 * fraction}%` }} />
            </span>
            <span>{number(100 * fraction, lang, 1)} %</span>
          </li>
        ))}
      </ul>
      <p>
        {
          t(
            'Envelope · time in ms → · amplitude in % ↑',
            'Огибающая · время в мс → · амплитуда в % ↑',
            'Hüllkurve · Zeit in ms → · Amplitude in % ↑',
          )[lang]
        }
      </p>
      <svg aria-hidden="true" viewBox="0 0 310 120" className={styles.chart}>
        <path
          d="M37 10H302M37 50H302M37 90H302M37 10V90M169 10V90M301 10V90"
          fill="none"
          stroke="currentColor"
          opacity=".3"
          strokeDasharray="3 2"
        />
        <text x="0" y="14">
          100
        </text>
        <text x="8" y="54">
          50
        </text>
        <text x="16" y="94">
          0
        </text>
        <text x="37" y="111" textAnchor="middle">
          0
        </text>
        <text x="169" y="111" textAnchor="middle">
          1200
        </text>
        <text x="308" y="111" textAnchor="end">
          2400
        </text>
        <polyline
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          points={points
            .map(([s, a]) => `${37 + s * 110},${90 - a * 80}`)
            .join(' ')}
        />
        {points.map(([s, a]) => (
          <circle key={s} cx={37 + s * 110} cy={90 - a * 80} r="3" />
        ))}
      </svg>
      <p>
        {points
          .map(
            ([s, a], i) =>
              `${labels[i][lang]} ${Math.round(1000 * s)} ${ms[lang]} (${Math.round(a * 100)} %)`,
          )
          .join(' · ')}
      </p>
    </figure>
  );
}

function Mixer(props: WorkshopProps) {
  const { lang } = props;
  const [tone, setTone] = useState<Tone>({
    ...referenceTone,
    weights: [10, 0, 5, 0, 0],
  });
  return (
    <fieldset>
      <legend>
        {
          t(
            '1 · Shape one note',
            '1 · Создайте звук',
            '1 · Einen Ton gestalten',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'The fundamental stays at 220 Hz. Start with weights 10 and 5. The third harmonic has half the amplitude of the first. Each bar shows its weight divided by the sum. Try setting the third weight to zero.',
            'Основная частота остаётся равной 220 Гц. Начните с весов 10 и 5. Амплитуда третьей гармоники вдвое меньше первой. Длина полосы равна весу, делённому на сумму весов. Обнулите вес третьей гармоники.',
            'Die Grundfrequenz bleibt bei 220 Hz. Beginne mit den Gewichten 10 und 5. Die dritte Harmonische hat die halbe Amplitude der ersten. Jeder Balken zeigt das Gewicht geteilt durch die Summe. Setze das dritte Gewicht auf null.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        {tone.weights.map((weight, i) => (
          <Choice
            key={i}
            label={`k = ${i + 1} · ${220 * (i + 1)} ${hz[lang]}`}
            values={i === 0 ? weightOptions.slice(1) : weightOptions}
            value={weight}
            change={(n) =>
              setTone({
                ...tone,
                weights: tone.weights.map((w, j) => (j === i ? n : w)),
              })
            }
          />
        ))}
      </div>
      <p>
        {
          t(
            'Keep the weights fixed and move A from 100 to 600 ms. Follow the peak. Then change just S. The plateau always lasts 600 ms. The segments here are straight lines.',
            'Оставьте веса без изменений и увеличьте A со 100 до 600 мс. Проследите за пиком. Затем измените только S. Поддержка всегда длится 600 мс. Участки огибающей в этой модели прямолинейные.',
            'Lass die Gewichte gleich und ändere A von 100 auf 600 ms. Verfolge das Maximum. Ändere dann nur S. Die Haltephase dauert immer 600 ms. Hier sind die Abschnitte geradlinig.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        {params.map(({ id, values }, i) => (
          <Choice
            key={id}
            label={comparisons[i + 1].label[lang]}
            values={values}
            value={tone[id]}
            change={(n) => setTone({ ...tone, [id]: n })}
            format={(n) =>
              id === 'sustain' ? `${n * 100} %` : `${n * 1000} ${ms[lang]}`
            }
          />
        ))}
      </div>
      <Diagram tone={tone} lang={lang} />
      <div className="workshop-actions">
        <button
          className="secondary-button"
          type="button"
          onClick={() => setTone(referenceTone)}
        >
          {
            t(
              'Reset to pure tone',
              'Вернуть чистый тон',
              'Auf Sinuston zurücksetzen',
            )[lang]
          }
        </button>
        <button
          className="secondary-button"
          type="button"
          onClick={() => setTone({ ...tone, weights: [5, 4, 3, 2, 1] })}
        >
          {
            t(
              'Use all five harmonics',
              'Добавить все пять гармоник',
              'Alle fünf Harmonischen verwenden',
            )[lang]
          }
        </button>
      </div>
      <p>
        {
          t(
            'The reference is a pure sine. Its A, D, S and R are 100 ms, 200 ms, 50% and 400 ms. The two sounds may differ in loudness.',
            'Образец — чистый синус. Параметры A, D, S и R равны 100 мс, 200 мс, 50 % и 400 мс. По громкости примеры могут различаться.',
            'Der Vergleichston ist ein reiner Sinus mit A, D, S und R bei 100 ms, 200 ms, 50 % und 400 ms. Beide Klänge können verschieden laut wirken.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...props}
        key={JSON.stringify(tone)}
        steps={[
          toneStep(t('Reference', 'Образец', 'Vergleichston'), referenceTone),
          toneStep(t('My sound', 'Мой звук', 'Mein Klang'), tone),
        ]}
      />
    </fieldset>
  );
}

const scenes = {
  free: t(
    'Free field, far away',
    'Свободное поле, дальняя зона',
    'Freifeld, Fernbereich',
  ),
  room: t('Reflecting room', 'Комната с отражениями', 'Raum mit Reflexionen'),
  near: t('Near field', 'Ближняя зона', 'Nahfeld'),
  headphones: t('Headphones', 'Наушники', 'Kopfhörer'),
};
function Models({ lang }: { lang: Lang }) {
  const [peak, setPeak] = useState(1);
  const [gain, setGain] = useState(0.5);
  const [pressure, setPressure] = useState(0.02);
  const [distance, setDistance] = useState(2);
  const [scene, setScene] = useState<keyof typeof scenes>('free');
  const sample = digitalLevel(peak, gain);
  const space = pressureModel(pressure, distance, scene);
  const decimal = (n: number) => number(n, lang, 3);
  return (
    <fieldset>
      <legend>
        {
          t(
            '2 · Two independent models',
            '2 · Две независимые модели',
            '2 · Zwei unabhängige Modelle',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'These calculations are silent. They neither change playback nor measure your equipment. Change the gain and check which result moves.',
            'Это расчёты без звука. Они не влияют на воспроизведение и не измеряют характеристики вашей аппаратуры. Измените коэффициент усиления и проверьте, какой результат изменился.',
            'Die Berechnungen bleiben stumm. Sie beeinflussen weder die Wiedergabe noch messen sie deine Geräte. Ändere die Verstärkung. Welches Ergebnis ändert sich?',
          )[lang]
        }
      </p>
      <h3>
        {
          t(
            'Digital sample peak',
            'Цифровой пик отсчётов',
            'Digitale Sample-Spitze',
          )[lang]
        }
      </h3>
      <div className="workshop-controls">
        <Choice
          label={t('Input peak', 'Входной пик', 'Eingangsspitze')[lang]}
          value={peak}
          values={[0.1, 0.5, 1]}
          change={setPeak}
          format={decimal}
        />
        <Choice
          label={
            t('Linear gain', 'Коэффициент усиления', 'Linearer Faktor')[lang]
          }
          value={gain}
          values={[0, 0.1, 0.25, 0.5, 1]}
          change={setGain}
          format={decimal}
        />
      </div>
      <output>
        {decimal(peak)} × {decimal(gain)} = {decimal(sample.output)} ·{' '}
        {t('Change', 'Изменение', 'Änderung')[lang]}{' '}
        {number(sample.change, lang)} {db[lang]}
        <br />
        {sample.output === 0
          ? t('Silence', 'Тишина', 'Stille')[lang]
          : `20 log₁₀(${decimal(sample.output)} / 1)`}{' '}
        ≈ {number(sample.dbfs, lang)} dBFS
      </output>
      <h3>
        {
          t(
            'Air pressure model',
            'Модель звукового давления в воздухе',
            'Schalldruckmodell in Luft',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'Assume a steady point source, spreading equally in all directions with no losses or reflections. Both distances must be in the far field. Try doubling the distance.',
            'Пусть точечный источник равномерно излучает во все стороны с постоянной мощностью, без потерь и отражений. Оба расстояния должны быть в дальней зоне. Удвойте расстояние.',
            'Eine Punktquelle strahlt mit konstanter Leistung gleichmäßig in alle Richtungen, ohne Verluste oder Reflexionen. Beide Orte müssen im Fernfeld liegen. Verdopple den Abstand.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Environment', 'Условия', 'Umgebung')[lang]}
          <select
            value={scene}
            onChange={(e) => setScene(e.target.value as keyof typeof scenes)}
          >
            {Object.entries(scenes).map(([id, label]) => (
              <option value={id} key={id}>
                {label[lang]}
              </option>
            ))}
          </select>
        </label>
        {space && (
          <>
            <Choice
              label={
                t('RMS at 1 m', 'Давление RMS на 1 м', 'Effektivwert bei 1 m')[
                  lang
                ]
              }
              values={[0.002, 0.02]}
              value={pressure}
              change={setPressure}
              format={(n) => `${decimal(n)} ${pa[lang]}`}
            />
            <Choice
              label={t('Distance', 'Расстояние', 'Abstand')[lang]}
              values={[1, 2, 3, 4, 8]}
              value={distance}
              change={setDistance}
              format={(n) => `${n} ${metres[lang]}`}
            />
          </>
        )}
      </div>
      <output>
        {space ? (
          <>
            {
              t(
                'Intensity ratio',
                'Отношение интенсивностей',
                'Intensitätsverhältnis',
              )[lang]
            }{' '}
            1/{distance}² = 1/{distance ** 2}
            <br />
            {t('Pressure', 'Давление', 'Druck')[lang]} {decimal(pressure)} /{' '}
            {distance} ≈ {number(space.pressure, lang, 6)} {pa[lang]}
            <br />
            20 log₁₀(p / 20 {t('µPa', 'мкПа', 'µPa')[lang]}) ≈{' '}
            {number(space.spl, lang)} {db[lang]} SPL · Δ{' '}
            {number(space.change, lang)} {db[lang]}
          </>
        ) : (
          t(
            'The free-field calculation does not apply here. You would need measurements or a model of this particular setting.',
            'Расчёт для свободного поля здесь неприменим. Нужны измерения или модель этих конкретных условий.',
            'Die Freifeldrechnung gilt hier nicht. Man braucht Messungen oder ein Modell dieser besonderen Situation.',
          )[lang]
        )}
      </output>
    </fieldset>
  );
}

const prompt = t('Choose an answer', 'Выберите ответ', 'Antwort wählen');
const hint = t('Hint', 'Подсказка', 'Hinweis');
const check = t('Check', 'Проверить', 'Prüfen');
const next = t('Next', 'Дальше', 'Weiter');
const yes = t('Correct.', 'Верно.', 'Richtig.');
const no = t('Try again.', 'Попробуйте ещё раз.', 'Versuche es erneut.');

function Solve({
  lang,
  answers,
  correct,
  why,
  clue,
  advance,
}: {
  lang: Lang;
  answers: string[];
  correct: number;
  why: string;
  clue: string;
  advance: () => void;
}) {
  const [picked, setPicked] = useState('');
  const [checked, setChecked] = useState(false);
  const [showHint, setHint] = useState(false);
  const solved = checked && Number(picked) === correct;
  return (
    <>
      <label>
        {prompt[lang]}
        <select
          value={picked}
          onChange={(event) => {
            setPicked(event.target.value);
            setChecked(false);
          }}
        >
          <option value="" disabled>
            —
          </option>
          {answers.map((answer, i) => (
            <option key={answer} value={i}>
              {answer}
            </option>
          ))}
        </select>
      </label>
      <div className="workshop-actions">
        <button
          type="button"
          className="primary-button"
          disabled={picked === '' || checked}
          onClick={() => setChecked(true)}
        >
          {check[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          aria-expanded={showHint}
          onClick={() => setHint(!showHint)}
        >
          {hint[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          disabled={!solved}
          onClick={advance}
        >
          {next[lang]}
        </button>
      </div>
      {showHint && <p>{clue}</p>}
      <output>
        {checked && (
          <>
            {solved ? yes[lang] : no[lang]} {why}
          </>
        )}
      </output>
    </>
  );
}

function Pair({
  which,
  advance,
  ...props
}: WorkshopProps & { which: number; advance: () => void }) {
  const { lang, listen, stopSound } = props;
  const item = comparisons[which];
  const [show, setShow] = useState(false);
  const [heard, setHeard] = useState([false, false]);
  const visual = show || !listen || !stopSound;
  const a = t('Tone A', 'Звук A', 'Klang A');
  const b = t('Tone B', 'Звук B', 'Klang B');
  return (
    <>
      <p>
        {
          t(
            'What changed from A to B at 220 Hz? Compare the bars and the five points, or play both sounds before choosing. Only one setting group changed.',
            'Что изменилось от A к B при 220 Гц? Сравните полосы и пять точек или включите оба звука перед ответом. Изменилась только одна группа параметров.',
            'Was hat sich bei 220 Hz von A zu B verändert? Vergleiche die Balken und die fünf Punkte oder spiele vor der Antwort beide Klänge ab. Nur eine Gruppe von Einstellungen hat sich geändert.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...props}
        key={String(visual)}
        steps={[toneStep(a, referenceTone), toneStep(b, item.tone)]}
        onScheduled={(_, i) =>
          setHeard((prev) => prev.map((value, j) => j === i || value))
        }
      />
      {!visual && (
        <button
          type="button"
          className="secondary-button"
          onClick={() => setShow(true)}
        >
          {
            t('Compare visually', 'Сравнить по схемам', 'Grafisch vergleichen')[
              lang
            ]
          }
        </button>
      )}
      {visual && (
        <>
          <h3>{a[lang]}</h3>
          <Diagram tone={referenceTone} lang={lang} />
          <h3>{b[lang]}</h3>
          <Diagram tone={item.tone} lang={lang} />
        </>
      )}
      {(visual || heard.every(Boolean)) && (
        <Solve
          lang={lang}
          answers={comparisons.map((e) => e.label[lang])}
          correct={which}
          why={item.why[lang]}
          clue={
            t(
              'First check for extra frequencies. Then compare the rise, the fall to a steady level, the height of that level and the final fade.',
              'Сначала поищите дополнительные частоты. Затем сравните подъём, спад до устойчивого уровня, высоту этого уровня и затухание в конце.',
              'Prüfe zuerst auf zusätzliche Frequenzen. Vergleiche dann Anstieg, Abfall zum Haltepegel, Höhe des Haltepegels und Ausklingen.',
            )[lang]
          }
          advance={advance}
        />
      )}
    </>
  );
}

export function TimbreWorkshop(props: WorkshopProps) {
  const { lang } = props;
  const id = useId();
  const [which, setWhich] = useState(0);
  const [index, setIndex] = useState(0);
  const item = applications[index];
  const pair = useRef<HTMLLegendElement>(null);
  const problem = useRef<HTMLParagraphElement>(null);
  return (
    <section className="pitch-workshop" aria-labelledby={id}>
      <h2 id={id}>
        {
          t(
            'Sound under the microscope',
            'Звук под микроскопом',
            'Klang unter der Lupe',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'All four steps work without sound. If you listen, start quietly, keep it brief and take breaks in silence. This page cannot determine the pressure at your ear.',
            'Все четыре шага можно пройти без звука. Для прослушивания оставляйте небольшую громкость, ограничивайте время и делайте перерывы в тишине. Страница не определяет давление у уха.',
            'Alle vier Schritte funktionieren ohne Ton. Höre leise und kurz und mache ruhige Pausen. Die Seite kann den Schalldruck am Ohr nicht bestimmen.',
          )[lang]
        }
      </p>
      <Mixer {...props} />
      <Models lang={lang} />
      <fieldset>
        <legend tabIndex={-1} ref={pair}>
          {
            t(
              '3 · Compare two sounds',
              '3 · Сравните два звука',
              '3 · Zwei Klänge vergleichen',
            )[lang]
          }
        </legend>
        <Pair
          key={which}
          which={which}
          {...props}
          advance={() => {
            setWhich(
              (which +
                1 +
                Math.floor(Math.random() * (comparisons.length - 1))) %
                comparisons.length,
            );
            pair.current?.focus();
          }}
        />
      </fieldset>
      <fieldset>
        <legend>
          {t('4 · Apply it', '4 · Примените на практике', '4 · Anwenden')[lang]}
        </legend>
        <p ref={problem} tabIndex={-1} aria-live="polite">
          {index + 1} / {applications.length} · {item.question[lang]}
        </p>
        <Solve
          key={index}
          lang={lang}
          answers={item.choices.map((e) => e[lang])}
          correct={item.answer}
          why={item.why[lang]}
          clue={
            t(
              'Identify what is given. For a level, check the reference and the environment. For a score, check the pitches, voices, tone colour and loudness separately.',
              'Выделите исходные данные. Для уровня проверьте опорную величину и условия. В партитуре рассмотрите отдельно высоту, голоса, тембр и громкость.',
              'Prüfe die Angaben. Bei einem Pegel zählen Bezugswert und Umgebung. Betrachte in einer Partitur Tonhöhen, Stimmen, Klangfarbe und Lautstärke einzeln.',
            )[lang]
          }
          advance={() => {
            setIndex((index + 1) % applications.length);
            problem.current?.focus();
          }}
        />
      </fieldset>
    </section>
  );
}
