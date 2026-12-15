'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  initialString,
  stringModel,
  lengths,
  tensions,
  densities,
  coefficients,
  octaveCurve,
  profileWeights,
  type Adjustment,
  type StringSettings,
} from '@/lib/strings';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './string-lab.module.css';

type Lang = WorkshopProps['lang'];
const modeLabel = t('Mode number n', 'Номер моды n', 'Modennummer n');
const hz = t('Hz', 'Гц', 'Hz');
const cent = t('cents', 'центы', 'Cent');
const lengthLabel = t('Length L, m', 'Длина L, м', 'Länge L, m');
const forceLabel = t('Tension T, N', 'Натяжение T, Н', 'Zugkraft T, N');
const massLabel = t(
  'Mass per metre, g/m',
  'Масса на метр, г/м',
  'Masse je Meter, g/m',
);
const stiffness = t('Inharmonicity B', 'Ингармоничность B', 'Inharmonizität B');
const format = (value: number, lang: Lang) =>
  value.toLocaleString(lang, { maximumFractionDigits: 4, useGrouping: false });
const precise = (value: number, lang: Lang) =>
  value.toLocaleString(lang, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
    useGrouping: false,
  });

function ModeDiagram({
  mode,
  length,
  lang,
}: {
  mode: number;
  length: number;
  lang: Lang;
}) {
  const width = length * 300;
  const left = (320 - width) / 2;
  const points = Array.from(
    { length: 121 },
    (_, i) =>
      left +
      (width * i) / 120 +
      ',' +
      (32 - 26 * Math.sin((mode * Math.PI * i) / 120)).toFixed(2),
  ).join(' ');
  return (
    <figure className="workshop-score">
      <svg viewBox="0 0 320 64" aria-hidden="true">
        <line x1={left} y1="32" x2={left + width} y2="32" />
        <polyline points={points} />
        {Array.from({ length: mode + 1 }, (_, i) => (
          <circle key={i} cx={left + (i * width) / mode} cy="32" r="4" />
        ))}
      </svg>
      <figcaption>
        {
          t(
            'Dots mark stationary nodes, including both ends. The height is schematic.',
            'Точки отмечают неподвижные узлы, включая оба конца. Высота условна.',
            'Punkte markieren ruhende Knoten einschließlich beider Enden. Die Höhe ist schematisch.',
          )[lang]
        }
        <br />
        {t('Half-waves', 'Полуволны', 'Halbwellen')[lang]} = {mode} ·{' '}
        {t('Interior nodes', 'Внутренние узлы', 'Innere Knoten')[lang]} ={' '}
        {mode - 1}
      </figcaption>
    </figure>
  );
}

function Curve({
  b,
  variable,
  lang,
}: {
  b: number;
  variable: boolean;
  lang: Lang;
}) {
  const curve = octaveCurve(b, variable);
  const points = curve.map(({ cents }, i) => [20 + 40 * i, 67 - cents]);
  return (
    <figure className="workshop-score">
      <svg aria-hidden="true" viewBox="0 0 320 158">
        <line x1={12} y1="67" x2={308} y2="67" />
        <line x1="180" y1="5" x2="180" y2="129" />
        <polyline points={points.map((p) => p.join(',')).join(' ')} />
        {points.map(([x, y], i) => (
          <g key={x}>
            <circle cx={x} cy={y} r={3} />
            <text x={x} y={150} textAnchor="middle">
              {curve[i].octaves}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <NoteText
          lang={lang}
          text={t(
            'Horizontal axis · octaves from A4 at 440 Hz. Vertical axis · cents above or below equal temperament. The horizontal dashed line is zero.',
            'По горизонтали — октавы от [[ля]] первой октавы на 440 Гц. По вертикали — отклонение от равномерной темперации в центах. Горизонтальный пунктир обозначает ноль.',
            'Waagerecht liegen Oktaven ab a′ bei 440 Hz. Senkrecht siehst du die Abweichung von der gleichstufigen Stimmung in Cent. Die waagerechte gestrichelte Linie bedeutet null.',
          )}
        />
      </figcaption>
      <table>
        <caption>
          {
            t(
              'Index, deviation and calculated frequency',
              'Номер, отклонение и расчётная частота',
              'Index, Abweichung und berechnete Frequenz',
            )[lang]
          }
        </caption>
        <thead>
          <tr>
            <th scope="col">k</th>
            <th scope="col">{cent[lang]}</th>
            <th scope="col">{hz[lang]}</th>
          </tr>
        </thead>
        <tbody>
          {curve.map((p) => (
            <tr key={p.octaves}>
              <th scope="row">{p.octaves}</th>
              <td>{precise(p.cents, lang)}</td>
              <td>{precise(p.frequency, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function adjustmentFeedback(error: number) {
  if (Math.abs(error) <= 0.005)
    return t(
      'Aligned within the 0.01-cent control step. Check whether other partials would also meet.',
      'Совпадение в пределах шага 0,01 цента. Проверьте, совпадут ли другие частичные тоны.',
      'Innerhalb der Schrittweite von 0,01 Cent abgeglichen. Prüfe, ob auch andere Teiltöne zusammenfallen.',
    );
  return error < 0
    ? t(
        'The upper note is below f₂. Raise it to narrow the gap.',
        'Верхний звук ниже f₂. Повысьте его, чтобы уменьшить расхождение.',
        'Der obere Ton liegt unter f₂. Erhöhe ihn, um den Abstand zu verkleinern.',
      )
    : t(
        'The upper note is above f₂. Lower it to narrow the gap.',
        'Верхний звук выше f₂. Понизьте его, чтобы уменьшить расхождение.',
        'Der obere Ton liegt über f₂. Senke ihn, um den Abstand zu verkleinern.',
      );
}

export function StringLab(props: WorkshopProps) {
  const { lang } = props;
  const [settings, setSettings] = useState(initialString);
  const [mode, setMode] = useState(2);
  const [adjustment, setAdjustment] = useState<Adjustment>(0);
  const [variable, setVariable] = useState(true);
  const [checked, setChecked] = useState(false);
  const model = stringModel(settings, adjustment);
  const pitch = (n: number) => precise(n, lang) + ' ' + hz[lang];
  function update(patch: Partial<StringSettings>) {
    setSettings({ ...settings, ...patch });
    setAdjustment(0);
    setChecked(false);
  }
  function adjust(next: Adjustment) {
    setAdjustment(next);
    setChecked(false);
  }
  return (
    <section className={'pitch-workshop ' + styles.sheet}>
      <h2>
        {
          t(
            'How wide is this octave?',
            'Какова ширина этой октавы?',
            'Wie weit ist diese Oktave?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'First halve the length and compare f°. Reset and vary tension or mass alone. Treat these as model parameters. Keep the instrument itself unchanged.',
            'Сначала сократите длину вдвое и сравните f°. Сбросьте параметры и измените только натяжение или массу. Работайте с параметрами модели. Сам инструмент оставьте без изменений.',
            'Halbiere zuerst die Länge und vergleiche f°. Setze zurück und ändere nur Zugkraft oder Masse. Arbeite mit den Modellwerten und lass das Instrument selbst unverändert.',
          )[lang]
        }
      </p>
      <fieldset>
        <legend>
          {
            t(
              '1 · String and modes',
              '1 · Струна и моды',
              '1 · Saite und Schwingungsformen',
            )[lang]
          }
        </legend>
        <div className="workshop-controls">
          {(
            [
              ['length', lengthLabel, lengths],
              ['tension', forceLabel, tensions],
              ['grams', massLabel, densities],
              ['b', stiffness, coefficients],
            ] as const
          ).map(([field, label, choices]) => (
            <label key={field}>
              {label[lang]}
              <select
                value={settings[field]}
                onChange={(event) =>
                  update({ [field]: Number(event.target.value) })
                }
              >
                {choices.map((value) => (
                  <option key={value} value={value}>
                    {format(value, lang)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <label>
            {modeLabel[lang]}
            <select
              value={mode}
              onChange={(event) => setMode(Number(event.target.value))}
            >
              {model.partials.map((p) => (
                <option key={p.n} value={p.n}>
                  {p.n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          className="secondary-button"
          onClick={() => {
            update(initialString);
            setMode(2);
            setVariable(true);
          }}
        >
          {t('Reset all', 'Сбросить всё', 'Alles zurücksetzen')[lang]}
        </button>
        <ModeDiagram mode={mode} length={settings.length} lang={lang} />
        <output>
          μ = {format(model.density, lang)} {t('kg/m', 'кг/м', 'kg/m')[lang]}
          <br />
          v = √(T/μ) ≈ {precise(model.speed, lang)}{' '}
          {t('m/s', 'м/с', 'm/s')[lang]}
          <br />
          f° = v / (2L) ≈ {pitch(model.ideal)}
          <br />
          fₙ = n f° √(1 + Bn²) · n = {mode} →{' '}
          {pitch(model.partials[mode - 1].frequency)}
        </output>
        <p>
          {
            t(
              'The table compares multiples of the actual first partial with computed frequencies. At B = 0 the columns agree. B is an independent setting here. On a real string its value also depends on length and tension.',
              'Сравните кратные фактической частоты первого тона с расчётными частотами. При B = 0 столбцы совпадут. Здесь B задаётся отдельно. На настоящей струне оно зависит в том числе от длины и натяжения.',
              'Vergleiche Vielfache des tatsächlichen Grundtons mit den berechneten Frequenzen. Bei B = 0 stimmen die Spalten überein. Hier ist B unabhängig einstellbar. Bei einer echten Saite hängt B auch von Länge und Zugkraft ab.',
            )[lang]
          }
        </p>
        <table>
          <caption>
            {
              t(
                'Partials in Hz',
                'Частичные тоны в герцах',
                'Teiltöne in Hertz',
              )[lang]
            }
          </caption>
          <thead>
            <tr>
              <th scope="col">n</th>
              <th scope="col">n × f₁</th>
              <th scope="col">fₙ</th>
            </tr>
          </thead>
          <tbody>
            {model.partials.map((p) => (
              <tr key={p.n} className={p.n === mode ? styles.chosen : ''}>
                <th scope="row">{p.n}</th>
                <td>{precise(p.harmonic, lang)}</td>
                <td>{precise(p.frequency, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              '2 · Tune the upper note',
              '2 · Настройте верхний звук',
              '2 · Stimme den oberen Ton',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Start with u = 2f₁. Move the slider until the upper note u meets the second partial f₂ of the lower note. Watch the gap or listen to the last sine pair. A change to the string restarts the adjustment.',
              'Начните с u = 2f₁. Совместите ползунком верхний звук u со вторым частичным тоном f₂ нижнего звука. Следите за разностью или слушайте последнюю пару синусоид. Изменение струны сбрасывает добавку.',
              'Beginne mit u = 2f₁. Stelle mit dem Regler den oberen Ton u auf den zweiten Teilton f₂ der unteren Note ein. Beobachte den Abstand oder höre das letzte Sinuspaar. Änderungen an der Saite setzen die Spreizung zurück.',
            )[lang]
          }
        </p>
        <label>
          {
            t(
              'Octave stretch, cents',
              'Растяжение октавы, центы',
              'Oktavspreizung in Cent',
            )[lang]
          }
          <input
            type="range"
            min={0}
            max={8}
            step={0.01}
            value={model.shift.toFixed(2)}
            onChange={(e) => adjust(Number(e.target.value))}
          />
        </label>
        <output>
          {cent[lang]} · 1200 + {precise(model.shift, lang)}
          <br />
          u ≈ {pitch(model.upper)} · f₂ ≈ {pitch(model.second)}
          <br />
          |f₂ − u| ≈ {pitch(model.gap)}
        </output>
        <div className="workshop-actions">
          <button className="primary-button" onClick={() => setChecked(true)}>
            {t('Check octave', 'Проверить октаву', 'Oktave prüfen')[lang]}
          </button>
          <button className="secondary-button" onClick={() => adjust('align')}>
            {t('Match exactly', 'Совместить точно', 'Genau abgleichen')[lang]}
          </button>
          <button className="secondary-button" onClick={() => adjust(0)}>
            {t('Return to 2:1', 'Вернуть 2:1', 'Zurück zu 2:1')[lang]}
          </button>
        </div>
        <output>
          {adjustment === 'align'
            ? t(
                'This pair coincides exactly. Other partials may still beat.',
                'Эта пара совпала точно. У других пар биения могут остаться.',
                'Dieses Paar stimmt genau überein. Andere Teiltöne können weiterhin Schwebungen erzeugen.',
              )[lang]
            : checked && adjustmentFeedback(model.error)[lang]}
        </output>
        <WorkshopPlayback
          {...props}
          key={JSON.stringify([settings, adjustment])}
          steps={model.steps}
        />
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              '3 · Build a tuning curve',
              '3 · Постройте кривую настройки',
              '3 · Baue eine Stimmkurve auf',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'A separate example uses only your B setting. Stack octaves by matching the second lower partial to the first upper one. Start in the middle and work both ways. Compare constant B with a trial profile that increases towards the ends.',
              'Этот отдельный пример использует только выбранное B. Откладывайте октавы, совмещая второй частичный тон нижнего звука с первым тоном верхнего. Идите от середины в обе стороны. Сравните постоянное B с учебным вариантом, где оно растёт к краям.',
              'Dieses eigene Beispiel übernimmt nur dein B. Reihe Oktaven aneinander, indem du den zweiten unteren Teilton auf den ersten oberen abstimmst. Gehe von der Mitte aus in beide Richtungen. Vergleiche konstantes B mit einem Beispiel, bei dem B zu den Rändern hin zunimmt.',
            )[lang]
          }
        </p>
        <label>
          {
            t(
              'Model for seven octave gaps',
              'Модель для семи промежутков по октаве',
              'Modell für sieben Oktavabstände',
            )[lang]
          }
          <select
            value={variable ? 'variable' : 'constant'}
            onChange={(e) => setVariable(e.target.value === 'variable')}
          >
            <option value="variable">
              {
                t(
                  'Larger B at the ends',
                  'К краям B растёт',
                  'Größeres B an den Rändern',
                )[lang]
              }
            </option>
            <option value="constant">
              {
                t('Same B throughout', 'Одинаковое B', 'Überall gleiches B')[
                  lang
                ]
              }
            </option>
          </select>
        </label>
        <p>
          B = {format(settings.b, lang)} × (
          {profileWeights.map((w) => (variable ? w : 1)).join(' · ')})
        </p>
        <p>
          {
            t(
              'These multipliers are invented for the exercise. The historical Railsback curve summarizes measurements on upright pianos. Our points illustrate how octave choices accumulate.',
              'Множители подобраны для упражнения. Историческая кривая Рейлсбека обобщает измерения на пианино. Наши точки показывают, как накапливаются изменения ширины октав.',
              'Die Faktoren sind für diese Übung erfunden. Die historische Railsback-Kurve fasst Messungen an aufrechten Klavieren zusammen. Unsere Punkte zeigen, wie sich die Oktavspreizungen addieren.',
            )[lang]
          }
        </p>
        <Curve lang={lang} variable={variable} b={settings.b} />
      </fieldset>
    </section>
  );
}
