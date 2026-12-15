'use client';
import { useId, useState } from 'react';
import {
  displays,
  ensembleScore,
  ensembleTrial,
  instruments,
  judgePart,
  pianoKey,
  scoreKeys,
  section,
  trialCount,
  type Display,
} from '@/lib/ensemble';
import { localizedText as t } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import { glyphs, GLYPH_UNITS_PER_SPACE } from '@/lib/glyphs';
import { ledgerSteps, staffStep, stemDirection } from '@/lib/staff';
import { pitchLabel, pitchName, type SpelledPitch } from '@/lib/notation';
import { NoteText } from './note-text';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './ensemble-lab.module.css';

const beat = t('Beat', 'Доля', 'Schlag');
const views = {
  concert: t('Concert score', 'Партитура в [[до]]', 'Klingende Partitur'),
  written: t(
    'Written parts',
    'Запись для исполнителей',
    'Transponierende Partitur',
  ),
  piano: t('Piano reduction', 'Клавирное переложение', 'Klavierauszug'),
};
const keys = [
  t('B♭ major', '[[Си-бемоль]] мажор', 'B-Dur'),
  t('C major', '[[До]] мажор', 'C-Dur'),
  t('D major', '[[Ре]] мажор', 'D-Dur'),
  t('G major', '[[Соль]] мажор', 'G-Dur'),
];
const line = t('All staves', 'Все станы', 'Alle Systeme');
const rangeNames = {
  fits: t('Within the range', 'В пределах', 'Im Umfang'),
  low: t('Below the range', 'Ниже границы', 'Unterhalb'),
  high: t('Above the range', 'Выше границы', 'Oberhalb'),
};
const prompts = {
  write: t(
    'Write this concert line for the instrument. Choose the exact spelling and octave before checking its sounding range.',
    'Запишите эту звучащую линию для инструмента. Укажите точное написание и октаву, затем проверьте диапазон звучания.',
    'Schreibe die klingende Linie für das Instrument. Wähle Schreibweise und Oktavlage und prüfe dann den klingenden Umfang.',
  ),
  read: t(
    'Read the written part once in time. Enter the three sounding keys. Correct only after a complete pass.',
    'Прочтите записанную партию с листа в ровном пульсе. Введите три звучащие клавиши. Исправляйте после полного прохода.',
    'Lies die notierte Stimme im Puls vom Blatt. Gib die drei klingenden Tasten ein. Korrigiere erst nach einem ganzen Durchlauf.',
  ),
  raise: t(
    'Move this concert melody up a major second on the keyboard. Check whether the named instrument can cover the new sounding notes.',
    'Поднимите звучащую мелодию на клавиатуре на большую секунду. Проверьте диапазон инструмента для новых звуков.',
    'Versetze die klingende Melodie auf der Tastatur um eine große Sekunde aufwärts. Prüfe den Umfang des Instruments für die neuen Töne.',
  ),
  lower: t(
    'Move this concert melody down a major second on the keyboard. Check the new sounding range.',
    'Опустите звучащую мелодию на клавиатуре на большую секунду. Проверьте новый диапазон звучания.',
    'Versetze die klingende Melodie auf der Tastatur um eine große Sekunde abwärts. Prüfe die neuen Töne im klingenden Umfang.',
  ),
};
const feedback = {
  missing: t(
    'Complete all three notes and choose a range verdict.',
    'Укажите все три ноты и выберите оценку диапазона.',
    'Ergänze alle drei Töne und wähle ein Urteil zum Umfang.',
  ),
  octave: t(
    'Right pitch class, wrong octave. Count the crossing between the last and first letters of the scale.',
    'Высотный класс верный, октава другая. Учтите переход между [[си]] и [[до]].',
    'Die Tonklasse stimmt, die Oktave noch nicht. Beachte den Übergang von H zu C.',
  ),
  move: t(
    'Check the direction and count semitones from the original note.',
    'Проверьте направление и посчитайте полутоны от исходной ноты.',
    'Prüfe die Richtung und zähle die Halbtöne vom Ausgangston.',
  ),
  spelling: t(
    'Same key, different spelling. Count letter steps as well as semitones.',
    'Клавиша та же, написание другое. Сосчитайте и ступени, и полутоны.',
    'Gleiche Taste, andere Schreibweise. Zähle Stufen und Halbtöne.',
  ),
  range: t(
    'The notes are right. Check the lowest and highest sounding notes against the table, including their octaves.',
    'Ноты верны. Сверьте со справочником нижний и верхний звучащие звуки с учётом октавы.',
    'Die Töne stimmen. Prüfe tiefsten und höchsten klingenden Ton samt Oktaven anhand der Tabelle.',
  ),
  correct: t(
    'All three notes and the range check agree.',
    'Все три ноты и оценка диапазона верны.',
    'Alle drei Töne und die Einschätzung des Umfangs stimmen.',
  ),
};
function Names({ notes, lang }: { notes: SpelledPitch[]; lang: Lang }) {
  return (
    <span>
      {notes.map((note) => (
        <span className={styles.note} key={note.midi}>
          <NoteText lang={lang} text={pitchLabel(note, lang)} pitch />
        </span>
      ))}
    </span>
  );
}

// This miniature always has three aligned quarter-note beats, even when a
// written accidental is present in just one part. All glyphs are bundled.
function ScoreRow({
  row,
  lang,
}: {
  row: ReturnType<typeof ensembleScore>['rows'][number];
  lang: Lang;
}) {
  const { clef, chords, title } = row;
  const y = (s: number) => 70 - 5 * s;
  const glyph = (x: number, step: number) =>
    'translate(' +
    x +
    ' ' +
    y(step) +
    ') scale(' +
    10 / GLYPH_UNITS_PER_SPACE +
    ' ' +
    -10 / GLYPH_UNITS_PER_SPACE +
    ')';
  return (
    <figure className={styles.row}>
      <figcaption>
        <NoteText lang={lang} text={title} />
        {' · '}
        {clef === 'bass'
          ? t('bass clef', 'басовый ключ', 'Bassschlüssel')[lang]
          : t('treble clef', 'скрипичный ключ', 'Violinschlüssel')[lang]}
      </figcaption>
      <svg aria-hidden="true" viewBox="0 0 270 94">
        {[0, 2, 4, 6, 8].map((i) => (
          <path key={i} d={'M1 ' + y(i) + 'H269'} stroke="currentColor" />
        ))}
        <path d="M1 30V70 M269 30V70" stroke="currentColor" />
        <path
          d={clef === 'bass' ? glyphs.fClef : glyphs.gClef}
          transform={clef === 'bass' ? glyph(6, 6) : glyph(6, 2)}
          fill="currentColor"
        />
        <g
          fontSize="23"
          textAnchor="middle"
          fill="currentColor"
          fontWeight="bold"
        >
          <text x="44" y="49">
            3
          </text>
          <text x="44" y="68">
            4
          </text>
        </g>
        {chords.map((notes, i) => {
          const x = 83 + 73 * i;
          const steps = notes.map((p) => staffStep(p, clef));
          const bottom = Math.min(...steps),
            top = Math.max(...steps);
          const up = stemDirection((top + bottom) / 2) === 'up';
          const stemX = x + (up ? 5.5 : -5.5);
          return (
            <g key={x}>
              <line
                x1={stemX}
                y1={y(up ? bottom : top)}
                x2={stemX}
                y2={y(up ? top + 7 : bottom - 7)}
                stroke="currentColor"
                strokeWidth="1.25"
              />
              {notes.map((n, j) => (
                <g key={n.midi}>
                  {ledgerSteps(steps[j]).map((s) => (
                    <path
                      key={s}
                      d={'M' + (x - 10) + ' ' + y(s) + 'h20'}
                      stroke="currentColor"
                    />
                  ))}
                  {n.accidental !== 0 && (
                    <path
                      d={
                        n.accidental === 1
                          ? glyphs.accidentalSharp
                          : glyphs.accidentalFlat
                      }
                      transform={glyph(x - 18, steps[j])}
                      fill="currentColor"
                    />
                  )}
                  <path
                    d={glyphs.noteheadBlack}
                    transform={glyph(x - 6, steps[j])}
                    fill="currentColor"
                  />
                </g>
              ))}
            </g>
          );
        })}
      </svg>
      <ol className={styles.beats}>
        {chords.map((notes, i) => (
          <li key={notes.map((n) => n.midi).join('/') + '-' + i}>
            <b>
              {beat[lang]} {i + 1}
            </b>
            <Names notes={notes} lang={lang} />
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Score(props: WorkshopProps) {
  const { lang } = props;
  const [view, setView] = useState<Display>('concert');
  const [key, setKey] = useState(0);
  const [focus, setFocus] = useState(-1);
  const score = ensembleScore(key, view);
  const all = focus === -1;
  const visible = all ? score.rows : [score.rows[focus]];
  const playback = all ? score.full : score.solo[focus];
  return (
    <>
      <fieldset>
        <legend>
          {t('One bar · 3/4', 'Один такт · 3/4', 'Ein Takt · 3/4')[lang]}
        </legend>
        <div className="workshop-controls">
          <label>
            {t('Score view', 'Вид записи', 'Ansicht')[lang]}
            <select
              value={view}
              onChange={(event) => {
                setView(event.target.value as Display);
                if (event.target.value === 'piano') setFocus(-1);
              }}
            >
              {displays.map((v) => (
                <option key={v} value={v}>
                  {views[v][lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Concert key', 'Звучащая тональность', 'Klingende Tonart')[lang]}
            <select
              value={key}
              onChange={(event) => setKey(Number(event.target.value))}
            >
              {scoreKeys.map((v, i) => (
                <option key={v} value={v}>
                  {keys[i][lang]}
                </option>
              ))}
            </select>
          </label>
          {view !== 'piano' && (
            <label>
              {t('Focus', 'Партия', 'Auswahl')[lang]}
              <select
                value={focus}
                onChange={(event) => setFocus(Number(event.target.value))}
              >
                <option value="-1">{line[lang]}</option>
                {section.map((id, i) => (
                  <option value={i} key={id}>
                    {instruments[id].name[lang]}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </fieldset>
      <p>
        {
          t(
            'Read down each beat for the chord. Read across for a part. Accidentals appear beside notes. Compare one instrument in the two notations, then try the lower staff of the reduction with your left hand.',
            'Читайте долю сверху вниз для аккорда, строку слева направо для партии. Знаки стоят при нотах. Сравните партию в двух видах записи, затем сыграйте нижний стан клавира левой рукой.',
            'Lies einen Schlag von oben nach unten für den Akkord, eine Zeile von links nach rechts für die Stimme. Vorzeichen stehen an den Noten. Vergleiche eine Stimme in beiden Ansichten. Spiele dann das untere System des Klavierauszugs links.',
          )[lang]
        }
      </p>
      <div className={styles.score}>
        {visible.map((row) => (
          <ScoreRow key={row.title.en} lang={lang} row={row} />
        ))}
      </div>
      <WorkshopPlayback
        {...props}
        key={view + key + '/' + focus}
        steps={[playback]}
      />
      <p>
        {
          t(
            'The full score and reduction use the same sounding chords. Solo playback is faster for following a line. All sounds use one synthetic timbre.',
            'В партитуре и клавире звучат одинаковые аккорды. Отдельная партия звучит быстрее для прослеживания линии. Тембр везде один, синтетический.',
            'Partitur und Klavierauszug spielen dieselben klingenden Akkorde. Solostimmen laufen zum Verfolgen der Linie schneller. Alle Beispiele haben dieselbe synthetische Klangfarbe.',
          )[lang]
        }
      </p>
    </>
  );
}

function Keyboard({
  keys,
  lang,
  add,
}: {
  keys: SpelledPitch[];
  lang: Lang;
  add: (note: SpelledPitch) => void;
}) {
  return (
    <div className={styles.keys}>
      {keys
        .filter((p) => p.letter === 0)
        .map((root) => {
          const row = keys.filter((p) => p.octave === root.octave);
          return (
            <div key={root.midi}>
              <b>{pitchLabel(root, lang)}</b>
              <div className={styles.bank}>
                {[row.slice(0, 5), row.slice(5)].map((segment) => (
                  <div key={segment[0].midi} className={styles.block}>
                    {segment.map((p) => (
                      <button
                        type="button"
                        className={p.accidental ? styles.black : styles.white}
                        style={{
                          gridColumn:
                            (p.letter - segment[0].letter) * 2 +
                            1 +
                            p.accidental +
                            ' / span 2',
                        }}
                        aria-label={pitchLabel(p, lang)}
                        key={p.midi}
                        onClick={() => add(p)}
                      >
                        <NoteText lang={lang} text={pitchName(p, lang)} pitch />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
    </div>
  );
}

function Trial({ index, props }: { index: number; props: WorkshopProps }) {
  const { lang } = props;
  const task = ensembleTrial(index);
  const part = instruments[task.id];
  const [labels, setLabels] = useState(false);
  const [range, setRange] = useState('');
  const [entered, setEntered] = useState<number[]>([]);
  const [draft, setDraft] = useState<SpelledPitch[]>([]);
  const [checked, setChecked] = useState(false);
  const answer =
    task.kind === 'write'
      ? task.options.map((choices, i) => choices[entered[i]] ?? null)
      : draft;
  const status = checked ? judgePart(task, answer, range) : null;
  const edit = () => setChecked(false);
  const add = (note: SpelledPitch) => {
    setDraft(draft.length === 3 ? [note] : [...draft, note]);
    edit();
  };
  const writing = task.kind === 'write';
  return (
    <>
      <fieldset>
        <legend>
          {index + 1} / {trialCount} · <NoteText lang={lang} text={part.name} />
        </legend>
        <p>{prompts[task.kind][lang]}</p>
        <div className={styles.source}>
          <Staff
            lang={lang}
            pitches={task.source}
            clef={task.id === 'cello' ? 'bass' : 'treble'}
            barlines={[2]}
          />
        </div>
        <button
          type="button"
          className="secondary-button"
          aria-expanded={labels}
          onClick={() => setLabels(!labels)}
        >
          {
            t(
              'Show or hide source notes',
              'Показать или скрыть исходные ноты',
              'Ausgangstöne ein- oder ausblenden',
            )[lang]
          }
        </button>
        {labels && (
          <ol>
            {task.source.map((p) => (
              <li key={p.midi}>
                <Names notes={[p]} lang={lang} />
              </li>
            ))}
          </ol>
        )}
        {writing ? (
          <div className="workshop-controls">
            {task.options.map((notes, i) => (
              <label key={task.source[i].midi}>
                {beat[lang]} {i + 1}
                <select
                  value={entered[i] ?? ''}
                  onChange={(event) => {
                    const next = entered.slice();
                    next[i] = Number(event.target.value);
                    setEntered(next);
                    edit();
                  }}
                >
                  <option value="" disabled>
                    {t('Choose a note', 'Выберите ноту', 'Ton wählen')[lang]}
                  </option>
                  {notes.map((n, j) => (
                    <option key={pitchLabel(n, 'en')} value={j}>
                      {pitchLabel(n, lang)}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        ) : (
          <>
            <p>
              {
                t(
                  'Enter three keys in order. Black keys have flat labels. A fourth key begins a new take. No timing is recorded.',
                  'Нажмите три клавиши по порядку. Чёрные клавиши подписаны с бемолями. Четвёртая открывает новую попытку. Время нажатий не записывается.',
                  'Gib drei Tasten nacheinander ein. Schwarze Tasten tragen die Namen mit Be. Die vierte Taste beginnt einen neuen Versuch. Die Zeit wird nicht erfasst.',
                )[lang]
              }
            </p>
            <Keyboard keys={task.keys} lang={lang} add={add} />
            <div aria-live="polite">
              {t('Your keys', 'Ваши клавиши', 'Deine Tasten')[lang]} ·{' '}
              {draft.length}/3
              <ol>
                {draft.map((p, i) => (
                  <li key={p.midi + '-' + i}>
                    <Names notes={[p]} lang={lang} />
                  </li>
                ))}
              </ol>
            </div>
            <button
              type="button"
              className="secondary-button"
              disabled={!draft.length}
              onClick={() => {
                setDraft(draft.slice(0, -1));
                edit();
              }}
            >
              {
                t(
                  'Undo last key',
                  'Убрать последнюю клавишу',
                  'Letzte Taste zurücknehmen',
                )[lang]
              }
            </button>
          </>
        )}
        <p>
          {
            t(
              'Reference range in sounding pitch',
              'Справочный диапазон звучания',
              'Klingender Referenzumfang',
            )[lang]
          }{' '}
          · <Names notes={[pianoKey(part.low)]} lang={lang} /> —{' '}
          <Names notes={[pianoKey(part.high)]} lang={lang} />
        </p>
        <label>
          {
            t(
              'Sounding range check',
              'Проверка диапазона звучания',
              'Klingenden Umfang prüfen',
            )[lang]
          }
          <select
            value={range}
            onChange={(event) => {
              setRange(event.target.value);
              edit();
            }}
          >
            <option disabled value="">
              {t('Choose', 'Выберите', 'Auswählen')[lang]}
            </option>
            {(['fits', 'low', 'high'] as const).map((v) => (
              <option key={v} value={v}>
                {rangeNames[v][lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="primary-button"
          onClick={() => setChecked(true)}
        >
          {t('Check the part', 'Проверить партию', 'Stimme prüfen')[lang]}
        </button>
        <output>
          {status && (
            <>
              {'beat' in status && (
                <b>
                  {beat[lang]} {status.beat} ·{' '}
                </b>
              )}
              <NoteText lang={lang} text={feedback[status.status]} />
              {status.status === 'move' && (
                <span>
                  {' '}
                  {writing || task.kind === 'raise' ? '+' : '−'}
                  {writing || task.kind === 'read' ? part.semitones : 2}{' '}
                  {t('semitones', 'полутонов', 'Halbtöne')[lang]}
                </span>
              )}
            </>
          )}
        </output>
        {status?.status === 'correct' && (
          <>
            <p>
              {t('Sounding pitches', 'Звучащие ноты', 'Klingende Töne')[lang]}
            </p>
            <ol>
              {task.sounding.map((p) => (
                <li key={p.midi}>
                  <Names notes={[p]} lang={lang} />
                </li>
              ))}
            </ol>
            {task.range !== 'fits' && (
              <p>
                {task.range === 'low'
                  ? t(
                      'Try moving the complete line up one octave.',
                      'Перенесите всю линию на октаву вверх.',
                      'Versetze die ganze Linie eine Oktave höher.',
                    )[lang]
                  : t(
                      'Try moving the complete line down one octave.',
                      'Перенесите всю линию на октаву вниз.',
                      'Versetze die ganze Linie eine Oktave tiefer.',
                    )[lang]}{' '}
                {
                  t(
                    'Playback is a pitch reference.',
                    'Звук даёт ориентир по высоте.',
                    'Die Wiedergabe dient als Tonhöhenreferenz.',
                  )[lang]
                }
              </p>
            )}
            <WorkshopPlayback {...props} steps={[task.step]} />
          </>
        )}
      </fieldset>
    </>
  );
}

export function EnsembleLab(props: WorkshopProps) {
  const { lang } = props;
  const heading = useId();
  const [index, setIndex] = useState(0);
  return (
    <section className="pitch-workshop" aria-labelledby={heading}>
      <h2 id={heading}>
        {
          t(
            'From four staves to two hands',
            'От четырёх станов к двум рукам',
            'Von vier Systemen zu zwei Händen',
          )[lang]
        }
      </h2>
      <Score {...props} />
      <h3>
        {
          t(
            'First reading and transposition',
            'Чтение с листа и перенос',
            'Blattspiel und Transposition',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'Each task starts with three quarter notes. Scan the clef, count three beats, then play or name the line before entering it. The controls check notes and a reference range. They cannot assess your performance.',
            'В каждом задании три четверти. Найдите ключ и отсчитайте три доли. Сыграйте или назовите линию до ввода ответа. Проверяются ноты и справочные границы. Качество исполнения программа не оценивает.',
            'Jede Aufgabe beginnt mit drei Vierteln. Prüfe den Schlüssel, zähle drei Schläge und spiele oder benenne die Linie vor der Eingabe. Geprüft werden Töne und Referenzumfang. Dein Spiel wird nicht bewertet.',
          )[lang]
        }
      </p>
      <Trial key={index} index={index} props={props} />
      <div className="workshop-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => setIndex((index + trialCount - 1) % trialCount)}
        >
          {t('Previous task', 'Предыдущее задание', 'Vorherige Aufgabe')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setIndex((index + 1) % trialCount)}
        >
          {t('Next task', 'Следующее задание', 'Nächste Aufgabe')[lang]}
        </button>
      </div>
    </section>
  );
}
