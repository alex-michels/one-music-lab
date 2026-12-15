'use client';
import { useEffect, useRef, useState } from 'react';
import { cadence, endings, tonalities, type Mode } from '@/lib/cadences';
import { localizedText as text } from '@/lib/i18n';
import { keyboardPitch, pitchName } from '@/lib/notation';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

export function CadenceLab(props: WorkshopProps) {
  const { lang } = props;
  const [mode, setMode] = useState<Mode>('major');
  const [tonic, setTonic] = useState(7);
  const [ending, setEnding] = useState(0);
  const [round, setRound] = useState(0);
  return (
    <section className="pitch-workshop cadence-lab">
      <h2>
        {
          text(
            'Where does the bass land?',
            'Куда приходит бас?',
            'Wo kommt der Bass an?',
          )[lang]
        }
      </h2>
      <p>
        {
          text(
            'Start with the complete phrase, then follow just the bass. Keep the key and change the ending. Do the two outside voices agree on the last degree?',
            'Сначала послушайте всю фразу, затем проследите за басом. Сохраните тональность и поменяйте окончание. На одной ли ступени остановились крайние голоса?',
            'Höre die ganze Phrase, dann folge nur dem Bass. Behalte die Tonart bei und ändere den Schluss. Enden die Außenstimmen auf derselben Stufe?',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {text('Mode', 'Лад', 'Tongeschlecht')[lang]}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="major">{text('Major', 'Мажор', 'Dur')[lang]}</option>
            <option value="minor">
              {text('Minor', 'Минор', 'Moll')[lang]}
            </option>
          </select>
        </label>
        <label>
          {text('Key', 'Тональность', 'Tonart')[lang]}
          <select
            value={tonic}
            onChange={(e) => setTonic(Number(e.target.value))}
          >
            {tonalities[mode].map((id, i) => (
              <option key={id} value={i}>
                {cadence(mode, i, ending).key[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {text('Cadence', 'Каденция', 'Schluss')[lang]}
          <select
            value={ending}
            onChange={(e) => setEnding(Number(e.target.value))}
          >
            {endings.map(({ label }, i) => (
              <option key={i} value={i}>
                {label[lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setMode('major');
            setTonic(7);
            setEnding(0);
            setRound(round + 1);
          }}
        >
          {
            text('Reset example', 'Сбросить пример', 'Beispiel zurücksetzen')[
              lang
            ]
          }
        </button>
      </div>
      <CadenceExample
        key={[mode, tonic, ending, round].join('/')}
        {...props}
        phrase={cadence(mode, tonic, ending)}
      />
    </section>
  );
}

function CadenceExample({
  phrase,
  ...props
}: WorkshopProps & { phrase: ReturnType<typeof cadence> }) {
  const { lang } = props;
  const { chords, bass, top, palette, result, steps } = phrase;
  const [attempt, setAttempt] = useState<number[] | null>(null);
  const [hint, setHint] = useState(false);
  const [checked, setChecked] = useState(false);
  const prompt = useRef<HTMLParagraphElement>(null);
  const resultOutput = useRef<HTMLOutputElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const practising = attempt !== null;
  const hasPractised = useRef(false);
  useEffect(() => {
    if (practising) {
      hasPractised.current = true;
      if (checked) resultOutput.current!.focus();
      else prompt.current!.focus();
    } else if (hasPractised.current) start.current!.focus();
  }, [practising, checked]);
  const expected = chords.map((chord) => chord.voices[0].midi % 12);
  const firstError = expected.findIndex((pc, i) => pc !== attempt?.[i]);
  const keys = Array.from({ length: 12 }, (_, pc) => {
    const pitch =
      palette.find((chord) => chord.notes[0].midi % 12 === pc)?.notes[0] ??
      keyboardPitch(60 + pc);
    const ru = pitchName(pitch, 'ru');
    return text(
      pitchName(pitch, 'en'),
      '[[' + ru + ']]',
      pitchName(pitch, 'de'),
    );
  });
  const revealed = attempt === null || checked;
  function reset() {
    setAttempt([]);
    setChecked(false);
    setHint(false);
  }
  return (
    <>
      {revealed && (
        <div className="workshop-score">
          <ol className="cadence-chords">
            {chords.map((chord, i) => (
              <li key={i}>
                <strong>{chord.symbol}</strong>{' '}
                <NoteText text={chord.names} lang={lang} />
              </li>
            ))}
          </ol>
          <p>
            {text('Bass', 'Бас', 'Bass')[lang]} —{' '}
            <NoteText text={bass} lang={lang} />
          </p>
          <p>
            {text('Top voice', 'Верхний голос', 'Oberstimme')[lang]} —{' '}
            <NoteText text={top} lang={lang} />
          </p>
          <p>{result.reason[lang]}</p>
        </div>
      )}
      <WorkshopPlayback
        {...props}
        steps={steps}
        key={attempt === null ? 'model' : 'recall'}
      />
      {attempt === null ? (
        <>
          <details>
            <summary>
              {
                text(
                  'All seven triads',
                  'Все семь трезвучий',
                  'Alle sieben Dreiklänge',
                )[lang]
              }
            </summary>
            <p>
              {
                text(
                  'In minor, V and vii° use raised degree 7. The remaining chords here use natural minor.',
                  'В миноре для V и vii° повышена VII ступень. Остальные аккорды в этой таблице взяты из натурального минора.',
                  'In Moll verwenden V und vii° die erhöhte 7. Stufe. Die übrigen Dreiklänge dieser Tabelle stammen aus natürlichem Moll.',
                )[lang]
              }
            </p>
            <ol>
              {palette.map((chord) => (
                <li key={chord.symbol}>
                  {chord.symbol} · <NoteText text={chord.names} lang={lang} />
                </li>
              ))}
            </ol>
          </details>
          <button
            ref={start}
            type="button"
            className="primary-button"
            onClick={reset}
          >
            {
              text(
                'Hide the notes and play the bass',
                'Скрыть ноты и набрать бас',
                'Töne ausblenden und Bass eingeben',
              )[lang]
            }
          </button>
        </>
      ) : (
        <fieldset>
          <legend>
            {
              text(
                'Reconstruct the bass',
                'Восстановите бас',
                'Bass nachbilden',
              )[lang]
            }
          </legend>
          <p ref={prompt} tabIndex={-1}>
            {
              text(
                'Enter one key per chord from memory or by ear. Octave and spelling do not count. The black keys have a raised upper edge.',
                'По памяти или на слух укажите одну клавишу на каждый аккорд. Октава и написание здесь не учитываются. Чёрные клавиши отмечены широкой полосой сверху.',
                'Gib aus dem Gedächtnis oder nach Gehör eine Taste pro Akkord ein. Oktavlage und Schreibweise zählen hier nicht. Schwarze Tasten haben oben einen breiten Rand.',
              )[lang]
            }
          </p>
          <div className="cadence-keys">
            {keys.map((label, pc) => (
              <button
                type="button"
                className={[1, 3, 6, 8, 10].includes(pc) ? 'raised' : ''}
                key={pc}
                aria-disabled={attempt.length === chords.length}
                onClick={() => {
                  if (attempt.length < chords.length)
                    setAttempt([...attempt, pc]);
                }}
              >
                <NoteText text={label} lang={lang} />
              </button>
            ))}
          </div>
          <p aria-live="polite">
            {attempt.length} / {chords.length}
            {attempt.map((pc, i) => (
              <span key={i}>
                {' '}
                · <NoteText text={keys[pc]} lang={lang} />
              </span>
            ))}
          </p>
          {!checked && (
            <div className="workshop-actions">
              <button
                type="button"
                className="secondary-button"
                disabled={!attempt.length}
                onClick={() => setAttempt(attempt.slice(0, -1))}
              >
                {
                  text(
                    'Undo last key',
                    'Убрать последнюю ноту',
                    'Letzte Taste zurücknehmen',
                  )[lang]
                }
              </button>
              <button
                type="button"
                className="text-button"
                disabled={hint}
                onClick={() => setHint(true)}
              >
                {text('Hint', 'Подсказка', 'Hinweis')[lang]}
              </button>
              <button
                type="button"
                className="primary-button"
                disabled={attempt.length !== chords.length}
                onClick={() => setChecked(true)}
              >
                {text('Check bass', 'Проверить бас', 'Bass prüfen')[lang]}
              </button>
            </div>
          )}
          {hint && (
            <p>
              {
                text(
                  'The bass plays these degrees',
                  'Бас идёт по ступеням',
                  'Der Bass spielt diese Stufen',
                )[lang]
              }{' '}
              — {result.degrees.join(' · ')}
            </p>
          )}
          <output ref={resultOutput} tabIndex={-1} aria-live="off">
            {checked &&
              (firstError < 0 ? (
                text(
                  'All bass notes match. Try another key.',
                  'Все ноты баса совпали. Попробуйте другую тональность.',
                  'Alle Basstöne stimmen. Probiere eine andere Tonart.',
                )[lang]
              ) : (
                <>
                  {
                    text(
                      'First difference at chord',
                      'Первое расхождение в аккорде',
                      'Erste Abweichung bei Akkord',
                    )[lang]
                  }{' '}
                  {firstError + 1}.{' '}
                  {text('Root', 'Основной тон', 'Grundton')[lang]}{' '}
                  {chords[firstError].symbol} —{' '}
                  <NoteText text={keys[expected[firstError]]} lang={lang} />.{' '}
                  {result.reason[lang]}
                </>
              ))}
          </output>
          {checked && (
            <button type="button" className="secondary-button" onClick={reset}>
              {text('Try again', 'Повторить', 'Erneut versuchen')[lang]}
            </button>
          )}
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setAttempt(null);
              setChecked(false);
            }}
          >
            {
              text('Back to the score', 'К разбору фразы', 'Zurück zur Phrase')[
                lang
              ]
            }
          </button>
        </fieldset>
      )}
    </>
  );
}
