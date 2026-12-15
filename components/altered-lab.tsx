'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import { pitchLabel } from '@/lib/notation';
import {
  alteredRoute,
  alteredTask,
  amount,
  caseCount,
  checkAltered,
  movements,
  shapeNames,
  shifts,
  voiceNames,
  writtenSigns,
  type AlteredRoute,
} from '@/lib/altered';
import { Staff } from './staff';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './altered-lab.module.css';

const marked = t('Marked chord', 'Отмеченный аккорд', 'Markierter Akkord');
const choose = t('Choose', 'Выберите', 'Wählen');
const shift = t('Transposition', 'Перенос', 'Transposition');
const chord = t('Chord', 'Аккорд', 'Akkord');
const part = t('Voice', 'Голос', 'Stimme');

function Diagram({
  r,
  lang,
  solist,
  show,
}: {
  r: AlteredRoute;
  lang: Lang;
  solist: number;
  show: boolean;
}) {
  const line = r.lines[solist];
  return (
    <figure className={'workshop-score ' + styles.figure}>
      <figcaption>
        <NoteText lang={lang} text={r.key} /> · {marked[lang]} №{r.focus + 1}
      </figcaption>
      <div className={styles.voices}>
        {[3, 2, 1, 0].map((v) => (
          <div key={v}>
            <strong>
              {voiceNames[v][lang]}
              {show ? ' · ' + amount(r.lines[v].delta) : ''}
            </strong>
            <div className={styles.notes}>
              {r.lines[v].notes.map((n, j) => (
                <span
                  key={j + '-' + n.midi}
                  className={j === r.focus ? styles.active : undefined}
                >
                  <small>
                    {chord[lang]} {j + 1}
                  </small>
                  <span>
                    <NoteText lang={lang} text={pitchLabel(n, lang)} pitch />
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.staff}>
        <strong>{line.name[lang]}</strong>
        <Staff
          lang={lang}
          clef={solist < 2 ? 'bass' : 'treble'}
          pitches={line.notes}
          accidentalVisibility={writtenSigns(line.notes)}
        />
      </div>
    </figure>
  );
}
function Explore(props: WorkshopProps) {
  const { lang } = props;
  const [id, change] = useState(0);
  const [transport, move] = useState(0);
  const [solo, playLine] = useState(3);
  const route = alteredRoute(id, transport);
  return (
    <fieldset>
      <legend>
        {
          t('Follow a voice', 'Проследите за голосом', 'Eine Stimme verfolgen')[
            lang
          ]
        }
      </legend>
      <div className="workshop-controls">
        <label>
          {t('Comparison', 'Вариант', 'Vergleich')[lang]}
          <select
            value={id}
            onChange={(event) => change(Number(event.target.value))}
          >
            {shapeNames.map((name, i) => (
              <option key={name.en} value={i}>
                {i + 1} · {name[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {shift[lang]}
          <select
            value={transport}
            onChange={(event) => move(Number(event.target.value))}
          >
            {shifts.map((s, i) => (
              <option key={s.en} value={i}>
                {s[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {part[lang]}
          <select
            value={solo}
            onChange={(event) => playLine(Number(event.target.value))}
          >
            {voiceNames.map((name, i) => (
              <option key={name.en} value={i}>
                {name[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p>
        {
          t(
            'Each column is a chord. Follow one row to hear or read one voice. The signed number is the move in semitones from the marked chord to the very next one. Zero means the pitch stays. The selected voice is also shown on a staff without a key signature.',
            'Каждый столбец — аккорд. Прочитайте или послушайте один голос вдоль строки. Число со знаком показывает ход в полутонах от отмеченного аккорда к следующему. Ноль означает, что звук остаётся на месте. Выбранный голос показан и на стане без ключевых знаков.',
            'Jede Spalte ist ein Akkord. Lies oder höre eine Stimme entlang ihrer Zeile. Die Zahl mit Vorzeichen zeigt die Bewegung in Halbtönen vom markierten zum nächsten Akkord. Null bedeutet gleichbleibende Tonhöhe. Die gewählte Stimme steht auch in Noten ohne Tonartvorzeichnung.',
          )[lang]
        }
      </p>
      <Diagram r={route} lang={lang} solist={solo} show />
      {route.inferred && (
        <p>
          {
            t(
              'One functional reading adds a silent dominant root below the marked notes. Compare with that note actually sounding',
              'В одной функциональной трактовке под отмеченными нотами подразумевается основной тон доминанты. Сравните с его реальным добавлением',
              'Eine funktionale Deutung ergänzt unter dem Akkord einen gedachten Dominantgrundton. Vergleiche mit dem tatsächlich hinzugefügten Ton',
            )[lang]
          }{' '}
          ·{' '}
          <NoteText lang={lang} text={pitchLabel(route.inferred, lang)} pitch />{' '}
          · {id === 2 ? 'V7(♭9)' : 'V7'}.
        </p>
      )}
      <WorkshopPlayback
        {...props}
        key={id + '-' + transport + '-' + solo}
        steps={[
          route.ensemble,
          route.focusChord,
          route.solos[solo],
          ...route.comparison,
        ]}
      />
      <output>
        <strong>
          {id + 1} · {route.label[lang]}
        </strong>{' '}
        {route.reason[lang]}
      </output>
      <p>
        {
          t(
            'Compare 1 and 2, then 3 and 4. In each pair the marked chord sounds identical. In 5–7 vary the inner voices. Compare the direct path in 8 with the new spelling in 9. In 10–14 track the fifth and the root of V.',
            'Сопоставьте 1 и 2, затем 3 и 4. В каждой паре отмеченный аккорд звучит одинаково. В 5–7 меняются средние голоса. Сравните прямой ход в 8 с новой записью в 9. В 10–14 найдите квинту и основной тон доминанты или установите их отсутствие.',
            'Vergleiche 1 mit 2 und 3 mit 4. In jedem Paar klingt der markierte Akkord gleich. In 5–7 wechseln die Mittelstimmen. Vergleiche den direkten Weg in 8 mit der neuen Schreibweise in 9. Prüfe in 10–14, ob Quinte und Grundton der Dominante vorkommen.',
          )[lang]
        }
      </p>
    </fieldset>
  );
}

const results = {
  missing: t(
    'Supply both the movement and the reading.',
    'Укажите и движение, и трактовку.',
    'Gib Bewegung und Deutung an.',
  ),
  motion: t(
    'Count from the marked note to the next one in the same row. Check accidentals and direction.',
    'От отмеченной ноты сосчитайте полутоны до следующей в той же строке. Проверьте знаки и направление.',
    'Zähle vom markierten Ton bis zum nächsten in derselben Zeile. Prüfe Vorzeichen und Richtung.',
  ),
  reading: t(
    'The motion is right. Compare all four voices and check the bass, the doubling and the destination.',
    'Ход верный. Сравните все четыре голоса. Проверьте бас, удвоения и цель движения.',
    'Die Bewegung stimmt. Vergleiche alle vier Stimmen. Prüfe Bass, Verdopplungen und Ziel.',
  ),
  correct: t(
    'Motion and reading agree.',
    'Ход и трактовка согласуются.',
    'Bewegung und Deutung stimmen.',
  ),
};
const previous = t('Previous case', 'Предыдущий пример', 'Voriger Fall');
const next = t('Next case', 'Следующий пример', 'Nächster Fall');

function Challenge({ props, index }: { props: WorkshopProps; index: number }) {
  const { lang } = props;
  const task = alteredTask(index);
  const r = task.route;
  const [motion, pick] = useState<number>(3);
  const [reading, select] = useState(-1);
  const [checked, check] = useState(false);
  const [hint, reveal] = useState(false);
  const result = checked ? checkAltered(task, motion, reading) : null;
  const line = r.lines[r.moving];
  return (
    <fieldset>
      <legend>
        {
          t('Defend your reading', 'Обоснуйте разбор', 'Deutung begründen')[
            lang
          ]
        }{' '}
        · {index + 1}/{caseCount}
      </legend>
      <p>
        {
          t(
            'Measure one move. Which reading explains the full progression? The three choices describe specific versions of this exercise.',
            'Измерьте один ход. Какая трактовка объясняет всю последовательность? Сравниваются три конкретные модели из опыта.',
            'Miss eine Bewegung. Welche Deutung erklärt die ganze Folge? Die drei Möglichkeiten beschreiben konkrete Varianten dieser Übung.',
          )[lang]
        }
      </p>
      <p>
        <strong>
          {line.name[lang]} · {chord[lang]} {r.focus + 1} → {r.focus + 2}
        </strong>
      </p>
      <Diagram
        r={r}
        lang={lang}
        solist={r.moving}
        show={result === 'correct'}
      />
      <WorkshopPlayback
        {...props}
        steps={[
          {
            ...r.ensemble,
            label: t('Play the case', 'Пример целиком', 'Fall anhören'),
          },
          {
            ...r.solos[r.moving],
            label: t('Voice to measure', 'Нужный голос', 'Gefragte Stimme'),
          },
        ]}
      />
      <label>
        {
          t(
            'Movement in semitones',
            'Ход в полутонах',
            'Bewegung in Halbtönen',
          )[lang]
        }{' '}
        · {line.name[lang]}
        <select
          value={motion}
          onChange={(event) => {
            pick(Number(event.target.value));
            check(false);
          }}
        >
          <option value={3} disabled>
            {choose[lang]}
          </option>
          {movements.map((value) => (
            <option key={value} value={value}>
              {amount(value)}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.readings}>
        {task.options.map((i) => (
          <button
            type="button"
            className="secondary-button"
            key={i}
            aria-pressed={i === reading}
            onClick={() => {
              select(i);
              check(false);
            }}
          >
            {shapeNames[i][lang]}
          </button>
        ))}
      </div>
      <div className="workshop-actions">
        <button
          type="button"
          className="primary-button"
          onClick={() => check(true)}
        >
          {t('Check reasoning', 'Проверить разбор', 'Begründung prüfen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          aria-expanded={hint}
          onClick={() => reveal(!hint)}
        >
          {t('Hint', 'Подсказка', 'Hinweis')[lang]}
        </button>
      </div>
      {hint && (
        <p>
          {
            t(
              'Up is positive, down is negative. Check whether the voices head for the tonic or the dominant, or whether just one voice leaves and returns.',
              'Вверх ставьте плюс, вниз минус. Уточните, к тонике или доминанте идут голоса. Возможно, изменился только один голос и сразу вернулся.',
              'Aufwärts zählt positiv, abwärts negativ. Prüfe das Ziel, Tonika oder Dominante. Vielleicht weicht nur eine Stimme aus und kehrt zurück.',
            )[lang]
          }
        </p>
      )}
      <output>
        {result && results[result][lang]}
        {result === 'correct' && (
          <>
            {' '}
            <strong>
              {line.name[lang]} · {amount(line.delta)}
            </strong>{' '}
            {r.reason[lang]}
          </>
        )}
      </output>
    </fieldset>
  );
}

export function AlteredLab(props: WorkshopProps) {
  const { lang } = props;
  const title = useId();
  const [item, go] = useState(0);
  const question = useRef<HTMLHeadingElement>(null);
  const last = useRef(item);
  useEffect(() => {
    if (item !== last.current) question.current!.focus();
    last.current = item;
  }, [item]);
  return (
    <section className="pitch-workshop" aria-labelledby={title}>
      <h2 id={title}>
        {
          t(
            'Where do the voices go?',
            'Куда идут голоса?',
            'Wohin gehen die Stimmen?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Compare the same chord in different surroundings. Names refer to Western tonal examples in equal temperament. The entire task works without sound.',
            'Сравните один аккорд в разном окружении. Здесь разобраны примеры западной тональной гармонии в равномерной темперации. Весь опыт можно пройти без звука.',
            'Vergleiche denselben Klang in verschiedener Umgebung. Die Beispiele zeigen westliche tonale Harmonik in gleichstufiger Stimmung. Der ganze Versuch funktioniert ohne Ton.',
          )[lang]
        }
      </p>
      <Explore {...props} />
      <h3 ref={question} tabIndex={-1}>
        {t('Practice', 'Тренировка', 'Übung')[lang]} · {item + 1}/{caseCount}
      </h3>
      <Challenge props={props} index={item} key={item} />
      <div className="workshop-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => go((item + caseCount - 1) % caseCount)}
        >
          {previous[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => go((item + 1) % caseCount)}
        >
          {next[lang]}
        </button>
      </div>
    </section>
  );
}
