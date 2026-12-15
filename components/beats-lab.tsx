'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  registers,
  levels,
  offsets,
  initialPair,
  pairModel,
  hertz,
  type PairSettings,
  type PairModel,
} from '@/lib/beats';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './beats-lab.module.css';

type Lang = WorkshopProps['lang'];
const observations = [
  t('Use the diagrams only', 'Только по схемам', 'Nur die Diagramme nutzen'),
  t('Steady tone', 'Ровный тон', 'Gleichmäßiger Ton'),
  t('Separate pulses', 'Отдельные пульсации', 'Einzelne Schwankungen'),
  t('Rough buzz', 'Шероховатое жужжание', 'Raues Schwirren'),
  t('Two distinct tones', 'Два отчётливых тона', 'Zwei getrennte Töne'),
  t(
    'Mixed or unclear',
    'Смешанное или неясное впечатление',
    'Gemischter oder unklarer Eindruck',
  ),
];
const pure = t('Sine pair', 'Две синусоиды', 'Sinuspaar');
const rich = t(
  'Add 2f to each',
  'Добавить 2f к каждому',
  'Jeweils 2f hinzufügen',
);
const now = t('Current pair', 'Текущая пара', 'Aktuelles Paar');
const levelLabel = t(
  'Relative level',
  'Относительный уровень',
  'Relativer Pegel',
);
const resultTitle = t(
  'Change only the register. Keep the signed offset, spectrum type and level.',
  'Измените только регистр. Сохраните отклонение со знаком, вид спектра и уровень.',
  'Ändere nur die Lage. Behalte Abweichung samt Vorzeichen, Spektrumtyp und Pegel bei.',
);
function ms(value: number, lang: Lang) {
  return (
    value.toLocaleString(lang, { maximumFractionDigits: 8 }) +
    (lang === 'ru' ? ' мс' : ' ms')
  );
}

function Spectrum({ model, lang }: { model: PairModel; lang: Lang }) {
  return (
    <figure>
      <figcaption>
        {
          t(
            'Input spectra, left to right',
            'Спектры исходных тонов, слева направо',
            'Eingangsspektren, von links nach rechts',
          )[lang]
        }{' '}
        · 0–{hertz(2048)[lang]}
      </figcaption>
      {(['left', 'right'] as const).map((field, i) => (
        <div key={field}>
          <p>
            {i === 0 ? 'f₁' : 'f₂'} ·{' '}
            {model.tracks.map((row) => hertz(row[field])[lang]).join(' + ')}
          </p>
          <svg viewBox="0 0 344 42" aria-hidden="true">
            <line x1="4" y1="39" x2="340" y2="39" />
            {model.tracks.map((row) => {
              const x = 4 + (336 * row[field]) / 2048;
              return (
                <line
                  key={row.harmonic}
                  className={styles.component}
                  x1={x}
                  y1={39 - 120 * model.levelPerComponent}
                  x2={x}
                  y2="39"
                />
              );
            })}
          </svg>
        </div>
      ))}
      <p>
        {
          t(
            'Line height shows the share of the volume setting per component.',
            'Высота линии показывает долю установленной громкости для одной составляющей.',
            'Die Linienhöhe zeigt den Anteil an der Lautstärkeeinstellung je Komponente.',
          )[lang]
        }{' '}
        {Math.round(100 * model.levelPerComponent)} %
      </p>
    </figure>
  );
}

function Curves({ model, lang }: { model: PairModel; lang: Lang }) {
  return (
    <div className={styles.frame}>
      <h3>
        {
          t(
            'Ideal pair envelopes',
            'Идеальные огибающие пар',
            'Ideale Hüllkurven der Paare',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'Each trace runs from 0 to 1 in amplitude. It omits the playback fades. Count the gaps between peaks.',
            'Амплитуда на каждом графике от 0 до 1. Плавное включение и затухание звука опущены. Считайте промежутки между вершинами.',
            'Die Amplitudenskala reicht jeweils von 0 bis 1. Ein- und Ausblenden fehlen. Zähle die Abstände zwischen den Spitzen.',
          )[lang]
        }
      </p>
      {model.tracks.map((row) => (
        <figure key={row.harmonic}>
          <figcaption>
            <strong>
              {row.harmonic === 1
                ? t('Fundamentals', 'Основные тоны', 'Grundtöne')[lang]
                : t('Second harmonics', 'Вторые гармоники', 'Zweite Teiltöne')[
                    lang
                  ]}
            </strong>
            <br />|{row.right} − {row.left}| = {hertz(row.difference)[lang]}
            <br />
            {row.periodMs === null ? (
              t(
                'Flat envelope, no beat period.',
                'Ровная огибающая, периода биений нет.',
                'Konstante Hüllkurve ohne Schwebungsperiode.',
              )[lang]
            ) : (
              <>
                T = {ms(row.periodMs, lang)} ·{' '}
                {
                  t('Complete gaps', 'Полные промежутки', 'Ganze Abstände')[
                    lang
                  ]
                }{' '}
                = {row.cycles}
              </>
            )}
          </figcaption>
          <svg viewBox="0 0 392 70" aria-hidden="true">
            <line x1="4" y1="66" x2="388" y2="66" />
            <polyline
              points={row.outline
                .map((value, i) => i + 4 + ',' + (66 - 62 * value).toFixed(2))
                .join(' ')}
            />
          </svg>
          <p>
            {t('Time', 'Время', 'Zeit')[lang]} · 0 – {ms(model.windowMs, lang)}
          </p>
        </figure>
      ))}
      {model.tracks.length === 2 && (
        <p>
          {
            t(
              'Each curve isolates two components. Neither is the envelope of all four.',
              'Каждая кривая выделяет две составляющие. Общая огибающая четырёх составляющих здесь не показана.',
              'Jede Kurve zeigt zwei Komponenten für sich. Die Hüllkurve der gesamten Mischung ist hier nicht dargestellt.',
            )[lang]
          }
        </p>
      )}
    </div>
  );
}

function registerCheck(a: PairSettings, b: PairSettings) {
  if (a.offset !== b.offset)
    return t(
      'Restore the original signed offset. The direction matters for this comparison.',
      'Верните исходное отклонение со знаком. В этом сравнении важно направление.',
      'Stelle die ursprüngliche Abweichung mit Vorzeichen wieder her. Die Richtung zählt hier mit.',
    );
  if (a.partials !== b.partials)
    return t(
      'Restore the same partials before comparing registers.',
      'Для сравнения регистров восстановите прежний набор гармоник.',
      'Stelle zum Vergleich der Lagen dieselben Teiltöne wieder ein.',
    );
  if (a.level !== b.level)
    return t(
      'Match the relative levels to isolate the register change.',
      'Выровняйте относительные уровни, чтобы проверить только смену регистра.',
      'Gleiche die relativen Pegel an, um nur die Lage zu verändern.',
    );
  if (a.base === b.base)
    return t(
      'Choose a different first frequency. The second will move by the same amount.',
      'Выберите другую первую частоту. Вторая изменится на ту же величину.',
      'Wähle eine andere erste Frequenz. Die zweite verschiebt sich um denselben Betrag.',
    );
  return t(
    'Only the register setting changed. The absolute gaps and normalized curves match. The frequency ratios may differ. Compare your impressions independently.',
    'Из настроек изменился только регистр. Разности частот и нормированные кривые совпадают. Отношения частот могут различаться. Сравните впечатления отдельно.',
    'Nur die Lage wurde verstellt. Frequenzabstände und normierte Kurven stimmen überein. Die Frequenzverhältnisse können sich unterscheiden. Vergleiche deine Eindrücke getrennt.',
  );
}

export function BeatsLab(props: WorkshopProps) {
  const { lang } = props;
  const [settings, setSettings] = useState(initialPair);
  const [report, setReport] = useState(0);
  const [saved, setSaved] = useState<{
    settings: PairSettings;
    report: number;
  } | null>(null);
  const [checked, setChecked] = useState(false);
  const model = pairModel(settings);
  const reference = saved && pairModel(saved.settings);
  const steps = reference
    ? [
        {
          ...reference.step,
          label: t(
            'A · Play reference',
            'A · Сыграть образец',
            'A · Vergleich spielen',
          ),
        },
        {
          ...model.step,
          label: t(
            'B · Play current pair',
            'B · Сыграть текущую пару',
            'B · Aktuelles Paar spielen',
          ),
        },
      ]
    : [model.step];
  function change(patch: Partial<PairSettings>) {
    setSettings({ ...settings, ...patch });
    setReport(0);
    setChecked(false);
  }
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'From pulses to a buzz',
            'От пульсации к жужжанию',
            'Vom Pulsieren zum Schwirren',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Begin with +2 Hz and try +32 Hz. Compare the time scales. Listen at low volume if you wish. The frequency gap is measurable. Whether you hear roughness is open.',
            'Начните с +2 Гц, затем попробуйте +32 Гц. Сравните масштабы времени. По желанию послушайте на небольшой громкости. Разность частот можно измерить. Ощутите ли вы шероховатость, вопрос открытый.',
            'Beginne mit +2 Hz und versuche +32 Hz. Vergleiche die Zeitskalen. Höre auf Wunsch leise zu. Der Frequenzabstand ist messbar. Ob du Rauigkeit hörst, bleibt offen.',
          )[lang]
        }
      </p>
      <fieldset>
        <legend>
          {saved ? 'B · ' : ''}
          {now[lang]}
        </legend>
        <div className="workshop-controls">
          <label>
            {t('First frequency', 'Первая частота', 'Erste Frequenz')[lang]}
            <select
              value={settings.base}
              onChange={(e) => change({ base: Number(e.target.value) })}
            >
              {registers.map((f) => (
                <option key={f} value={f}>
                  {hertz(f)[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Offset', 'Отклонение', 'Abweichung')[lang]} f₂ − f₁
            <select
              value={settings.offset}
              onChange={(e) => change({ offset: Number(e.target.value) })}
            >
              {offsets.map((f) => (
                <option key={f} value={f}>
                  {f > 0 ? '+' : ''}
                  {hertz(f)[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Spectrum', 'Спектр', 'Spektrum')[lang]}
            <select
              value={settings.partials}
              onChange={(e) =>
                change({ partials: e.target.value === '1' ? 1 : 2 })
              }
            >
              <option value="1">{pure[lang]}</option>
              <option value="2">{rich[lang]}</option>
            </select>
          </label>
          <label>
            {levelLabel[lang]}
            <select
              value={settings.level}
              onChange={(e) => change({ level: Number(e.target.value) })}
            >
              {levels.map((n) => (
                <option key={n} value={n}>
                  {100 * n} %
                </option>
              ))}
            </select>
          </label>
        </div>
        <p>
          {
            t(
              'The level scales the lab volume and is shared equally by the components. It gives no sound pressure reading.',
              'Уровень задаёт долю громкости лаборатории. Она распределяется поровну между составляющими. По ней нельзя узнать звуковое давление.',
              'Der Pegel skaliert die Laborlautstärke und wird gleichmäßig auf die Komponenten verteilt. Er gibt keinen Schalldruck an.',
            )[lang]
          }
        </p>
        <output>
          {model.step.label[lang]} · Δf = {hertz(model.gap)[lang]}
        </output>
        <WorkshopPlayback
          {...props}
          key={JSON.stringify([settings, saved?.settings])}
          steps={steps}
        />
        <div className="workshop-actions">
          <button
            className="secondary-button"
            onClick={() => {
              change(initialPair);
              setSaved(null);
            }}
          >
            {t('Reset', 'Сбросить', 'Zurücksetzen')[lang]}
          </button>
        </div>
      </fieldset>
      <div className={'workshop-score ' + styles.diagram}>
        <Spectrum model={model} lang={lang} />
        <Curves model={model} lang={lang} />
      </div>
      <fieldset>
        <legend>
          {
            t('Compare registers', 'Сравнение регистров', 'Lagen vergleichen')[
              lang
            ]
          }
        </legend>
        <label>
          {
            t(
              'My impression of the current pair',
              'Моё впечатление от текущей пары',
              'Mein Eindruck vom aktuellen Paar',
            )[lang]
          }
          <select
            value={report}
            onChange={(e) => setReport(Number(e.target.value))}
          >
            {observations.map((item, i) => (
              <option key={i} value={i}>
                {item[lang]}
              </option>
            ))}
          </select>
        </label>
        <p>
          {
            t(
              'This description is ungraded and lasts only here. Keep a pair as A, then edit B above.',
              'Описание не оценивается и хранится только до выхода. Запомните пару как A и измените B вверху.',
              'Die Beschreibung bleibt unbewertet und nur hier erhalten. Merke dir ein Paar als A und ändere dann oben B.',
            )[lang]
          }
        </p>
        <div className="workshop-actions">
          <button
            className="secondary-button"
            onClick={() => {
              setSaved({ settings, report });
              setChecked(false);
            }}
          >
            {saved
              ? t(
                  'Replace A with B',
                  'Заменить A парой B',
                  'A durch B ersetzen',
                )[lang]
              : t('Keep as A', 'Запомнить как A', 'Als A merken')[lang]}
          </button>
        </div>
        {saved && reference && (
          <>
            <p>
              A · {reference.step.label[lang]} · Δf ={' '}
              {hertz(reference.gap)[lang]} · {100 * saved.settings.level} % ·{' '}
              {observations[saved.report][lang]}
            </p>
            <p>
              B · {model.step.label[lang]} · Δf = {hertz(model.gap)[lang]} ·{' '}
              {100 * settings.level} % · {observations[report][lang]}
            </p>
            <details>
              <summary>
                {
                  t(
                    'Show diagrams for A',
                    'Показать схемы A',
                    'Diagramme für A anzeigen',
                  )[lang]
                }
              </summary>
              <div className={'workshop-score ' + styles.diagram}>
                <Spectrum model={reference} lang={lang} />
                <Curves model={reference} lang={lang} />
              </div>
            </details>
            <p>{resultTitle[lang]}</p>
            <button className="primary-button" onClick={() => setChecked(true)}>
              {
                t(
                  'Check the comparison',
                  'Проверить сравнение',
                  'Vergleich prüfen',
                )[lang]
              }
            </button>
            <output>
              {checked && registerCheck(saved.settings, settings)[lang]}
            </output>
          </>
        )}
      </fieldset>
    </section>
  );
}
