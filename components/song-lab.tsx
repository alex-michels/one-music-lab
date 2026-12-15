'use client';
import { useId, useRef, useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { localizedText as t } from '@/lib/i18n';
import { pitchName } from '@/lib/notation';
import {
  arrange,
  degreeNotes,
  endings,
  initialTune,
  maps,
  phrase,
  songPlans,
  songTrial,
  syllables,
  trialCount,
  type Letter,
  type Line,
  type SongPlan,
  type Tune,
} from '@/lib/song-form';
import { NoteText } from './note-text';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './song-lab.module.css';

const lineName = t('Line', 'Строка', 'Zeile');
const free = t(
  'Free melody · four notes',
  'Свободная мелодия · четыре ноты',
  'Freie Melodie · vier Töne',
);
const samples = [
  t('Rain y morn ing', 'Ве тер ды шит', 'Wol ken zie hen'),
  t('Sun lit win dows', 'Ли стья слы шат', 'Blät ter tan zen'),
  t('Gold en rain drops', 'Пти цы вто рят', 'Vö gel sin gen'),
];
const scoreLabel = t('Degrees', 'Ступени', 'Stufen');
const missing = t('Choose', 'Выберите', 'Auswählen');
const listening = t(
  'Find the returns',
  'Найдите повторения',
  'Wiederkehr erkennen',
);
const compare = t(
  'Compare the first two notes of each line, then the last two. Match all four for an exact repeat. A changed ending after the same start is A′ here.',
  'Сравните первые две ноты строк, затем последние две. Для точного повтора должны совпасть все четыре. В этом задании одинаковое начало с новым концом обозначено A′.',
  'Vergleiche erst die ersten beiden Töne der Zeilen, dann die letzten beiden. Für eine genaue Wiederholung müssen alle vier übereinstimmen. Gleicher Anfang mit neuem Schluss heißt hier A′.',
);
const compareBass = t(
  'Follow the bass of the last two chords. In this example 4–5 pauses on V. The move 5–1 returns to the tonic.',
  'Проследите за басом последних двух аккордов. Здесь ход 4–5 приводит к остановке на V, ход 5–1 возвращает к тонике.',
  'Verfolge den Bass der letzten zwei Akkorde. Hier hält 4–5 auf V inne. 5–1 kehrt zur Tonika zurück.',
);
function Score({
  lang,
  line,
  title,
  lyrics,
}: {
  lang: Lang;
  line: ReturnType<typeof phrase>;
  title: string;
  lyrics?: string[];
}) {
  return (
    <figure className="workshop-score">
      <Staff lang={lang} pitches={line.pitches} barlines={[1, 3]} />
      <figcaption>
        <strong>{title}</strong> · {scoreLabel[lang]} {line.degrees.join('–')}
        <div className={styles.beats}>
          {line.pitches.map((p, i) => (
            <span key={i}>
              <NoteText lang={lang} text={pitchName(p, lang)} pitch />
              {lyrics && <bdi>{lyrics[i]}</bdi>}
            </span>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

function Trial({
  lang,
  listen,
  stopSound,
  index,
  next,
}: WorkshopProps & { index: number; next: () => void }) {
  const task = songTrial(index);
  const [shown, setShown] = useState(false);
  const [tune, setTune] = useState(false);
  const [chords, setChords] = useState(false);
  const [map, setMap] = useState('');
  const [choice, setChoice] = useState('');
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const [solution, setSolution] = useState(false);
  const correct = checked && map === task.map && choice === task.ending;
  const reveal = correct || solution;
  const visual = shown || !listen || !stopSound;
  const ready = visual || (tune && chords);
  const ending = endings[task.ending];
  return (
    <fieldset>
      <legend>{listening[lang]}</legend>
      <p>
        {
          t(
            'Each line has four equal notes in C major. A starts by rising, B by falling. Map the lines, then identify the final cadence. Play both examples or show the notes.',
            'В строке четыре равных звука. A начинается с восходящего хода, B с нисходящего. Обозначьте строки, затем определите последнюю каденцию. Запустите оба примера или откройте ноты.',
            'Jede Zeile hat vier gleich lange Töne. A beginnt aufwärts, B abwärts. Beschrifte die Zeilen und bestimme die letzte Kadenz. Spiele beide Beispiele oder zeige die Noten.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        {...{ lang, listen, stopSound }}
        steps={task.steps}
        onScheduled={(plan) => {
          if (plan.voicesPerChord) setChords(true);
          else setTune(true);
        }}
      />
      {!visual && !reveal && (
        <button
          className="secondary-button"
          type="button"
          onClick={() => setShown(true)}
        >
          {
            t(
              'Show notes without sound',
              'Открыть ноты без звука',
              'Noten ohne Ton zeigen',
            )[lang]
          }
        </button>
      )}
      {(visual || reveal) && (
        <>
          <div className={styles.rows}>
            {task.lines.map((line, i) => (
              <Score
                lang={lang}
                key={i}
                title={lineName[lang] + ' ' + (i + 1)}
                line={line}
              />
            ))}
          </div>
          <p>
            {
              t(
                'Final bass degrees',
                'Ступени баса в конце',
                'Letzte Bassstufen',
              )[lang]
            }{' '}
            · {ending.bass.join('–')}
          </p>
        </>
      )}
      <div className="workshop-controls">
        <label>
          {t('Line map', 'Схема строк', 'Zeilenschema')[lang]}
          <select
            value={map}
            onChange={(event) => {
              setMap(event.currentTarget.value);
              setChecked(false);
            }}
          >
            <option value="">{missing[lang]}</option>
            {maps.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          {t('Final cadence', 'Последняя каденция', 'Letzte Kadenz')[lang]}
          <select
            value={choice}
            onChange={(event) => {
              setChoice(event.currentTarget.value);
              setChecked(false);
            }}
          >
            <option value="">{missing[lang]}</option>
            <option value="open">{endings.open.label[lang]}</option>
            <option value="closed">{endings.closed.label[lang]}</option>
          </select>
        </label>
      </div>
      <div className="workshop-actions">
        <button
          className="primary-button"
          type="button"
          disabled={!ready || !map || !choice}
          onClick={() => setChecked(true)}
        >
          {t('Check map', 'Проверить схему', 'Schema prüfen')[lang]}
        </button>
        <button
          className="secondary-button"
          type="button"
          aria-expanded={hint}
          onClick={() => setHint(!hint)}
        >
          {t('Hint', 'Подсказка', 'Hinweis')[lang]}
        </button>
        <button
          className="secondary-button"
          type="button"
          onClick={() => {
            setSolution(true);
            setShown(true);
          }}
        >
          {t('Show analysis', 'Показать разбор', 'Analyse anzeigen')[lang]}
        </button>
        <button className="secondary-button" type="button" onClick={next}>
          {t('New tune', 'Другой напев', 'Neue Melodie')[lang]}
        </button>
      </div>
      {hint && (
        <p>
          {compare[lang]} {compareBass[lang]}
        </p>
      )}
      <output>
        {checked &&
          !correct &&
          (map === task.map ? compareBass : compare)[lang]}
        {reveal && (
          <>
            <strong>
              {
                (solution
                  ? t('Analysis', 'Разбор', 'Analyse')
                  : t('Correct', 'Верно', 'Richtig'))[lang]
              }{' '}
              · {task.map}
            </strong>{' '}
            · {ending.label[lang]}.{' '}
            {task.lines.map((line) => line.degrees.join('–')).join(' | ')}.{' '}
            {compareBass[lang]}
          </>
        )}
      </output>
    </fieldset>
  );
}

function Exercise(props: WorkshopProps) {
  const [index, setIndex] = useState(5);
  const title = useRef<HTMLHeadingElement>(null);
  return (
    <>
      <h3 ref={title} tabIndex={-1}>
        {
          t('Listen or read', 'На слух или по нотам', 'Hören oder lesen')[
            props.lang
          ]
        }
      </h3>
      <Trial
        key={index}
        index={index}
        {...props}
        next={() => {
          setIndex(
            (index + 1 + Math.floor(Math.random() * (trialCount - 1))) %
              trialCount,
          );
          title.current?.focus();
        }}
      />
    </>
  );
}

function PhraseEditor({
  letter,
  line,
  lang,
  change,
}: {
  letter: Letter;
  line: Line;
  lang: Lang;
  change: (line: Line) => void;
}) {
  const { degrees } = phrase(line);
  return (
    <fieldset>
      <legend>
        {t('Phrase', 'Фраза', 'Phrase')[lang]} {letter}
      </legend>
      <div className="workshop-controls">
        {degrees.map((value, i) => (
          <label key={i}>
            {letter} · {t('Note', 'Нота', 'Ton')[lang]} {i + 1}
            <select
              className={lang === 'ru' ? 'russian-note-name' : undefined}
              value={value}
              disabled={i > 1 && line.ending !== 'free'}
              onChange={(event) => {
                const notes = [...line.notes];
                notes[i] = Number(event.currentTarget.value);
                change({ ...line, notes });
              }}
            >
              {degreeNotes.map((pitch, n) => (
                <option value={n + 1} key={n}>
                  {n + 1} · {pitchName(pitch, lang)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <label>
        {t('Ending', 'Окончание', 'Schluss')[lang]} {letter}
        <select
          value={line.ending}
          onChange={(event) =>
            change({
              ...line,
              ending: event.currentTarget.value as Line['ending'],
            })
          }
        >
          <option value="free">{free[lang]}</option>
          <option value="open">{endings.open.label[lang]} · 4–5</option>
          <option value="closed">{endings.closed.label[lang]} · 2–1</option>
        </select>
      </label>
    </fieldset>
  );
}

const review = [
  t(
    'Point to one return or contrast. Which notes make it audible?',
    'Укажите один повтор или контраст. Какие ноты позволяют его расслышать?',
    'Zeige eine Wiederholung oder einen Kontrast. Welche Töne machen das hörbar?',
  ),
  t(
    'Speak and sing the words. Which syllable stands out? Does that suit the meaning?',
    'Произнесите и спойте слова. Какой слог выделяется? Подходит ли это по смыслу?',
    'Sprich und singe die Worte. Welche Silbe fällt auf? Passt das zur Bedeutung?',
  ),
  t(
    'Compare two endings. Does the last line invite a reply or bring the song to rest?',
    'Сравните два окончания. Последняя строка зовёт к ответу или даёт ощущение завершения?',
    'Vergleiche zwei Schlüsse. Lädt die letzte Zeile zu einer Antwort ein oder bringt sie das Lied zur Ruhe?',
  ),
  t(
    'Change one detail. What improved? Which version would you keep and why?',
    'Измените одну деталь. Что стало лучше? Какой вариант вы оставите и почему?',
    'Ändere ein Detail. Was ist besser geworden? Welche Fassung behältst du und warum?',
  ),
];

function Composer(props: WorkshopProps) {
  const { lang } = props;
  const [plan, setPlan] = useState<SongPlan>('AB');
  const [tune, setTune] = useState<Tune>(initialTune);
  const [texts, setTexts] = useState<Partial<Record<number, string>>>({});
  const [notes, setNotes] = useState('');
  const { lines, parts, steps, duplicate } = arrange(plan, tune);
  const lyrics = lines.map((_, i) => texts[i] ?? samples[i][lang]);
  const count = lyrics.map((words) => syllables(words).length);
  const complete = count.every((n) => n === 4);
  const title = t('My song', 'Моя песня', 'Mein Lied')[lang];
  const transcript = [
    title + ' · 2/4 · ' + plan,
    ...lines.map(
      (line, i) =>
        line.letter +
        ' · ' +
        line.degrees.join('–') +
        ' · ' +
        (line.ending === 'free' ? free : endings[line.ending].label)[lang] +
        ' · ' +
        lyrics[i],
    ),
    notes,
  ].join('\n');
  return (
    <>
      <h3>
        {
          t(
            'Write two or three lines',
            'Сочините две или три строки',
            'Schreibe zwei oder drei Zeilen',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'Choose a plan. Each letter points to one editable phrase. Repeated A uses the same tune with new words. Treat these letters as a plan. Listen again after editing and decide whether the lines still contrast.',
            'Выберите план. За каждой буквой закреплена одна фраза. При повторе A меняйте слова, музыка сохранится. Буквы отражают замысел. После правок проверьте, остался ли контраст между строками.',
            'Wähle einen Plan. Jeder Buchstabe verweist auf eine bearbeitbare Phrase. Wiederholtes A verwendet dieselbe Melodie mit neuen Worten. Die Buchstaben zeigen die Absicht. Prüfe nach Änderungen, ob die Zeilen noch kontrastieren.',
          )[lang]
        }
      </p>
      <label>
        {t('Song plan', 'План песни', 'Liedplan')[lang]}
        <select
          value={plan}
          onChange={(event) => setPlan(event.currentTarget.value as SongPlan)}
        >
          {songPlans.map((name) => (
            <option value={name} key={name}>
              {name.split('').join(' · ')}
            </option>
          ))}
        </select>
      </label>
      <p>
        {
          t(
            'For your own four-note motive select Free melody and enter its degree numbers. A cadence temporarily supplies the last two notes. Return to Free melody to recover your notes.',
            'Чтобы перенести свой мотив из четырёх нот, выберите свободную мелодию и введите номера ступеней. Каденция временно задаёт две последние ноты. Вернитесь к свободной мелодии, чтобы восстановить свой вариант.',
            'Wähle für dein Viertonmotiv die freie Melodie und gib seine Stufenzahlen ein. Eine Kadenz gibt vorübergehend die letzten beiden Töne vor. Mit der freien Melodie holst du deine Töne zurück.',
          )[lang]
        }
      </p>
      {parts.map((letter) => (
        <PhraseEditor
          key={letter}
          letter={letter}
          lang={lang}
          line={tune[letter]}
          change={(line) => setTune({ ...tune, [letter]: line })}
        />
      ))}
      <output>
        {duplicate &&
          t(
            'Two different letters now sound the same. Keep the intentional repeat or change one opening.',
            'Две разные буквы теперь звучат одинаково. Оставьте намеренный повтор или измените одно начало.',
            'Zwei verschiedene Buchstaben klingen jetzt gleich. Behalte die bewusste Wiederholung oder ändere einen Anfang.',
          )[lang]}
      </output>
      <fieldset>
        <legend>
          {t('Words and melody', 'Слова и мелодия', 'Text und Melodie')[lang]}
        </legend>
        <p>
          {
            t(
              'Use four syllables per line, separated by spaces. Type your own words or sing on la. The sound plays the pitches. Sing the words yourself. The separate chord pairs play more slowly for comparison.',
              'Разделите пробелами четыре слога в каждой строке. Напишите свои слова или пойте на «ла». Прозвучат высоты нот, слова спойте сами. Отдельные пары аккордов звучат медленнее для сравнения.',
              'Trenne vier Silben pro Zeile mit Leerzeichen. Gib eigene Worte ein oder singe auf la. Du hörst die Tonhöhen und singst selbst dazu. Die Akkordpaare erklingen zum Vergleich langsamer.',
            )[lang]
          }
        </p>
        {lines.map((line, i) => (
          <label key={i}>
            {lineName[lang]} {i + 1} · {line.letter}
            <input
              className={styles.input}
              maxLength={100}
              value={lyrics[i]}
              autoComplete="off"
              aria-invalid={count[i] !== 4}
              onChange={(event) =>
                setTexts({ ...texts, [i]: event.currentTarget.value })
              }
            />
            <span>
              {t('Syllable slots', 'Места для слогов', 'Silbenplätze')[lang]} ·{' '}
              {count[i]} / 4
            </span>
          </label>
        ))}
        <output>
          {!complete &&
            t(
              'Check the spaces. Each note needs one written syllable. No automatic syllable detection.',
              'Проверьте пробелы. Каждой ноте нужен один подписанный слог. Автоматического деления на слоги нет.',
              'Prüfe die Leerzeichen. Jede Note braucht eine geschriebene Silbe. Es gibt keine automatische Silbentrennung.',
            )[lang]}
        </output>
        <div className={styles.rows}>
          {lines.map((line, i) => (
            <Score
              lang={lang}
              key={i}
              title={lineName[lang] + ' ' + (i + 1) + ' · ' + line.letter}
              lyrics={count[i] === 4 ? syllables(lyrics[i]) : undefined}
              line={line}
            />
          ))}
        </div>
        <WorkshopPlayback
          key={JSON.stringify(steps)}
          {...props}
          steps={steps}
        />
      </fieldset>
      <fieldset>
        <legend>
          {
            t('Present your song', 'Представьте песню', 'Stelle dein Lied vor')[
              lang
            ]
          }
        </legend>
        <ol className={styles.prompt}>
          {review.map((q) => (
            <li key={q.en}>{q[lang]}</li>
          ))}
        </ol>
        <label>
          {
            t(
              'Your choices and revisions',
              'Ваши решения и правки',
              'Deine Entscheidungen und Änderungen',
            )[lang]
          }
          <textarea
            className={styles.input}
            rows={3}
            maxLength={600}
            value={notes}
            onChange={(event) => setNotes(event.currentTarget.value)}
          />
        </label>
        <p>
          {
            t(
              'There is no automatic artistic grade. Present the score or copy the text below before leaving the lab. This draft stays only in this view.',
              'Художественной оценки программа не ставит. Покажите ноты или скопируйте запись ниже перед уходом из лаборатории. Черновик хранится только в этом окне занятия.',
              'Es gibt keine automatische künstlerische Note. Zeige die Noten oder kopiere den Text vor dem Verlassen des Labors. Der Entwurf bleibt nur in dieser Ansicht.',
            )[lang]
          }
        </p>
        <label>
          {title}
          <textarea
            className={styles.input}
            rows={6}
            readOnly
            value={transcript}
          />
        </label>
      </fieldset>
    </>
  );
}

export function SongLab(props: WorkshopProps) {
  const id = useId();
  return (
    <section className="pitch-workshop" aria-labelledby={id}>
      <h2 id={id}>
        {
          t('A song in miniature', 'Песня в миниатюре', 'Ein Lied im Kleinen')[
            props.lang
          ]
        }
      </h2>
      <p>
        <NoteText
          lang={props.lang}
          text={t(
            'C major · 2/4. Each line spans two bars of quarter notes. Degrees 1 to 8 run from C4 to C5. The vertical strokes separate the bars.',
            '[[до]] мажор · 2/4. В строке два такта четвертями. Ступени от 1 до 8 идут от [[до]] первой октавы до [[до]] второй. Вертикальные черты отделяют такты.',
            'C-Dur · 2/4. Jede Zeile hat zwei Takte mit Viertelnoten. Die Stufen 1 bis 8 reichen von c′ bis c″. Die senkrechten Striche trennen die Takte.',
          )}
        />
      </p>
      <Exercise {...props} />
      <Composer {...props} />
    </section>
  );
}
