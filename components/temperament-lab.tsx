'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import {
  commonToneQuestion,
  discrepancies,
  fifthWalk,
  inCents,
  keyboard,
  keyNames,
  lattice,
  relatives,
  systemNotes,
  systems,
  toneComparison,
} from '@/lib/temperaments';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './temperament-lab.module.css';

function number(n: number, lang: Lang) {
  const s = String(Number(n.toFixed(2)));
  return lang === 'en' ? s : s.replace('.', ',');
}
const hz = t('Hz', 'Гц', 'Hz');
const cent = t('cents', 'центы', 'Cent');
const fifth = t('Fifth position', 'Позиция квинты', 'Quintposition');
const third = t(
  'Major third position',
  'Позиция большой терции',
  'Position der großen Terz',
);
const rows = [1, 0, -1];
const columns = [0, 1, 2, 3, 4];

function Lattice({ base, ...props }: WorkshopProps & { base: number }) {
  const { lang } = props;
  const [[x, y], select] = useState([4, 0]);
  const node = lattice(x, y);
  const frequency = base * node.ratio;
  return (
    <fieldset>
      <legend>
        {
          t(
            '1. Reach one note two ways',
            '1. Два пути к одной ноте',
            '1. Zwei Wege zu einem Ton',
          )[lang]
        }
      </legend>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'Start at C, 1/1, on the left of the middle row. Each step right multiplies by 3/2. Up multiplies by 5/4, down by 4/5. Each result is put back in the starting octave. Compare the E above C with the E four steps to the right.',
            'Начните от [[до]] с отношением 1/1 слева в среднем ряду. Шаг вправо умножает частоту на 3/2, вверх — на 5/4, вниз — на 4/5. Результат возвращается в исходную октаву. Сопоставьте [[ми]] над [[до]] и [[ми]] через четыре шага вправо.',
            'Beginne links in der mittleren Reihe bei C mit 1/1. Ein Schritt nach rechts multipliziert mit 3/2, nach oben mit 5/4 und nach unten mit 4/5. Das Ergebnis wird in die Ausgangsoktave versetzt. Vergleiche E über C mit E vier Schritte nach rechts.',
          )}
        />
      </p>
      <div className={styles.lattice}>
        {rows.map((row) =>
          columns.map((col) => {
            const cell = lattice(col, row);
            return (
              <button
                type="button"
                key={row + '-' + col}
                aria-pressed={col === x && row === y}
                onClick={() => select([col, row])}
              >
                <span>
                  <NoteText text={cell.note} lang={lang} />
                </span>
                <span>{cell.fraction}</span>
              </button>
            );
          }),
        )}
      </div>
      <output aria-atomic="true">
        <NoteText text={node.note} lang={lang} /> · {base} × {node.fraction} ={' '}
        {number(frequency, lang)} {hz[lang]} · {cent[lang]}{' '}
        {number(inCents(node.ratio), lang)}.{' '}
        {t('Steps right', 'Шагов вправо', 'Schritte nach rechts')[lang]} {x} ·{' '}
        {t('Vertical steps', 'Шагов по вертикали', 'Senkrechte Schritte')[lang]}{' '}
        {y}.
      </output>
      <p>
        <NoteText
          lang={lang}
          text={t(
            `The two E pitches are ${(base * 5) / 4} and ${(base * 81) / 64} Hz. Their ratio stays 81/80 as you change the starting pitch.`,
            `Две высоты [[ми]] — ${(base * 5) / 4} и ${(base * 81) / 64} Гц. При смене исходной частоты их отношение остаётся 81/80.`,
            `Die beiden E liegen bei ${(base * 5) / 4} und ${(base * 81) / 64} Hz. Ihr Verhältnis bleibt bei einem anderen Ausgangston 81/80.`,
          )}
        />
      </p>
      <WorkshopPlayback
        {...props}
        key={base + '-' + x + '-' + y}
        steps={[
          {
            label: t(
              'Root and selected pitch',
              'Опора и выбранный звук',
              'Bezugston und gewählter Ton',
            ),
            sineHertz: [base, frequency],
            level: 0.4,
          },
          {
            label: t('The two E pitches', 'Две высоты [[ми]]', 'Die beiden E'),
            sineHertz: [(base * 5) / 4, (base * 81) / 64],
            level: 0.4,
          },
        ]}
      />
      <details>
        <summary>
          {
            t(
              'Calculate four small gaps',
              'Вычислить четыре малых интервала',
              'Vier kleine Abstände berechnen',
            )[lang]
          }
        </summary>
        {discrepancies.map((item) => (
          <p key={item.name.en}>
            <strong>{item.name[lang]}</strong> · {item.formula} · {cent[lang]}{' '}
            {number(inCents(item.ratio), lang)}
          </p>
        ))}
        <p>
          {
            t(
              'For a ratio r, cents = 1200 × log₂(r). Divide ratios to find the difference between intervals.',
              'Для отношения r величина в центах равна 1200 × log₂(r). Для нахождения разности интервалов разделите одно отношение на другое.',
              'Für ein Verhältnis r gilt Centwert = 1200 × log₂(r). Teile Verhältnisse, um die Differenz der Intervalle zu erhalten.',
            )[lang]
          }
        </p>
      </details>
    </fieldset>
  );
}

function Chain({ lang, system }: { lang: Lang; system: number }) {
  const [count, setCount] = useState(12);
  const walk = fifthWalk(system, count);
  const links = keyboard(system);
  return (
    <fieldset>
      <legend>
        {
          t('2. Close the chain', '2. Замкните цепь', '2. Schließe die Kette')[
            lang
          ]
        }
      </legend>
      <p>
        <NoteText text={systemNotes[system]} lang={lang} />
      </p>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'Start at E♭ and take eleven steps to G♯. Read each number as the size in cents of the link to the next key. The twelfth link returns to the first key seven octaves higher.',
            'Начните от [[ми-бемоль]] и сделайте одиннадцать шагов к [[соль-диез]]. Рядом с каждой клавишей указана величина шага к следующей в центах. Двенадцатое звено возвращает к первой клавише семью октавами выше.',
            'Beginne bei Es und gehe elf Schritte bis Gis. Die Zahl neben jeder Taste gibt den Abstand zur nächsten Taste in Cent an. Das zwölfte Glied erreicht die erste Taste sieben Oktaven höher.',
          )}
        />
      </p>
      <div className={styles.series}>
        {links.map((link, i) => (
          <span key={i} aria-current={i === count ? 'step' : undefined}>
            {i} · <NoteText text={link.lower} lang={lang} /> →{' '}
            {number(link.fifth, lang)}
          </span>
        ))}
        <span aria-current={count === 12 ? 'step' : undefined}>
          12 · <NoteText text={keyNames[0]} lang={lang} />
        </span>
      </div>
      <label>
        {t('Steps taken', 'Пройдено шагов', 'Gegangene Schritte')[lang]}
        <select
          value={count}
          onChange={(event) => setCount(Number(event.target.value))}
        >
          {Array.from({ length: 13 }, (_, i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <output aria-atomic="true">
        <p>
          <NoteText text={walk.name} lang={lang} /> · {cent[lang]} ·{' '}
          {t('Selected chain', 'Выбранная цепь', 'Gewählte Kette')[lang]}{' '}
          {number(walk.sum, lang)} ·{' '}
          {t('Pure fifths', 'Чистые квинты', 'Reine Quinten')[lang]}{' '}
          {number(walk.pure, lang)}
        </p>
        <p>
          {count === 12
            ? t(
                'Seven octaves reached. Twelve pure fifths would overshoot by 23.46 cents.',
                'Достигнуты семь октав. Двенадцать чистых квинт дали бы избыток в 23,46 цента.',
                'Sieben Oktaven sind erreicht. Zwölf reine Quinten würden das Ziel um 23,46 Cent überschreiten.',
              )[lang]
            : t(
                'Remaining to seven octaves in cents',
                'Осталось до семи октав в центах',
                'Bis zu sieben Oktaven fehlen in Cent',
              )[lang] +
              ' · ' +
              number(walk.shortOfSeven, lang)}
        </p>
      </output>
      <p>
        {
          t(
            'Choose step 11. The amount remaining to 8400 cents is the exact size needed for the closing link. Change tuning and compare.',
            'Выберите шаг 11. Остаток до 8400 центов показывает нужную величину замыкающего звена. Смените настройку и сравните.',
            'Wähle Schritt 11. Der Rest bis 8400 Cent ergibt genau die Größe des Schlussglieds. Wechsle die Stimmung und vergleiche.',
          )[lang]
        }
      </p>
    </fieldset>
  );
}

function Intervals({
  base,
  system,
  ...props
}: WorkshopProps & { base: number; system: number }) {
  const { lang } = props;
  const [key, setKey] = useState(3);
  const [isThird, setThird] = useState(true);
  const c = toneComparison(system, key, isThird, base);
  const label = isThird ? third : fifth;
  const upper = isThird ? c.position.thirdName : c.position.fifthName;
  return (
    <fieldset>
      <legend>
        {
          t(
            '3. Compare keyboard positions',
            '3. Сопоставьте интервалы на клавиатуре',
            '3. Vergleiche Tastenpaare',
          )[lang]
        }
      </legend>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'Start with C–E, then compare the closing fifth position G♯–E♭. All pairs are shifted to the same lower frequency so only interval size changes. Names identify the original keys.',
            'Начните с [[до]] – [[ми]], затем выберите позицию замыкающей квинты [[соль-диез]] – [[ми-бемоль]]. Все пары перенесены к одной нижней частоте для сравнения величин интервала. Подписи обозначают исходные клавиши.',
            'Beginne mit C–E und vergleiche dann die letzte Quintposition Gis–Es. Alle Paare werden zum selben unteren Ton versetzt, um nur die Intervallgröße zu vergleichen. Die Namen bezeichnen die ursprünglichen Tasten.',
          )}
        />
      </p>
      <div className="workshop-controls">
        <label>
          {t('Starting key', 'Начальная клавиша', 'Ausgangstaste')[lang]}
          <select
            value={key}
            onChange={(event) => setKey(Number(event.target.value))}
          >
            {keyNames.map((note, i) => (
              <option key={i} value={i}>
                {note[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {
            t('Interval position', 'Позиция интервала', 'Intervallposition')[
              lang
            ]
          }
          <select
            value={isThird ? 'third' : 'fifth'}
            onChange={(event) => setThird(event.target.value === 'third')}
          >
            <option value="third">{third[lang]}</option>
            <option value="fifth">{fifth[lang]}</option>
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setKey(11);
            setThird(false);
          }}
        >
          {t('Closing link', 'Замыкающее звено', 'Schlussglied')[lang]}
        </button>
      </div>
      <output aria-atomic="true">
        <p>
          {label[lang]} · <NoteText text={c.position.lower} lang={lang} /> –{' '}
          <NoteText text={upper} lang={lang} /> · {cent[lang]}{' '}
          {number(c.size, lang)}
        </p>
        <p>
          {t('Deviation from', 'Отклонение от', 'Abweichung von')[lang]}{' '}
          {isThird ? '5/4' : '3/2'} · {cent[lang]} {c.error > 1e-8 ? '+' : ''}
          {number(c.error, lang)}
        </p>
        <p>
          {
            t(
              'Upper notes, chosen and pure',
              'Верхние звуки, выбранный и чистый',
              'Obere Töne, gewählt und rein',
            )[lang]
          }{' '}
          · {number(c.upper, lang)} / {number(c.pure, lang)} {hz[lang]}
        </p>
        <p>
          {
            t(
              'Beats per second for the upper pair',
              'Биений в секунду у пары верхних звуков',
              'Schwebungen pro Sekunde beim oberen Paar',
            )[lang]
          }{' '}
          · {number(c.beats, lang)}
        </p>
        {c.seam && (
          <p>
            {isThird
              ? t(
                  'This pair crosses the last link. Written as shown, it is a diminished fourth.',
                  'Пара проходит через замыкающее звено. По написанию это уменьшённая кварта.',
                  'Das Paar führt über das Schlussglied. Die Schreibweise ergibt eine verminderte Quarte.',
                )[lang]
              : t(
                  'The spelling gives a diminished sixth. This position is the narrow wolf in the Pythagorean keyboard and the wide wolf in meantone.',
                  'По написанию это уменьшённая секста. Здесь находится узкая волчья квинта пифагорова строя и широкая волчья квинта среднетонового.',
                  'Die Schreibweise ergibt eine verminderte Sexte. Hier sitzt der enge Wolf der pythagoreischen und der weite Wolf der mitteltönigen Stimmung.',
                )[lang]}
          </p>
        )}
      </output>
      <p>
        {
          t(
            'A positive deviation means wider, a negative one narrower. Only the last button combines the two upper notes. Zero means they agree. All numbers are rounded for display.',
            'Плюс означает более широкий интервал, минус — более узкий. Только последняя кнопка соединяет верхние звуки. Ноль биений означает совпадение частот. На экране числа округлены.',
            'Plus heißt weiter, Minus enger. Nur die letzte Taste kombiniert die beiden oberen Töne. Null Schwebungen bedeutet gleiche Frequenzen. Die Anzeige ist gerundet.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...props}
        key={[system, base, key, isThird].join('-')}
        steps={c.steps}
      />
      <details>
        <summary>
          {
            t(
              'Compare all four tunings here',
              'Сравнить здесь все четыре настройки',
              'Alle vier Stimmungen hier vergleichen',
            )[lang]
          }
        </summary>
        {systems.map((s, i) => (
          <p key={i}>
            {s[lang]} · {cent[lang]}{' '}
            {number(toneComparison(i, key, isThird, base).size, lang)}
          </p>
        ))}
      </details>
    </fieldset>
  );
}

function Related({ lang }: { lang: Lang }) {
  const [pair, setPair] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const q = commonToneQuestion(pair);
  return (
    <fieldset>
      <legend>
        {
          t(
            '4. Find common notes',
            '4. Найдите общие звуки',
            '4. Finde gemeinsame Töne',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Now compare triads by their note names. This task works in any of the four settings.',
            'Теперь сопоставьте трезвучия по названиям нот. Это задание одинаково для всех четырёх настроек.',
            'Vergleiche die Dreiklänge anhand ihrer Tonnamen. Diese Aufgabe bleibt in allen vier Stimmungen gleich.',
          )[lang]
        }
      </p>
      <label>
        {t('Second triad', 'Второе трезвучие', 'Zweiter Dreiklang')[lang]}
        <select
          value={pair}
          onChange={(event) => {
            setPair(Number(event.target.value));
            setAnswer(null);
          }}
        >
          {relatives.map((item, i) => (
            <option key={i} value={i}>
              {item.chord[lang]}
            </option>
          ))}
        </select>
      </label>
      <p>
        <NoteText text={q.prompt} lang={lang} />
      </p>
      <div className="workshop-actions">
        {q.options.map(({ label }, i) => (
          <button
            type="button"
            key={i}
            className="secondary-button"
            onClick={() => setAnswer(i)}
            aria-pressed={answer === i}
          >
            {label[lang]}
          </button>
        ))}
      </div>
      <details>
        <summary>
          {t('How to check', 'Как проверить', 'So prüfst du es')[lang]}
        </summary>
        <NoteText text={q.hints[1]} lang={lang} />
      </details>
      <output>
        {answer !== null && (
          <NoteText text={q.options[answer].feedback} lang={lang} />
        )}
      </output>
    </fieldset>
  );
}

export function TemperamentLab(props: WorkshopProps) {
  const { lang } = props;
  const [system, setSystem] = useState(0);
  const [base, setBase] = useState(256);
  const [revision, setRevision] = useState(0);
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'Tune the fifths, check the thirds',
            'Настройте квинты и проверьте терции',
            'Stimme Quinten und prüfe Terzen',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Compare by reading or listening. The starting frequency is for arithmetic. Only the keyboard sections use the chosen temperament. The lattice always shows just ratios.',
            'Сравнивайте по числам или на слух. Начальная частота выбрана для расчёта. Выбранная настройка действует в разделах о клавиатуре. Решётка всегда показывает чистые отношения.',
            'Vergleiche die Zahlen oder höre zu. Die Ausgangsfrequenz dient zum Rechnen. Nur die Abschnitte über die Klaviatur nutzen die gewählte Stimmung. Das Gitter zeigt immer reine Verhältnisse.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {
            t(
              'Starting frequency, Hz',
              'Начальная частота, Гц',
              'Ausgangsfrequenz, Hz',
            )[lang]
          }
          <select
            value={base}
            onChange={(event) => setBase(Number(event.target.value))}
          >
            {[192, 256, 320].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label>
          {
            t(
              'Keyboard tuning',
              'Настройка клавиатуры',
              'Stimmung der Klaviatur',
            )[lang]
          }
          <select
            value={system}
            onChange={(event) => setSystem(Number(event.target.value))}
          >
            {systems.map((s, i) => (
              <option key={i} value={i}>
                {s[lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setBase(256);
            setSystem(0);
            setRevision(revision + 1);
          }}
        >
          {
            t('Reset tuning', 'Сбросить настройку', 'Stimmung zurücksetzen')[
              lang
            ]
          }
        </button>
      </div>
      <Lattice key={'l' + revision} {...props} base={base} />
      <Chain key={'c' + revision} lang={lang} system={system} />
      <Intervals key={'i' + revision} {...props} base={base} system={system} />
      <Related key={'r' + revision} lang={lang} />
    </section>
  );
}
