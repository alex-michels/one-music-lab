'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  bases,
  bassNames,
  buildSeventh,
  chordSounds,
  cutStudy,
  lineNames,
  recipes,
  reductionTasks,
  resolutionStep,
} from '@/lib/sevenths';
import { pitchName, pitchLabel, keyboardPitch } from '@/lib/notation';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './sevenths-lab.module.css';

function Forge(props: WorkshopProps) {
  const { lang } = props;
  const [root, setRoot] = useState('C');
  const [shape, setShape] = useState(0);
  const [bass, setBass] = useState(0);
  const [task, setTask] = useState(0);
  const [muted, setMuted] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const chord = buildSeventh(root, shape, bass);
  const pitches = chord.sounding.map((item) => item.pitch);
  const study = cutStudy(root, task, muted);
  const resolution = resolutionStep.midis;
  const chordKey = chord.symbol + '-' + task + '-' + muted.join(',');
  const playSteps = [
    ...chordSounds(pitches).map((step) => ({
      ...step,
      label: t(
        '1 · ' + step.label.en,
        '1 · ' + step.label.ru,
        '1 · ' + step.label.de,
      ),
    })),
    {
      ...chordSounds(study.kept)[1],
      label: t('2 · My reduction', '2 · Мой вариант', '2 · Meine Auswahl'),
    },
    {
      ...chordSounds(study.chord.stacked.map((member) => member.pitch))[1],
      label: t(
        '2 · Complete chord',
        '2 · Полный состав',
        '2 · Vollständiger Akkord',
      ),
    },
    resolutionStep,
  ];
  return (
    <>
      <p>
        {
          t(
            'Listen for the lowest note. Keep the root and change the bass. The short symbols use international note names.',
            'Следите за нижним звуком. Сохраните основной тон и смените бас. В кратких обозначениях используются международные названия нот.',
            'Achte auf den tiefsten Ton. Behalte den Grundton bei und ändere den Bass. Die Kurzzeichen nutzen internationale Tonnamen.',
          )[lang]
        }
      </p>
      <fieldset>
        <legend>
          {
            t(
              '1 · From a formula to the bass',
              '1 · От состава к басу',
              '1 · Vom Aufbau zum Bass',
            )[lang]
          }
        </legend>
        <div className="workshop-controls">
          <label>
            {t('Root', 'Основной тон', 'Grundton')[lang]}
            <select
              value={root}
              onChange={(e) => {
                setRoot(e.target.value);
                setMuted([]);
                setChecked(false);
              }}
            >
              {bases.map((b) => (
                <option key={b} value={b}>
                  {pitchName(buildSeventh(b, 0, 0).stacked[0].pitch, lang)}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.formula}>
            {t('Chord', 'Аккорд', 'Akkord')[lang]}
            <select
              value={shape}
              onChange={(e) => {
                setShape(Number(e.target.value));
                setBass(0);
              }}
            >
              {recipes.map((r, i) => (
                <option value={i} key={r.suffix}>
                  {root}
                  {r.suffix} · {r.name[lang]}
                </option>
              ))}
            </select>
          </label>
          {shape < 6 && (
            <label>
              {t('Bass position', 'Положение баса', 'Basslage')[lang]}
              <select
                value={bass}
                onChange={(e) => setBass(Number(e.target.value))}
              >
                {bassNames.map((x, i) => (
                  <option key={x.en} value={i}>
                    {x[lang]} · {pitchName(chord.stacked[i].pitch, lang)}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <p>
          <strong>{chord.recipe.name[lang]}</strong>. {chord.recipe.clue[lang]}
        </p>
        <div className={styles.numbers}>
          {chord.stacked.map((m) => (
            <div
              key={m.number}
              data-bass={m.number === chord.sounding[0].number}
            >
              <span>{m.number}</span>
              <b>{pitchName(m.pitch, lang)}</b>
              <span>+{m.semitones}</span>
            </div>
          ))}
        </div>
        <p>
          {
            t(
              'Top row · interval number from the root. Bottom · semitones. The outlined note is the bass.',
              'Сверху указан номер интервала от основного тона, снизу — число полутонов. Бас отмечен рамкой.',
              'Oben steht die Intervallzahl vom Grundton, unten die Zahl der Halbtöne. Der Bass ist umrahmt.',
            )[lang]
          }
        </p>
        <figure className="workshop-score">
          <Staff
            pitches={pitches}
            lang={lang}
            clef={
              pitches[0].midi < 55 && pitches[pitches.length - 1].midi <= 64
                ? 'bass'
                : 'treble'
            }
          />
          <figcaption>
            <strong>{chord.symbol}</strong> · {lineNames(pitches, lang)}
          </figcaption>
        </figure>
        <output>
          {t('Bass', 'Бас', 'Bass')[lang]} · {pitchLabel(pitches[0], lang)}.{' '}
          {t('Root', 'Основной тон', 'Grundton')[lang]} ·{' '}
          {pitchName(chord.stacked[0].pitch, lang)}.
        </output>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              '2 · Which tones can go?',
              '2 · Какие звуки можно снять?',
              '2 · Welche Töne können wegfallen?',
            )[lang]
          }
        </legend>
        <p>
          {study.chord.symbol} · {study.target.name[lang]}
        </p>
        <p>
          {
            t(
              'This task uses the root from part 1 and sets its own chord. Select a tone to mute it. Compare the marked tones with the complete chord using the two buttons marked 2.',
              'От первой части берём только основной тон. Аккорд здесь задан отдельно. Нажмите на звук, чтобы убрать его. Двумя кнопками с цифрой 2 сравните свой вариант и полный состав.',
              'Diese Aufgabe übernimmt den Grundton aus Teil 1 und gibt einen eigenen Akkord vor. Tippe auf einen Ton, um ihn wegzulassen. Vergleiche mit den beiden Tasten mit der Ziffer 2 deine Auswahl mit dem vollständigen Akkord.',
            )[lang]
          }
        </p>
        <div className={styles.numbers}>
          {study.chord.stacked.map((m) => (
            <button
              type="button"
              className="secondary-button"
              key={m.number}
              disabled={m.number === 1}
              aria-pressed={!muted.includes(m.number)}
              onClick={() => {
                setMuted(
                  muted.includes(m.number)
                    ? muted.filter((n) => n !== m.number)
                    : [...muted, m.number],
                );
                setChecked(false);
              }}
            >
              {m.number} · {pitchName(m.pitch, lang)}{' '}
              {!muted.includes(m.number) && '✓'}
            </button>
          ))}
        </div>
        <p>{lineNames(study.kept, lang)}</p>
        <div className="workshop-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => setChecked(true)}
          >
            {t('Check', 'Проверить', 'Prüfen')[lang]}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setTask((task + 1) % reductionTasks.length);
              setMuted([]);
              setChecked(false);
            }}
          >
            {t('Next reduction', 'Следующий состав', 'Nächste Aufgabe')[lang]}
          </button>
        </div>
        <output>
          {checked && (
            <>
              {study.correct && '✓ '}
              {study.feedback[lang]}
            </>
          )}
        </output>
      </fieldset>
      <WorkshopPlayback key={chordKey} {...props} steps={playSteps} />
      <details>
        <summary>
          {
            t(
              'Trace four voices through the cadence',
              'Проследите четыре голоса в каденции',
              'Verfolge vier Stimmen in der Kadenz',
            )[lang]
          }
        </summary>
        <p>
          {
            t(
              'This separate example stays in C major. The tenor carries the chordal seventh. The top two voices meet on C.',
              'Этот отдельный пример остаётся в до мажоре. В теноре звучит септима аккорда. Два верхних голоса сходятся на до.',
              'Dieses gesonderte Beispiel bleibt in C-Dur. Die Akkordseptime liegt im Tenor. Die beiden oberen Stimmen treffen sich auf C.',
            )[lang]
          }
        </p>
        <ol>
          {resolution.slice(0, 4).map((m, i) => (
            <li key={m}>
              {pitchLabel(keyboardPitch(m), lang)} →{' '}
              {pitchLabel(keyboardPitch(resolution[i + 4]), lang)}
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
export function SeventhsLab(props: WorkshopProps) {
  const [revision, setRevision] = useState(0);
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'Keep the root, change the sound',
            'Сохраните основной тон и измените звучание',
            'Gleicher Grundton, anderer Klang',
          )[props.lang]
        }
      </h2>
      <Forge key={revision} {...props} />
      <button
        className="secondary-button"
        type="button"
        onClick={() => setRevision(revision + 1)}
      >
        {t('Reset', 'Сбросить', 'Zurücksetzen')[props.lang]}
      </button>
    </section>
  );
}
