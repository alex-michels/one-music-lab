'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  forms,
  keyName,
  moveFifth,
  noteNames,
  sameTonic,
  scalePlan,
  scaleQuestion,
  signatureNames,
  signatures,
  tasks,
  type Direction,
  type ScaleForm,
  type ScaleTask,
} from '@/lib/scale-workshop';
import { pitchName } from '@/lib/notation';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const directions = {
  up: t('Ascending', 'Вверх', 'Aufwärts'),
  down: t('Descending', 'Вниз', 'Abwärts'),
};
const scaleNotes = t('Scale', 'Гамма', 'Tonleiter');
const holdTonic = t('Remember the tonic', 'Удержите тонику', 'Grundton merken');
const cue = t(
  'Sing the last note yourself',
  'Допойте последний звук',
  'Sing den letzten Ton selbst',
);
const resolved = t(
  'Check the ending',
  'Сверьте окончание',
  'Schluss vergleichen',
);
const blank = t(
  'No key signature signs',
  'Без ключевых знаков',
  'Keine Vorzeichen',
);

function SignatureRing({ signature }: { signature: number }) {
  const count = (n: number) =>
    n === 0 ? '0' : Math.abs(n) + (n > 0 ? '♯' : '♭');
  return (
    <svg
      viewBox="0 0 316 316"
      width="316"
      aria-hidden="true"
      style={{ display: 'block', margin: 'auto' }}
    >
      <circle
        cx="158"
        cy="158"
        r="127"
        fill="none"
        stroke="var(--c-rule-strong)"
        strokeWidth={2}
      />
      {Array.from({ length: 12 }, (_, i) => {
        const positions = i < 5 ? [i] : i > 7 ? [i - 12] : [i, i - 12];
        const angle = (Math.PI * i) / 6;
        const x = 158 + 127 * Math.sin(angle);
        const y = 158 - 127 * Math.cos(angle);
        const active = positions.includes(signature);
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={25}
              fill="var(--c-surface)"
              stroke={active ? 'var(--c-link)' : 'var(--c-rule-strong)'}
              strokeWidth={active ? 3 : 1}
            />
            {positions.map((n, j) => (
              <text
                key={n}
                x={x}
                y={y + 6 + (positions.length === 2 ? j * 20 - 10 : 0)}
                textAnchor="middle"
                fill="var(--c-ink)"
                fontWeight={n === signature ? 800 : 400}
                fontSize={17}
              >
                {count(n)}
              </text>
            ))}
          </g>
        );
      })}
      <text
        x="158"
        y="146"
        fontSize="24"
        fill="var(--c-ink)"
        textAnchor="middle"
      >
        ↶ ♭　♯ ↷
      </text>
      <text
        x="158"
        y="191"
        fontSize="30"
        fill="var(--c-link)"
        textAnchor="middle"
      >
        {count(signature)}
      </text>
    </svg>
  );
}

function Staircase({
  plan,
  degree,
}: {
  plan: ReturnType<typeof scalePlan>;
  degree: number;
}) {
  const points = plan.notes.map((note, i) => ({
    x: 22 + i * 50,
    y: 146 - (note.midi - plan.ascending[0].midi) * 10,
    degree: note.degree,
  }));
  return (
    <svg
      viewBox="0 0 394 192"
      width="100%"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      {Array.from({ length: 13 }, (_, i) => (
        <line
          key={i}
          x1={12}
          x2={382}
          y1={26 + i * 10}
          y2={26 + i * 10}
          stroke="var(--c-rule)"
        />
      ))}
      <polyline
        points={points.map((p) => p.x + ',' + p.y).join(' ')}
        stroke="var(--c-ink)"
        strokeWidth="2"
        fill="none"
      />
      {points.map((p) => (
        <g key={p.degree}>
          <circle
            cx={p.x}
            cy={p.y}
            r={15}
            stroke={degree === p.degree ? 'var(--c-link)' : 'var(--c-ink)'}
            strokeWidth={degree === p.degree ? 4 : 1}
            fill="var(--c-surface)"
          />
          <text
            x={p.x}
            y={p.y + 6}
            fontSize={18}
            textAnchor="middle"
            fill="var(--c-ink)"
          >
            {p.degree}
          </text>
        </g>
      ))}
      {plan.gaps.map((gap, i) => (
        <text
          key={i}
          x={47 + i * 50}
          y={185}
          fontSize={18}
          textAnchor="middle"
          fill="var(--c-ink)"
        >
          {gap}
        </text>
      ))}
    </svg>
  );
}

export function ScaleWorkshop(props: WorkshopProps) {
  const { lang } = props;
  const heading = useId();
  const [signature, setSignature] = useState(0);
  const [form, setForm] = useState<ScaleForm>('major');
  const [direction, setDirection] = useState<Direction>('up');
  const [degree, setDegree] = useState(1);
  const plan = scalePlan(signature, form, direction);
  const notes = plan.ascending;
  const selected = notes[degree - 1];
  const relativeForm = form === 'major' ? 'natural' : 'major';
  const reset = () => {
    setSignature(0);
    setForm('major');
    setDegree(1);
    setDirection('up');
  };
  const path = [0, 2, 4, 2, 1].map((i) => notes[i].midi);
  const source = [notes[0].midi, selected.midi];
  const changed = notes.filter((n) => n.raised);
  return (
    <section className="pitch-workshop" aria-labelledby={heading}>
      <h2 id={heading}>
        {
          t(
            'From tonic to tonic',
            'От тоники к тонике',
            'Vom Grundton zum Grundton',
          )[lang]
        }
      </h2>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'Start with A natural minor. Compare the harmonic and melodic forms, then change direction. Which steps change? If a spelling needs more than seven key signs, the tonic is respelled on the same piano key.',
            'Выберите натуральный минор от ноты [[ля]]. Сравните гармонический и мелодический виды, затем смените направление. Какие шаги изменились? Если нужно больше семи ключевых знаков, тоника получает другое название на той же клавише.',
            'Beginne mit natürlichem a-Moll. Vergleiche harmonisches und melodisches Moll und wechsle dann die Richtung. Welche Schritte ändern sich? Bei mehr als sieben Vorzeichen erhält der Grundton auf derselben Taste einen anderen Namen.',
          )}
        />
      </p>
      <fieldset>
        <legend>
          {t('Build a scale', 'Постройте гамму', 'Eine Tonleiter bilden')[lang]}
        </legend>
        <div className="workshop-controls">
          <label>
            {t('Key', 'Тональность', 'Tonart')[lang]}
            <select
              value={signature}
              onChange={(e) => setSignature(Number(e.target.value))}
            >
              {signatures.map((s) => (
                <option key={s} value={s}>
                  {keyName(s, form)[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Scale form', 'Вид гаммы', 'Tonleiterform')[lang]}
            <select
              value={form}
              onChange={(e) => {
                const next = e.target.value as ScaleForm;
                setSignature(sameTonic(signature, form, next));
                setForm(next);
              }}
            >
              {Object.entries(forms).map(([id, title]) => (
                <option key={id} value={id}>
                  {title[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Direction', 'Направление', 'Richtung')[lang]}
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as Direction)}
            >
              {Object.entries(directions).map(([id, title]) => (
                <option key={id} value={id}>
                  {title[lang]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <output>
          <strong>
            <NoteText text={keyName(signature, form)} lang={lang} />
          </strong>
          {' · '}
          <NoteText
            text={signature === 0 ? blank : signatureNames(signature)}
            lang={lang}
          />
          {' · '}
          <NoteText text={noteNames(plan.notes)} lang={lang} />
          {form !== 'major' && (
            <>
              <br />
              {changed.length ? (
                <>
                  {
                    t(
                      'Raised from natural minor',
                      'Повышены относительно натурального минора',
                      'Gegenüber natürlichem Moll erhöht',
                    )[lang]
                  }
                  {' · '}
                  {changed.map((n) => n.degree).join(', ')}
                  {' · '}
                  <NoteText text={noteNames(changed)} lang={lang} />
                </>
              ) : (
                t(
                  'Natural minor pitches in this direction',
                  'В этом направлении звучит натуральный минор',
                  'In dieser Richtung erklingt natürliches Moll',
                )[lang]
              )}
            </>
          )}
        </output>
        <figure className="workshop-score">
          <Staircase plan={plan} degree={degree} />
          <figcaption>
            {
              t(
                'Degrees in circles. Each horizontal line is one semitone. Steps below the graph',
                'В кружках указаны ступени. Между линиями один полутон. Внизу — размеры шагов',
                'Stufen in Kreisen. Zwischen den Linien liegt ein Halbton. Schrittgrößen unter der Grafik',
              )[lang]
            }
            {' · '}
            {plan.gaps.join(' – ')}
          </figcaption>
        </figure>
        <p>
          {
            t(
              'Choose a degree. Each button shows its number, written pitch and movable-do syllable. Here do is always 1 or 8. In natural minor mi, la and ti become me, le and te.',
              'Выберите ступень. На кнопке — номер, название ноты и слог относительной сольмизации. Здесь do всегда обозначает 1 или 8. В натуральном миноре вместо mi, la и ti поём me, le и te.',
              'Wähle eine Stufe. Die Tasten zeigen Nummer, Tonname und relative Solmisationssilbe. Hier steht do immer für 1 oder 8. In natürlichem Moll werden mi, la und ti zu me, le und te.',
            )[lang]
          }
        </p>
        <div className="workshop-actions">
          {plan.notes.map((n) => (
            <button
              type="button"
              className={
                n.degree === degree ? 'primary-button' : 'secondary-button'
              }
              aria-pressed={n.degree === degree}
              key={n.degree}
              onClick={() => setDegree(n.degree)}
            >
              {n.degree}
              {' · '}
              <NoteText text={pitchName(n, lang)} pitch lang={lang} />
              {' · '}
              {n.syllable}
            </button>
          ))}
        </div>
        <output>
          {
            t(
              'Semitones above the lower tonic',
              'Полутонов над нижней тоникой',
              'Halbtöne über dem unteren Grundton',
            )[lang]
          }
          {' · '}
          {selected.midi - notes[0].midi}
          {' · '}
          <NoteText text={noteNames([notes[0], selected])} lang={lang} />
        </output>
        <p>
          {
            t(
              'Remember 1, then follow 1–3–5–3–2. Pause and imagine or sing 1. Check with the complete ending. The microphone stays off.',
              'Запомните 1 и пройдите 1–3–5–3–2. Сделайте паузу и представьте или спойте 1. Сверьтесь с полным окончанием. Микрофон не используется.',
              'Merke dir Stufe 1, folge dann 1–3–5–3–2. Halte inne und stelle dir Stufe 1 vor oder singe sie. Vergleiche mit dem vollständigen Schluss. Das Mikrofon bleibt aus.',
            )[lang]
          }
        </p>
        <WorkshopPlayback
          {...props}
          key={signature + form + direction + degree}
          steps={[
            { label: scaleNotes, midis: plan.notes.map((n) => n.midi) },
            { label: holdTonic, midis: [notes[0].midi] },
            {
              label: t(
                'Tonic and selected degree',
                'Тоника и выбранная ступень',
                'Grundton und gewählte Stufe',
              ),
              midis: source,
            },
            { label: cue, midis: path },
            { label: resolved, midis: [...path, notes[0].midi] },
          ]}
        />
        <button type="button" className="secondary-button" onClick={reset}>
          {t('Reset scale', 'Сбросить гамму', 'Tonleiter zurücksetzen')[lang]}
        </button>
      </fieldset>
      <fieldset>
        <legend>
          {t('Circle of fifths', 'Квинтовый круг', 'Quintenzirkel')[lang]}
        </legend>
        <p>
          {
            t(
              'The numbers count key signs. From the top go clockwise for sharps or counterclockwise for flats. Three positions have two spellings. At seven signs, switch spelling before continuing.',
              'Числа показывают количество ключевых знаков. От верхней точки идите по часовой стрелке к диезам, против — к бемолям. Три позиции имеют по два написания. После семи знаков круг продолжается с энгармонической заменой.',
              'Die Zahlen geben die Anzahl der Vorzeichen an. Von oben aus geht es im Uhrzeigersinn zu den Kreuzen, in der Gegenrichtung zu den Be-Zeichen. Drei Positionen haben je zwei Schreibweisen. Nach sieben Vorzeichen geht es mit enharmonischer Umdeutung weiter.',
            )[lang]
          }
        </p>
        <div className="workshop-score">
          <SignatureRing signature={signature} />
          <output>
            <NoteText text={keyName(signature, 'major')} lang={lang} />
            {' · '}
            <NoteText text={keyName(signature, 'natural')} lang={lang} />
            {' · '}
            {Math.abs(signature)}
            {' · '}
            <NoteText text={signatureNames(signature)} lang={lang} />
          </output>
        </div>
        <div className="workshop-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => setSignature(moveFifth(signature, -1))}
          >
            {t('Fifth down', 'На квинту вниз', 'Quinte abwärts')[lang]} ·{' '}
            <NoteText
              text={keyName(moveFifth(signature, -1), form)}
              lang={lang}
            />
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setSignature(moveFifth(signature, 1))}
          >
            {t('Fifth up', 'На квинту вверх', 'Quinte aufwärts')[lang]} ·{' '}
            <NoteText
              text={keyName(moveFifth(signature, 1), form)}
              lang={lang}
            />
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setForm(relativeForm)}
          >
            {
              t('Relative key', 'Параллельная тональность', 'Paralleltonart')[
                lang
              ]
            }{' '}
            · <NoteText text={keyName(signature, relativeForm)} lang={lang} />
          </button>
        </div>
        <p>
          {
            t(
              'Moving by a fifth changes the signature. Switching to the relative key keeps the signature but changes the tonic. Compare the scales above after each move.',
              'Шаг на квинту меняет ключевые знаки. Переход в параллельную тональность сохраняет знаки и меняет тонику. После каждого шага сравнивайте гаммы выше.',
              'Beim Quintschritt ändert sich die Vorzeichnung. Die Paralleltonart behält die Vorzeichnung und wechselt den Grundton. Vergleiche nach jedem Schritt die Tonleitern oben.',
            )[lang]
          }
        </p>
      </fieldset>
      <ScalePractice {...props} />
    </section>
  );
}

function ScalePractice(props: WorkshopProps) {
  const { lang } = props;
  const [task, setTask] = useState<ScaleTask>('signature');
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [hints, setHints] = useState(0);
  const heading = useRef<HTMLParagraphElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const question = scaleQuestion(task, index);
  const result = choice === null ? null : question.options[choice];
  useEffect(() => {
    if (index > 0) heading.current?.focus();
  }, [index]);
  useEffect(() => {
    if (choice !== null) feedback.current?.focus();
  }, [choice]);
  function next(nextTask: ScaleTask) {
    setIndex(nextTask === task ? index + 1 : 0);
    setTask(nextTask);
    setChoice(null);
    setHints(0);
  }
  return (
    <fieldset>
      <legend>
        {
          t(
            'Practice by ear or on paper',
            'Практика на слух или по записи',
            'Üben nach Gehör oder nach Noten',
          )[lang]
        }
      </legend>
      <label>
        {t('Exercise', 'Задание', 'Aufgabe')[lang]}
        <select
          value={task}
          onChange={(e) => next(e.target.value as ScaleTask)}
        >
          {Object.entries(tasks).map(([id, title]) => (
            <option key={id} value={id}>
              {title[lang]}
            </option>
          ))}
        </select>
      </label>
      <p>
        {
          t(
            'Try it first, then compare with the answer. Only your choice is checked. You can read the cue without sound.',
            'Сначала решите сами, затем сверьтесь с ответом. Проверяется только выбранный вариант. Задание можно прочитать без звука.',
            'Versuche es zuerst selbst, vergleiche dann mit der Lösung. Geprüft wird nur deine Auswahl. Du kannst die Vorgabe auch ohne Ton lesen.',
          )[lang]
        }
      </p>
      <p tabIndex={-1} ref={heading}>
        <strong>
          {index + 1}. <NoteText text={question.prompt} lang={lang} />
          {task === 'degree' && <> · {directions[question.direction][lang]}</>}
        </strong>
      </p>
      <WorkshopPlayback
        {...props}
        key={task + index + Boolean(result)}
        steps={result ? question.steps : question.steps.slice(0, 1)}
      />
      <details key={task + index} open={!props.listen || !props.stopSound}>
        <summary>
          {
            t('Read the cue', 'Прочитать задание по нотам', 'Tonfolge lesen')[
              lang
            ]
          }
        </summary>
        <p>
          <NoteText text={question.cue} lang={lang} />
        </p>
      </details>
      <button
        type="button"
        className="secondary-button"
        disabled={hints === 2 || Boolean(result)}
        onClick={() => setHints(hints + 1)}
      >
        {t('Hint', 'Подсказка', 'Hinweis')[lang]} · {hints}/2
      </button>
      <output>
        {question.hints.slice(0, hints).map((hint, i) => (
          <span key={i}>{hint[lang]} </span>
        ))}
        {hints === 2 && question.hintNumbers}
      </output>
      <div className="workshop-actions">
        {question.options.map((option, i) => (
          <button
            type="button"
            className="secondary-button"
            key={i}
            disabled={Boolean(result)}
            onClick={() => setChoice(i)}
          >
            <NoteText text={option.label} lang={lang} />
          </button>
        ))}
      </div>
      <p tabIndex={-1} ref={feedback}>
        {result && (
          <>
            <strong>
              {choice === question.answer
                ? t('Correct.', 'Верно.', 'Richtig.')[lang]
                : t(
                    'Try again with the next example.',
                    'Попробуйте ещё раз на следующем примере.',
                    'Versuche es beim nächsten Beispiel erneut.',
                  )[lang]}
            </strong>{' '}
            <NoteText text={result.feedback} lang={lang} />
            <br />
            {t('Your choice', 'Ваш выбор', 'Deine Wahl')[lang]} ·{' '}
            <NoteText text={result.label} lang={lang} />
            <br />
            {t('Answer', 'Ответ', 'Lösung')[lang]} ·{' '}
            <strong>
              <NoteText
                text={question.options[question.answer].label}
                lang={lang}
              />
            </strong>
            <br />
            <NoteText text={question.completed} lang={lang} />
            {choice !== question.answer && (
              <>
                <br />
                <NoteText
                  text={question.options[question.answer].feedback}
                  lang={lang}
                />
              </>
            )}
          </>
        )}
      </p>
      <button
        type="button"
        className="primary-button"
        onClick={() => next(task)}
      >
        {t('Next example', 'Следующий пример', 'Nächstes Beispiel')[lang]}
      </button>
    </fieldset>
  );
}
