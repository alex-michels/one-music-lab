'use client';
import { useState } from 'react';
import { glyphs } from '@/lib/glyphs';
import { localizedText as t } from '@/lib/i18n';
import {
  type AccentPattern,
  type RhythmLine,
  beamGroups,
  checkWriting,
  exercises,
  lineSteps,
  markings,
  regroup,
  strokes,
  tieIssue,
  validTie,
  writingSteps,
} from '@/lib/accents';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './accents-lab.module.css';

type Lang = WorkshopProps['lang'];
const positions = t('Eighth positions', 'Позиции восьмых', 'Achtelpositionen');
const tieLabel = t('Tie', 'Связующая лига', 'Haltebogen');
const none = t('None', 'Нет', 'Keine');
const note = t('Note', 'Нота', 'Note');
const rest = t('Rest', 'Пауза', 'Pause');
const countWords = t('and', 'и', 'und');
const reset = t('Start again', 'Сначала', 'Neu beginnen');

function countText(line: RhythmLine, lang: Lang) {
  const half = countWords[lang];
  if (line.meter === '6/8') return '1 · ·   2 · ·';
  const first = line.pickup ? half + ' | ' : '';
  return (
    first +
    '1 ' +
    half +
    ' 2 ' +
    half +
    (line.meter === '3/4' ? ' 3 ' + half : '')
  );
}

function Score({ line, lang }: { line: RhythmLine; lang: Lang }) {
  const { meter, notes, tie, pickup, pattern } = line;
  const groups = beamGroups(line);
  const accented = markings[pattern];
  const x = (i: number) => 49 + i * 44 + (pickup && i > 0 ? 12 : 0);
  const end = x(notes.length - 1) + 23;
  const linked = tie > 0 && validTie(line);
  const start = x(tie - 1) + 2;
  const finish = x(tie) - 2;
  return (
    <figure className="workshop-score">
      <svg
        viewBox={'0 0 ' + (end + 5) + ' 119'}
        aria-hidden="true"
        fill="currentColor"
      >
        <text x="15" y="59" fontWeight="bold" fontSize="24" textAnchor="middle">
          {meter[0]}
        </text>
        <text x="15" y="81" fontWeight="bold" fontSize="24" textAnchor="middle">
          {meter[2]}
        </text>
        <path
          d={'M30 65 H' + end + ' M' + end + ' 48 V82'}
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {pickup && (
          <path d="M77 48 V82" stroke="currentColor" strokeWidth="1.5" />
        )}
        {notes.map((sound, i) => (
          <g key={i} transform={'translate(' + x(i) + ' 65)'}>
            <path
              transform="translate(-7 0) scale(.044 -.044)"
              d={sound ? glyphs.noteheadBlack : glyphs.rest8th}
            />
            {sound && (
              <path d="M6 0 V-38" stroke="currentColor" strokeWidth="1.6" />
            )}
            {sound && !groups.some((g) => g.includes(i)) && (
              <path
                transform="translate(5.2 -38) scale(.044 -.044)"
                d={glyphs.flag8thUp}
              />
            )}
            {accented.includes(i + 1) && (
              <path
                d="M-8 -58 L9 -53 L-8 -48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              />
            )}
            <text y="46" textAnchor="middle" fontSize="16">
              {i + 1}
            </text>
          </g>
        ))}
        {groups.map((g) => (
          <rect
            key={g[0]}
            x={x(g[0]) + 5.2}
            y="27"
            width={x(g[g.length - 1]) - x(g[0]) + 1.6}
            height="5"
          />
        ))}
        {linked && (
          <path
            d={
              'M' +
              start +
              ' 74 Q' +
              (start + finish) / 2 +
              ' 100 ' +
              finish +
              ' 74 Q' +
              (start + finish) / 2 +
              ' 93 ' +
              start +
              ' 74'
            }
          />
        )}
      </svg>
      <figcaption>
        {meter} · {t('Count', 'Счёт', 'Zählweise')[lang]}{' '}
        {countText(line, lang)}
        <br />
        {positions[lang]} ·{' '}
        {notes
          .map((sound, i) => i + 1 + ' ' + (sound ? note : rest)[lang])
          .join(' · ')}
        <br />
        {t('Beam groups', 'Группы под рёбрами', 'Balkengruppen')[lang]} ·{' '}
        {groups.map((g) => g.map((i) => i + 1).join('–')).join(' / ') ||
          none[lang]}
        <br />
        {t('Accents', 'Акценты', 'Akzente')[lang]} ·{' '}
        {accented.join(', ') || none[lang]}
        <br />
        {tieLabel[lang]} · {linked ? tie + ' → ' + (tie + 1) : none[lang]}
      </figcaption>
    </figure>
  );
}

function Grouping(props: WorkshopProps) {
  const { lang } = props;
  const [meter, choose] = useState<'3/4' | '6/8'>('6/8');
  const [pattern, mark] = useState<AccentPattern>('triples');
  const line = regroup(meter, pattern);
  return (
    <fieldset>
      <legend>
        {
          t(
            'Same six eighths',
            'Те же шесть восьмых',
            'Dieselben sechs Achtel',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'The preceding bar is in 6/8. Change only the > marks to 1, 3, 5. Then keep those marks and change the meter. The numbers below the notes count eighths.',
            'Предыдущий такт в 6/8. Сначала поставьте знаки > на 1, 3, 5. Затем сохраните их и смените размер. Числа под нотами обозначают восьмые по порядку.',
            'Der vorige Takt steht in 6/8. Versetze zuerst die Zeichen > auf 1, 3, 5. Lass sie dann stehen und wechsle die Taktart. Die Zahlen unter den Noten zählen die Achtel.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Written meter', 'Размер в записи', 'Notierte Taktart')[lang]}
          <select
            value={meter}
            onChange={(event) => choose(event.target.value as '3/4' | '6/8')}
          >
            <option value="6/8">6/8 · 3 + 3</option>
            <option value="3/4">3/4 · 2 + 2 + 2</option>
          </select>
        </label>
        <label>
          {t('Emphasis on eighths', 'Выделить восьмые', 'Betonte Achtel')[lang]}
          <select
            value={pattern}
            onChange={(event) => mark(event.target.value as AccentPattern)}
          >
            <option value="triples">1, 4</option>
            <option value="pairs">1, 3, 5</option>
            <option value="even">
              {t('Equal attacks', 'Равные атаки', 'Gleiche Einsätze')[lang]}
            </option>
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            choose('6/8');
            mark('triples');
          }}
        >
          {reset[lang]}
        </button>
      </div>
      <p>
        {
          t(
            'Previous · current · next',
            'До · сейчас · после',
            'Vorher · jetzt · danach',
          )[lang]
        }
        <br />
        6/8 → <strong>{meter}</strong> → {meter}
      </p>
      <Score line={line} lang={lang} />
      <output>
        {meter === '3/4'
          ? t(
              'The score changes to 3/4. Beats start at 1, 3 and 5. Switching only the signature and beams leaves playback unchanged.',
              'В записи смена размера на 3/4. Доли начинаются на 1, 3 и 5. Если изменить только знак размера и рёбра, звучание останется прежним.',
              'Die Notation wechselt zu 3/4. Die Schläge beginnen auf 1, 3 und 5. Nur Taktangabe und Balken zu ändern lässt die Wiedergabe gleich.',
            )[lang]
          : pattern === 'pairs'
            ? t(
                'A temporary hemiola. The 6/8 bars around this one keep two groups of three. Three pairs sound against that grid here.',
                'Временная гемиола. Соседние такты 6/8 сохраняют по две тройки. Здесь на их фоне звучат три пары.',
                'Eine vorübergehende Hemiole. Die 6/8-Nachbartakte behalten zwei Dreiergruppen. Hier erklingen dagegen drei Paare.',
              )[lang]
            : t(
                'The score stays in 6/8. Its dotted-quarter beats begin on eighths 1 and 4.',
                'В записи остаётся 6/8. Доли длительностью в четверть с точкой начинаются на восьмых 1 и 4.',
                'Die Notation bleibt in 6/8. Die punktierten Viertelschläge beginnen auf den Achteln 1 und 4.',
              )[lang]}{' '}
        {pattern === 'even'
          ? t(
              'All six attacks have the same level.',
              'Все шесть атак равны по уровню.',
              'Alle sechs Einsätze haben denselben Pegel.',
            )[lang]
          : t(
              'Only the marked attacks are louder.',
              'Громче звучат только отмеченные атаки.',
              'Nur die markierten Einsätze sind lauter.',
            )[lang]}
      </output>
      <WorkshopPlayback
        {...props}
        key={meter + pattern}
        steps={lineSteps(line)}
      />
    </fieldset>
  );
}

function Target({ line, lang }: { line: RhythmLine; lang: Lang }) {
  const events = strokes(line);
  const n = line.notes.length;
  const step = 288 / n;
  return (
    <figure className="workshop-score">
      <svg aria-hidden="true" viewBox="0 0 310 64" fill="currentColor">
        {line.notes.map((_, i) => (
          <g key={i}>
            <line
              x1={11 + i * step}
              x2={11 + i * step}
              y1="26"
              y2="59"
              stroke="currentColor"
              strokeDasharray="3 4"
            />
            <text
              x={11 + (i + 0.5) * step}
              y="18"
              fontSize="16"
              textAnchor="middle"
            >
              {i + 1}
            </text>
          </g>
        ))}
        {events.map((e) => (
          <g key={e.start}>
            <rect
              x={15 + step * e.start}
              y="38"
              width={step * e.length - 8}
              height="8"
            />
            <circle cx={15 + step * e.start} cy="42" r="6" />
          </g>
        ))}
      </svg>
      <figcaption>
        {
          t(
            'Starts and lengths in eighths',
            'Начало и длина в восьмых',
            'Beginn und Dauer in Achteln',
          )[lang]
        }
        <br />
        {events.map((e) => e.start + 1 + ' × ' + e.length).join(' · ')}
        <br />
        {
          t(
            'A dot starts a sound. The bar shows its duration. Blank spaces are rests.',
            'Точка начинает звук. Полоска показывает его длину. Пустые места — паузы.',
            'Ein Punkt beginnt den Ton. Der Balken zeigt seine Dauer. Lücken sind Pausen.',
          )[lang]
        }
      </figcaption>
    </figure>
  );
}

function Writing(props: WorkshopProps) {
  const { lang } = props;
  const [index, show] = useState(0);
  const target = exercises[index];
  const [notes, setNotes] = useState(() => target.line.notes.map(() => true));
  const [tie, connect] = useState(0);
  const [checked, check] = useState(false);
  const line = { ...target.line, notes, tie };
  const valid = validTie(line);
  const answer = checkWriting(target, notes, tie);
  function restart(i: number) {
    show(i);
    setNotes(exercises[i].line.notes.map(() => true));
    connect(0);
    check(false);
  }
  return (
    <fieldset>
      <legend>
        {
          t(
            'Write the syncopation',
            'Запишите синкопу',
            'Schreibe die Synkope',
          )[lang]
        }
      </legend>
      <div className="workshop-controls">
        <label>
          {t('Exercise', 'Упражнение', 'Aufgabe')[lang]}
          <select
            value={index}
            onChange={(event) => restart(Number(event.target.value))}
          >
            {exercises.map((task, i) => (
              <option key={task.label.en} value={i}>
                {task.label[lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => restart(index)}
        >
          {reset[lang]}
        </button>
      </div>
      <p>
        {
          t(
            'Each position lasts one eighth. Use notes and rests at one pitch. Tie the two notes of the long sound. Other spellings are possible outside this exercise.',
            'Каждая позиция длится восьмую. Пишите ноты одной высоты и паузы. Свяжите две ноты длинного звука лигой. Вне этого упражнения возможна и другая запись.',
            'Jede Position dauert eine Achtel. Nutze Töne gleicher Höhe und Pausen. Verbinde die beiden Noten des langen Tons mit einem Haltebogen. Außerhalb dieser Übung sind auch andere Schreibweisen möglich.',
          )[lang]
        }
      </p>
      <p>
        <strong>{t('Target', 'Образец', 'Vorlage')[lang]}</strong> ·{' '}
        {line.meter} · {countText(line, lang)}
      </p>
      <Target line={target.line} lang={lang} />
      <details key={index}>
        <summary>{t('Hint', 'Подсказка', 'Hinweis')[lang]}</summary>
        <p>{target.hint[lang]}</p>
      </details>
      <div className={styles.cells}>
        {notes.map((sound, i) => (
          <label key={i}>
            {t('Position', 'Позиция', 'Position')[lang]} {i + 1}
            <select
              value={sound ? 'note' : 'rest'}
              onChange={(event) =>
                setNotes(
                  notes.map((old, j) =>
                    j === i ? event.target.value === 'note' : old,
                  ),
                )
              }
            >
              <option value="note">{note[lang]}</option>
              <option value="rest">{rest[lang]}</option>
            </select>
          </label>
        ))}
      </div>
      <label>
        {tieLabel[lang]}
        <select
          value={tie}
          onChange={(event) => connect(Number(event.target.value))}
        >
          <option value="0">{none[lang]}</option>
          {notes.slice(1).map((_, i) => (
            <option key={i} value={i + 1}>
              {i + 1} → {i + 2}
            </option>
          ))}
        </select>
      </label>
      <Score line={line} lang={lang} />
      <output>
        {!valid
          ? tieIssue[lang]
          : t('Attacks', 'Атаки', 'Einsätze')[lang] +
            ' · ' +
            strokes(line).length}
      </output>
      <WorkshopPlayback
        {...props}
        key={JSON.stringify([index, notes, tie])}
        steps={writingSteps(target, line)}
      />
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
      </div>
      <output>
        {checked && valid && (
          <>
            {answer.correct && (
              <strong>
                {
                  t('Rhythm matched.', 'Ритм совпал.', 'Rhythmus stimmt.')[lang]
                }{' '}
              </strong>
            )}
            {answer.feedback[lang]}
          </>
        )}
      </output>
    </fieldset>
  );
}

export function AccentsLab(props: WorkshopProps) {
  const { lang } = props;
  const [writing, switchTo] = useState(false);
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>
        {
          t(
            'Read and write accents',
            'Читайте и записывайте акценты',
            'Akzente lesen und schreiben',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Read the one-line rhythm or listen at low volume. Each eighth lasts 200 ms. Changing exercises resets your work.',
            'Читайте ритм на одной линейке или слушайте тихо. Восьмая длится 200 мс. При смене упражнения запись сбрасывается.',
            'Lies den Rhythmus auf einer Linie oder höre leise. Jede Achtel dauert 200 ms. Ein Aufgabenwechsel setzt die Eingaben zurück.',
          )[lang]
        }
      </p>
      <label>
        {t('Activity', 'Занятие', 'Aktivität')[lang]}
        <select
          value={writing ? 'write' : 'group'}
          onChange={(event) => switchTo(event.target.value === 'write')}
        >
          <option value="group">
            {
              t(
                'Regroup six eighths',
                'Перегруппировать восьмые',
                'Achtel neu gruppieren',
              )[lang]
            }
          </option>
          <option value="write">
            {
              t(
                'Write a syncopation',
                'Записать синкопу',
                'Eine Synkope schreiben',
              )[lang]
            }
          </option>
        </select>
      </label>
      {writing ? <Writing {...props} /> : <Grouping {...props} />}
    </section>
  );
}
