'use client';
import { useState } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  bases,
  harmonicExamples,
  maskFrequencies,
  maskSteps,
  probeHz,
} from '@/lib/hearing';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './hearing-lab.module.css';

type Lang = WorkshopProps['lang'];
const hz = t('Hz', 'Гц', 'Hz');
const phon = t('phon', 'фон', 'Phon');
const spl = t('dB SPL', 'дБ SPL', 'dB SPL');
const check = t(
  'Check the reasoning',
  'Проверить рассуждение',
  'Überlegung prüfen',
);
const modes = [
  t('1 · Masking', '1 · Маскировка', '1 · Verdeckung'),
  t('2 · Virtual pitch', '2 · Виртуальная высота', '2 · Virtuelle Tonhöhe'),
  t('3 · Loudness', '3 · Громкость', '3 · Lautstärke'),
  t('4 · Absolute pitch', '4 · Абсолютный слух', '4 · Absolutes Gehör'),
];

function Choice({
  lang,
  title,
  options,
  value,
  change,
}: {
  lang: Lang;
  title: LocalText;
  options: LocalText[];
  value: number;
  change: (i: number) => void;
}) {
  return (
    <label>
      {title[lang]}
      <select
        value={value}
        onChange={(event) => change(Number(event.target.value))}
      >
        {options.map((option, i) => (
          <option key={option.en} value={i}>
            {option[lang]}
          </option>
        ))}
      </select>
    </label>
  );
}

const observations = [
  t('Diagram only', 'Только схема', 'Nur Schaubild'),
  t('I can pick it out', 'Сигнал различим', 'Testton erkennbar'),
  t('Harder to follow', 'Различить труднее', 'Schwerer zu erkennen'),
  t('Uncertain', 'Не уверен(а)', 'Unklar'),
];
const interpretations = [
  t(
    'Check the horizontal gap between the probe and the background. Smaller gaps tend to make masking more likely.',
    'Сравните расстояние по горизонтали от сигнала до фона. При малом расстоянии маскировка обычно вероятнее.',
    'Vergleiche den waagerechten Abstand zwischen Testton und Hintergrund. Kleinere Abstände begünstigen meist die Verdeckung.',
  ),
  t(
    'A probe can remain audible even with masking. Listen for its later onset or trace its place in the diagram.',
    'Даже при маскировке сигнал может оставаться слышимым. Обратите внимание на его позднее вступление или найдите его на схеме.',
    'Ein Testton kann trotz Verdeckung hörbar bleiben. Achte auf den späteren Einsatz oder suche ihn im Schaubild.',
  ),
  t(
    'That fits possible masking. A single impression cannot tell us how much the detection threshold moved.',
    'Это согласуется с возможной маскировкой. Одно впечатление не показывает величину сдвига порога обнаружения.',
    'Das passt zu einer möglichen Verdeckung. Ein einzelner Eindruck zeigt nicht, wie stark sich die Hörschwelle verschoben hat.',
  ),
  t(
    'The comparison can be unclear. Keep the volume low and follow the timing in the caption. No hearing score is assigned.',
    'Разница может быть неясной. Оставьте громкость низкой и сверьтесь с временем вступления в подписи. Слух здесь не оценивается.',
    'Der Vergleich kann unklar bleiben. Lass die Lautstärke niedrig und prüfe die Einsatzzeit in der Beschriftung. Dein Gehör wird nicht bewertet.',
  ),
];

function Masking(props: WorkshopProps) {
  const { lang } = props;
  const [distance, move] = useState(0);
  const [observation, report] = useState(0);
  const mode = distance === 0 ? 'near' : 'far';
  const tones = maskFrequencies[mode];
  const x = (frequency: number) => 26 + (frequency - 900) * 0.3;
  return (
    <fieldset>
      <legend>
        {
          t(
            'Can you follow the quiet tone?',
            'Удаётся ли выделить тихий тон?',
            'Ist der leise Ton erkennbar?',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Locate the 1000 Hz probe. Compare the background alone with the mixture, then move the same background up by 700 Hz. Only the background changes.',
            'Найдите пробный тон 1000 Гц. Сравните фон отдельно и в смеси, затем сдвиньте все частоты фона на 700 Гц вверх. Меняется только фон.',
            'Suche den Testton von 1000 Hz. Vergleiche den Hintergrund allein mit der Mischung. Verschiebe dann alle Hintergrundfrequenzen um 700 Hz nach oben. Nur der Hintergrund ändert sich.',
          )[lang]
        }
      </p>
      <Choice
        lang={lang}
        title={t('Background', 'Фон', 'Hintergrund')}
        options={[
          t('Near the probe', 'Рядом с сигналом', 'Nahe am Testton'),
          t('Far from the probe', 'Вдали от сигнала', 'Weit vom Testton'),
        ]}
        value={distance}
        change={(i) => {
          move(i);
          report(0);
        }}
      />
      <figure className="workshop-score">
        <svg viewBox="0 0 320 93" aria-hidden="true">
          <line x1="13" y1="65" x2="307" y2="65" stroke="currentColor" />
          {tones.map((f) => (
            <line
              key={f}
              x1={x(f)}
              x2={x(f)}
              y1="39"
              y2="65"
              stroke="currentColor"
              strokeWidth="2"
            />
          ))}
          <circle cx={x(probeHz)} cy="22" r="6" fill="var(--c-link)" />
          <line
            x1={x(probeHz)}
            y1="28"
            x2={x(probeHz)}
            y2="65"
            stroke="var(--c-link)"
            strokeDasharray="3 2"
            strokeWidth="2"
          />
          {[1000, 1700].map((f) => (
            <text key={f} x={x(f)} y="86" textAnchor="middle">
              {f} {hz[lang]}
            </text>
          ))}
        </svg>
        <figcaption>
          {
            t(
              'Dot = probe, 300–900 ms. Lines = background, 0–1200 ms. Height separates the rows only.',
              'Точка — сигнал, 300–900 мс. Линии — фон, 0–1200 мс. Высота условно разделяет ряды.',
              'Punkt = Testton, 300–900 ms. Linien = Hintergrund, 0–1200 ms. Die Höhe trennt nur die Reihen.',
            )[lang]
          }
        </figcaption>
      </figure>
      <output>
        {tones.join(' · ')} {hz[lang]}.{' '}
        {distance === 0
          ? t(
              'The background surrounds the probe. More of it can pass the same filter.',
              'Фон окружает сигнал. Через тот же фильтр может пройти больше фона.',
              'Der Hintergrund umgibt den Testton. Mehr davon kann dasselbe Filter passieren.',
            )[lang]
          : t(
              'The probe stays at 1000 Hz. The background is farther from its filter centre.',
              'Сигнал остаётся на 1000 Гц. Фон дальше от центра его фильтра.',
              'Der Testton bleibt bei 1000 Hz. Der Hintergrund liegt weiter von der Filtermitte entfernt.',
            )[lang]}
      </output>
      <WorkshopPlayback {...props} key={mode} steps={maskSteps(mode)} />
      <Choice
        lang={lang}
        title={t(
          'My observation, ungraded',
          'Моё наблюдение без оценки',
          'Meine Beobachtung ohne Wertung',
        )}
        options={observations}
        value={observation}
        change={report}
      />
      <output>{interpretations[observation][lang]}</output>
    </fieldset>
  );
}

function Pitch(props: WorkshopProps) {
  const { lang } = props;
  const [base, setBase] = useState(220);
  const [index, show] = useState(1);
  const examples = harmonicExamples(base);
  const { step, ranks, periodMs, rate } = examples[index];
  return (
    <fieldset>
      <legend>
        {
          t(
            'Find the shortest cycle',
            'Найдите кратчайший цикл',
            'Suche den kürzesten Zyklus',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Compare the four lines in each set. Which set has the same repetition rate as the first, despite a different lowest line?',
            'Сравните четыре линии в каждом наборе. Где частота повторения такая же, как в первом наборе, хотя нижняя линия другая?',
            'Vergleiche die vier Linien jedes Satzes. Welcher Satz hat trotz anderer tiefster Linie die gleiche Wiederholrate wie der erste?',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Reference', 'Ориентир', 'Bezug')[lang]}{' '}
          <select
            value={base}
            onChange={(event) => setBase(Number(event.target.value))}
          >
            {bases.map((b) => (
              <option key={b} value={b}>
                {b} {hz[lang]}
              </option>
            ))}
          </select>
        </label>
        <Choice
          lang={lang}
          title={t('Spectrum', 'Спектр', 'Spektrum')}
          options={examples.map((e) => e.step.label)}
          value={index}
          change={show}
        />
      </div>
      <figure className="workshop-score">
        <svg viewBox="0 0 320 91" aria-hidden="true">
          <line x1="8" x2="312" y1="63" y2="63" stroke="currentColor" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={'translate(' + (20 + i * 40) + ',0)'}>
              {ranks.includes(i + 1) && (
                <rect
                  x="-4"
                  width="8"
                  y="12"
                  height="51"
                  fill="var(--c-link)"
                />
              )}
              <text x="0" y="84" textAnchor="middle">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        <figcaption>
          {t('Harmonic numbers', 'Номера гармоник', 'Ordnungszahlen')[lang]}{' '}
          {ranks.join(', ')}
          <br />
          {step.sineHertz.join(' · ')} {hz[lang]}
        </figcaption>
      </figure>
      <output>
        {t('Repetition rate', 'Частота повторения', 'Wiederholrate')[lang]} ={' '}
        {rate} {hz[lang]} · T ≈{' '}
        {periodMs.toLocaleString(lang, { maximumFractionDigits: 3 })}{' '}
        {t('ms', 'мс', 'ms')[lang]}.{' '}
        {index === 1
          ? t(
              'The first line is absent. Its frequency is still the largest common divisor.',
              'Первой линии нет. Её частота остаётся наибольшим общим делителем.',
              'Die erste Linie fehlt. Ihre Frequenz bleibt der größte gemeinsame Teiler.',
            )[lang]
          : t(
              'The lowest line now gives the repetition rate.',
              'Частота нижней линии совпадает с частотой повторения.',
              'Die tiefste Linie ergibt hier die Wiederholrate.',
            )[lang]}
      </output>
      <WorkshopPlayback {...props} key={base + index} steps={[step]} />
      <details>
        <summary>{check[lang]}</summary>
        <p>
          {
            t(
              'The first two sets share the same repetition rate. Changing the first harmonic to the fifth can change timbre. The even set doubles the rate. Your pitch impression can differ.',
              'Частота повторения первых двух наборов одинакова. Замена первой гармоники на пятую может изменить тембр. При чётных номерах частота повторения удваивается. Ощущение высоты может отличаться.',
              'Die ersten beiden Sätze haben dieselbe Wiederholrate. Der Austausch der ersten gegen die fünfte Harmonische kann die Klangfarbe ändern. Bei geraden Ordnungen verdoppelt sich die Rate. Dein Tonhöheneindruck kann abweichen.',
            )[lang]
          }
        </p>
      </details>
    </fieldset>
  );
}

function Loudness({ lang }: { lang: Lang }) {
  const [index, show] = useState(0);
  const levels = [40, 60];
  const level = levels[index];
  return (
    <fieldset>
      <legend>
        {
          t('Read two contours', 'Прочтите две кривые', 'Lies zwei Kurven')[
            lang
          ]
        }
      </legend>
      <p>
        {
          t(
            'Start on the right at 1000 Hz. Follow the solid line toward the bass. On which contour does the required sound pressure level rise more?',
            'Начните справа на 1000 Гц. Следуйте по сплошной линии в сторону баса. На какой кривой требуемый уровень звукового давления растёт сильнее?',
            'Beginne rechts bei 1000 Hz. Folge der durchgezogenen Linie zum Bass. Auf welcher Kurve steigt der erforderliche Schalldruckpegel stärker?',
          )[lang]
        }
      </p>
      <Choice
        lang={lang}
        title={t('Solid line', 'Сплошная линия', 'Durchgezogene Linie')}
        options={levels.map((n) => t(n + ' phon', n + ' фон', n + ' Phon'))}
        value={index}
        change={show}
      />
      <figure className="workshop-score">
        <svg viewBox="0 0 320 178" aria-hidden="true">
          <path d="M22 9 V145 H275" stroke="currentColor" fill="none" />
          <text x="34" y="15">
            {spl[lang]} ↑
          </text>
          {levels.map((n, i) => {
            const y = i === 0 ? 125 : 62;
            return (
              <g key={n}>
                <path
                  d={
                    i === 0
                      ? 'M36 58 Q103 122 236 125'
                      : 'M36 29 Q105 61 236 62'
                  }
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={index === i ? 4 : 2}
                  strokeDasharray={index === i ? 'none' : '6 4'}
                />
                <circle cx="236" cy={y} r="4" fill="currentColor" />
                <text x="248" y={y + 4}>
                  {n}
                </text>
              </g>
            );
          })}
          <text x="22" y="168">
            {t('Bass', 'Бас', 'Bass')[lang]}
          </text>
          <text x="236" y="168" textAnchor="middle">
            1000 {hz[lang]}
          </text>
        </svg>
        <figcaption>
          {
            t(
              'Schematic bass section only. The numbers at 1000 Hz are reference values. No scale elsewhere and no playback.',
              'Условная схема низкочастотного участка. Числа относятся к опорным точкам на 1000 Гц. Других делений шкалы и воспроизведения здесь нет.',
              'Schematischer Ausschnitt im Bass. Zahlen gelten nur für die Bezugspunkte bei 1000 Hz. Keine weitere Skalierung und keine Wiedergabe.',
            )[lang]
          }
        </figcaption>
      </figure>
      <output>
        {level} {phon[lang]} → 1000 {hz[lang]} · {level} {spl[lang]}.{' '}
        {index === 0
          ? t(
              'The quieter contour rises more sharply toward the bass.',
              'Более тихая кривая круче поднимается в сторону баса.',
              'Die leisere Kurve steigt zum Bass hin stärker an.',
            )[lang]
          : t(
              'The louder contour starts higher but rises less toward the bass.',
              'Более громкая кривая начинается выше, но к басу поднимается меньше.',
              'Die lautere Kurve beginnt höher, steigt zum Bass hin aber weniger an.',
            )[lang]}
      </output>
      <p>
        {
          t(
            'This compares pure tones in a free field. It cannot set your volume or predict the loudness of a song.',
            'Сравниваются чистые тоны в свободном звуковом поле. По схеме нельзя настроить регулятор или предсказать громкость песни.',
            'Der Vergleich gilt für Sinustöne im freien Schallfeld. Er liefert weder eine Reglerstellung noch die Lautheit eines Lieds.',
          )[lang]
        }
      </p>
    </fieldset>
  );
}

function Study({ lang }: { lang: Lang }) {
  const [measure, inspect] = useState(0);
  return (
    <fieldset>
      <legend>
        {
          t(
            'Did the learning transfer?',
            'Перенёсся ли навык?',
            'Gab es einen Transfer?',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Wong et al. (2025), Table 1 and Fig. 3. Of 48 starters, 35 missed the final test and one was excluded for using reference tones. The remaining 12 musicians trained for an average of 21.4 hours. Compare two measures before and after training.',
            'Вонг и коллеги (2025), таблица 1 и рисунок 3. Из 48 начавших 35 не прошли итоговую проверку, одного исключили за использование опорных тонов. Оставшиеся 12 музыкантов тренировались в среднем 21,4 часа. Сравните два показателя до и после занятий.',
            'Wong und Mitarbeitende (2025), Tabelle 1 und Abb. 3. Von 48 Personen fehlten 35 beim Abschlusstest, eine wurde wegen Bezugstönen ausgeschlossen. Die übrigen 12 musizierenden Personen übten im Mittel 21,4 Stunden. Vergleiche zwei Messwerte vor und nach dem Training.',
          )[lang]
        }
      </p>
      <Choice
        lang={lang}
        title={t('Measure', 'Показатель', 'Messwert')}
        options={[
          t('Exact hits', 'Точные ответы', 'Trefferquote'),
          t('Mean error', 'Средняя ошибка', 'Mittlere Fehlergröße'),
        ]}
        value={measure}
        change={inspect}
      />
      <output>
        <strong>
          {t('Trained timbre', 'Знакомый тембр', 'Geübte Klangfarbe')[lang]}
        </strong>
        <br />
        {measure === 0
          ? t('13.9% → 31.7%', '13,9 % → 31,7 %', '13,9 % → 31,7 %')[lang]
          : t(
              '2.62 → 1.50 semitones',
              '2,62 → 1,50 полутона',
              '2,62 → 1,50 Halbtöne',
            )[lang]}
        <br />
        <strong>
          {t('New timbre', 'Новый тембр', 'Neue Klangfarbe')[lang]}
        </strong>
        <br />
        {measure === 0
          ? t(
              'No statistically clear increase in exact hits.',
              'Статистически убедительного роста доли точных ответов не выявили.',
              'Kein statistisch gesicherter Anstieg der Trefferquote.',
            )[lang]
          : t(
              'Errors also got smaller here, though less so.',
              'Здесь ошибка тоже уменьшилась, но в меньшей степени.',
              'Auch hier wurden die Fehler kleiner, jedoch weniger stark.',
            )[lang]}
      </output>
      <p>
        {
          t(
            'Someone misses a note by two semitones, then by one. Which measure improves? Can these results promise exact answers for every beginner?',
            'Сначала человек ошибся на два полутона, потом на один. Какой показатель улучшился? Можно ли по этим данным обещать точные ответы каждому новичку?',
            'Eine Person liegt erst zwei Halbtöne daneben, dann einen. Welcher Messwert wird besser? Kann man allen Anfängern genaue Treffer versprechen?',
          )[lang]
        }
      </p>
      <details>
        <summary>{check[lang]}</summary>
        <p>
          {
            t(
              'The error shrank. Neither answer was exact. Evidence for transfer depends on the measure. A small selected group of experienced musicians cannot stand for every beginner.',
              'Уменьшилась величина ошибки. Оба ответа неточны. Вывод о переносе зависит от показателя. Маленькая отобранная группа опытных музыкантов не представляет всех новичков.',
              'Die Fehlergröße sank. Beide Antworten waren ungenau. Der Befund zum Transfer hängt vom Messwert ab. Eine kleine ausgewählte Gruppe mit musikalischer Erfahrung steht nicht für alle Anfänger.',
            )[lang]
          }
        </p>
      </details>
    </fieldset>
  );
}

export function HearingLab(props: WorkshopProps) {
  const { lang } = props;
  const [mode, choose] = useState(0);
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>
        {
          t(
            'From the signal to the listener',
            'От сигнала к слушателю',
            'Vom Signal zum Höreindruck',
          )[lang]
        }
      </h2>
      <Choice
        lang={lang}
        title={t('Investigation', 'Исследование', 'Untersuchung')}
        options={modes}
        value={mode}
        change={choose}
      />
      {mode < 2 && (
        <p>
          {
            t(
              'Use the diagrams or listen briefly at a low comfortable volume. Do not turn it up to chase an effect. Stop with Escape.',
              'Работайте по схемам или слушайте недолго на тихой комфортной громкости. Не прибавляйте громкость ради эффекта. Для остановки нажмите Escape.',
              'Nutze die Schaubilder oder höre kurz bei angenehm niedriger Lautstärke. Drehe für einen Effekt nicht lauter. Escape stoppt die Wiedergabe.',
            )[lang]
          }
        </p>
      )}
      {mode === 0 && <Masking {...props} />}
      {mode === 1 && <Pitch {...props} />}
      {mode === 2 && <Loudness lang={lang} />}
      {mode === 3 && <Study lang={lang} />}
    </section>
  );
}
