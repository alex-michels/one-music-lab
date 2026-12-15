'use client';
import { useState } from 'react';
import { glyphs } from '@/lib/glyphs';
import { localizedText as t } from '@/lib/i18n';
import { pitchName, pitchLabel } from '@/lib/notation';
import { staffStep, stemDirection } from '@/lib/staff';
import {
  bassStudies,
  bassChoices,
  upperChoices,
  expandBass,
  readPitch,
  checkBass,
  realizations,
  lineStep,
  sightChoices,
  type BassStudy,
  type Realization,
  type Grip,
} from '@/lib/figured-bass';
import { planListenStep } from '@/lib/lesson-listening';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import { useLessonPlayback } from './lesson-listen';
import styles from './figured-bass-lab.module.css';

type Lang = WorkshopProps['lang'];
type StudyProps = WorkshopProps & { study: BassStudy };
const chord = t('Chord', 'Созвучие', 'Klang');
const bass = t('Bass', 'Бас', 'Bass');
const none = t('No figures', 'Без цифр', 'Ohne Ziffern');
const sample = t('Model', 'Образец', 'Vorbild');
const mine = t('My version', 'Мой вариант', 'Meine Fassung');
const read = t('Sight-read', 'Играть с листа', 'Vom Blatt spielen');
const build = t(
  'Build four parts',
  'Собрать четыре голоса',
  'Vier Stimmen setzen',
);
const again = t('Start again', 'Сначала', 'Neu beginnen');
const place = t('Position', 'Положение', 'Lage');
const partLabels = [
  bass,
  t('Lower', 'Нижний', 'Unten'),
  t('Middle', 'Средний', 'Mitte'),
  t('Upper', 'Верхний', 'Oben'),
];

function BassScore({
  study,
  lang,
  active,
}: {
  study: BassStudy;
  lang: Lang;
  active?: number;
}) {
  const { events, signature } = study;
  const width = 58 + events.length * 78;
  return (
    <figure className="workshop-score">
      <svg
        viewBox={'0 0 ' + width + ' 145'}
        aria-hidden="true"
        fill="currentColor"
      >
        {[28, 38, 48, 58, 68].map((y) => (
          <path
            key={y}
            stroke="currentColor"
            d={'M1 ' + y + 'H' + (width - 1)}
          />
        ))}
        <path d={glyphs.fClef} transform="translate(2 38) scale(.04 -.04)" />
        {signature && (
          <path
            d={glyphs.accidentalSharp}
            transform="translate(33 38) scale(.04 -.04)"
          />
        )}
        {events.map(({ bass: name, figure }, i) => {
          const step = staffStep(readPitch(name), 'bass');
          const y = 68 - step * 5;
          const up = stemDirection(step) === 'up';
          const stem = up ? 5.8 : -5.8;
          return (
            <g transform={'translate(' + (88 + 78 * i) + ' 0)'} key={i}>
              {i === active && (
                <rect
                  x="-29"
                  y="6"
                  width="58"
                  height="135"
                  rx="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              )}
              <path
                d={glyphs.noteheadBlack}
                transform={'translate(-6 ' + y + ') scale(.04 -.04)'}
              />
              <line
                x1={stem}
                x2={stem}
                y1={y}
                y2={y + (up ? -35 : 35)}
                stroke="currentColor"
              />
              {figure.split('/').map((item, n) => (
                <text
                  key={n}
                  x="0"
                  y={111 + 21 * n}
                  textAnchor="middle"
                  fontSize="19"
                >
                  {item}
                </text>
              ))}
              {figure === '4' && <path d="M12 105H66" stroke="currentColor" />}
            </g>
          );
        })}
      </svg>
      <figcaption>
        <b>
          {
            (signature
              ? t('One sharp', 'Один диез при ключе', 'Ein Kreuz am Schlüssel')
              : t(
                  'No key accidentals',
                  'При ключе нет знаков',
                  'Keine Generalvorzeichen',
                ))[lang]
          }
        </b>
        <ol>
          {events.map(({ bass: name, figure }, i) => (
            <li key={i}>
              <NoteText
                lang={lang}
                text={pitchLabel(readPitch(name), lang)}
                pitch
              />{' '}
              · {figure || none[lang]}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
function ChordText({ grip, lang }: { grip: Grip; lang: Lang }) {
  return (
    <>
      {grip.map((name, i) => (
        <span key={i}>
          {i > 0 ? ' · ' : ''}
          <NoteText
            lang={lang}
            text={pitchLabel(readPitch(name), lang)}
            pitch
          />
        </span>
      ))}
    </>
  );
}
function Builder({ study, lang, listen, stopSound }: StudyProps) {
  const blank = () => study.events.map(() => ['', '', '', '']);
  const [line, setLine] = useState<Realization>(blank);
  const [hint, setHint] = useState(false);
  const [checked, setChecked] = useState(false);
  const [model, setModel] = useState(0);
  const voices = upperChoices(study);
  const versions = realizations(study);
  const solution = versions[model];
  const yours = line.every((g) => g.every(Boolean));
  const answer = checkBass(study, line);
  const steps = [
    { label: bass, midis: study.events.map((n) => readPitch(n.bass).midi) },
    lineStep(solution, sample),
    ...(yours ? [lineStep(line, mine)] : []),
  ];
  function change(next: Realization) {
    setLine(next);
    setChecked(false);
  }
  return (
    <>
      <BassScore {...{ study, lang }} />
      <p>
        {
          t(
            'Read each bass and enter it exactly. Fill voices 2–4 from low to high. For this keyboard task the right hand spans at most one octave. Each upper voice moves at most four semitones.',
            'Считайте и точно укажите каждый бас. Заполните голоса 2–4 снизу вверх. В этом клавишном упражнении правая рука охватывает не более октавы, каждый верхний голос движется не более чем на четыре полутона.',
            'Lies jeden Bass und gib ihn genau ein. Fülle Stimmen 2–4 von unten nach oben. Hier umfasst die rechte Hand höchstens eine Oktave. Jede Oberstimme bewegt sich höchstens vier Halbtöne.',
          )[lang]
        }
      </p>
      <div className="workshop-actions">
        <button
          type="button"
          className="secondary-button"
          aria-pressed={hint}
          onClick={() => setHint(!hint)}
        >
          {t('Expand figures', 'Раскрыть цифровку', 'Ziffern ergänzen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() =>
            change(
              line.map((grip, i) => [study.events[i].bass, ...grip.slice(1)]),
            )
          }
        >
          {t('Copy the bass', 'Перенести бас', 'Bass übernehmen')[lang]}
        </button>
      </div>
      {hint && (
        <div className={styles.help}>
          <p>{study.hint[lang]}</p>
          <ol>
            {study.events.map((event, i) => (
              <li key={i}>
                {expandBass(event, study.signature).map(({ n, pitch }, j) => (
                  <span key={n}>
                    {j ? ' · ' : ''}
                    {n} →{' '}
                    <NoteText lang={lang} text={pitchName(pitch, lang)} pitch />
                  </span>
                ))}
              </li>
            ))}
          </ol>
        </div>
      )}
      {line.map((grip, i) => (
        <fieldset key={i}>
          <legend>
            {chord[lang]} {i + 1} · {study.events[i].figure || none[lang]}
          </legend>
          <div className="workshop-controls">
            {grip.map((value, j) => (
              <label key={j}>
                {j + 1} · {partLabels[j][lang]}
                <select
                  value={value}
                  onChange={(e) =>
                    change(
                      line.map((g, k) =>
                        k === i
                          ? g.map((v, m) => (j === m ? e.target.value : v))
                          : g,
                      ),
                    )
                  }
                >
                  <option value="">—</option>
                  {(j === 0 ? bassChoices : voices).map((name) => (
                    <option key={name} value={name}>
                      {pitchLabel(readPitch(name), lang)}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="workshop-actions">
        <button
          className="primary-button"
          type="button"
          onClick={() => setChecked(true)}
        >
          {t('Check all voices', 'Проверить голоса', 'Stimmen prüfen')[lang]}
        </button>
        <button
          className="secondary-button"
          type="button"
          onClick={() => {
            change(blank());
            setHint(false);
          }}
        >
          {again[lang]}
        </button>
      </div>
      <output>{checked ? answer.feedback[lang] : ''}</output>
      {yours && (
        <div className="workshop-score">
          <b>{t('Voice paths', 'Движение голосов', 'Stimmenverlauf')[lang]}</b>
          <ol>
            {partLabels.map((_, j) => (
              <li key={j}>
                {line.map((grip, i) => (
                  <span key={i}>
                    {i ? ' → ' : ''}
                    <NoteText
                      lang={lang}
                      text={pitchLabel(readPitch(grip[j]), lang)}
                      pitch
                    />
                  </span>
                ))}
              </li>
            ))}
          </ol>
        </div>
      )}
      <details>
        <summary>
          {
            t(
              'Compare other realizations',
              'Сравнить реализации',
              'Andere Aussetzungen vergleichen',
            )[lang]
          }
        </summary>
        <label>
          {place[lang]}
          <select
            value={model}
            onChange={(e) => setModel(Number(e.target.value))}
          >
            {versions.map((value, i) => (
              <option value={i} key={i}>
                {i + 1} · {pitchLabel(readPitch(value[0][3]), lang)}
              </option>
            ))}
          </select>
        </label>
        <ol>
          {solution.map((grip, i) => (
            <li key={i}>
              <ChordText {...{ grip, lang }} />
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="secondary-button"
          onClick={() => change(solution)}
        >
          {t('Use this model', 'Взять за образец', 'Vorbild übernehmen')[lang]}
        </button>
      </details>
      <WorkshopPlayback
        {...{ lang, listen, stopSound, steps }}
        key={model + '-' + line.flat().join('|')}
      />
    </>
  );
}

function SightReading({
  study,
  lang,
  listen,
  stopSound,
  next,
}: { next: () => void } & StudyProps) {
  const [taken, setTaken] = useState<Realization>([]);
  const [feedback, setFeedback] = useState<ReturnType<typeof checkBass> | null>(
    null,
  );
  const { active, failed, toggle, cancel } = useLessonPlayback(stopSound);
  const done = taken.length === study.events.length;
  const choices = done ? [] : sightChoices(study, taken.length);
  function play(line: Realization, i: number) {
    if (!listen || !stopSound) return;
    const plan = planListenStep(lineStep(line, mine));
    void toggle(i, plan.total, () => listen(plan));
  }
  function choose(grip: Grip, i: number) {
    play([grip], 3 * taken.length + i);
    const draft = [...taken, grip];
    const result = checkBass(study, draft);
    setFeedback(
      result.correct && draft.length < study.events.length ? null : result,
    );
    if (result.correct) setTaken(draft);
  }
  return (
    <>
      <p>
        {
          t(
            'Look one chord ahead. Play the bass with your left hand and choose a right-hand grip. Each button plays a complete four-note proposal if sound is on. Keep going in your own pulse.',
            'Смотрите на созвучие вперёд. Ведите бас левой рукой и выбирайте расположение для правой. Каждая кнопка при включённом звуке играет все четыре ноты. Держите удобный пульс.',
            'Lies einen Klang voraus. Spiele links den Bass und wähle rechts einen Griff. Jede Taste spielt bei aktiviertem Ton einen vierstimmigen Vorschlag. Halte deinen eigenen Puls.',
          )[lang]
        }
      </p>
      <BassScore {...{ study, lang }} active={taken.length} />
      {!done && (
        <fieldset>
          <legend>
            {chord[lang]} {taken.length + 1} / {study.events.length}
          </legend>
          {choices.map((grip, i) => (
            <button
              type="button"
              className="secondary-button"
              key={i}
              onClick={() => choose(grip, i)}
            >
              <ChordText {...{ grip, lang }} />
            </button>
          ))}
        </fieldset>
      )}
      <output>{feedback?.feedback[lang]}</output>
      {feedback && !feedback.correct && <p>{study.hint[lang]}</p>}
      {taken.length > 0 && (
        <ol>
          {taken.map((grip, i) => (
            <li key={i}>
              <ChordText {...{ grip, lang }} />
            </li>
          ))}
        </ol>
      )}
      {done && (
        <p>
          {
            t(
              'Repeat at an even pace. Check each change by ear or follow the four notes in the list.',
              'Повторите в ровном пульсе. Сверяйте смены на слух или следите за четырьмя нотами в списке.',
              'Wiederhole im gleichmäßigen Puls. Prüfe jeden Wechsel nach Gehör oder anhand der vier Töne in der Liste.',
            )[lang]
          }
        </p>
      )}
      <div className="workshop-actions">
        {done && listen && stopSound && (
          <button
            type="button"
            className="primary-button"
            onClick={() => play(taken, 20)}
          >
            {t('Play the line', 'Сыграть цепочку', 'Folge spielen')[lang]}
          </button>
        )}
        {active !== null && (
          <button type="button" className="secondary-button" onClick={cancel}>
            {t('Stop', 'Стоп', 'Stopp')[lang]}
          </button>
        )}
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            cancel();
            setTaken([]);
            setFeedback(null);
          }}
        >
          {again[lang]}
        </button>
        <button type="button" className="primary-button" onClick={next}>
          {t('Fresh bass', 'Новый бас', 'Neuer Bass')[lang]}
        </button>
      </div>
      {failed && (
        <p>
          {
            t(
              'Sound could not start. Continue with the score.',
              'Звук не запустился. Продолжайте по нотам.',
              'Kein Ton. Lies im Notenbild weiter.',
            )[lang]
          }
        </p>
      )}
    </>
  );
}
export function FiguredBassLab(props: WorkshopProps) {
  const { lang } = props;
  const [index, setIndex] = useState(0);
  const [sight, setSight] = useState(false);
  const study = bassStudies[index];
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>
        {
          t(
            'Realize a figured bass',
            'Реализация генерал-баса',
            'Einen Generalbass aussetzen',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Try three positions first. Then practise Rule 3 from Kittel’s school, c. 1786–89. The short exercises are new. Square brackets refer to manuscript pages.',
            'Сначала сравните три положения. Затем разберите правило 3 из школы Киттеля, около 1786–1789 годов. Короткие задания сочинены для урока. В квадратных скобках указаны страницы рукописи.',
            'Vergleiche zuerst drei Lagen. Übe dann Regel 3 aus Kittels Schule um 1786–1789. Die kurzen Übungen sind neu. Eckige Klammern verweisen auf Handschriftenseiten.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Task', 'Задача', 'Aufgabe')[lang]}
          <select
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {bassStudies.map(({ label }, i) => (
              <option key={i} value={i}>
                {i + 1} · {label[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Mode', 'Режим', 'Modus')[lang]}
          <select
            value={sight ? 'read' : 'build'}
            onChange={(e) => setSight(e.target.value === 'read')}
          >
            <option value="build">{build[lang]}</option>
            <option value="read">{read[lang]}</option>
          </select>
        </label>
      </div>
      <p>
        {
          t(
            'In this workbook, a blank calls for 5/3. With a single 6 add 3 and 8. Stack numbers for one chord. Read 4–3 in succession.',
            'В этих заданиях без цифр играйте 5/3. К одиночной 6 добавьте 3 и 8. Столбик читается одновременно. 4–3 берите последовательно.',
            'Im Übungsheft bedeutet eine leere Stelle 5/3. Ergänze zur einzelnen 6 die 3 und 8. Übereinander stehende Ziffern gelten zugleich. Spiele 4–3 nacheinander.',
          )[lang]
        }
      </p>
      {sight ? (
        <SightReading
          key={index}
          study={study}
          {...props}
          next={() => setIndex((index + 1) % bassStudies.length)}
        />
      ) : (
        <Builder key={index} study={study} {...props} />
      )}
    </section>
  );
}
