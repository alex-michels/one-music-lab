'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  analysisRate,
  depths,
  frameLengths,
  hop,
  inspectTone,
  previewDepth,
  previewTone,
  probeTones,
  quantization,
  rates,
  samplingGrid,
  sourceTones,
  spectrogram,
  strengths,
  switchTone,
  type Shape,
} from '@/lib/sampling';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

function GridPlot({ grid }: { grid: ReturnType<typeof samplingGrid> }) {
  return (
    <svg aria-hidden="true" width={500} viewBox="-6 0 412 138">
      <path d="M0 68H400" stroke="currentColor" opacity={0.45} />
      <polyline
        points={grid.curves
          .map(({ source }, i) => `${i * 1.25},${68 - source * 55}`)
          .join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      />
      <polyline
        points={grid.curves
          .map(({ fold }, i) => `${i * 1.25},${68 - fold * 55}`)
          .join(' ')}
        fill="none"
        stroke="var(--c-link)"
        strokeWidth={3}
        strokeDasharray="6 4"
      />
      {grid.samples.map((v, i) => (
        <circle
          key={i}
          cx={(400 * i) / (grid.samples.length - 1)}
          cy={68 - 55 * v}
          r={3.5}
          fill="var(--c-surface)"
          stroke="currentColor"
          strokeWidth={2}
        />
      ))}
    </svg>
  );
}

function CodePlot({ result }: { result: ReturnType<typeof quantization> }) {
  const trace = Array.from(result.original.subarray(0, 81));
  return (
    <svg aria-hidden="true" width={500} viewBox="-5 0 410 136">
      <path d="M0 68H400" stroke="currentColor" strokeDasharray="4 4" />
      <polyline
        points={trace.map((v, i) => `${5 * i},${68 - 120 * v}`).join(' ')}
        stroke="var(--c-link)"
        strokeWidth={2}
        fill="none"
      />
      {trace.map((_, i) => (
        <rect
          key={i}
          x={5 * i - 1.6}
          y={66.4 - 120 * result.rounded[i]}
          width={3.2}
          height={3.2}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function SpectrumPlot({ frame }: { frame: ReturnType<typeof inspectTone> }) {
  const last = 1024 / frame.grid;
  return (
    <svg aria-hidden="true" width={500} viewBox="-10 0 420 146">
      <path
        d="M0 13H400 M0 133H400"
        stroke="currentColor"
        strokeDasharray="5 6"
        opacity={0.6}
      />
      {Array.from(frame.bins.subarray(0, last + 1), (v, i) => (
        <rect
          key={i}
          x={(400 * i) / last - 120 / last}
          y={133 - 120 * v}
          height={120 * v}
          width={240 / last}
          fill={frame.strongest === i ? 'currentColor' : 'var(--c-link)'}
        />
      ))}
    </svg>
  );
}

function TimePlot({
  frames,
  selected,
}: {
  frames: ReturnType<typeof spectrogram>;
  selected: number;
}) {
  const w = 400 / frames.length;
  const rows = (frames[0].bins.length - 1) / 2 + 1;
  const h = 184 / rows;
  return (
    <svg aria-hidden="true" width={500} viewBox="-5 -5 410 194">
      {frames.map(({ bins }, i) => (
        <g key={i}>
          {Array.from(bins.subarray(0, rows), (v, j) => (
            <rect
              key={j}
              x={i * w}
              y={(rows - j - 1) * h}
              width={w}
              height={h}
              fill="currentColor"
              opacity={Math.min(1, v)}
            />
          ))}
        </g>
      ))}
      <rect
        x={selected * w}
        y={0}
        width={w}
        height={184}
        stroke="var(--c-link)"
        strokeWidth={3}
        fill="none"
      />
    </svg>
  );
}

export function SamplingLab(props: WorkshopProps) {
  const { lang } = props;
  const [f, setFrequency] = useState(900);
  const [rate, setRate] = useState(1200);
  const [bits, setDepth] = useState(4);
  const [amplitude, setAmplitude] = useState(0.14);
  const [dither, setDither] = useState(false);
  const [size, setSize] = useState(128);
  const [shape, setShape] = useState<Shape>('rectangular');
  const [probe, setProbe] = useState(528);
  const [column, setColumn] = useState(14);
  const [generation, setGeneration] = useState(0);
  const grid = samplingGrid(f, rate);
  const result = quantization(bits, amplitude, dither);
  const frame = inspectTone(probe, size, shape);
  const frames = spectrogram(size, shape);
  const slice = frames[column];
  const num = (value: number, digits = 3) =>
    value.toLocaleString(lang, {
      maximumFractionDigits: digits,
      useGrouping: false,
    });
  const hz = t('Hz', 'Гц', 'Hz')[lang];
  const ms = t('ms', 'мс', 'ms')[lang];
  const rateUnit = t('samples/s', 'отсчётов/с', 'Werte/s')[lang];
  const yes = t('On', 'Вкл.', 'An')[lang];
  const no = t('Off', 'Выкл.', 'Aus')[lang];
  const reset = () => {
    setFrequency(900);
    setRate(1200);
    setDepth(4);
    setAmplitude(0.14);
    setDither(false);
    setSize(128);
    setShape('rectangular');
    setProbe(528);
    setColumn(14);
    setGeneration((i) => i + 1);
  };
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'What survives the recording?',
            'Что сохранится при записи?',
            'Was bleibt bei der Aufnahme erhalten?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Each experiment uses a separate synthetic signal. The graphs and numerical readouts work without sound. Only a playback button starts audio.',
            'У каждого опыта свой синтетический сигнал. Графики и числа позволяют пройти всё без звука. Звук запускается только кнопкой.',
            'Jeder Versuch nutzt ein eigenes synthetisches Signal. Diagramme und Zahlen funktionieren ohne Ton. Nur eine Wiedergabetaste startet den Klang.',
          )[lang]
        }
      </p>

      <fieldset>
        <legend>
          {
            t(
              '1 · Match the samples',
              '1 · Совместите отсчёты',
              '1 · Abtastwerte vergleichen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Leave the source at 900 Hz. Which lower cosine reaches every circle? Raise the sampling rate to 2400 and check again.',
              'Оставьте источник на 900 Гц. Какой более низкий косинус проходит через все кружки? Поднимите частоту дискретизации до 2400 Гц и проверьте снова.',
              'Lass die Quelle bei 900 Hz. Welcher tiefere Kosinus trifft jeden Kreis? Erhöhe die Abtastrate auf 2400 und prüfe erneut.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Cosine', 'Косинус', 'Kosinus')[lang]}
            <select
              value={f}
              onChange={(e) => setFrequency(Number(e.target.value))}
            >
              {sourceTones.map((v) => (
                <option key={v} value={v}>
                  {v} {hz}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Sample rate', 'Частота дискретизации', 'Abtastrate')[lang]}
            <select
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            >
              {rates.map((v) => (
                <option key={v} value={v}>
                  {v} {rateUnit}
                </option>
              ))}
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <GridPlot grid={grid} />
          <figcaption>
            {
              t(
                '0–10 ms left to right. The solid line is the source. The dashed line is its equivalent below the boundary. Both pass through the same circles, including the final point.',
                'Слева направо 0–10 мс. Сплошная линия — источник, пунктир — эквивалент ниже границы. Обе проходят через одни и те же кружки, включая последнюю точку.',
                'Von links nach rechts 0–10 ms. Die durchgezogene Kurve ist die Quelle, die gestrichelte ihre Entsprechung unterhalb der Grenze. Beide treffen dieselben Kreise einschließlich des Endpunkts.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          {t('Nyquist boundary', 'Граница Найквиста', 'Nyquist-Grenze')[lang]}{' '}
          {rate / 2} {hz}. {f} → {grid.alias} {hz}.{' '}
          {
            (grid.alias === f
              ? t(
                  'The curves coincide everywhere.',
                  'Кривые совпадают везде.',
                  'Die Kurven stimmen überall überein.',
                )
              : t(
                  'Aliasing. The curves differ between readings.',
                  'Алиасинг. Между отсчётами кривые расходятся.',
                  'Aliasing. Zwischen den Messpunkten unterscheiden sich die Kurven.',
                ))[lang]
          }{' '}
          {
            t('First five values', 'Первые пять значений', 'Erste fünf Werte')[
              lang
            ]
          }{' '}
          ·{' '}
          {grid.samples
            .slice(0, 5)
            .map((v) => num(Math.abs(v) < 1e-10 ? 0 : v))
            .join(' · ')}
          .
        </output>
        <WorkshopPlayback
          {...props}
          key={`a-${generation}-${f}-${rate}`}
          steps={[
            {
              label: t('Source frequency', 'Исходная частота', 'Quellfrequenz'),
              synth: () => previewTone(f),
            },
            {
              label: t(
                'Below the boundary',
                'Ниже границы',
                'Unter der Grenze',
              ),
              synth: () => previewTone(grid.alias),
            },
          ]}
        />
        <p>
          {
            t(
              'These are fresh 12 kHz previews of the two candidate frequencies. No filter was applied before taking the plotted samples.',
              'Кандидаты синтезированы отдельно при 12 кГц. Перед взятием отсчётов на графике фильтр не применялся.',
              'Beide möglichen Frequenzen werden für die Vorschau mit 12 kHz neu erzeugt. Vor der Abtastung im Diagramm fehlt absichtlich der Filter.',
            )[lang]
          }
        </p>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              '2 · Round a quiet wave',
              '2 · Округлите тихую волну',
              '2 · Eine leise Welle runden',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Use three bits and a peak of 0.05. Predict what survives rounding. Turn dither on and off at the same volume. Then try eight bits.',
              'Выберите три бита и пик 0,05. Предскажите результат округления. Включите и выключите дизеринг при одной громкости. Затем попробуйте восемь бит.',
              'Wähle drei Bit und einen Spitzenwert von 0,05. Was bleibt nach der Rundung? Schalte Dither bei gleicher Lautstärke ein und aus. Probiere dann acht Bit.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Bits per sample', 'Бит на отсчёт', 'Bit pro Wert')[lang]}
            <select
              value={bits}
              onChange={(e) => setDepth(Number(e.target.value))}
            >
              {depths.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('Input peak', 'Пик на входе', 'Eingangsspitze')[lang]}
            <select
              value={amplitude}
              onChange={(e) => setAmplitude(Number(e.target.value))}
            >
              {strengths.map((v) => (
                <option key={v} value={v}>
                  {num(v)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                'Triangular dither',
                'Треугольный дизер',
                'Dreiecksverteiltes Dither',
              )[lang]
            }
            <select
              value={Number(dither)}
              onChange={(e) => setDither(e.target.value === '1')}
            >
              <option value={0}>{no}</option>
              <option value={1}>{yes}</option>
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <CodePlot result={result} />
          <figcaption>
            {
              t(
                'Two cycles of a 300 Hz sine at 12000 samples/s. The curve shows the input and squares show rounded values. The centre line is zero.',
                'Два периода синусоиды 300 Гц при 12000 отсчётах в секунду. Кривая показывает вход, квадраты — результат округления. В середине нулевой уровень.',
                'Zwei Perioden eines Sinus mit 300 Hz bei 12000 Werten pro Sekunde. Die Kurve zeigt den Eingang, Quadrate zeigen gerundete Werte. Die Mittellinie liegt bei null.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          {t('Codes used', 'Использовано кодов', 'Genutzte Codes')[lang]} ·{' '}
          {result.used} / {result.levels}. {t('Step', 'Шаг', 'Stufe')[lang]}{' '}
          {num(result.step, 8)}.{' '}
          {
            t(
              'RMS error',
              'Среднеквадратичная ошибка',
              'Effektivwert des Fehlers',
            )[lang]
          }{' '}
          {num(result.rms, 7)}.{' '}
          {
            (result.used === 1
              ? t(
                  'All values rounded to zero. The output is silent.',
                  'Все отсчёты округлились до нуля. На выходе тишина.',
                  'Alle Werte wurden auf null gerundet. Der Ausgang bleibt stumm.',
                )
              : dither
                ? t(
                    'A repeatable noise sequence changes rounding choices. The error can grow.',
                    'Повторяемая последовательность шума влияет на округление. Ошибка может увеличиться.',
                    'Eine wiederholbare Rauschfolge beeinflusst die Rundung. Der Fehler kann wachsen.',
                  )
                : t(
                    'No noise added. Repeated cycles can have a repeating error.',
                    'Шум не добавлен. С каждым периодом ошибка может повторяться.',
                    'Kein Zusatzrauschen. Der Fehler kann sich mit jeder Periode wiederholen.',
                  ))[lang]
          }
        </output>
        <details>
          <summary>
            {
              t(
                'How to read the error',
                'Как читать ошибку',
                'Den Fehler einordnen',
              )[lang]
            }
          </summary>
          <p>
            {
              t(
                'Subtract the original from each result, square the differences, average them and take the square root. This measures the total error across 7200 values before playback fades. It cannot tell whether the error is a repeating buzz or noise.',
                'Вычтите исходное значение из каждого результата. Возведите разности в квадрат, усредните и извлеките корень. Это общая ошибка по 7200 отсчётам до плавных краёв воспроизведения. По величине ошибки нельзя отличить периодическое жужжание от шума.',
                'Ziehe vom Ergebnis den Originalwert ab. Quadriere die Differenzen, bilde den Mittelwert und ziehe die Wurzel. Das misst den Gesamtfehler über 7200 Werte vor den Wiedergabeblenden. Der Wert allein trennt kein periodisches Summen von Rauschen.',
              )[lang]
            }
          </p>
        </details>
        <WorkshopPlayback
          {...props}
          key={`b-${generation}-${bits}-${amplitude}-${dither}`}
          steps={
            result.used === 1
              ? []
              : [
                  {
                    label: t(
                      'Play rounded tone',
                      'Сыграть после округления',
                      'Gerundeten Ton abspielen',
                    ),
                    synth: () => previewDepth(bits, amplitude, dither),
                  },
                ]
          }
        />
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              '3 · Test one spectral peak',
              '3 · Проверьте спектральный пик',
              '3 · Eine Spektralspitze prüfen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'One cosine at 4096 samples/s. Compare 512 and 528 Hz in 128 samples with the rectangular window. Keep 528 Hz and change the window. Watch what happens far from the tone. Finally try 256 samples.',
              'Один косинус при 4096 отсчётах в секунду. Сравните 512 и 528 Гц в 128 отсчётах с прямоугольным окном. Оставьте 528 Гц и смените окно. Что изменилось вдали от тона? Затем возьмите 256 отсчётов.',
              'Ein Kosinus bei 4096 Werten pro Sekunde. Vergleiche 512 und 528 Hz in 128 Werten mit dem Rechteckfenster. Lass 528 Hz stehen und wechsle das Fenster. Was passiert weit vom Ton entfernt? Probiere dann 256 Werte.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Test tone', 'Проверочный тон', 'Prüfton')[lang]}
            <select
              value={probe}
              onChange={(e) => setProbe(Number(e.target.value))}
            >
              {probeTones.map((v) => (
                <option key={v} value={v}>
                  {v} {hz}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t('Samples per frame', 'Отсчётов в кадре', 'Werte pro Abschnitt')[
                lang
              ]
            }
            <select
              value={size}
              onChange={(e) => {
                const next = Number(e.target.value);
                setSize(next);
                setColumn((1024 - next) / (2 * hop));
              }}
            >
              {frameLengths.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t('Window', 'Окно', 'Fenster')[lang]}
            <select
              value={shape}
              onChange={(e) => setShape(e.target.value as Shape)}
            >
              <option value="rectangular">
                {t('Rectangular', 'Прямоугольное', 'Rechteck')[lang]}
              </option>
              <option value="hann">{t('Hann', 'Ханна', 'Hann')[lang]}</option>
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <SpectrumPlot frame={frame} />
          <figcaption>
            {
              t(
                'Left to right, 0 to 1024 Hz, with 512 Hz in the centre. Height is linear amplitude. Dashed lines mark 0 and 1. The remote maximum below checks the entire spectrum up to 2048 Hz.',
                'Слева направо 0–1024 Гц, в центре 512 Гц. Высота столбца — линейная амплитуда. Пунктиры отмечают 0 и 1. Дальний максимум ниже рассчитан по всему спектру до 2048 Гц.',
                'Von links nach rechts 0–1024 Hz, in der Mitte 512 Hz. Die Höhe zeigt die lineare Amplitude. Die gestrichelten Linien liegen bei 0 und 1. Das entfernte Maximum unten berücksichtigt das ganze Spektrum bis 2048 Hz.',
              )[lang]
            }
          </figcaption>
        </figure>
        <output aria-atomic="true">
          {analysisRate} ÷ {size} = {frame.grid} {hz}.{' '}
          {t('Cycles', 'Периодов', 'Perioden')[lang]} · {num(frame.cycles)}.{' '}
          {
            t('Strongest bin', 'Главный пик сетки', 'Stärkster Rasterpunkt')[
              lang
            ]
          }{' '}
          {frame.strongest * frame.grid} {hz}.{' '}
          {
            t(
              'Maximum amplitude at least 128 Hz away',
              'Максимальная амплитуда на расстоянии от 128 Гц',
              'Größte Amplitude ab 128 Hz Abstand',
            )[lang]
          }{' '}
          · {num(frame.remote, 6)}.{' '}
          {
            (shape === 'hann'
              ? t(
                  'Hann weights broaden the peak. Even a tone on the grid can occupy neighbouring bins.',
                  'Окно Ханна расширяет пик. Даже тон на сетке может занять соседние ячейки.',
                  'Das Hann-Fenster verbreitert die Spitze. Auch ein Rasterton kann Nachbarbins belegen.',
                )
              : Number.isInteger(frame.cycles)
                ? t(
                    'Whole cycles fit. Only one positive-frequency bin is needed.',
                    'Уложилось целое число периодов. Хватает одной ячейки положительной частоты.',
                    'Ganze Perioden passen hinein. Ein positiver Rasterpunkt genügt.',
                  )
                : t(
                    'Between grid points. The extra peaks here come from leakage.',
                    'Между точками сетки. Лишние пики здесь вызваны утечкой.',
                    'Zwischen Rasterpunkten. Die zusätzlichen Spitzen entstehen hier durch den Leckeffekt.',
                  ))[lang]
          }
        </output>
        <WorkshopPlayback
          {...props}
          key={`c-${generation}-${probe}`}
          steps={[
            {
              label: t(
                'Unwindowed source',
                'Тон до окна',
                'Ton vor der Fensterung',
              ),
              synth: () => previewTone(probe),
            },
          ]}
        />
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              '4 · Follow a tone change',
              '4 · Проследите за сменой тона',
              '4 · Einen Tonwechsel verfolgen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'At 125 ms a 512 Hz sine gives way to 768 Hz. This spectrogram uses the frame length and window from step 3. Select a column before, across and after the change.',
              'На отметке 125 мс синусоиду 512 Гц сменяет синусоида 768 Гц. Спектрограмма использует длину кадра и окно из шага 3. Выберите столбцы до, во время и после смены.',
              'Bei 125 ms wechselt ein Sinus von 512 auf 768 Hz. Dieses Spektrogramm nutzt Länge und Fenster aus Schritt 3. Wähle Spalten vor, während und nach dem Wechsel.',
            )[lang]
          }
        </p>
        <figure className="workshop-score">
          <TimePlot frames={frames} selected={column} />
          <figcaption>
            {
              t(
                'Columns progress in time. Vertical position rises from 0 to 1024 Hz. Stronger shading means larger magnitude. The outline selects one frame.',
                'Время идёт по столбцам слева направо. По вертикали частота растёт от 0 до 1024 Гц. Чем насыщеннее отметка, тем больше модуль. Рамка выделяет один кадр.',
                'Die Spalten folgen zeitlich aufeinander. Senkrecht steigt die Frequenz von 0 bis 1024 Hz. Stärkere Schattierung zeigt einen größeren Betrag. Der Rahmen markiert einen Abschnitt.',
              )[lang]
            }
          </figcaption>
        </figure>
        <label>
          {
            t(
              'Column · start time',
              'Столбец · время начала',
              'Spalte · Beginn',
            )[lang]
          }
          <select
            value={column}
            onChange={(e) => setColumn(Number(e.target.value))}
          >
            {frames.map(({ from }, i) => (
              <option key={i} value={i}>
                {i + 1} · {num(from)} {ms}
              </option>
            ))}
          </select>
        </label>
        <output aria-atomic="true">
          {num(slice.from)}–{num(slice.to)} {ms}.{' '}
          {t('Hop', 'Сдвиг', 'Schritt')[lang]} ·{' '}
          {num((hop * 1000) / analysisRate)} {ms}. 512 {hz} · {num(slice.lower)}
          . 768 {hz} · {num(slice.upper)}.{' '}
          {
            (slice.to <= 125
              ? t('Before the change.', 'До смены тона.', 'Vor dem Wechsel.')
              : slice.from >= 125
                ? t(
                    'After the change.',
                    'После смены тона.',
                    'Nach dem Wechsel.',
                  )
                : t(
                    'One frame spans the change. Both frequencies can appear in the same column even though the notes are successive.',
                    'Кадр захватил смену. В одном столбце могут быть обе частоты, хотя звуки идут друг за другом.',
                    'Ein Abschnitt umfasst den Wechsel. Beide Frequenzen können in derselben Spalte erscheinen, obwohl die Töne nacheinander kommen.',
                  ))[lang]
          }
        </output>
        <WorkshopPlayback
          {...props}
          key={`d-${generation}`}
          steps={[
            {
              label: t(
                'Two successive tones',
                'Два звука подряд',
                'Zwei Töne nacheinander',
              ),
              synth: switchTone,
            },
          ]}
        />
        <details>
          <summary>
            {
              t('Check a prediction', 'Проверьте прогноз', 'Vorhersage prüfen')[
                lang
              ]
            }
          </summary>
          <p>
            {
              t(
                'Switch from 64 to 256 samples in step 3. The frame expands from 15.625 to 62.5 ms. More columns now include parts of both notes, while the frequency spacing shrinks from 64 to 16 Hz.',
                'Смените 64 отсчёта на 256 в шаге 3. Кадр увеличится с 15,625 до 62,5 мс. Теперь больше столбцов захватывает части обоих звуков, а шаг частот уменьшится с 64 до 16 Гц.',
                'Wechsle in Schritt 3 von 64 auf 256 Werte. Der Abschnitt wächst von 15,625 auf 62,5 ms. Mehr Spalten enthalten jetzt Teile beider Töne, während der Frequenzabstand von 64 auf 16 Hz fällt.',
              )[lang]
            }
          </p>
        </details>
      </fieldset>
      <div className="workshop-actions">
        <button type="button" className="secondary-button" onClick={reset}>
          {
            t('Reset sampling', 'Сбросить параметры', 'Abtastung zurücksetzen')[
              lang
            ]
          }
        </button>
      </div>
    </section>
  );
}
