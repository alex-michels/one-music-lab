'use client';

import { useRef, useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { localizedText as text } from '@/lib/i18n';
import {
  intervalForms,
  intervalName,
  intervalRoots,
  intervalQuestion,
  intervalSteps,
  intervalFeedback,
  writtenInterval,
  type IntervalId,
  type IntervalRoot,
  type IntervalMode,
  type Operation,
  type WrittenInterval,
  type Register,
  type Timbre,
} from '@/lib/interval-workshop';
import { pitchLabel, pitchName } from '@/lib/notation';
import { NoteText } from './note-text';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const operations = {
  plain: text('Original', 'Исходный интервал', 'Ausgangsintervall'),
  invert: text(
    'Raise the lower note',
    'Поднять нижний звук',
    'Tiefen Ton anheben',
  ),
  expand: text(
    'Raise the upper note',
    'Поднять верхний звук',
    'Hohen Ton anheben',
  ),
};

const modes = {
  lab: text('Explore', 'Исследование', 'Erkunden'),
  read: text('Read the notes', 'Чтение нот', 'Noten lesen'),
  invert: text('Inversion', 'Обращение', 'Umkehrung'),
  expand: text('Add an octave', 'Добавить октаву', 'Oktave ergänzen'),
  ear: text('By ear', 'На слух', 'Nach Gehör'),
  key: text('In a major key', 'В мажоре', 'In Dur'),
};

const prompts = {
  read: text(
    'Name the written interval. Two spellings can sound identical.',
    'Назовите записанный интервал. Два варианта записи могут звучать одинаково.',
    'Benenne das notierte Intervall. Zwei Schreibweisen können gleich klingen.',
  ),
  invert: text(
    'Which interval results if you move the lower note up an octave?',
    'Какой интервал получится, если поднять нижний звук на октаву?',
    'Welches Intervall entsteht, wenn du den tiefen Ton um eine Oktave anhebst?',
  ),
  expand: text(
    'Which interval results if you move the upper note up an octave?',
    'Какой интервал получится, если поднять верхний звук на октаву?',
    'Welches Intervall entsteht, wenn du den hohen Ton um eine Oktave anhebst?',
  ),
  ear: text(
    'Find the distance by ear. Try both notes together, then sing them in turn. Use the names offered for each distance. Six semitones count as a tritone here.',
    'Определите расстояние на слух. Возьмите звуки вместе и пропойте их по очереди. Для каждого расстояния дан один вариант названия. Шесть полутонов здесь называем тритоном.',
    'Bestimme den Abstand nach Gehör. Höre beide Töne zusammen und singe sie dann einzeln. Für jeden Abstand gibt es eine Bezeichnung. Sechs Halbtöne heißen hier Tritonus.',
  ),
  key: text(
    'Establish the key with degrees 1, 3, 5, 8, 1. Which two degrees follow, and what interval do they form? Degree 8 is the higher tonic.',
    'Настройтесь на тональность по ступеням 1, 3, 5, 8, 1. Какие две ступени звучат дальше и какой интервал они образуют? 8 — верхняя тоника.',
    'Präge dir die Tonart mit den Stufen 1, 3, 5, 8, 1 ein. Welche zwei Stufen folgen, welches Intervall bilden sie? 8 ist die obere Tonika.',
  ),
};

const hints = {
  read: text(
    'Count both endpoints on the staff. Accidentals change the distance in semitones.',
    'Сосчитайте ступени по нотному стану, включая обе крайние. Знаки альтерации меняют число полутонов.',
    'Zähle beide Endpunkte im Notensystem mit. Versetzungszeichen ändern den Abstand in Halbtönen.',
  ),
  invert: text(
    'Subtract the interval number from 9. Swap major with minor and augmented with diminished. Perfect stays perfect.',
    'Вычтите число ступеней из 9. Большие и малые меняются местами, как и увеличенные с уменьшёнными. Чистые остаются чистыми.',
    'Ziehe die Intervallzahl von 9 ab. Tausche groß mit klein und übermäßig mit vermindert. Rein bleibt rein.',
  ),
  expand: text(
    'Add seven to the number and keep the quality. An expanded unison reaches the octave itself.',
    'Прибавьте семь к числу ступеней и сохраните качество. Из примы получится октава.',
    'Addiere sieben zur Intervallzahl und behalte die Qualität bei. Aus der Prime wird eine Oktave.',
  ),
  ear: text(
    'Trace the two pitches on the staff and compare their distance with a third or fifth.',
    'Найдите оба звука на стане. Сравните расстояние между ними с терцией или квинтой.',
    'Verfolge die Töne im Notenbild. Vergleiche den Abstand mit einer Terz oder Quinte.',
  ),
  key: text(
    'Find both pitches in the numbered scale. Read from left to right, counting the tonic as 1.',
    'Найдите оба звука в гамме. Читайте слева направо, начиная с тоники под номером 1.',
    'Suche beide Töne in der Tonleiter. Lies von links nach rechts und beginne bei der Tonika als Stufe 1.',
  ),
};

function counts(interval: WrittenInterval, lang: Lang) {
  return (
    text('Number', 'Число ступеней', 'Stufenzahl')[lang] +
    ' ' +
    interval.number +
    ' · ' +
    text('Semitones', 'Полутонов', 'Halbtöne')[lang] +
    ' ' +
    interval.semitones
  );
}

function Score({
  interval,
  lang,
  named,
}: {
  interval: WrittenInterval;
  lang: Lang;
  named: boolean;
}) {
  const [low, high] = interval.pitches;
  return (
    <figure className="workshop-score">
      <Staff
        pitches={interval.pitches}
        lang={lang}
        space={12}
        clef={high.midi < 60 ? 'bass' : 'treble'}
      />
      <figcaption>
        <NoteText pitch text={pitchLabel(low, lang)} lang={lang} /> →{' '}
        <NoteText pitch text={pitchLabel(high, lang)} lang={lang} />
        {named && (
          <p>
            <strong>{intervalName(interval)[lang]}</strong> ·{' '}
            {counts(interval, lang)}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

function Calculation({
  before,
  after,
  operation,
  lang,
}: {
  before: WrittenInterval;
  after: WrittenInterval;
  operation: 'invert' | 'expand';
  lang: Lang;
}) {
  return (
    <p>
      {text('Number', 'Число ступеней', 'Stufenzahl')[lang]}{' '}
      {operation === 'invert' ? `9 − ${before.number}` : `${before.number} + 7`}{' '}
      = {after.number}
      {' · '}
      {text('Semitones', 'Полутонов', 'Halbtöne')[lang]}{' '}
      {operation === 'invert'
        ? `12 − ${before.semitones}`
        : `${before.semitones} + 12`}{' '}
      = {after.semitones}
    </p>
  );
}

type Settings = WorkshopProps & { register: Register; wave: Timbre };

function Explore({ register, wave, ...player }: Settings) {
  const { lang } = player;
  const [root, setRoot] = useState<IntervalRoot>('C');
  const [id, setId] = useState<IntervalId>('M3');
  const [operation, setOperation] = useState<Operation>('plain');
  const before = writtenInterval(root, register, id);
  const after = writtenInterval(root, register, id, operation);
  return (
    <>
      <fieldset>
        <legend>
          {text('Starting note', 'Исходная нота', 'Ausgangston')[lang]}
        </legend>
        <div className="workshop-actions">
          {intervalRoots.map((note) => (
            <button
              type="button"
              className={root === note ? 'primary-button' : 'secondary-button'}
              key={note}
              aria-pressed={root === note}
              onClick={() => setRoot(note)}
            >
              <NoteText
                pitch
                lang={lang}
                text={pitchName(
                  writtenInterval(note, register, 'P1').pitches[0],
                  lang,
                )}
              />
            </button>
          ))}
        </div>
        <div className="workshop-controls">
          <label>
            {text('Interval', 'Интервал', 'Intervall')[lang]}
            <select
              value={id}
              onChange={(e) => setId(e.target.value as IntervalId)}
            >
              {Object.entries(intervalForms).map(([key, value]) => (
                <option key={key} value={key}>
                  {intervalName(value)[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {text('Octave shift', 'Перенос на октаву', 'Oktavversetzung')[lang]}
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value as Operation)}
            >
              {Object.entries(operations).map(([key, label]) => (
                <option key={key} value={key}>
                  {label[lang]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>
      <p>
        {
          text(
            'Read from low to high. Compare a minor third with an augmented second. Then move just one note and check how the number changes.',
            'Читайте снизу вверх. Сравните малую терцию с увеличенной секундой. Затем перенесите один из звуков и проверьте, как изменилось число ступеней.',
            'Lies von tief nach hoch. Vergleiche eine kleine Terz mit einer übermäßigen Sekunde. Versetze dann nur einen Ton und prüfe, wie sich die Stufenzahl ändert.',
          )[lang]
        }
      </p>
      <div aria-live="polite">
        <Score interval={before} lang={lang} named />
        {operation !== 'plain' && (
          <>
            <Calculation
              before={before}
              after={after}
              operation={operation}
              lang={lang}
            />
            <Score interval={after} lang={lang} named />
          </>
        )}
      </div>
      {player.listen && player.stopSound && operation !== 'plain' && (
        <p>
          {
            text(
              'Playback follows the last staff.',
              'Кнопки воспроизводят последний нотный пример.',
              'Du hörst das letzte Notenbeispiel.',
            )[lang]
          }
        </p>
      )}
      <WorkshopPlayback
        key={[root, id, operation, register, wave].join('-')}
        {...player}
        steps={intervalSteps(after, wave)}
      />
    </>
  );
}

function Challenge({
  mode,
  index,
  register,
  wave,
  ...player
}: Settings & {
  mode: IntervalMode;
  index: number;
}) {
  const { lang } = player;
  const [help, setHelp] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const question = intervalQuestion(mode, index, register);
  const { given, answer, label } = question.picked;
  const result = choice === null ? null : intervalFeedback(question, choice);
  const done = revealed || !!result?.correct;
  const oral = mode === 'ear' || mode === 'key';
  const sound = !!(player.listen && player.stopSound);
  const notation = !oral || !sound || help > 0 || done;
  const transformed = mode === 'invert' || mode === 'expand';
  return (
    <>
      <h3>
        {modes[mode][lang]} · {index + 1}
      </h3>
      {(!oral || sound) && <p>{prompts[mode][lang]}</p>}
      {mode === 'key' && (
        <p>
          {
            text('Major scale from', 'Мажорная гамма от', 'Durtonleiter ab')[
              lang
            ]
          }{' '}
          <NoteText
            lang={lang}
            pitch
            text={pitchLabel(question.scale[0], lang)}
          />
        </p>
      )}
      {oral && !sound && (
        <p>
          {mode === 'key'
            ? text(
                'Silent version. Find both notes in the numbered scale, then choose the degrees and interval.',
                'Вариант без звука. Найдите обе ноты в гамме, затем выберите номера ступеней и интервал.',
                'Stille Übung. Suche beide Töne in der Tonleiter und wähle Stufen und Intervall.',
              )[lang]
            : text(
                'Silent version. Find the distance from the notes below. Six semitones count as a tritone here.',
                'Вариант без звука. Определите расстояние по нотам. Шесть полутонов здесь называем тритоном.',
                'Stille Übung. Bestimme den Abstand anhand der Noten. Sechs Halbtöne heißen hier Tritonus.',
              )[lang]}
        </p>
      )}
      {mode === 'key' && notation && (
        <p className="workshop-score">
          {question.scale.map((note, i) => (
            <span key={note.midi}>
              {i > 0 && ' · '}
              {i + 1}{' '}
              <NoteText lang={lang} pitch text={pitchName(note, lang)} />
            </span>
          ))}
        </p>
      )}
      {notation && <Score interval={given} named={done} lang={lang} />}
      <WorkshopPlayback
        {...player}
        key={wave}
        steps={intervalSteps(
          given,
          wave,
          mode === 'key' ? question.scale : undefined,
        )}
      />
      <fieldset>
        <legend>
          {
            text('Choose an answer', 'Выберите ответ', 'Wähle eine Antwort')[
              lang
            ]
          }
        </legend>
        <div className="workshop-actions">
          {question.options.map((option, i) => (
            <button
              type="button"
              key={option.label.en}
              className="secondary-button"
              aria-pressed={choice === i}
              disabled={done}
              onClick={() => setChoice(i)}
            >
              {option.label[lang]}
            </button>
          ))}
        </div>
        <output>
          {result && !revealed && result.feedback[lang]}
          {done && <strong> {label[lang]}</strong>}
        </output>
        {done && transformed && (
          <>
            <Calculation
              before={given}
              after={answer}
              operation={mode}
              lang={lang}
            />
            <Score interval={answer} lang={lang} named />
            <WorkshopPlayback
              {...player}
              key={wave + '-result'}
              steps={intervalSteps(answer, wave)}
            />
          </>
        )}
        {!done && (
          <div className="workshop-actions">
            {help < 2 && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => setHelp(help + 1)}
              >
                {oral && help === 0 && sound
                  ? text('Show notation', 'Показать ноты', 'Noten zeigen')[lang]
                  : text('Hint', 'Подсказка', 'Hinweis')[lang]}{' '}
                {help + 1}/2
              </button>
            )}
            {result && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => setRevealed(true)}
              >
                {
                  text('Show solution', 'Показать решение', 'Lösung zeigen')[
                    lang
                  ]
                }
              </button>
            )}
          </div>
        )}
        {help > 0 && !done && (
          <p aria-live="polite">
            {hints[mode][lang]} {help > 1 && counts(given, lang)}
          </p>
        )}
      </fieldset>
    </>
  );
}

export function IntervalWorkshop(props: WorkshopProps) {
  const { lang } = props;
  const [mode, setMode] = useState<IntervalMode | 'lab'>('lab');
  const [index, setIndex] = useState(0);
  const [register, setRegister] = useState<Register>(4);
  const [wave, setWave] = useState<Timbre>('triangle');
  const heading = useRef<HTMLHeadingElement>(null);
  const settings = { ...props, register, wave };
  return (
    <section className="pitch-workshop">
      <h2 tabIndex={-1} ref={heading}>
        {
          text(
            'Interval workshop',
            'Практикум по интервалам',
            'Intervallwerkstatt',
          )[lang]
        }
      </h2>
      <div className="workshop-controls">
        <label>
          {text('Activity', 'Задание', 'Aufgabe')[lang]}
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as typeof mode);
              setIndex(0);
            }}
          >
            {Object.entries(modes).map(([key, value]) => (
              <option key={key} value={key}>
                {value[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {text('Starting octave', 'Исходная октава', 'Ausgangsoktave')[lang]}
          <select
            value={register}
            onChange={(e) => setRegister(Number(e.target.value) as Register)}
          >
            <option value="3">
              {text('Octave 3', 'Малая октава', 'Kleine Oktave')[lang]}
            </option>
            <option value="4">
              {text('Octave 4', 'Первая октава', 'Eingestrichene Oktave')[lang]}
            </option>
          </select>
        </label>
        {props.listen && props.stopSound && (
          <label>
            {text('Timbre', 'Тембр', 'Klangfarbe')[lang]}
            <select
              value={wave}
              onChange={(e) => setWave(e.target.value as Timbre)}
            >
              <option value="sine">
                {text('Sine', 'Синусоида', 'Sinus')[lang]}
              </option>
              <option value="triangle">
                {text('Triangle', 'Треугольная волна', 'Dreieck')[lang]}
              </option>
            </select>
          </label>
        )}
      </div>
      {mode === 'lab' ? (
        <Explore {...settings} />
      ) : (
        <>
          <Challenge
            key={[mode, index, register].join('-')}
            {...settings}
            mode={mode}
            index={index}
          />
          <div className="workshop-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setIndex((index + 1) % 80);
                heading.current?.focus();
              }}
            >
              {
                text(
                  'Next interval',
                  'Следующий интервал',
                  'Nächstes Intervall',
                )[lang]
              }{' '}
              →
            </button>
          </div>
        </>
      )}
    </section>
  );
}
