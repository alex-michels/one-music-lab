'use client';
import { useRef, useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  assessPatch,
  challenges,
  delays,
  filterNames,
  filterRate,
  filterSteps,
  fundamentals,
  initialPatch,
  kinds,
  levels,
  reasons,
  response,
  spectrum,
  type FilterKind,
  type Patch,
} from '@/lib/filters';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './filters-lab.module.css';

type Lang = WorkshopProps['lang'];
const hz = t('Hz', 'Гц', 'Hz');
const gain = t('Gain', 'Передача', 'Verstärkung');
const phase = t('Phase', 'Фаза', 'Phase');
const out = t('Output', 'Выход', 'Ausgang');
const number = (n: number, lang: Lang) =>
  n.toLocaleString(lang, { maximumFractionDigits: 3, useGrouping: false });
const grid = Array.from({ length: 121 }, (_, i) => i * 50);
const points = Array.from({ length: 25 }, (_, i) => i * 250);
const x = (f: number) => 58 + (232 * f) / (filterRate / 2);
const yGain = (value: number) => 78 - 60 * value;
const yPhase = (degrees: number) => 122 + (90 - degrees) / 6;

function ResponseDiagram({ lang, patch }: { lang: Lang; patch: Patch }) {
  const [probe, move] = useState(3000);
  const { kind, delay } = patch;
  const line = grid.map((f) => ({ f, ...response(kind, delay, f) }));
  const read = response(kind, delay, probe);
  return (
    <fieldset>
      <legend>
        {
          t('Read the filter', 'Характеристики фильтра', 'Filterkurven lesen')[
            lang
          ]
        }
      </legend>
      <p>
        {
          t(
            'Both plots run from 0 to 6000 Hz. Read gain G above and unwrapped phase below. Test a frequency, including places where the source has no line.',
            'Оба графика идут от 0 до 6000 Гц. Сверху — коэффициент передачи G, снизу — развёрнутая фаза. Проверьте любую из доступных частот, даже если на ней нет линии источника.',
            'Beide Kurven reichen von 0 bis 6000 Hz. Oben steht die Verstärkung G, unten die entfaltete Phase. Prüfe auch Frequenzen, bei denen die Quelle keine Linie hat.',
          )[lang]
        }
      </p>
      <figure className="workshop-score">
        <svg viewBox="0 0 320 242" aria-hidden="true">
          <path
            d="M58 18 V78 H290 M58 122 V212 H290 M58 137 H290"
            stroke="currentColor"
            fill="none"
            strokeOpacity="0.5"
          />
          <text x="49" y="23" textAnchor="end">
            1
          </text>
          <text x="49" y="82" textAnchor="end">
            0
          </text>
          <text x="49" y="125" textAnchor="end">
            90°
          </text>
          <text x="49" y="142" textAnchor="end">
            0°
          </text>
          <text x="49" y="216" textAnchor="end">
            −450°
          </text>
          {[0, 3000, 6000].map((f) => (
            <g key={f}>
              <text x={x(f)} y="98" textAnchor="middle">
                {f}
              </text>
              <text x={x(f)} y="233" textAnchor="middle">
                {f}
              </text>
            </g>
          ))}
          <polyline
            points={line.map((v) => x(v.f) + ',' + yGain(v.gain)).join(' ')}
          />
          <polyline
            points={line
              .flatMap((v) =>
                v.phase === null ? [] : [x(v.f) + ',' + yPhase(v.phase)],
              )
              .join(' ')}
          />
          <line
            x1={x(probe)}
            x2={x(probe)}
            y1="8"
            y2="214"
            stroke="currentColor"
            strokeDasharray="3 4"
          />
          <circle cx={x(probe)} cy={yGain(read.gain)} r="4" />
          {read.phase !== null && (
            <circle cx={x(probe)} cy={yPhase(read.phase)} r="4" />
          )}
        </svg>
        <figcaption>
          {gain[lang]} G ↑ · {phase[lang]} φ ↑ ·{' '}
          {t('Frequency', 'Частота', 'Frequenz')[lang]} → {hz[lang]}
        </figcaption>
      </figure>
      <label>
        {t('Probe frequency', 'Контрольная частота', 'Prüffrequenz')[lang]}
        <select
          value={probe}
          onChange={(event) => move(Number(event.target.value))}
        >
          {points.map((f) => (
            <option key={f} value={f}>
              {f} {hz[lang]}
            </option>
          ))}
        </select>
      </label>
      <output>
        {probe} {hz[lang]} · G = {number(read.gain, lang)} · φ ={' '}
        {read.phase === null
          ? t(
              'undefined at zero gain',
              'не определена при нулевой передаче',
              'bei Verstärkung null undefiniert',
            )[lang]
          : number(read.phase, lang) + '°'}
      </output>
    </fieldset>
  );
}

export function FiltersLab(props: WorkshopProps) {
  const { lang } = props;
  const [patch, change] = useState<Patch>(initialPatch);
  const taskMenu = useRef<HTMLSelectElement>(null);
  const [index, show] = useState(0);
  const [reason, justify] = useState('');
  const [checked, check] = useState(false);
  const goal = challenges[index];
  const result = assessPatch(goal, patch, reason);
  const rows = spectrum(patch);
  const steps = filterSteps(patch);
  function restart(i: number) {
    show(i);
    change(initialPatch);
    justify('');
    check(false);
  }
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>
        {t('Design a sound', 'Соберите звук', 'Einen Klang gestalten')[lang]}
      </h2>
      <p>
        {
          t(
            'Experiment freely or follow the target. Each new target restores six equal weights. Compare at a low volume or work from the numbers alone.',
            'Меняйте звук свободно или следуйте условию. Каждая новая задача возвращает шесть равных весов. Сравнивайте тихо или работайте только по числам.',
            'Experimentiere frei oder folge der Aufgabe. Jede neue Aufgabe stellt sechs gleiche Gewichte ein. Höre leise oder nutze allein die Zahlen.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Design task', 'Задача на подбор', 'Gestaltungsaufgabe')[lang]}
          <select
            ref={taskMenu}
            value={index}
            onChange={(event) => restart(Number(event.target.value))}
          >
            {challenges.map((challenge, i) => (
              <option key={challenge.kind} value={i}>
                {i + 1} / {challenges.length}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => restart(index)}
        >
          {t('Reset settings', 'Сбросить настройки', 'Zurücksetzen')[lang]}
        </button>
      </div>
      <div aria-live="polite">
        <p>{goal.goal[lang]}</p>
      </div>
      <details key={index}>
        <summary>{t('Hint', 'Подсказка', 'Hinweis')[lang]}</summary>
        <p>{goal.hint[lang]}</p>
      </details>
      <fieldset>
        <legend>
          {
            t('Source and filter', 'Источник и фильтр', 'Quelle und Filter')[
              lang
            ]
          }
        </legend>
        <div className="workshop-controls">
          <label>
            {t('Reference', 'Опора', 'Bezug')[lang]}
            <select
              value={patch.base}
              onChange={(event) =>
                change({ ...patch, base: Number(event.target.value) })
              }
            >
              {fundamentals.map((f) => (
                <option key={f} value={f}>
                  {f} {hz[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Filter', 'Фильтр', 'Filter')[lang]}
            <select
              value={patch.kind}
              onChange={(event) =>
                change({ ...patch, kind: event.target.value as FilterKind })
              }
            >
              {kinds.map((k) => (
                <option key={k} value={k}>
                  {filterNames[k][lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                'Extra delay, samples',
                'Задержка, отсчёты',
                'Zusatzverzögerung, Abtastschritte',
              )[lang]
            }
            <select
              value={patch.delay}
              onChange={(event) =>
                change({ ...patch, delay: Number(event.target.value) })
              }
            >
              {delays.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
        </div>
        <p>
          {
            t(
              'Edit each input from 0 to 4. Top bar = input. Bottom bar = output. G and φ are the filter gain and phase at that frequency.',
              'Задайте каждую входную амплитуду от 0 до 4. Верхняя полоска показывает вход, нижняя — выход. G и φ — коэффициент передачи и фаза фильтра на этой частоте.',
              'Stelle jede Eingangsamplitude von 0 bis 4 ein. Oben steht der Eingang, unten der Ausgang. G und φ zeigen Verstärkung und Phase des Filters bei dieser Frequenz.',
            )[lang]
          }
        </p>
        <ol className={styles.partials}>
          {rows.map((row, i) => (
            <li key={row.hz}>
              <label>
                k = {i + 1} · {row.hz} {hz[lang]}
                <select
                  value={row.input}
                  onChange={(event) =>
                    change({
                      ...patch,
                      weights: patch.weights.map((a, k) =>
                        i === k ? Number(event.target.value) : a,
                      ),
                    })
                  }
                >
                  {levels.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <div className={styles.bars}>
                <span
                  aria-hidden="true"
                  style={{ width: row.input * 25 + '%' }}
                />
                <span
                  aria-hidden="true"
                  style={{ width: row.output * 25 + '%' }}
                />
                <div>
                  {out[lang]} ≈ {number(row.output, lang)}
                  <br />G ≈ {number(row.gain, lang)} · φ ={' '}
                  {row.phase?.toLocaleString(lang)}°
                </div>
              </div>
            </li>
          ))}
        </ol>
        {steps.length === 0 && (
          <output>
            {
              t(
                'Silence. Raise any one input weight to add a partial.',
                'Тишина. Увеличьте один из входных весов, чтобы добавить частичный тон.',
                'Stille. Erhöhe ein Eingangsgewicht, um einen Teilton hinzuzufügen.',
              )[lang]
            }
          </output>
        )}
        <WorkshopPlayback
          {...props}
          key={JSON.stringify(patch)}
          steps={steps}
        />
      </fieldset>
      <ResponseDiagram lang={lang} patch={patch} />
      <fieldset>
        <legend>
          {
            t('Explain your choice', 'Обоснуйте выбор', 'Begründe deine Wahl')[
              lang
            ]
          }
        </legend>
        <p>{goal.goal[lang]}</p>
        <label>
          {
            t(
              'What does your setting do?',
              'Как действует ваша настройка?',
              'Wie wirkt deine Einstellung?',
            )[lang]
          }
          <select
            value={reason}
            onChange={(event) => justify(event.target.value)}
          >
            <option value="">
              {
                t(
                  'Choose a reason',
                  'Выберите причину',
                  'Wähle eine Begründung',
                )[lang]
              }
            </option>
            {(Object.keys(reasons) as FilterKind[]).map((k) => (
              <option key={k} value={k}>
                {reasons[k][lang]}
              </option>
            ))}
          </select>
        </label>
        <div className="workshop-actions">
          <button
            type="button"
            className="primary-button"
            aria-pressed={checked}
            onClick={() => check(!checked)}
          >
            {
              t('Check as I edit', 'Проверять изменения', 'Änderungen prüfen')[
                lang
              ]
            }
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              restart((index + 1) % challenges.length);
              taskMenu.current?.focus();
            }}
          >
            {t('Next task', 'Следующая задача', 'Nächste Aufgabe')[lang]}
          </button>
        </div>
        <output>
          {checked && (
            <>
              {result.correct && (
                <strong>
                  {
                    t('Target met.', 'Цель достигнута.', 'Ziel erreicht.')[lang]
                  }{' '}
                </strong>
              )}
              {result.feedback[lang]}
            </>
          )}
        </output>
      </fieldset>
    </section>
  );
}
