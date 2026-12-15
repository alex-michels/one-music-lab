'use client';
import { useState } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import { pitchName } from '@/lib/notation';
import {
  backwards,
  barsText,
  beatName,
  contrast,
  majorKeys,
  melodyStep,
  memoryMelody,
  motiveScale,
  newEnding,
  opening,
  type Motive,
  type MotiveKey,
} from '@/lib/motives';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const keyNames = {
  C: t('C major', '[[до]] мажор', 'C-Dur'),
  D: t('D major', '[[ре]] мажор', 'D-Dur'),
  F: t('F major', '[[фа]] мажор', 'F-Dur'),
  G: t('G major', '[[соль]] мажор', 'G-Dur'),
};
const motif = t('Motive', 'Мотив', 'Motiv');
const reply = t('Reply', 'Ответ', 'Antwort');
const target = t('Memory melody', 'Мелодия для запоминания', 'Merkmelodie');
const attempt = t(
  'Your reconstruction',
  'Ваш вариант по памяти',
  'Deine Wiedergabe',
);

function directions(notes: readonly number[], lang: Lang) {
  const words = [
    t('down', 'вниз', 'abwärts'),
    t('same', 'на месте', 'gleich'),
    t('up', 'вверх', 'aufwärts'),
  ];
  return notes
    .slice(1)
    .map((n, i) => words[1 + Math.sign(n - notes[i])][lang])
    .join(', ');
}

type Line = { lang: Lang; tonic: MotiveKey; notes: readonly number[] };
function Score({ lang, tonic, notes, title }: Line & { title: LocalText }) {
  const scale = motiveScale(tonic);
  const width = notes.length * 42;
  const points = notes.map((n, i) => [21 + 42 * i, 102 - 10 * n]);
  return (
    <figure className="workshop-score">
      <figcaption>
        <strong>
          {title[lang]} · {barsText(notes)}
        </strong>
        <p>
          {notes.map((n, i) => (
            <span key={i}>
              {i > 0 && (i % 2 === 0 ? ' | ' : ' – ')}
              <NoteText
                text={pitchName(scale[n - 1], lang)}
                lang={lang}
                pitch
              />
            </span>
          ))}
        </p>
        <p>{directions(notes, lang)}</p>
      </figcaption>
      <svg
        viewBox={`0 0 ${width} 112`}
        width={width * 2}
        aria-hidden="true"
        focusable="false"
      >
        <path
          d={`M0 22 H${width} M0 92 H${width}`}
          stroke="currentColor"
          opacity=".3"
          strokeDasharray="3 3"
        />
        <polyline
          stroke="var(--c-link)"
          strokeWidth="2"
          fill="none"
          points={points.map((p) => p.join(',')).join(' ')}
        />
        {points.map(([x, y], i) => (
          <g key={i}>
            {i % 2 === 1 && i < notes.length - 1 && (
              <path d={`M${x + 21} 6 V108`} stroke="currentColor" />
            )}
            <circle cx={x} cy={y} r={11} fill="var(--c-link)" />
            <text
              x={x}
              y={y + 4}
              fontSize={13}
              textAnchor="middle"
              fill="var(--c-surface)"
            >
              {notes[i]}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

function Pitches({
  lang,
  tonic,
  notes,
  change,
  blank = false,
}: Line & { change: (i: number, value: number) => void; blank?: boolean }) {
  const scale = motiveScale(tonic);
  return (
    <div className="workshop-controls">
      {notes.map((degree, i) => (
        <label key={i}>
          {beatName(i)[lang]}
          <select
            value={degree}
            onChange={(event) => change(i, Number(event.target.value))}
          >
            {blank && (
              <option value={0}>
                {t('Choose', 'Выберите', 'Wählen')[lang]}
              </option>
            )}
            {scale.map((pitch, n) => (
              <option key={n} value={n + 1}>
                {n + 1} · {pitchName(pitch, lang)}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

function Editor({
  lang,
  tonic,
  title,
  notes,
  setNotes,
}: Line & { title: LocalText; notes: Motive; setNotes: (n: Motive) => void }) {
  function edit(i: number, n: number) {
    const changed: [number, number, number, number] = [
      notes[0],
      notes[1],
      notes[2],
      notes[3],
    ];
    changed[i] = n;
    setNotes(changed);
  }
  return (
    <fieldset>
      <legend>{title[lang]}</legend>
      <Pitches {...{ lang, tonic, notes }} change={edit} />
      <Score {...{ lang, tonic, title, notes }} />
    </fieldset>
  );
}

function Composer(props: WorkshopProps) {
  const { lang } = props;
  const [tonic, setTonic] = useState<MotiveKey>('C');
  const [line, setLine] = useState<Motive>(opening);
  const [answer, setAnswer] = useState<Motive>(newEnding(opening));
  const firstDifference = line.findIndex((note, i) => note !== answer[i]);
  const count = line.filter((note, i) => note === answer[i]).length;
  const shift = motiveScale(tonic)[0].midi - 60;
  const ending = answer[3];
  const steps = [
    melodyStep(motif, line, tonic),
    melodyStep(reply, answer, tonic),
    melodyStep(
      t('Motive and reply', 'Мотив и ответ', 'Motiv und Antwort'),
      [...line, ...answer],
      tonic,
    ),
  ];
  return (
    <>
      <p>
        {
          t(
            'In 2/4, each box holds a quarter note. Degrees 1 and 8 are the lower and upper tonic. Read left to right, two beats per bar. Height shows degrees, the vertical line separates bars.',
            'В размере 2/4 каждая ячейка занимает четверть. Числа 1 и 8 обозначают нижнюю и верхнюю тонику. Читайте слева направо по две доли в такте. Высота точек показывает ступени, черта разделяет такты.',
            'Im 2/4-Takt enthält jedes Feld eine Viertelnote. 1 und 8 stehen für den unteren und den oberen Grundton. Lies von links nach rechts, zwei Schläge je Takt. Die Höhe zeigt die Stufe, der Strich trennt Takte.',
          )[lang]
        }
      </p>
      <p>
        {
          t(
            'Change the motive. Try a step, a leap and a return. Build your reply independently or start with a button below. Each button replaces only the reply.',
            'Измените мотив. Попробуйте шаг, скачок и возвращение. Сочините ответ сами или начните с одной из кнопок. Каждая из них заменяет только ответ.',
            'Ändere das Motiv. Probiere einen Schritt, einen Sprung und eine Rückkehr. Erfinde die Antwort frei oder beginne mit einer der Tasten unten. Jede ersetzt nur die Antwort.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {
            t(
              'Transpose both lines',
              'Транспонировать обе строки',
              'Beide Zeilen transponieren',
            )[lang]
          }
          <select
            value={tonic}
            onChange={(e) => setTonic(e.target.value as MotiveKey)}
          >
            {majorKeys.map((k) => (
              <option key={k} value={k}>
                {keyNames[k][lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setLine(opening);
            setAnswer(newEnding(opening));
            setTonic('C');
          }}
        >
          {
            t(
              'Reset both lines',
              'Сбросить обе строки',
              'Beide Zeilen zurücksetzen',
            )[lang]
          }
        </button>
      </div>
      <output>
        <NoteText lang={lang} text={keyNames[tonic]} /> ·{' '}
        <NoteText
          lang={lang}
          text={t(
            `Semitones above C major +${shift}. The degree numbers stay the same.`,
            `Полутонов вверх от [[до]] мажора +${shift}. Номера ступеней сохраняются.`,
            `Halbtöne über C-Dur +${shift}. Die Stufenzahlen bleiben gleich.`,
          )}
        />
      </output>
      <Editor
        {...{ lang, tonic }}
        notes={line}
        title={motif}
        setNotes={setLine}
      />
      <div className="workshop-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => setAnswer(line)}
        >
          {t('Repeat exactly', 'Повторить точно', 'Genau wiederholen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setAnswer(newEnding(line))}
        >
          {
            t(
              'Change last note',
              'Изменить последний звук',
              'Schlusston ändern',
            )[lang]
          }
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setAnswer(backwards(line))}
        >
          {t('Read backwards', 'Прочитать с конца', 'Rückwärts lesen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setAnswer(contrast(line))}
        >
          {t('Contrast the opening', 'Начать иначе', 'Anders beginnen')[lang]}
        </button>
      </div>
      <Editor
        {...{ lang, tonic }}
        notes={answer}
        title={reply}
        setNotes={setAnswer}
      />
      <output aria-atomic="true">
        {firstDifference === -1
          ? t(
              'Exact repeat. Every beat matches.',
              'Точный повтор. Все доли совпали.',
              'Genaue Wiederholung. Alle Schläge stimmen überein.',
            )[lang]
          : t(
              `Matching beats ${count}/4. First change at ${beatName(firstDifference).en.toLowerCase()}.`,
              `Совпало долей ${count} из 4. Первое изменение. ${beatName(firstDifference).ru}.`,
              `Gleiche Schläge ${count}/4. Erste Änderung in ${beatName(firstDifference).de}.`,
            )[lang]}{' '}
        {ending === 1 || ending === 8
          ? t(
              'The reply reaches a tonic. Does it feel settled here?',
              'Ответ приходит к тонике. Слышите ли вы здесь завершение?',
              'Die Antwort erreicht einen Grundton. Empfindest du hier Ruhe?',
            )[lang]
          : t(
              `The reply ends on degree ${ending}. Compare it with an ending on 1.`,
              `Последняя ступень ответа — ${ending}. Сравните с окончанием на первой ступени.`,
              `Die Antwort endet auf Stufe ${ending}. Vergleiche mit einem Schluss auf Stufe 1.`,
            )[lang]}
      </output>
      <WorkshopPlayback
        {...props}
        key={tonic + line.join('') + answer.join('')}
        steps={steps}
      />
      <h3>
        {
          t(
            'Review your four bars',
            'Оцените свои четыре такта',
            'Prüfe deine vier Takte',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'There is no single best reply. Try two endings and defend your choice in your own words. Use all three checks.',
            'Единственного лучшего ответа нет. Сравните две концовки и объясните свой выбор своими словами. Проверьте себя по трём вопросам.',
            'Es gibt verschiedene gute Antworten. Vergleiche zwei Schlüsse und begründe deine Wahl in eigenen Worten. Nutze alle drei Fragen.',
          )[lang]
        }
      </p>
      <ol className="workshop-score">
        <li>
          {
            t(
              'Which group returns? Point to the matching beats or a familiar direction.',
              'Какая группа звуков вернулась? Покажите совпавшие доли или знакомое направление движения.',
              'Welche Gruppe kehrt zurück? Zeige gleiche Schläge oder eine vertraute Bewegungsrichtung.',
            )[lang]
          }
        </li>
        <li>
          {
            t(
              'Where does the reply surprise you? If it is identical, change one note and trace the difference.',
              'Где ответ звучит неожиданно? Если всё совпало, замените одну ноту и проследите за изменением.',
              'Wo überrascht dich die Antwort? Ist alles gleich, ändere einen Ton und verfolge den Unterschied.',
            )[lang]
          }
        </li>
        <li>
          {
            t(
              'Where would you pause? Name the final degree and decide whether you want the music to continue.',
              'Где вы остановитесь? Назовите последнюю ступень и решите, хочется ли продолжения.',
              'Wo würdest du innehalten? Nenne die letzte Stufe und entscheide, ob die Musik weitergehen soll.',
            )[lang]
          }
        </li>
      </ol>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'For your song, write down both rows of four numbers before leaving. Choose C major to try them in the next lab. These edits are temporary.',
            'Для своей песни выпишите обе строки по четыре числа, прежде чем уйти со страницы. Выберите [[до]] мажор, чтобы попробовать их в следующей лаборатории. При выходе правки не сохраняются.',
            'Notiere für dein Lied beide Reihen mit je vier Zahlen, bevor du diese Seite verlässt. Wähle C-Dur für den Versuch im nächsten Labor. Diese Änderungen sind vorübergehend.',
          )}
        />
      </p>
    </>
  );
}

function Recall({
  bars,
  index,
  ...props
}: WorkshopProps & { bars: number; index: number }) {
  const { lang } = props;
  const melody = memoryMelody(bars, index);
  const [visible, show] = useState(false);
  const [draft, setDraft] = useState(() => melody.map(() => 0 as number));
  const [hint, setHint] = useState(0);
  const [checked, check] = useState(false);
  const missing = draft.indexOf(0);
  const complete = missing === -1;
  const different = melody.findIndex((note, i) => note !== draft[i]);
  const steps = [melodyStep(target, melody, 'C')];
  if (complete) steps.push(melodyStep(attempt, draft, 'C'));
  function update(i: number, n: number) {
    setDraft(draft.map((v, j) => (j === i ? n : v)));
    check(false);
  }
  function feedback() {
    if (!complete) {
      const spot = beatName(missing);
      return t(
        `Fill the next empty beat. ${spot.en}.`,
        `Заполните пустую долю. ${spot.ru}.`,
        `Ergänze den nächsten leeren Schlag. ${spot.de}.`,
      );
    }
    if (different === -1) {
      return t(
        `All ${bars} bars match. Name a group you remembered, then try another melody.`,
        `Все такты совпали (${bars}). Назовите группу звуков, которая запомнилась, и попробуйте другую мелодию.`,
        `Alle ${bars} Takte stimmen. Benenne eine Gruppe, die du dir gemerkt hast, und probiere eine andere Melodie.`,
      );
    }
    const spot = beatName(different);
    const got = draft[different],
      wanted = melody[different];
    return t(
      `${spot.en}. You entered ${got}. The model has ${wanted}. Tap this bar, correct it and check again.`,
      `${spot.ru}. У вас ${got}, в образце ${wanted}. Простучите такт, исправьте и проверьте снова.`,
      `${spot.de}. Bei dir steht ${got}, in der Vorlage ${wanted}. Klopfe diesen Takt, verbessere ihn und prüfe erneut.`,
    );
  }
  return (
    <>
      <WorkshopPlayback
        {...props}
        key={complete ? draft.join('') : 'model'}
        steps={steps}
      />
      <div className="workshop-actions">
        <button
          type="button"
          className="secondary-button"
          aria-expanded={visible}
          onClick={() => {
            show(!visible);
            check(false);
          }}
        >
          {visible
            ? t(
                'Hide and recall',
                'Скрыть и вспомнить',
                'Ausblenden und erinnern',
              )[lang]
            : t('Read the melody', 'Прочитать мелодию', 'Melodie lesen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          disabled={hint === 2}
          onClick={() => setHint(hint + 1)}
        >
          {t('Hint', 'Подсказка', 'Hinweis')[lang]} · {hint}/2
        </button>
      </div>
      {visible && <Score lang={lang} tonic="C" notes={melody} title={target} />}
      <output aria-atomic="true">
        {hint > 0 && (
          <p>
            {t('Directions', 'Направления', 'Richtungen')[lang]} ·{' '}
            {directions(melody, lang)}
          </p>
        )}
        {hint === 2 && (
          <p>
            {
              t(
                'First beat of each bar',
                'Первая доля каждого такта',
                'Erster Schlag jedes Takts',
              )[lang]
            }{' '}
            · {melody.filter((_, i) => i % 2 === 0).join(' | ')}
          </p>
        )}
      </output>
      {!visible && (
        <>
          <fieldset>
            <legend>{attempt[lang]}</legend>
            <Pitches
              lang={lang}
              tonic="C"
              notes={draft}
              change={update}
              blank
            />
            {complete && (
              <Score lang={lang} tonic="C" notes={draft} title={attempt} />
            )}
          </fieldset>
          <div className="workshop-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => check(true)}
            >
              {
                t(
                  'Check from memory',
                  'Проверить по памяти',
                  'Wiedergabe prüfen',
                )[lang]
              }
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setDraft(melody.map(() => 0));
                check(false);
                setHint(0);
              }}
            >
              {
                t(
                  'Retry this melody',
                  'Повторить эту мелодию',
                  'Diese Melodie erneut üben',
                )[lang]
              }
            </button>
          </div>
          <output>{checked && feedback()[lang]}</output>
        </>
      )}
    </>
  );
}

export function MotiveLab(props: WorkshopProps) {
  const { lang } = props;
  const [bars, setBars] = useState(2);
  const [index, setIndex] = useState(0);
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'Write two bars and a reply',
            'Сочините два такта и ответ',
            'Schreibe zwei Takte und eine Antwort',
          )[lang]
        }
      </h2>
      <Composer {...props} />
      <h3>
        {
          t(
            'Melody from memory',
            'Мелодия по памяти',
            'Melodie aus dem Gedächtnis',
          )[lang]
        }
      </h3>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'A separate melody in C major, starting on 1. Each beat is a quarter note. Listen if sound is on, or read the line and hide it. Group the notes into patterns, then enter the degrees. Changing length or melody clears this attempt.',
            'Здесь своя мелодия в [[до]] мажоре с первой ступени. На каждую долю приходится четверть. Если звук включён, послушайте мелодию или прочитайте и скройте запись. Объедините звуки в группы, затем введите ступени. При смене длины или мелодии попытка сбросится.',
            'Eine eigene Melodie in C-Dur mit Stufe 1 am Anfang. Jeder Schlag dauert eine Viertelnote. Höre bei eingeschaltetem Ton zu oder lies die Zeile und blende sie aus. Bilde Gruppen und gib die Stufen ein. Eine andere Länge oder Melodie löscht diesen Versuch.',
          )}
        />
      </p>
      <div className="workshop-controls">
        <label>
          {
            t(
              'Bars to remember',
              'Сколько тактов запомнить',
              'Anzahl der Takte',
            )[lang]
          }
          <select
            value={bars}
            onChange={(event) => {
              setBars(Number(event.target.value));
              setIndex(index + 1);
            }}
          >
            {[2, 3, 4].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setIndex(index + 1)}
        >
          {t('New melody', 'Новая мелодия', 'Neue Melodie')[lang]}
        </button>
      </div>
      <output>
        {t('Melody', 'Мелодия', 'Melodie')[lang]} {index + 1} · {bars} × 2/4
      </output>
      <Recall key={index} {...props} bars={bars} index={index} />
    </section>
  );
}
