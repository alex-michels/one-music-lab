'use client';
import { useId, useMemo, useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  densities,
  indices,
  lengths,
  modulators,
  patchPlan,
  reference,
  renderPatch,
  returns,
  sizes,
  targets,
  voices,
  type PatchPlan,
  type SynthPatch,
} from '@/lib/synthesis';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './synthesis-lab.module.css';

const kinds = ['fm', 'table', 'grain', 'string'] as const;
const names = [
  t('Frequency modulation', 'Частотная модуляция', 'Frequenzmodulation'),
  t('Wavetable', 'Волновая таблица', 'Wavetable'),
  t('Grains', 'Гранулы', 'Grains'),
  t('Plucked string', 'Щипок струны', 'Gezupfte Saite'),
];
const goals = {
  fm: t(
    'Use one voice. Keep the modulator at 110 Hz and make the peak deviation 330 Hz. Then try 3200 Hz to see where the second upper component folds.',
    'Оставьте один голос и модулятор 110 Гц. Получите девиацию 330 Гц. После проверки выберите 3200 Гц и проследите за отражением второй верхней составляющей.',
    'Nutze eine Stimme und 110 Hz Modulationsfrequenz. Erreiche 330 Hz Spitzenhub. Probiere danach 3200 Hz und verfolge die Spiegelung der zweiten oberen Komponente.',
  ),
  table: t(
    'Add a second voice. Keep just eight entries. Reduce the first voice’s error below 0.05 using at most 48000 table reads.',
    'Добавьте второй голос. Сохраните восемь точек. Снизьте ошибку первого голоса до значения меньше 0,05, затратив не более 48000 чтений.',
    'Füge eine zweite Stimme hinzu. Behalte acht Einträge. Senke den Fehler der ersten Stimme mit höchstens 48000 Lesezugriffen unter 0,05.',
  ),
  grain: t(
    'Keep one voice and 40 ms grains. Soften their edges and let two grains overlap in the middle of the sound.',
    'Оставьте один голос и гранулы по 40 мс. Смягчите края и добейтесь перекрытия двух гранул в середине звука.',
    'Behalte eine Stimme und 40 ms lange Grains. Glätte ihre Ränder und lass in der Mitte des Klangs zwei Grains überlappen.',
  ),
  string: t(
    'Use one voice. Aim an octave below 440 Hz and preserve as much of each trip around the loop as the controls allow.',
    'Оставьте один голос. Задайте цель на октаву ниже 440 Гц и выберите наименьшие доступные потери на каждом обороте.',
    'Nutze eine Stimme. Ziele eine Oktave unter 440 Hz und wähle den geringsten verfügbaren Verlust pro Umlauf.',
  ),
};
const hz = t('Hz', 'Гц', 'Hz');
const ms = t('ms', 'мс', 'ms');
const windows = [
  t('Rectangular', 'Прямоугольное', 'Rechteckfenster'),
  t('Hann', 'Ханна', 'Hann-Fenster'),
];
const methods = [
  t('Truncate', 'Отбросить дробь', 'Abrunden'),
  t('Linear', 'Линейное', 'Linear'),
];
function num(value: number, lang: Lang) {
  return value
    .toLocaleString(lang, { maximumFractionDigits: 4, useGrouping: false })
    .replace('-', '−');
}

function check(p: PatchPlan): LocalText {
  if (p.kind === 'table') {
    if (p.voices !== 2)
      return t(
        'Two voices mean two notes. Add just one to A.',
        'Два голоса дают две ноты. Добавьте к A ровно одну.',
        'Zwei Stimmen ergeben zwei Töne. Ergänze A um genau eine Stimme.',
      );
    if (p.size !== 8)
      return t(
        'Keep the memory budget of A. Compare lookup methods on the same table.',
        'Сохраните объём памяти A. Сравните способы чтения на одной таблице.',
        'Bleib beim Speicherbedarf von A. Vergleiche die Verfahren mit derselben Tabelle.',
      );
    if (p.error >= 0.05)
      return t(
        'One lookup drops the fractional position. Blend two neighbours to reduce the error.',
        'Чтение одной точки теряет дробную часть позиции. Смешайте соседние значения.',
        'Ein Zugriff verwirft den Nachkommaanteil. Mische zwei Nachbarwerte.',
      );
    return t(
      'Matched. Two neighbours per sample × two voices × 12000 samples give 48000 reads. The table still holds eight entries.',
      'Получилось. Два соседа × два голоса × 12000 отсчётов дают 48000 чтений. В таблице по-прежнему восемь точек.',
      'Geschafft. Zwei Nachbarwerte × zwei Stimmen × 12000 Abtastwerte ergeben 48000 Zugriffe. Die Tabelle hat weiter acht Einträge.',
    );
  }
  if (p.voices !== 1)
    return t(
      'Return to one voice to isolate the change.',
      'Вернитесь к одному голосу, чтобы выделить изменение.',
      'Kehre für den Vergleich zu einer Stimme zurück.',
    );
  if (p.kind === 'fm') {
    if (p.modulator !== 110)
      return t(
        'Keep the spacing in A. The modulator sets it.',
        'Сохраните шаг из A. Его задаёт модулятор.',
        'Behalte den Abstand von A bei. Ihn bestimmt der Modulator.',
      );
    if (p.deviation !== 330)
      return t(
        'Divide the target deviation by 110 Hz to find the index.',
        'Для поиска индекса разделите нужную девиацию на 110 Гц.',
        'Teile den gewünschten Hub durch 110 Hz. So erhältst du den Index.',
      );
    return t(
      'Matched. 3 × 110 gives 330 Hz deviation. The first sidebands are 110 Hz from the carrier.',
      'Получилось. 3 × 110 даёт девиацию 330 Гц. Первые боковые составляющие отстоят от несущей на 110 Гц.',
      'Geschafft. 3 × 110 ergibt 330 Hz Hub. Die ersten Seitenfrequenzen liegen 110 Hz vom Träger entfernt.',
    );
  }
  if (p.kind === 'grain') {
    if (p.length !== 40)
      return t(
        'Keep the duration of A. Change the spacing between starts.',
        'Сохраните длительность из A. Меняйте расстояние между началами.',
        'Behalte die Dauer von A bei. Ändere den Einsatzabstand.',
      );
    if (!p.hann)
      return t(
        'Choose a window with both ends at zero.',
        'Выберите окно с нулём на обоих краях.',
        'Wähle ein Fenster mit null an beiden Rändern.',
      );
    if (p.overlap !== 2)
      return t(
        'Start the next grain halfway through the current one. Divide 1000 ms by that spacing.',
        'Запустите следующую гранулу в середине текущей. Разделите 1000 мс на полученный шаг.',
        'Starte das nächste Grain in der Mitte des ersten. Teile 1000 ms durch diesen Abstand.',
      );
    return t(
      'Matched. At 50 starts per second a new grain starts every 20 ms. We fit 49 complete grains in this second.',
      'Получилось. При 50 запусках в секунду шаг равен 20 мс. В эту секунду помещается 49 полных гранул.',
      'Geschafft. Bei 50 Starts pro Sekunde beginnt alle 20 ms ein Grain. In diese Sekunde passen 49 vollständige Grains.',
    );
  }
  if (p.target !== 220)
    return t(
      'Halve the target frequency to go down one octave.',
      'Для хода на октаву вниз разделите целевую частоту пополам.',
      'Halbiere die Zielfrequenz für eine Oktave abwärts.',
    );
  if (p.gain !== 0.999)
    return t(
      'A return factor closer to one preserves more of the average.',
      'Коэффициент ближе к единице сохраняет большую долю среднего.',
      'Ein Faktor näher an eins erhält mehr vom Mittelwert.',
    );
  return t(
    'Matched. The loop retains 99.9% of each average. The predicted pitch is close to 220 Hz, with extra damping at high frequencies.',
    'Получилось. В петлю возвращается 99,9 % каждого среднего. Расчётная частота близка к 220 Гц, верхние частоты дополнительно затухают.',
    'Geschafft. 99,9 % jedes Mittelwerts kehren zurück. Die Frequenz liegt nahe 220 Hz. Hohe Frequenzen klingen zusätzlich ab.',
  );
}

function facts(p: PatchPlan, lang: Lang) {
  const n = (v: number) => num(v, lang);
  const unit = hz[lang];
  switch (p.kind) {
    case 'fm':
      return [
        'C = 440 ' +
          unit +
          ' · M = ' +
          p.modulator +
          ' ' +
          unit +
          ' · I = ' +
          p.index,
        t('Peak deviation', 'Девиация', 'Spitzenhub')[lang] +
          ' = ' +
          p.deviation +
          ' ' +
          unit,
        ...(p.index === 0
          ? [t('Only the carrier', 'Только несущая', 'Nur der Träger')[lang]]
          : [
              'C ± M → ' + n(Math.abs(p.lower)) + ' / ' + p.upper + ' ' + unit,
              'C + 2M → ' +
                p.second +
                ' ' +
                unit +
                (p.second !== p.folded
                  ? ' → ' +
                    p.folded +
                    ' ' +
                    unit +
                    ' (' +
                    t('alias', 'отражение', 'Alias')[lang] +
                    ')'
                  : ''),
            ]),
        t('Sine calls', 'Вычисления синуса', 'Sinusberechnungen')[lang] +
          ' · ' +
          p.evaluations,
      ];
    case 'table':
      return [
        methods[Number(p.linear)][lang] + ' · L = ' + p.size,
        t('Entries per sample', 'Ячеек на отсчёт', 'Einträge pro Abtastwert')[
          lang
        ] +
          ' · ' +
          n(p.step),
        t(
          'RMS error',
          'Среднеквадратическая ошибка',
          'Effektivwert des Fehlers',
        )[lang] +
          ' · ' +
          n(p.error),
        t('Table reads', 'Чтений таблицы', 'Tabellenzugriffe')[lang] +
          ' · ' +
          p.reads,
      ];
    case 'grain':
      return [
        windows[Number(p.hann)][lang] + ' · ' + p.length + ' ' + ms[lang],
        t('Starts every', 'Шаг начал', 'Einsatzabstand')[lang] +
          ' ' +
          1000 / p.density +
          ' ' +
          ms[lang],
        t('Whole grains', 'Полных гранул', 'Ganze Grains')[lang] +
          ' · ' +
          p.count +
          ' · ' +
          t('Max. overlap', 'Перекрытие до', 'Max. Überlappung')[lang] +
          ' ' +
          p.overlap,
        t('Grain samples', 'Отсчётов гранул', 'Grain-Abtastwerte')[lang] +
          ' · ' +
          p.contributions,
      ];
    case 'string':
      return [
        'N = ' + p.delays[0] + ' · g = ' + n(p.gain),
        t('Estimated frequency', 'Оценка частоты', 'Geschätzte Frequenz')[
          lang
        ] +
          ' · ' +
          n(p.actual[0]) +
          ' ' +
          unit,
        t('Loop updates', 'Обновлений петли', 'Schleifenberechnungen')[lang] +
          ' · ' +
          p.updates,
      ];
  }
}

const interpretation = {
  fm: t(
    'The display tracks selected sideband positions. Their weights can reinforce or cancel. With a 3200 Hz modulator, look for a fold across 6000 Hz. Higher orders can also fold.',
    'Указаны позиции нескольких боковых составляющих. Их вклады могут усиливать или гасить друг друга. При модуляторе 3200 Гц найдите отражение относительно 6000 Гц. Более высокие порядки тоже могут отражаться.',
    'Angezeigt sind ausgewählte Seitenfrequenzen. Beiträge können sich verstärken oder auslöschen. Suche bei 3200 Hz Modulation die Spiegelung an 6000 Hz. Auch höhere Ordnungen können sich spiegeln.',
  ),
  table: t(
    'The error is the square root of the mean squared difference from a unit sine before fades. Smaller means a closer match. Watch the steps in the short view.',
    'Ошибка — корень из среднего квадрата разности с единичной синусоидой до плавного начала и конца. Чем меньше, тем точнее. На увеличенном участке найдите ступеньки.',
    'Der Fehler ist die Wurzel des mittleren quadratischen Abstands zum Einheitssinus vor den Blenden. Kleiner bedeutet genauer. Suche im Ausschnitt die Stufen.',
  ),
  grain: t(
    'Every grain restarts a cosine at its maximum. At 200 ms another grain starts. Look for an abrupt jump. The last incomplete grains are omitted.',
    'Каждая гранула начинает косинус с максимума. На 200 мс очередной запуск. Найдите резкий скачок. Неполные гранулы в конце пропускаются.',
    'Jedes Grain startet einen Kosinus am Maximum. Bei 200 ms beginnt das nächste. Suche einen abrupten Sprung. Unvollständige Grains am Ende entfallen.',
  ),
  string: t(
    'A longer delay lowers the pitch. Compare the waveform tails. The gain multiplies each average of two neighbours and changes the decay.',
    'Удлинение задержки понижает звук. Сравните окончания волн. Коэффициент умножает каждое среднее двух соседей и меняет затухание.',
    'Eine längere Verzögerung senkt die Tonhöhe. Vergleiche die Enden der Wellen. Der Faktor multipliziert jeden Mittelwert zweier Nachbarn und ändert das Abklingen.',
  ),
};

function Plot({
  patch,
  lang,
  name,
}: {
  patch: SynthPatch;
  lang: Lang;
  name: string;
}) {
  const { pcm } = useMemo(() => renderPatch(patch), [patch]);
  const plan = patchPlan(patch);
  const overview = Array.from({ length: 240 }, (_, x) => {
    let peak = 0;
    for (let j = x * 50; j < (x + 1) * 50; j++)
      peak = Math.max(peak, Math.abs(pcm[j]));
    return 'M' + x + ' ' + (36 - 100 * peak) + 'v' + 200 * peak;
  });
  const detail = Array.from(
    pcm.subarray(2376, 2496),
    (y, i) => 2 * i + ',' + (36 - 100 * y),
  );
  return (
    <figure className={'workshop-score ' + styles.trace}>
      <figcaption>
        {name} · {plan.tones.join(' / ')} {hz[lang]}
      </figcaption>
      <svg viewBox="0 0 240 72" aria-hidden="true">
        <path d="M0 36H240" strokeOpacity="0.35" />
        <path d={overview.join('')} />
      </svg>
      <svg viewBox="0 0 240 72" aria-hidden="true">
        <path d="M0 36H240 M48 0V72" strokeOpacity="0.35" />
        <polyline points={detail.join(' ')} />
      </svg>
      {facts(plan, lang).map((line) => (
        <span key={line}>{line}</span>
      ))}
    </figure>
  );
}

function Setting({
  name,
  values,
  value,
  labels,
  change,
  lang,
}: {
  name: LocalText;
  values: number[];
  value: number;
  labels?: LocalText[];
  change: (n: number) => void;
  lang: Lang;
}) {
  return (
    <label>
      {name[lang]}
      <select
        value={value}
        onChange={(event) => change(Number(event.target.value))}
      >
        {values.map((v, i) => (
          <option key={v} value={v}>
            {labels ? labels[i][lang] : num(v, lang)}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SynthesisLab(props: WorkshopProps) {
  const { lang } = props;
  const heading = useId();
  const [b, setB] = useState<SynthPatch>(reference.fm);
  const [checked, setChecked] = useState(false);
  const a = reference[b.kind];
  const edit = (next: SynthPatch) => {
    setB(next);
    setChecked(false);
  };
  const aName = t('Reference A', 'Образец A', 'Referenz A');
  const bName = t('Patch B', 'Патч B', 'Klang B');
  return (
    <section className="pitch-workshop" aria-labelledby={heading}>
      <h2 id={heading}>
        {
          t(
            'Build and compare patches',
            'Соберите и сравните патчи',
            'Klänge bauen und vergleichen',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'A stays fixed for each method. Change one setting in B at a time. Compare the numbers or listen briefly at a low volume. You can solve each task silently.',
            'Образец A постоянен для каждого метода. Меняйте в B по одному параметру. Сравните числа или ненадолго включите тихий звук. Каждую задачу можно решить без звука.',
            'A bleibt für jedes Verfahren gleich. Ändere in B jeweils eine Einstellung. Vergleiche die Zahlen oder höre kurz bei geringer Lautstärke. Alle Aufgaben sind ohne Ton lösbar.',
          )[lang]
        }
      </p>
      <Setting
        name={t('Synthesis method', 'Способ синтеза', 'Syntheseverfahren')}
        values={[0, 1, 2, 3]}
        value={kinds.indexOf(b.kind)}
        labels={names}
        lang={lang}
        change={(i) => edit(reference[kinds[i]])}
      />
      <fieldset>
        <legend>{bName[lang]}</legend>
        <p>{goals[b.kind][lang]}</p>
        <div className="workshop-controls">
          <Setting
            lang={lang}
            name={t('Voices · max 4', 'Голосов · до 4', 'Stimmen · max. 4')}
            values={voices}
            value={b.voices}
            change={(v) => edit({ ...b, voices: v })}
          />
          {b.kind === 'fm' && (
            <>
              <Setting
                lang={lang}
                name={t('Modulator (Hz)', 'Модулятор (Гц)', 'Modulator (Hz)')}
                values={modulators}
                value={b.modulator}
                change={(v) => edit({ ...b, modulator: v })}
              />
              <Setting
                lang={lang}
                name={t('FM index', 'Индекс FM', 'FM-Index')}
                values={indices}
                value={b.index}
                change={(v) => edit({ ...b, index: v })}
              />
            </>
          )}
          {b.kind === 'table' && (
            <>
              <Setting
                lang={lang}
                name={t('Table length', 'Длина таблицы', 'Tabellenlänge')}
                values={sizes}
                value={b.size}
                change={(v) => edit({ ...b, size: v })}
              />
              <Setting
                lang={lang}
                name={t('Lookup', 'Чтение', 'Zugriff')}
                values={[0, 1]}
                labels={methods}
                value={Number(b.linear)}
                change={(v) => edit({ ...b, linear: v === 1 })}
              />
            </>
          )}
          {b.kind === 'grain' && (
            <>
              <Setting
                lang={lang}
                name={t('Grain (ms)', 'Гранула (мс)', 'Grain (ms)')}
                values={lengths}
                value={b.length}
                change={(v) => edit({ ...b, length: v })}
              />
              <Setting
                lang={lang}
                name={t(
                  'Starts per second',
                  'Запусков в секунду',
                  'Starts pro Sekunde',
                )}
                values={densities}
                value={b.density}
                change={(v) => edit({ ...b, density: v })}
              />
              <Setting
                lang={lang}
                name={t('Window', 'Окно', 'Fenster')}
                values={[0, 1]}
                labels={windows}
                value={Number(b.hann)}
                change={(v) => edit({ ...b, hann: v === 1 })}
              />
            </>
          )}
          {b.kind === 'string' && (
            <>
              <Setting
                lang={lang}
                name={t('Target (Hz)', 'Цель (Гц)', 'Ziel (Hz)')}
                values={targets}
                value={b.target}
                change={(v) => edit({ ...b, target: v })}
              />
              <Setting
                lang={lang}
                name={t('Feedback gain', 'Обратная связь', 'Rückkopplung')}
                values={returns}
                value={b.gain}
                change={(v) => edit({ ...b, gain: v })}
              />
            </>
          )}
        </div>
        <div className="workshop-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => setChecked(true)}
          >
            {t('Check B', 'Проверить B', 'B prüfen')[lang]}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => edit(a)}
          >
            {t('Reset B', 'Сбросить B', 'B zurücksetzen')[lang]}
          </button>
        </div>
        <output>{checked ? check(patchPlan(b))[lang] : null}</output>
      </fieldset>
      <WorkshopPlayback
        {...props}
        key={JSON.stringify(b)}
        steps={[
          { label: aName, synth: () => renderPatch(a) },
          { label: bName, synth: () => renderPatch(b) },
        ]}
      />
      <p>
        {
          t(
            'The top graph shows absolute peaks over one second. Below is the waveform from 198 to 208 ms with a mark at 200 ms. Both patches use the same scale.',
            'Вверху показаны пики модуля сигнала за секунду, внизу — участок волны с 198 по 208 мс с отметкой на 200 мс. Масштаб для двух патчей общий.',
            'Oben siehst du die Beträge der Spitzenwerte einer Sekunde. Darunter folgt der Ausschnitt von 198 bis 208 ms mit einer Marke bei 200 ms. Beide Klänge nutzen denselben Maßstab.',
          )[lang]
        }
      </p>
      <div className={styles.pair}>
        <Plot lang={lang} name={aName[lang]} patch={a} />
        <Plot lang={lang} name={bName[lang]} patch={b} />
      </div>
      <p>{interpretation[b.kind][lang]}</p>
      <p>
        {
          t(
            'The labels list target frequencies. Details refer to the first voice. The last line counts work for all voices, excluding setup and mixing. Compare counts within one method. They do not measure processor time.',
            'В заголовках указаны целевые частоты, в деталях — первый голос. Последняя строка считает работу всех голосов без подготовки и сведения. Сравнивайте числа в рамках одного метода. Время процессора они не измеряют.',
            'Die Überschriften zeigen Zielfrequenzen. Die Details gelten für die erste Stimme. Die letzte Zeile zählt den Aufwand aller Stimmen ohne Vorbereitung und Mischung. Vergleiche innerhalb eines Verfahrens. Die Zahlen messen keine Rechenzeit.',
          )[lang]
        }
      </p>
    </section>
  );
}
