'use client';
import { useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import type { Lang } from '@/lib/client-store';
import { localizedText as text } from '@/lib/i18n';
import {
  canTie,
  checkRhythm,
  rhythmCells,
  rhythmEvents,
  rhythmTasks,
  type RhythmBar,
  type RhythmCell,
} from '@/lib/rhythm-dictation';
import { useLessonPlayback } from './lesson-listen';
import { RhythmDiagram, RhythmScore } from './rhythm-score';
import './rhythm-dictation.css';

export type RhythmPlayback = {
  playRhythm?: (
    events: ReturnType<typeof rhythmEvents>,
    bpm: number,
  ) => Promise<boolean>;
  stopSound?: () => void;
};

const initial: RhythmBar = { first: 'quarter', second: 'quarter', tie: false };
const beatLabels = {
  first: text('First beat', 'Первая доля', 'Erster Schlag'),
  second: text('Second beat', 'Вторая доля', 'Zweiter Schlag'),
};
const prompts = [
  text('Play the example', 'Слушать пример', 'Beispiel anhören'),
  text('Play my bar', 'Слушать мой такт', 'Meinen Takt anhören'),
];

export function RhythmDictation({
  lang,
  playRhythm,
  stopSound,
  title,
}: { lang: Lang; title: string } & RhythmPlayback) {
  const [index, setIndex] = useState(0);
  const [bpm, setBpm] = useState(60);
  const [bar, setBar] = useState(initial);
  const [diagram, setDiagram] = useState(false);
  const [help, setHelp] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [checked, setChecked] = useState(false);
  const [solution, setSolution] = useState(false);
  const prompt = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const { active, failed, toggle, cancel } = useLessonPlayback(stopSound);
  const audio = playRhythm && stopSound;
  const target = rhythmTasks[index];
  const result = checked ? checkRhythm(target, bar) : null;
  const events = rhythmEvents(target);
  const shown = !audio || diagram;
  const edit = (next: RhythmBar) => {
    cancel();
    setBar(canTie(next) ? next : { ...next, tie: false });
    setChecked(false);
    setSolution(false);
  };
  function nextTask() {
    edit(initial);
    setIndex((index + 1) % rhythmTasks.length);
    setDiagram(false);
    setHelp(0);
    setAssisted(false);
    prompt.current?.focus();
  }
  return (
    <section className="rhythm-dictation" aria-label={title}>
      <div className="rhythm-row">
        <h2 tabIndex={-1} ref={prompt}>
          {title} · {index + 1}/{rhythmTasks.length}
        </h2>
      </div>
      <p>
        {
          text(
            'Build one bar from two quarter-note beats. Keep tapping through rests. On beat two, does a sound begin, continue or give way to silence? This self-check stays out of the practice log.',
            'Соберите такт из двух четвертных долей. Отстукивайте пульс и на паузах. Что приходится на «два» — начало звука, его продолжение или тишина? Ответ в этой самопроверке не записывается в журнал.',
            'Setze einen Takt aus zwei Viertelschlägen zusammen. Klopfe auch in Pausen weiter. Beginnt auf der Zwei ein Ton, klingt er weiter oder ist es still? Diese Selbstkontrolle wird nicht im Übungsprotokoll gespeichert.',
          )[lang]
        }
      </p>
      {audio && (
        <>
          <p>
            {
              text(
                'After two high clicks, listen to the whole bar. Then choose a pattern for each beat. To stop, press the same button again or use Escape.',
                'После двух высоких щелчков прослушайте весь такт. Затем выберите рисунок каждой доли. Остановить звук можно повторным нажатием или клавишей Escape.',
                'Höre nach zwei hohen Klicks den ganzen Takt an. Wähle dann für jeden Schlag ein Muster. Drücke zum Stoppen dieselbe Taste erneut oder Escape.',
              )[lang]
            }
          </p>
          <div className="rhythm-row">
            <label className="rhythm-tempo">
              {
                text(
                  'Quarters per minute',
                  'Четвертей в минуту',
                  'Viertel pro Minute',
                )[lang]
              }
              <select
                value={bpm}
                onChange={(e) => {
                  cancel();
                  setBpm(Number(e.target.value));
                }}
              >
                {[48, 60, 72, 84, 100].map((tempo) => (
                  <option key={tempo}>{tempo}</option>
                ))}
              </select>
            </label>
            {prompts.map((label, i) => (
              <button
                type="button"
                className="secondary-button"
                key={i}
                aria-pressed={active === i}
                onClick={() =>
                  void toggle(i, 0.05 + 240 / bpm, () =>
                    playRhythm(i === 0 ? events : rhythmEvents(bar), bpm),
                  )
                }
              >
                {active === i ? (
                  <Square size={15} aria-hidden="true" />
                ) : (
                  <Play size={15} aria-hidden="true" />
                )}
                {label[lang]}
              </button>
            ))}
          </div>
          {failed && (
            <p role="alert">
              {
                text(
                  'Sound could not start. Try again or use the diagram.',
                  'Звук не запустился. Попробуйте ещё раз или откройте схему.',
                  'Der Ton konnte nicht starten. Versuche es erneut oder nutze die Grafik.',
                )[lang]
              }
            </p>
          )}
          <label className="rhythm-toggle">
            <input
              type="checkbox"
              checked={diagram}
              onChange={() => {
                setAssisted(true);
                setDiagram(!diagram);
              }}
            />
            {
              text(
                'See the example as a diagram',
                'Показать схему примера',
                'Beispiel als Grafik zeigen',
              )[lang]
            }
          </label>
        </>
      )}
      {shown && <RhythmDiagram bar={target} lang={lang} />}
      <fieldset>
        <legend>{text('My bar', 'Мой такт', 'Mein Takt')[lang]} · 2/4</legend>
        <RhythmScore bar={bar} lang={lang} />
        <div className="rhythm-cells">
          {(['first', 'second'] as const).map((beat) => (
            <label key={beat}>
              {beatLabels[beat][lang]}
              <select
                value={bar[beat]}
                onChange={(e) =>
                  edit({ ...bar, [beat]: e.target.value as RhythmCell })
                }
              >
                {Object.entries(rhythmCells).map(([id, cell]) => (
                  <option key={id} value={id}>
                    {cell.label[lang]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <label className="rhythm-toggle">
          <input
            type="checkbox"
            checked={bar.tie}
            disabled={!canTie(bar)}
            onChange={() => edit({ ...bar, tie: !bar.tie })}
          />
          {
            text(
              'Tie the notes across the beat',
              'Соединить ноты на границе долей лигой',
              'Die Noten an der Schlaggrenze mit einem Haltebogen verbinden',
            )[lang]
          }
        </label>
        {!canTie(bar) && (
          <output>
            {
              text(
                'A rest at the boundary breaks the tie. Choose a note on either side.',
                'На границе долей пауза. Для лиги нужны две соседние ноты.',
                'An der Grenze steht eine Pause. Der Haltebogen braucht zwei benachbarte Noten.',
              )[lang]
            }
          </output>
        )}
      </fieldset>
      <div className="rhythm-row">
        <button
          type="button"
          className="primary-button"
          onClick={() => {
            cancel();
            setChecked(true);
            feedback.current?.focus();
          }}
        >
          {text('Check my bar', 'Проверить такт', 'Takt prüfen')[lang]}
        </button>
        {help < 2 && !result?.correct && (
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setAssisted(true);
              setHelp(help + 1);
            }}
          >
            {text('Hint', 'Подсказка', 'Tipp')[lang]} {help + 1}/2
          </button>
        )}
        <button
          type="button"
          className="text-button"
          onClick={() => {
            edit(initial);
            setBpm(60);
          }}
        >
          {
            text(
              'Reset my bar and tempo',
              'Сбросить мой такт и темп',
              'Takt und Tempo zurücksetzen',
            )[lang]
          }
        </button>
      </div>
      {help > 0 && (
        <div aria-live="polite" className="rhythm-hints">
          <p>
            {
              text(
                'Tap two slow beats. For each, count only the sounds that begin within it. A tied note continues without a new attack.',
                'Отстучите две медленные доли. На каждой считайте только начала звуков. По связующей лиге звук продолжается без нового вступления.',
                'Klopfe zwei langsame Schläge. Zähle für jeden nur die neuen Einsätze. Bei einem Haltebogen klingt der Ton ohne neuen Einsatz weiter.',
              )[lang]
            }
          </p>
          {help === 2 && (
            <p>
              {
                text(
                  'New attacks per beat',
                  'Число вступлений по долям',
                  'Neue Einsätze pro Schlag',
                )[lang]
              }{' '}
              · {events.filter((e) => e.start < 12).length} +{' '}
              {events.filter((e) => e.start >= 12).length}
            </p>
          )}
        </div>
      )}
      <div
        tabIndex={-1}
        ref={feedback}
        className="rhythm-feedback"
        aria-live="polite"
      >
        {result && (
          <>
            <p>
              {!result.correct && (
                <strong>
                  {
                    text(
                      'Try again.',
                      'Попробуйте ещё раз.',
                      'Versuche es noch einmal.',
                    )[lang]
                  }{' '}
                </strong>
              )}
              {result.feedback[lang]}
            </p>
            {result.correct && (assisted || !audio) && (
              <p>
                {
                  text(
                    'You used a visual aid or hint. Try the next bar by ear if you can.',
                    'Вы использовали схему, ответ или подсказку. Если можете, попробуйте следующий такт только на слух.',
                    'Du hast eine Grafik, Lösung oder Hilfe genutzt. Versuche den nächsten Takt nach Möglichkeit nur nach Gehör.',
                  )[lang]
                }
              </p>
            )}
          </>
        )}
      </div>
      <div className="rhythm-row">
        {result && !result.correct && (
          <button
            type="button"
            className="secondary-button"
            aria-expanded={solution}
            onClick={() => {
              setAssisted(true);
              setSolution(!solution);
            }}
          >
            {
              (solution
                ? text('Hide solution', 'Скрыть ответ', 'Lösung ausblenden')
                : text('Show solution', 'Показать ответ', 'Lösung zeigen'))[
                lang
              ]
            }
          </button>
        )}
        <button type="button" className="text-button" onClick={nextTask}>
          {text('Next bar', 'Следующий такт', 'Nächster Takt')[lang]} →
        </button>
      </div>
      {solution && <RhythmScore bar={target} lang={lang} />}
    </section>
  );
}
