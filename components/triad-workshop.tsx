'use client';
import { useId, useRef, useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { chordQualities } from '@/lib/chords';
import { localizedText as text } from '@/lib/i18n';
import { experimentTonics, pitchLabel, pitchName } from '@/lib/notation';
import {
  anotherTriad,
  namedPitch,
  questions,
  triadResult,
  triadSpellings,
  triadSteps,
  triadSymbol,
  triadTasks,
  triadTypes,
  voiceTriad,
  type TriadField,
  type TriadMode,
  type TriadSettings,
  type VoicedTriad,
} from '@/lib/triad-workshop';
import { NoteText } from './note-text';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const members = [
  text('Root', 'Основной тон', 'Grundton'),
  text('Third', 'Терцовый тон', 'Terzton'),
  text('Fifth', 'Квинтовый тон', 'Quintton'),
];
const positions = [
  text('Root position', 'Основной вид', 'Grundstellung'),
  text(
    'First inversion',
    'Первое обращение · секстаккорд',
    'Erste Umkehrung · Sextakkord',
  ),
  text(
    'Second inversion',
    'Второе обращение · квартсекстаккорд',
    'Zweite Umkehrung · Quartsextakkord',
  ),
];
const compact = text(
  'As close as possible',
  'Как можно ближе',
  'So eng wie möglich',
);
const spread = text(
  'Lift the middle voice one octave',
  'Средний голос на октаву выше',
  'Mittlere Stimme eine Oktave höher',
);
const modes = {
  read: text('Read the notes', 'По нотам', 'Noten lesen'),
  build: text('Build from a symbol', 'По обозначению', 'Nach Symbol aufbauen'),
  ear: text('By ear', 'На слух', 'Nach Gehör'),
};
const instructions = {
  read: text(
    'Name the triad by its root and quality. Which member is in the bass and which is at the top?',
    'Назовите основной тон и вид трезвучия. Определите, какой аккордовый тон в басу, а какой наверху.',
    'Bestimme Grundton und Art des Dreiklangs. Welcher Akkordton liegt im Bass, welcher oben?',
  ),
  build: text(
    'Choose the three written note names from low to high. Start with the indicated bass and use the spacing given here. You do not need octave numbers.',
    'Выберите названия трёх нот снизу вверх с нужными знаками. Начните с баса и учтите указанное расположение. Октавы называть не нужно.',
    'Wähle die drei Notennamen mit den richtigen Vorzeichen von unten nach oben. Beginne beim Bass und beachte die vorgegebene Lage. Oktavangaben sind nicht nötig.',
  ),
  ear: text(
    'The root is given. Play all three notes in order or together before checking. What type of triad is this? Which chord member do you hear at the bottom?',
    'Основной тон дан. До проверки запустите три звука по очереди или вместе. Какое это трезвучие? Какой аккордовый тон слышен внизу?',
    'Der Grundton ist gegeben. Spiele vor der Prüfung die drei Töne nacheinander oder zusammen. Welche Dreiklangsart hörst du? Welcher Akkordton klingt ganz unten?',
  ),
};
const hints = {
  read: text(
    'Keep the lowest and highest notes in mind. Rearrange the note names so each skips a letter. The bottom of that stack is the root.',
    'Запомните нижний и верхний звуки. Поставьте названия нот через одну ступень. В основании такого ряда окажется основной тон.',
    'Merke dir den tiefsten und den höchsten Ton. Ordne die Notennamen in Terzen. Unten im Stapel steht der Grundton.',
  ),
  build: text(
    'Read the root first. No suffix means major, m minor, dim diminished and + augmented. Start with the notes in thirds, then move the bass into place.',
    'Сначала прочтите основной тон. Без суффикса трезвучие мажорное, с m минорное, с dim уменьшённое, с + увеличенное. Соберите терции и поставьте нужный звук в бас.',
    'Lies zuerst den Grundton. Ohne Zusatz gilt Dur, m bedeutet Moll, dim vermindert und + übermäßig. Schichte die Terzen und setze dann den richtigen Ton in den Bass.',
  ),
  ear: text(
    'Compare the first two tones of “Root, then bass”. Are they the same, a third apart or a fifth apart? In the rising example, match each note to the root, allowing for octave shifts.',
    'В примере «Основной тон, затем бас» сравните два звука. Они совпадают или между ними терция либо квинта? В восходящем примере сравните каждый звук с основным, учитывая переносы на октаву.',
    'Vergleiche bei „Grundton, dann Basston“ die beiden Töne. Hörst du denselben Ton, eine Terz oder eine Quinte? Beziehe beim Aufstieg jeden Ton auf den Grundton und beachte Oktavversetzungen.',
  ),
};
const labels = {
  root: members[0],
  quality: text('Triad quality', 'Вид трезвучия', 'Dreiklangsart'),
  bass: text(
    'Member in the bass',
    'Аккордовый тон в басу',
    'Akkordton im Bass',
  ),
  top: text(
    'Member at the top',
    'Верхний аккордовый тон',
    'Oberster Akkordton',
  ),
  lowNote: text('Lowest note', 'Нижняя нота', 'Tiefster Ton'),
  middleNote: text('Middle note', 'Средняя нота', 'Mittlerer Ton'),
  highNote: text('Highest note', 'Верхняя нота', 'Höchster Ton'),
};
const spelling = text(
  'Check the spelling and order. Fit the notes as close as possible above the bass first. If asked to lift the middle voice, it becomes the new top.',
  'Проверьте знаки и порядок нот. Сначала поставьте звуки как можно ближе над басом. Если нужно поднять средний голос на октаву, он окажется верхним.',
  'Prüfe Vorzeichen und Reihenfolge. Setze die Töne zunächst so dicht wie möglich über den Bass. Soll die mittlere Stimme eine Oktave höher klingen, wird sie zur Oberstimme.',
);
const feedback = {
  root: hints.read,
  quality: text(
    'Compare both thirds in the stack. Major has 4 + 3 semitones, minor 3 + 4, diminished 3 + 3 and augmented 4 + 4.',
    'Сравните обе терции в ряду. В мажорном трезвучии 4 + 3 полутона, в минорном 3 + 4, в уменьшённом 3 + 3, в увеличенном 4 + 4.',
    'Vergleiche beide Terzen im Stapel. Dur hat 4 + 3 Halbtöne, Moll 3 + 4, vermindert 3 + 3 und übermäßig 4 + 4.',
  ),
  bass: text(
    'Compare the lowest sound with the root. A third above it gives first inversion, a fifth gives second inversion.',
    'Сравните нижний звук с основным тоном. Если он выше на терцию, это первое обращение, на квинту — второе.',
    'Vergleiche den tiefsten Ton mit dem Grundton. Eine Terz darüber ergibt die erste Umkehrung, eine Quinte die zweite.',
  ),
  top: text(
    'Find the highest sounding note in the stack of thirds. Which place does it occupy there?',
    'Найдите самый высокий из исходных звуков в ряду терций. Каким по счёту он там стоит?',
    'Suche den höchsten klingenden Ton im Terzenstapel. An welcher Stelle steht er dort?',
  ),
  lowNote: text(
    'The slash specifies the bass. Without a slash, start on the root. Keep its accidental.',
    'За косой чертой указан бас. Без черты начните с основного тона. Сохраните его знак альтерации.',
    'Hinter dem Schrägstrich steht der Bass. Ohne Schrägstrich beginne auf dem Grundton. Behalte das Vorzeichen bei.',
  ),
  middleNote: spelling,
  highNote: spelling,
  missing: text(
    'Choose an answer in each field.',
    'Заполните все поля ответа.',
    'Wähle in jedem Feld eine Antwort.',
  ),
  correct: text(
    'Correct. Compare your reasoning with the analysis.',
    'Верно. Сравните своё решение с разбором.',
    'Richtig. Vergleiche deinen Lösungsweg mit der Analyse.',
  ),
  solution: text(
    'Worked solution. Try a new triad on your own.',
    'Разбор. Попробуйте следующее трезвучие самостоятельно.',
    'Musterlösung. Versuche den nächsten Dreiklang selbstständig.',
  ),
};

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
  pitch,
}: {
  label: string;
  value: string;
  options: readonly (readonly [T, string])[];
  onChange: (choice: T) => void;
  pitch?: boolean;
}) {
  return (
    <label>
      {label}
      <select
        value={value}
        className={pitch && value ? 'russian-note-name' : undefined}
        onChange={(event) => onChange(event.currentTarget.value as T)}
      >
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

function choices(lang: Lang) {
  const pitches = triadSpellings.map(
    (name) => [name, namedPitch(name, lang)] as const,
  );
  const roles = members.map((member, i) => [String(i), member[lang]] as const);
  return {
    root: experimentTonics.map(
      (name) => [name, namedPitch(name, lang)] as const,
    ),
    quality: triadTypes.map((key) => [key, chordQualities[key][lang]] as const),
    bass: roles,
    top: roles,
    lowNote: pitches,
    middleNote: pitches,
    highNote: pitches,
  };
}

type TriadProps = { chord: VoicedTriad; lang: Lang };

function Score({ chord, lang }: TriadProps) {
  return (
    <figure className="workshop-score">
      <Staff pitches={chord.voices} lang={lang} />
      <figcaption>
        {
          text(
            'Arpeggio, low to high',
            'Арпеджио снизу вверх',
            'Arpeggio von unten nach oben',
          )[lang]
        }
        {chord.voices.map((pitch) => (
          <span key={pitch.midi}>
            {' '}
            · <NoteText text={pitchLabel(pitch, lang)} lang={lang} pitch />
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

function Analysis({ chord, lang }: TriadProps) {
  return (
    <p aria-live="polite">
      <strong>{triadSymbol(chord, lang)}</strong> ·{' '}
      {chordQualities[chord.quality][lang]} · {positions[chord.inversion][lang]}
      <br />
      {text('In thirds', 'По терциям', 'In Terzen')[lang]}
      {chord.members.map((pitch) => (
        <span key={pitch.midi}>
          {' '}
          · <NoteText text={pitchName(pitch, lang)} lang={lang} pitch />
        </span>
      ))}
      {' · '}
      {chord.steps[1]} + {chord.steps[2] - chord.steps[1]} = {chord.steps[2]}{' '}
      {text('semitones', 'полутонов', 'Halbtöne')[lang]}
      <br />
      {labels.bass[lang]} — {members[chord.inversion][lang]} ·{' '}
      {labels.top[lang]} — {members[chord.roles[2]][lang]}
    </p>
  );
}

function Lab({ lang, listen, stopSound }: WorkshopProps) {
  const [settings, set] = useState<TriadSettings>({
    tonic: 'C',
    quality: 'major',
    inversion: 0,
    spread: false,
  });
  const chord = voiceTriad(settings);
  const options = choices(lang);
  return (
    <fieldset>
      <legend>
        {
          text(
            'Compare voicings',
            'Сравните расположения',
            'Lagen vergleichen',
          )[lang]
        }
      </legend>
      <p>
        {
          text(
            'Start with three close voices. Put the third in the bass. Now lift just the middle voice. Which note moves to the top? Does the chord symbol change?',
            'Начните с трёх ближайших звуков. Поставьте терцовый тон в бас. Теперь поднимите только средний голос. Какая нота окажется наверху? Изменится ли обозначение аккорда?',
            'Beginne mit drei eng liegenden Stimmen. Setze die Terz in den Bass. Hebe nun nur die mittlere Stimme an. Welcher Ton liegt oben? Ändert sich das Akkordsymbol?',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <Choice
          label={labels.root[lang]}
          value={settings.tonic}
          options={options.root}
          pitch={lang === 'ru'}
          onChange={(tonic) => set({ ...settings, tonic })}
        />
        <Choice
          label={labels.quality[lang]}
          value={settings.quality}
          options={options.quality}
          onChange={(quality) => set({ ...settings, quality })}
        />
        <Choice
          label={labels.bass[lang]}
          value={String(settings.inversion)}
          options={options.bass}
          onChange={(bass) => set({ ...settings, inversion: Number(bass) })}
        />
        <Choice
          label={text('Spacing', 'Расположение', 'Stimmabstände')[lang]}
          value={settings.spread ? 'spread' : 'compact'}
          options={[
            ['compact', compact[lang]],
            ['spread', spread[lang]],
          ]}
          onChange={(choice) =>
            set({ ...settings, spread: choice === 'spread' })
          }
        />
      </div>
      <Score chord={chord} lang={lang} />
      <Analysis chord={chord} lang={lang} />
      <WorkshopPlayback
        key={JSON.stringify(settings)}
        {...{ lang, listen, stopSound }}
        steps={triadSteps(chord)}
      />
    </fieldset>
  );
}

function Task({
  chord,
  mode,
  lang,
  listen,
  stopSound,
  next,
}: WorkshopProps &
  TriadProps & {
    mode: TriadMode;
    next: () => void;
  }) {
  const [answers, setAnswers] = useState<Partial<Record<TriadField, string>>>(
    {},
  );
  const [result, setResult] = useState<keyof typeof feedback | null>(null);
  const [hint, setHint] = useState(false);
  const [played, setPlayed] = useState(false);
  const options = choices(lang);
  const show = result === 'correct' || result === 'solution';
  return (
    <>
      <p>{instructions[mode][lang]}</p>
      {mode === 'read' && <Score {...{ chord, lang }} />}
      {mode === 'build' && (
        <p>
          <strong>{triadSymbol(chord, lang)}</strong> ·{' '}
          {(chord.spread ? spread : compact)[lang]}
        </p>
      )}
      {mode === 'ear' && (
        <p>
          {members[0][lang]} —{' '}
          <NoteText
            text={pitchLabel(chord.members[0], lang)}
            lang={lang}
            pitch
          />
        </p>
      )}
      {(mode === 'ear' || show) && (
        <WorkshopPlayback
          {...{ lang, listen, stopSound }}
          steps={triadSteps(chord)}
          onScheduled={(plan) => {
            if (plan.frequencies.length === 3) setPlayed(true);
          }}
        />
      )}
      <div className="workshop-controls">
        {questions[mode].map((field) => (
          <Choice
            key={field}
            label={labels[field][lang]}
            value={answers[field] ?? ''}
            options={[
              ['', text('Choose', 'Выберите', 'Auswählen')[lang]],
              ...options[field],
            ]}
            pitch={
              lang === 'ru' && (field === 'root' || field.endsWith('Note'))
            }
            onChange={(value) => {
              setAnswers({ ...answers, [field]: value });
              setResult(null);
            }}
          />
        ))}
      </div>
      <div className="workshop-actions">
        <button
          type="button"
          className="primary-button"
          disabled={mode === 'ear' && !played}
          onClick={() => setResult(triadResult(chord, mode, answers))}
        >
          {text('Check triad', 'Проверить трезвучие', 'Dreiklang prüfen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          aria-expanded={hint}
          onClick={() => setHint(!hint)}
        >
          {text('Hint', 'Подсказка', 'Hinweis')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setResult('solution')}
        >
          {text('Show solution', 'Показать разбор', 'Lösung zeigen')[lang]}
        </button>
        <button type="button" className="secondary-button" onClick={next}>
          {
            text('Next triad', 'Следующее трезвучие', 'Nächster Dreiklang')[
              lang
            ]
          }
        </button>
      </div>
      {hint && <p>{hints[mode][lang]}</p>}
      <output>
        {result && result in labels && (
          <strong>{labels[result as TriadField][lang]}. </strong>
        )}
        {result && feedback[result][lang]}
      </output>
      {show && mode !== 'read' && <Score {...{ chord, lang }} />}
      {show && <Analysis {...{ chord, lang }} />}
    </>
  );
}

function Practice({ lang, listen, stopSound }: WorkshopProps) {
  const [mode, setMode] = useState<TriadMode>('read');
  const [index, setIndex] = useState(0);
  const [earChord, setEarChord] = useState<TriadSettings>(triadTasks[0]);
  const start = useRef<HTMLHeadingElement>(null);
  function change(nextMode: TriadMode) {
    setMode(nextMode);
    if (nextMode === 'ear') {
      // Draw the root and spacing independently. The reference on screen
      // must not identify a fixed question, even after many repetitions.
      const next = anotherTriad(index, Math.random());
      setIndex(next);
      setEarChord({
        ...triadTasks[next],
        tonic:
          experimentTonics[Math.floor(Math.random() * experimentTonics.length)],
        spread: Math.random() < 0.5,
      });
    } else setIndex((index + 1) % triadTasks.length);
  }
  const available: TriadMode[] = ['read', 'build'];
  if (listen && stopSound) available.push('ear');
  return (
    <>
      <h3 ref={start} tabIndex={-1}>
        {text('Practise triads', 'Практика трезвучий', 'Dreiklänge üben')[lang]}
      </h3>
      <fieldset>
        <legend>{modes[mode][lang]}</legend>
        <Choice
          label={text('Exercise', 'Задание', 'Aufgabe')[lang]}
          value={mode}
          options={available.map((key) => [key, modes[key][lang]] as const)}
          onChange={change}
        />
        <Task
          key={index}
          {...{ lang, listen, stopSound, mode }}
          chord={voiceTriad(mode === 'ear' ? earChord : triadTasks[index])}
          next={() => {
            change(mode);
            start.current?.focus();
          }}
        />
      </fieldset>
    </>
  );
}

export function TriadWorkshop({ lang, listen, stopSound }: WorkshopProps) {
  const id = useId();
  return (
    <section className="pitch-workshop" aria-labelledby={id}>
      <h2 id={id}>
        {
          text(
            'Inside a triad',
            'Как устроено трезвучие',
            'Aufbau des Dreiklangs',
          )[lang]
        }
      </h2>
      <p>
        <NoteText
          lang={lang}
          text={text(
            'Explore with or without sound. Symbols use C D E F G A B. A slash names the bass. No suffix means major, m minor, dim diminished and + augmented.',
            'Можно работать без звука. В обозначениях аккордов C D E F G A B соответствуют нотам [[до]] [[ре]] [[ми]] [[фа]] [[соль]] [[ля]] [[си]]. За чертой указан бас. Без суффикса трезвучие мажорное, с m минорное, с dim уменьшённое, с + увеличенное.',
            'Auch ohne Ton möglich. Hier stehen C D E F G A H für die Stammtöne, B für das erniedrigte H. Hinter dem Schrägstrich steht der Bass. Ohne Zusatz gilt Dur, m bedeutet Moll, dim vermindert und + übermäßig.',
          )}
        />
      </p>
      <Lab {...{ lang, listen, stopSound }} />
      <Practice
        key={listen && stopSound ? 'audio' : 'silent'}
        {...{ lang, listen, stopSound }}
      />
    </section>
  );
}
