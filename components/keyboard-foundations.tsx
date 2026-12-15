'use client';
import { useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import type { Lang } from '@/lib/client-store';
import { localizedText as text } from '@/lib/i18n';
import {
  keyPositions,
  keyQuestions,
  listeningPatterns,
} from '@/lib/keyboard-foundations';
import type { ListenPlan } from '@/lib/lesson-listening';
import { keyboardPitch, pitchName } from '@/lib/notation';
import { LessonListen } from './lesson-listen';
import { NoteText } from './note-text';
import './keyboard-foundations.css';

type Props = {
  lang: Lang;
  listen?: (plan: ListenPlan) => Promise<void>;
  stopSound?: () => void;
};

const copy = {
  keys: text(
    'Find a white key',
    'Найдите белую клавишу',
    'Finde die weiße Taste',
  ),
  landmarks: text(
    'Pitch rises to the right on a piano. Find the black keys in groups of two and three. The white key just left of the pair is C. Move one white key to the right for D. Start just left of the group of three for F.',
    'На фортепиано вправо звуки становятся выше. Найдите чёрные клавиши по две и по три. Сразу слева от пары находится [[до]]. Следующая белая клавиша справа — [[ре]]. Сразу слева от тройки находится [[фа]].',
    'Am Klavier werden die Töne nach rechts höher. Suche die schwarzen Tasten in Zweier- und Dreiergruppen. Direkt links von der Zweiergruppe liegt C. Die nächste weiße Taste rechts davon ist D. Direkt links von der Dreiergruppe liegt F.',
  ),
  find: text(
    'Select the key for',
    'Выберите клавишу для ноты',
    'Wähle die Taste für',
  ),
  hint: text(
    'Show a keyboard clue',
    'Подсказка для поиска клавиши',
    'Tastenhinweis anzeigen',
  ),
  hide: text(
    'Hide the keyboard clue',
    'Скрыть подсказку о клавише',
    'Tastenhinweis ausblenden',
  ),
  chosen: text('You chose', 'Вы выбрали', 'Du hast gewählt'),
  lower: text(
    'Try further left.',
    'Попробуйте левее.',
    'Versuche es weiter links.',
  ),
  higher: text(
    'Try further right.',
    'Попробуйте правее.',
    'Versuche es weiter rechts.',
  ),
  right: text('Correct.', 'Верно.', 'Richtig.'),
  nextKey: text('Another key', 'Другая клавиша', 'Andere Taste'),
  events: text('Count the sounds', 'Сосчитайте звуки', 'Zähle die Töne'),
  example: text(
    'Imagine playing C, C, E. Each press starts a sound, so there are three starts. The pitch changes only on the third sound. Holding C down would give just one start.',
    'Представьте, что вы играете [[до]], [[до]], [[ми]]. С каждым нажатием начинается звук. Всего звуков три, а высота меняется только на третьем. Если просто удерживать [[до]], получится один звук.',
    'Stell dir vor, du spielst C, C, E. Mit jedem Anschlag beginnt ein Ton. Du hörst also drei Einsätze. Erst beim dritten Ton ändert sich die Tonhöhe. Wenn du das C gedrückt hältst, hörst du nur einen Einsatz.',
  ),
  task: text(
    'Listen or read the pattern from left to right. Each block is a new sound. A higher block means a higher pitch. All notes are in octave 4.',
    'Послушайте пример или прочтите схему слева направо. Каждый блок — новый звук. Чем выше блок, тем выше звук. Все ноты в первой октаве.',
    'Höre die Folge oder lies sie von links nach rechts. Jeder Block steht für einen neuen Ton. Je höher der Block, desto höher der Ton. Alle Töne liegen in der eingestrichenen Oktave.',
  ),
  show: text('Show the pattern', 'Показать схему', 'Tonfolge anzeigen'),
  conceal: text('Hide the pattern', 'Скрыть схему', 'Tonfolge ausblenden'),
  count: text(
    'How many sounds start?',
    'Сколько раз начинается звук?',
    'Wie viele Einsätze hörst oder siehst du?',
  ),
  tooFew: text(
    'Count again. Tap once for each start, including repetitions.',
    'Звуков больше. Отстучите каждое начало, включая повторы.',
    'Es sind mehr. Klopfe bei jedem Einsatz mit, auch bei Wiederholungen.',
  ),
  tooMany: text(
    'That is too many. Count the starts and leave out the gaps.',
    'Звуков меньше. Считайте только начала звуков, пропускайте паузы.',
    'Es sind weniger. Zähle die Einsätze und lasse die Pausen aus.',
  ),
  countRight: text(
    'Correct. Every repeat has its own start.',
    'Верно. Каждый повтор тоже считается.',
    'Richtig. Jede Wiederholung hat einen eigenen Einsatz.',
  ),
  when: text(
    'On which sound does the pitch first change?',
    'На каком звуке высота впервые меняется?',
    'Bei welchem Ton ändert sich die Tonhöhe zum ersten Mal?',
  ),
  same: text('No change', 'Без изменений', 'Keine Änderung'),
  earlier: text(
    'You missed an earlier change. Compare each sound with the first one.',
    'Высота изменилась раньше. Сравните каждый звук с первым.',
    'Die Tonhöhe wechselt schon früher. Vergleiche jeden Ton mit dem ersten.',
  ),
  repeated: text(
    'That sound still repeats the first pitch. Check the rest.',
    'Этот звук ещё повторяет первый по высоте. Проверьте остальные.',
    'Dieser Ton hat noch die erste Tonhöhe. Prüfe die übrigen Töne.',
  ),
  unison: text(
    'The same key starts every sound.',
    'Каждый звук начинается на одной и той же клавише.',
    'Jeder Ton beginnt auf derselben Taste.',
  ),
  up: text(
    'The pitch goes up.',
    'Звук становится выше.',
    'Der Ton wird höher.',
  ),
  down: text(
    'The pitch goes down.',
    'Звук становится ниже.',
    'Der Ton wird tiefer.',
  ),
  nextPattern: text('Another pattern', 'Другой пример', 'Andere Tonfolge'),
  reset: text('Start again', 'Начать заново', 'Von vorn beginnen'),
};

function KeyQuestion({ lang, index }: { lang: Lang; index: number }) {
  const { keys, target } = keyQuestions[index];
  const [picked, setPicked] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const solved = picked === target;
  const targetPitch = keyboardPitch(target);
  const position = keyPositions[targetPitch.letter][lang];

  return (
    <fieldset>
      <legend aria-live="polite">
        {copy.find[lang]}{' '}
        <NoteText lang={lang} text={pitchName(targetPitch, lang)} pitch />
      </legend>
      <div className="kf-piano">
        {keys.map((pitch, i) => {
          const label = pitchName(pitch, lang);
          const location = keyPositions[pitch.letter][lang];
          const selected = picked === pitch.midi;
          const shown = solved || selected;
          return (
            <div className="kf-key" key={pitch.midi}>
              <button
                type="button"
                aria-label={shown ? label + ' · ' + location : location}
                aria-pressed={selected}
                aria-disabled={solved}
                onClick={() => {
                  if (!solved) setPicked(pitch.midi);
                }}
              >
                {shown && <NoteText lang={lang} text={label} pitch />}
              </button>
              {keys[i + 1]?.midi - pitch.midi === 2 && (
                <span aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>
      <output>
        {solved ? (
          <>
            {copy.right[lang]} {position}.
          </>
        ) : (
          picked !== null && (
            <>
              {copy.chosen[lang]}{' '}
              <NoteText
                lang={lang}
                text={pitchName(keyboardPitch(picked), lang)}
                pitch
              />
              . {picked < target ? copy.higher[lang] : copy.lower[lang]}
            </>
          )
        )}
      </output>
      {!solved && (
        <div>
          <button
            type="button"
            className="text-button"
            aria-expanded={hint}
            onClick={() => setHint(!hint)}
          >
            {(hint ? copy.hide : copy.hint)[lang]}
          </button>
          {hint && <p>{position}.</p>}
        </div>
      )}
    </fieldset>
  );
}

function PatternQuestion({
  lang,
  listen,
  stopSound,
  index,
}: Props & { index: number }) {
  const pattern = listeningPatterns[index];
  const { midis, firstChange } = pattern;
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [change, setChange] = useState<number | null>(null);
  const solved = change === firstChange;
  const audio = listen && stopSound;
  return (
    <>
      {audio && (
        <>
          <LessonListen
            topic="note-names"
            sequence={pattern}
            lang={lang}
            play={listen}
            stop={stopSound}
          />
          {!solved && (
            <button
              type="button"
              className="text-button"
              onClick={() => setVisible(!visible)}
              aria-expanded={visible}
            >
              {(visible ? copy.conceal : copy.show)[lang]}
            </button>
          )}
        </>
      )}
      {(visible || !audio || solved) && (
        <ol className="kf-trace" role="list">
          {midis.map((midi, i) => {
            const pitch = keyboardPitch(midi);
            return (
              <li
                key={i}
                style={{ paddingBottom: pitch.letter * 6 }}
                data-change={solved && i + 1 === firstChange}
              >
                <span>
                  <NoteText lang={lang} text={pitchName(pitch, lang)} pitch />
                </span>
              </li>
            );
          })}
        </ol>
      )}
      <fieldset>
        <legend>{copy.count[lang]}</legend>
        <div className="kf-choices">
          {[2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === count}
              onClick={() => {
                setCount(n);
                if (n !== midis.length) setChange(null);
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <output>
          {count !== null &&
            (count === midis.length
              ? copy.countRight
              : count < midis.length
                ? copy.tooFew
                : copy.tooMany)[lang]}
        </output>
      </fieldset>
      {count === midis.length && (
        <fieldset>
          <legend>{copy.when[lang]}</legend>
          <div className="kf-choices">
            {[...midis.slice(1).map((_, i) => i + 2), 0].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={n === change}
                onClick={() => setChange(n)}
              >
                {n || copy.same[lang]}
              </button>
            ))}
          </div>
          <output>
            {solved ? (
              <>
                {copy.right[lang]}{' '}
                {firstChange === 0 ? (
                  copy.unison[lang]
                ) : (
                  <>
                    {
                      (midis[firstChange - 1] > midis[0] ? copy.up : copy.down)[
                        lang
                      ]
                    }{' '}
                    <NoteText
                      lang={lang}
                      text={pitchName(keyboardPitch(midis[0]), lang)}
                      pitch
                    />
                    {' → '}
                    <NoteText
                      lang={lang}
                      text={pitchName(
                        keyboardPitch(midis[firstChange - 1]),
                        lang,
                      )}
                      pitch
                    />
                  </>
                )}
              </>
            ) : (
              change !== null &&
              (firstChange && (change === 0 || firstChange < change)
                ? copy.earlier
                : copy.repeated)[lang]
            )}
          </output>
        </fieldset>
      )}
    </>
  );
}

export function KeyboardFoundations(props: Props) {
  const { lang } = props;
  const [keyIndex, setKeyIndex] = useState(0);
  const [patternIndex, setPatternIndex] = useState(0);
  const [reset, setReset] = useState(0);
  const keysHeading = useRef<HTMLHeadingElement>(null);
  const patternHeading = useRef<HTMLHeadingElement>(null);
  return (
    <section className="keyboard-foundations">
      <h2 tabIndex={-1} ref={keysHeading}>
        {copy.keys[lang]}
      </h2>
      <p>
        <NoteText lang={lang} text={copy.landmarks} />
      </p>
      <KeyQuestion
        lang={lang}
        key={'key-' + reset + '-' + keyIndex}
        index={keyIndex}
      />
      <button
        type="button"
        className="secondary-button"
        onClick={() => {
          setKeyIndex((keyIndex + 1) % keyQuestions.length);
          keysHeading.current?.focus();
        }}
      >
        {copy.nextKey[lang]} <ArrowRight size={16} aria-hidden="true" />
      </button>
      <h2 tabIndex={-1} ref={patternHeading}>
        {copy.events[lang]}
      </h2>
      <p>
        <NoteText lang={lang} text={copy.example} />
      </p>
      <p>{copy.task[lang]}</p>
      <PatternQuestion
        key={'pattern-' + reset + '-' + patternIndex}
        index={patternIndex}
        {...props}
      />
      <div className="kf-choices">
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setPatternIndex((patternIndex + 1) % listeningPatterns.length);
            patternHeading.current?.focus();
          }}
        >
          {copy.nextPattern[lang]} <ArrowRight size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setKeyIndex(0);
            setPatternIndex(0);
            setReset(reset + 1);
            keysHeading.current?.focus();
          }}
        >
          <RotateCcw size={16} aria-hidden="true" /> {copy.reset[lang]}
        </button>
      </div>
    </section>
  );
}
