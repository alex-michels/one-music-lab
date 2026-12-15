'use client';
import { useEffect, useRef, useState } from 'react';
import { localizedText as text } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import {
  checkMetre,
  goals,
  metreTasks,
  metres,
  positions,
  type Metre,
  type Position,
} from '@/lib/metre-lab';
import './metre-lab.css';

const heading = text(
  'Six eighths, two ways to count',
  'Шесть восьмых и два способа счёта',
  'Sechs Achtel, zwei Zählweisen',
);
const signatureName = text('Time signature', 'Размер', 'Taktart');
const slot = text('Position', 'Позиция', 'Stelle');
const restLabel = text('Rest', 'Пауза', 'Pause');
const restAt = text('Rest at position', 'Пауза на позиции', 'Pause an Stelle');

// Visual guide only. No audio clock, latency measurement or timed assessment.
// A single pass is bounded to two bars. A stopped guide never resumes on return.
function MetreDiagram({ lang }: { lang: Lang }) {
  const [signature, setSignature] = useState<Metre>('3/4');
  const [frame, setFrame] = useState<number | null>(null);
  const active = frame !== null;
  const metre = metres[signature];
  useEffect(() => {
    if (frame === null) return;
    const timer = window.setTimeout(
      () => setFrame(frame === 11 ? null : frame + 1),
      400,
    );
    const stop = () => setFrame(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') stop();
    };
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [frame]);
  return (
    <>
      <fieldset className="metre-controls">
        <legend>{signatureName[lang]}</legend>
        {(['3/4', '6/8'] as const).map((s) => (
          <button
            key={s}
            type="button"
            className="secondary-button"
            aria-pressed={signature === s}
            onClick={() => {
              setSignature(s);
              setFrame(null);
            }}
          >
            {s}
          </button>
        ))}
      </fieldset>
      <p aria-live="polite">{metre.reading[lang]}</p>
      <figure>
        <div className="metre-bar" aria-hidden="true">
          {positions.map((n) => (
            <div
              className="metre-slot"
              key={n}
              data-beat={metre.starts.includes(n)}
              data-current={
                frame !== null && n === (frame % positions.length) + 1
              }
            >
              <span>{n}</span>
              <i />
            </div>
          ))}
        </div>
        <figcaption className="metre-key">
          <strong>
            {signature} · {metre.grouping}
          </strong>
          <span>
            {text('Tap on', 'Отстучите позиции', 'Klopfe auf')[lang]}{' '}
            {metre.starts.join(', ')}
          </span>
        </figcaption>
      </figure>
      <div className="metre-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => setFrame(active ? null : 0)}
        >
          {
            (active
              ? text('Stop diagram', 'Остановить показ', 'Anzeige stoppen')
              : text(
                  'Show two bars silently',
                  'Показать два такта без звука',
                  'Zwei Takte lautlos anzeigen',
                ))[lang]
          }
        </button>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setFrame(null);
            setSignature('3/4');
          }}
        >
          {text('Reset diagram', 'Сбросить схему', 'Grafik zurücksetzen')[lang]}
        </button>
      </div>
    </>
  );
}

const solved = {
  all: text(
    'The pulse continues through the rest.',
    'Во время паузы пульс сохраняется.',
    'Der Puls geht in der Pause weiter.',
  ),
  sounded: text(
    'You kept the group starts where notes sound and left out the silent one.',
    'Вы отметили звучащие начала групп и пропустили беззвучное.',
    'Du hast die klingenden Gruppenanfänge markiert und den stummen ausgelassen.',
  ),
  downbeat: text(
    'The first position carries the most weight, even during a rest.',
    'Первая позиция — главная опора такта даже во время паузы.',
    'Die erste Stelle trägt das größte Gewicht, auch in einer Pause.',
  ),
};

function MetrePractice({ lang }: { lang: Lang }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Position[]>([]);
  const [hint, setHint] = useState(false);
  const [checked, setChecked] = useState(false);
  const prompt = useRef<HTMLParagraphElement>(null);
  const task = metreTasks[index];
  const result = checked ? checkMetre(task, selected) : null;
  return (
    <>
      <h2>
        {
          text(
            'Keep the pulse through a rest',
            'Сохраните пульс на паузе',
            'Halte den Puls in einer Pause',
          )[lang]
        }
      </h2>
      <p>
        {
          text(
            'Each position in this bar lasts one eighth. On the buttons a dot means a new note and a dash means a rest. Keep the pulse going through the rest. If the third eighth in 3/4 is a rest, tap on 1, 3 and 5. When singing just the beat starts, sing on 1 and 5.',
            'Каждая позиция в такте длится одну восьмую. Точка на кнопке означает начало ноты, а тире — паузу. Пульс на паузе сохраняется. Например, если третья восьмая в размере 3/4 — пауза, отстучите 1, 3 и 5. Если петь только начала долей, голос вступит на 1 и 5.',
            'Jede Stelle im Takt dauert eine Achtel. Ein Punkt auf der Taste bedeutet einen neuen Ton, ein Strich eine Pause. Der Puls bleibt auch dort spürbar. Steht im 3/4-Takt an dritter Stelle eine Pause, klopfe auf 1, 3 und 5. Singst du nur die Anfänge der Zählzeiten, setzt du auf 1 und 5 ein.',
          )[lang]
        }
      </p>
      <fieldset className="metre-practice">
        <legend>
          {
            text(
              'Mark the positions',
              'Отметьте позиции',
              'Markiere die Stellen',
            )[lang]
          }{' '}
          · {index + 1}/{metreTasks.length}
        </legend>
        <p tabIndex={-1} ref={prompt}>
          <strong>
            {task.signature} · {restAt[lang]} {task.rest}
          </strong>{' '}
          {goals[task.target][lang]}
        </p>
        <div className="metre-choice">
          {positions.map((n) => {
            const marked = selected.includes(n);
            return (
              <button
                key={n}
                type="button"
                aria-label={`${slot[lang]} ${n}${n === task.rest ? ' · ' + restLabel[lang] : ''}`}
                aria-pressed={marked}
                onClick={() => {
                  setChecked(false);
                  setSelected(
                    marked ? selected.filter((x) => x !== n) : [...selected, n],
                  );
                }}
              >
                <span>{n}</span>
                <span aria-hidden="true">{n === task.rest ? '—' : '●'}</span>
              </button>
            );
          })}
        </div>
        <div className="metre-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={() => setChecked(true)}
          >
            {
              text('Check positions', 'Проверить позиции', 'Auswahl prüfen')[
                lang
              ]
            }
          </button>
          <button
            className="text-button"
            type="button"
            aria-expanded={hint}
            onClick={() => setHint(!hint)}
          >
            {
              (hint
                ? text('Hide hint', 'Скрыть подсказку', 'Hinweis ausblenden')
                : text(
                    'Show a hint',
                    'Показать подсказку',
                    'Hinweis anzeigen',
                  ))[lang]
            }
          </button>
        </div>
        {hint && (
          <p className="metre-hint">
            {
              (task.target === 'downbeat'
                ? text(
                    'Begin at the left bar line, including any silence.',
                    'Считайте от левой тактовой черты, даже если такт начинается с паузы.',
                    'Zähle vom linken Taktstrich an, auch wenn dort eine Pause steht.',
                  )
                : metres[task.signature].hint)[lang]
            }
          </p>
        )}
        <output>
          {result &&
            (result.correct ? (
              <>
                <strong>
                  {text('Correct', 'Верно', 'Richtig')[lang]} ·{' '}
                  {result.expected.join(', ')}
                </strong>{' '}
                {solved[task.target][lang]}
              </>
            ) : (
              <>
                <strong>
                  {slot[lang]} {result.position}.
                </strong>{' '}
                {result.feedback[lang]}
              </>
            ))}
        </output>
        {result?.correct && (
          <button
            className="primary-button"
            type="button"
            onClick={() => {
              setIndex((index + 1) % metreTasks.length);
              setSelected([]);
              setChecked(false);
              setHint(false);
              prompt.current?.focus();
            }}
          >
            {
              (index + 1 === metreTasks.length
                ? text('Repeat the set', 'Повторить серию', 'Reihe wiederholen')
                : text('Next measure', 'Следующий такт', 'Nächster Takt'))[lang]
            }
          </button>
        )}
      </fieldset>
    </>
  );
}

export function MetreLab({ lang }: { lang: Lang }) {
  return (
    <section className="metre-lab" aria-label={heading[lang]}>
      <h2>{heading[lang]}</h2>
      <p>
        {
          text(
            'Tap a steady pulse. Each tap marks a beat. Give the first beat of each group more weight. The repeating pattern is the meter. In Western staff notation one such group fills a measure (bar). Vertical bar lines separate measures. The first beat is the downbeat.',
            'Отстукивайте равномерный пульс. Каждый удар отмечает долю. Выделяйте первую долю каждой группы. Такое повторяющееся чередование сильных и слабых долей образует метр. В европейской нотной записи одна такая группа составляет такт. Такты отделяют вертикальными тактовыми чертами. Первая доля такта — сильная.',
            'Klopfe einen gleichmäßigen Puls. Jeder Schlag markiert eine Zählzeit. Gib der ersten Zählzeit jeder Gruppe mehr Gewicht. Dieses wiederkehrende Muster ist das Metrum. In der westlichen Notenschrift bildet eine solche Gruppe einen Takt. Senkrechte Taktstriche trennen die Takte. Das größte Gewicht liegt auf der Eins.',
          )[lang]
        }
      </p>
      <p>
        {
          text(
            'The two numbers of a time signature are stacked in a score. Here we write them with a slash. In both examples a full bar lasts six eighths. Keep each eighth equally long. Count all six positions and tap only where a large dot begins a group. The largest dot marks the downbeat.',
            'Размер в нотах обозначают двумя числами одно над другим. Здесь они записаны через косую черту. В обоих примерах полный такт длится шесть восьмых. Сохраняйте одинаковую длительность восьмой. Считайте все шесть позиций и стучите только на крупных точках в начале групп. Самая большая точка — сильная доля.',
            'Die beiden Zahlen der Taktart stehen in den Noten übereinander. Hier schreiben wir sie mit einem Schrägstrich. Ein voller Takt dauert in beiden Beispielen sechs Achtel. Halte die Achtel gleich lang. Zähle alle sechs Stellen und klopfe nur an den großen Punkten am Gruppenanfang. Der größte Punkt markiert die Eins.',
          )[lang]
        }
      </p>
      <MetreDiagram lang={lang} />
      <p>
        {
          text(
            'Switch the time signature. With equal eighth lengths, the bar lasts just as long. The taps change from three pairs to two groups of three. In English, simple and compound describe how the beat divides. The Russian tradition also counts how many simple groups form the bar, so it can describe 6/8 as six small beats in two groups.',
            'Смените размер, сохранив длительность восьмой. Время такта прежнее, а вместо трёх пар получаются две тройки. В русской теории сложный метр 6/8 складывается из двух групп по 3/8. В англоязычной теории simple и compound указывают на деление крупной доли на две или три части. Поэтому 6/8 там называют compound duple — две крупные доли с тройным делением.',
            'Wechsle die Taktart bei gleich langen Achteln. Die Taktdauer bleibt gleich. Aus drei Paaren werden zwei Dreiergruppen. Die englischen Begriffe simple und compound bezeichnen die Zweier- oder Dreierteilung der Zählzeit. Die russische Tradition betrachtet auch die Zusammensetzung des Taktes aus einfachen Gruppen und zählt in 6/8 sechs kleine Einheiten in zwei Gruppen.',
          )[lang]
        }
      </p>
      <MetrePractice lang={lang} />
      <details>
        <summary>
          {
            text(
              'Sources for meter',
              'Источники о метре',
              'Quellen zum Metrum',
            )[lang]
          }
        </summary>
        <a
          className="source-link"
          href="https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.09%3A_Simple_Meter_and_Time_Signatures"
          target="_blank"
          rel="noreferrer"
        >
          Open Music Theory 2e · §1.9 · Simple Meter and Time Signatures
        </a>
        <a
          className="source-link"
          href="https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.10%3A_Compound_Meter_and_Time_Signatures"
          target="_blank"
          rel="noreferrer"
        >
          Open Music Theory 2e · §1.10 · Compound Meter and Time Signatures
        </a>
        <a
          className="source-link"
          href="https://www.lehrklaenge.de/PHP/Grundlagen/TaktartenEigenschaften.php"
          target="_blank"
          rel="noreferrer"
        >
          Lehrklänge · Der 3/4-Takt im Vergleich mit dem 6/8-Takt
        </a>
        <p>
          В. А. Вахромеев · Элементарная теория музыки · Музгиз, 1961 · §§18–19
        </p>
      </details>
    </section>
  );
}
