'use client';
import { useId, useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import {
  bases,
  brassPair,
  cylinder,
  filterStudy,
  lengths,
  lowerBands,
  sourceFrequencies,
  upperBands,
} from '@/lib/resonance';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './resonance-lab.module.css';

const hz = t('Hz', 'Гц', 'Hz');
const cm = t('cm', 'см', 'cm');
const decimal = (n: number, lang: Lang) =>
  n.toLocaleString(lang, { maximumFractionDigits: 2, useGrouping: false });

function Choice({
  label,
  lang,
  values,
  value,
  change,
  unit = '',
}: {
  label: string;
  lang: Lang;
  values: readonly number[];
  value: number;
  change: (n: number) => void;
  unit?: string;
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
            {decimal(n, lang)}
            {unit}
          </option>
        ))}
      </select>
    </label>
  );
}

function Pipes(props: WorkshopProps) {
  const { lang } = props;
  const [length, setLength] = useState(50);
  const [closed, setClosed] = useState(false);
  const [mode, setMode] = useState(1);
  const model = cylinder(length, closed, mode);
  const positions = (list: number[]) =>
    list.map((i) => decimal((i * length) / model.quarters, lang)).join(' · ');
  const end = t('Open', 'Открыт', 'Offen');
  const left = closed ? t('Closed', 'Закрыт', 'Geschlossen') : end;
  return (
    <fieldset>
      <legend>
        {
          t(
            '1 · Where does pressure vary?',
            '1 · Где меняется давление?',
            '1 · Wo schwankt der Druck?',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'At 50 cm, compare mode 1 with the left end open and closed. Predict the next frequency before selecting mode 2. Sound speed stays at 340 m/s.',
            'При длине 50 см сравните первую моду с открытым и закрытым левым концом. Предскажите следующую частоту до выбора второй моды. Скорость звука принимаем равной 340 м/с.',
            'Vergleiche bei 50 cm die erste Mode mit offenem und geschlossenem linken Ende. Sage vor der Wahl von Mode 2 die nächste Frequenz voraus. Die Schallgeschwindigkeit beträgt hier 340 m/s.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <Choice
          label={
            t('Effective length', 'Эффективная длина', 'Wirksame Länge')[lang]
          }
          lang={lang}
          values={lengths}
          value={length}
          change={setLength}
          unit={' ' + cm[lang]}
        />
        <label>
          {t('Left end', 'Левый конец', 'Linkes Ende')[lang]}
          <select
            value={Number(closed)}
            onChange={(e) => setClosed(e.target.value === '1')}
          >
            <option value="0">{end[lang]}</option>
            <option value="1">
              {t('Closed', 'Закрыт', 'Geschlossen')[lang]}
            </option>
          </select>
        </label>
        <Choice
          label={
            t('Mode in diagram', 'Мода на схеме', 'Mode im Diagramm')[lang]
          }
          lang={lang}
          values={[1, 2, 3, 4]}
          value={mode}
          change={setMode}
        />
      </div>
      <figure className="workshop-score">
        <figcaption>
          {
            t(
              'Pressure amplitude along the tube, from zero to maximum',
              'Амплитуда колебаний давления вдоль трубы, от нуля до максимума',
              'Druckamplitude längs des Rohrs, von null bis zum Maximum',
            )[lang]
          }
        </figcaption>
        <div className={styles.ends}>
          <span>{left[lang]}</span>
          <span>{end[lang]}</span>
        </div>
        <svg viewBox="0 0 310 96" className={styles.chart} aria-hidden="true">
          <path d="M6 4H304M6 90H304" stroke="currentColor" strokeWidth="2" />
          {closed && <path d="M6 4V90" stroke="currentColor" strokeWidth="4" />}
          <polyline
            points={model.pressure
              .map(
                ({ x, amplitude }) => `${6 + x * 298},${84 - amplitude * 72}`,
              )
              .join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {model.nodes.map((x) => (
            <circle key={x} cx={6 + (x / model.quarters) * 298} cy={84} r={4} />
          ))}
          {model.antinodes.map((x) => (
            <rect
              key={x}
              x={2 + (x / model.quarters) * 298}
              y={8}
              width={8}
              height={8}
            />
          ))}
        </svg>
        <p>
          {t('● Nodes', '● Узлы', '● Knoten')[lang]} · {positions(model.nodes)}{' '}
          {cm[lang]}
        </p>
        <p>
          {t('■ Antinodes', '■ Пучности', '■ Bäuche')[lang]} ·{' '}
          {positions(model.antinodes)} {cm[lang]}
        </p>
      </figure>
      <output>
        {t('Selected mode', 'Выбранная мода', 'Gewählte Mode')[lang]} {mode} ·{' '}
        {model.order} × {model.fundamental} = {model.frequencies[mode - 1]}{' '}
        {hz[lang]}
        <br />
        {
          t(
            'First four resonances',
            'Первые четыре резонанса',
            'Erste vier Resonanzen',
          )[lang]
        }{' '}
        · {model.frequencies.join(' · ')} {hz[lang]}
      </output>
      <p>
        {
          t(
            'Positions are measured from the left. The curve shows the size of the pressure changes. The air moves most at a pressure node. Optional audio combines the first four frequencies at equal weights regardless of the mode shown.',
            'Расстояния отсчитаны от левого конца. Кривая показывает размах колебаний давления от среднего значения. В узле давления воздух движется сильнее всего. В звуковом примере всегда смешаны первые четыре частоты с одинаковыми весами независимо от выбранной моды.',
            'Die Abstände gelten ab dem linken Ende. Die Kurve zeigt die Stärke der Druckschwankungen. An einem Druckknoten bewegt sich die Luft am stärksten. Der optionale Klang kombiniert unabhängig von der gezeigten Mode die ersten vier Frequenzen gleich gewichtet.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...props}
        key={length + '-' + String(closed)}
        steps={[model.step]}
      />
    </fieldset>
  );
}

function Voice(props: WorkshopProps) {
  const { lang } = props;
  const [f0, setSource] = useState(220);
  const [r1, setLow] = useState(440);
  const [r2, setHigh] = useState(1100);
  const data = filterStudy(f0, r1, r2);
  return (
    <fieldset>
      <legend>
        {
          t(
            '2 · Source and filter',
            '2 · Источник и фильтр',
            '2 · Quelle und Filter',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Keep the source at 220 Hz and move R₁ from 440 to 660 Hz. Which line gains the most? Then double the source frequency. Does any line remain at 660 Hz?',
            'Оставьте источник на 220 Гц и перенесите R₁ с 440 на 660 Гц. Какая линия получит наибольшую прибавку? Затем удвойте частоту источника. Останется ли линия 660 Гц?',
            'Lass die Quelle bei 220 Hz und verschiebe R₁ von 440 auf 660 Hz. Welche Linie gewinnt am meisten? Verdopple dann die Quellfrequenz. Bleibt eine Linie bei 660 Hz?',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <Choice
          label={t('Source f₀', 'Источник f₀', 'Quelle f₀')[lang]}
          lang={lang}
          values={sourceFrequencies}
          value={f0}
          change={setSource}
          unit={' ' + hz[lang]}
        />
        <Choice
          label={t('Lower peak R₁', 'Нижний пик R₁', 'Untere Spitze R₁')[lang]}
          lang={lang}
          values={lowerBands}
          value={r1}
          change={setLow}
          unit={' ' + hz[lang]}
        />
        <Choice
          label={t('Upper peak R₂', 'Верхний пик R₂', 'Obere Spitze R₂')[lang]}
          lang={lang}
          values={upperBands}
          value={r2}
          change={setHigh}
          unit={' ' + hz[lang]}
        />
      </div>
      <figure className="workshop-score">
        <figcaption>
          {
            t(
              'Filter gain · dots mark source harmonics',
              'Усиление фильтра · точки на частотах гармоник источника',
              'Filterverstärkung · Punkte bei den Harmonischen der Quelle',
            )[lang]
          }
        </figcaption>
        <svg viewBox="0 0 320 116" className={styles.chart} aria-hidden="true">
          <path
            d="M25 10V88H305M25 78H305"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 2"
            opacity=".55"
          />
          <text x="0" y="13">
            8×
          </text>
          <text x="0" y="82">
            1×
          </text>
          <text x="25" y="108" textAnchor="middle">
            0
          </text>
          <text x="165" y="108" textAnchor="middle">
            1100
          </text>
          <text x="319" y="108" textAnchor="end">
            2200 {hz[lang]}
          </text>
          <polyline
            points={data.curve
              .map(
                ({ f, gain }) => `${25 + (f * 280) / 2200},${88 - gain * 10}`,
              )
              .join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {data.frequencies.map((f, i) => (
            <circle
              key={f}
              cx={25 + (f * 280) / 2200}
              cy={88 - data.gains[i] * 10}
              r={4}
            />
          ))}
        </svg>
        <p>
          R₁ · {r1} {hz[lang]} → ×6 · R₂ · {r2} {hz[lang]} → ×8
        </p>
        <table className={styles.spectrum}>
          <caption>
            {
              t(
                'Harmonic amplitudes',
                'Амплитуды гармоник',
                'Amplituden der Harmonischen',
              )[lang]
            }
          </caption>
          <thead>
            <tr>
              <th scope="col">{hz[lang]}</th>
              <th scope="col">{t('Input', 'Вход', 'Eingang')[lang]}</th>
              <th scope="col">{t('Gain', 'Усиление', 'Faktor')[lang]}</th>
              <th scope="col">{t('Output', 'Выход', 'Ausgang')[lang]}</th>
            </tr>
          </thead>
          <tbody>
            {data.frequencies.map((f, i) => (
              <tr key={f}>
                <th scope="row">{f}</th>
                <td>
                  {decimal(data.source[i] * 100, lang)} %
                  <span
                    aria-hidden="true"
                    style={{ width: 100 * data.source[i] + '%' }}
                  />
                </td>
                <td>×{decimal(data.gains[i], lang)}</td>
                <td>
                  {decimal(data.output[i] * 100, lang)} %
                  <span
                    aria-hidden="true"
                    style={{ width: 100 * data.output[i] + '%' }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
      <output>
        {t('Spacing', 'Шаг гармоник', 'Abstand')[lang]} {f0} {hz[lang]} ·{' '}
        {
          t(
            'Strongest output component',
            'Самая сильная составляющая на выходе',
            'Stärkste Ausgangskomponente',
          )[lang]
        }{' '}
        {data.frequencies[data.output.indexOf(Math.max(...data.output))]}{' '}
        {hz[lang]}
      </output>
      <p>
        {
          t(
            'Five source amplitudes follow 1/k. Multiply each by the gain at its frequency. Each column of amplitudes is then scaled to sum to 100%. The two triangular peaks are invented filter settings. Five lines cannot reliably locate real formants or identify a vowel.',
            'Пять амплитуд источника пропорциональны 1/k. Умножьте каждую на усиление на её частоте. Затем в каждом столбце амплитуд сумма приводится к 100 %. Два треугольных пика — условная настройка фильтра. По пяти линиям нельзя надёжно определить реальные форманты или гласный.',
            'Fünf Quellamplituden sind proportional zu 1/k. Multipliziere jede mit der Verstärkung bei ihrer Frequenz. Die Summe jeder Amplitudenspalte wird auf 100 % normiert. Die beiden dreieckigen Spitzen sind frei gewählte Filtereinstellungen. Aus fünf Linien lassen sich echte Formanten oder Vokale nicht sicher bestimmen.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...props}
        key={[f0, r1, r2].join('-')}
        steps={data.steps}
      />
    </fieldset>
  );
}

function Brass(props: WorkshopProps) {
  const { lang } = props;
  const [base, setBase] = useState(110);
  const [n, setHarmonic] = useState(2);
  const pair = brassPair(base, n);
  return (
    <fieldset>
      <legend>
        {
          t(
            '3 · Natural brass',
            '3 · Натуральные медные',
            '3 · Naturtöne der Blechbläser',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Keep the base fixed. Compare harmonics 2 and 3, then 4 and 5. The difference in hertz stays the same. Which interval is wider in cents?',
            'Сохраните основание ряда. Сравните гармоники 2 и 3, затем 4 и 5. Разность в герцах останется прежней. Какой интервал шире в центах?',
            'Halte die Basis fest. Vergleiche die Harmonischen 2 und 3, dann 4 und 5. Die Differenz in Hertz bleibt gleich. Welches Intervall ist in Cent größer?',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <Choice
          label={t('Series base', 'Основание ряда', 'Basis der Reihe')[lang]}
          lang={lang}
          values={bases}
          value={base}
          change={setBase}
          unit={' ' + hz[lang]}
        />
        <Choice
          label={
            t('Lower harmonic', 'Нижняя гармоника', 'Untere Harmonische')[lang]
          }
          lang={lang}
          values={[2, 3, 4, 5, 6, 7, 8]}
          value={n}
          change={setHarmonic}
        />
      </div>
      <output>
        {n} × {base} = {pair.lower} {hz[lang]} · {n + 1} × {base} = {pair.upper}{' '}
        {hz[lang]}
        <br />
        {pair.upper} − {pair.lower} = {base} {hz[lang]} · {n + 1}/{n} →{' '}
        {decimal(pair.cents, lang)} {t('cents', 'цента', 'Cent')[lang]}
      </output>
      <p>
        {
          t(
            'These are two simultaneous sine tones from an ideal series. A real trumpet has a bell, a mouthpiece and vibrating lips. The base need not be its lowest resonance.',
            'Здесь одновременно звучат две синусоиды из идеального ряда. У реальной трубы есть мундштук и раструб, а губы музыканта колеблются. Основание ряда может не совпадать с нижним резонансом.',
            'Das sind zwei gleichzeitige Sinustöne aus einer idealen Reihe. Bei einer Trompete wirken Schallbecher, Mundstück und schwingende Lippen zusammen. Die Basis muss nicht ihrer tiefsten Resonanz entsprechen.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...props}
        key={pair.lower + '-' + pair.upper}
        steps={[pair.step]}
      />
    </fieldset>
  );
}
export function ResonanceLab(props: WorkshopProps) {
  const id = useId();
  return (
    <section className="pitch-workshop" aria-labelledby={id}>
      <h2 id={id}>
        {
          t(
            'Three ways to explore resonance',
            'Три опыта с резонансом',
            'Drei Versuche zur Resonanz',
          )[props.lang]
        }
      </h2>
      <p>
        {
          t(
            'Start with the diagrams and values. The sounds are optional, synthetic and best compared quietly.',
            'Начните со схем и чисел. По желанию сравните синтетические примеры на небольшой громкости.',
            'Beginne mit Grafiken und Werten. Die synthetischen Klänge kannst du bei Bedarf leise vergleichen.',
          )[props.lang]
        }
      </p>
      <Pipes {...props} />
      <Voice {...props} />
      <Brass {...props} />
    </section>
  );
}
