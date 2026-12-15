'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import { keyboardPitch, pitchLabel } from '@/lib/notation';
import {
  editions,
  groups,
  mensuration,
  opening,
  penultimate,
  recta,
  resolution,
  syllables,
} from '@/lib/neumes';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './neumes-lab.module.css';

const reset = t('Reset', 'Сбросить', 'Zurücksetzen');
const check = t('Check the argument', 'Проверить довод', 'Begründung prüfen');
const full = t('Whole leaf', 'Весь лист', 'Ganzes Blatt');
const header = t(
  'Read the marks, explain your choices',
  'Прочитайте знаки и обоснуйте решение',
  'Lies die Zeichen und begründe deine Wahl',
);

function Reading(props: WorkshopProps) {
  const { lang } = props;
  const [part, setPart] = useState(0);
  const [version, setVersion] = useState(0);
  const [why, setWhy] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const group = groups[part];
  const edition = editions[version];
  return (
    <fieldset>
      <legend>
        {
          t(
            '1 · Florence, second half of the 15th century',
            '1 · Флоренция, вторая половина XV века',
            '1 · Florenz, zweite Hälfte des 15. Jahrhunderts',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Follow the upper staff from the left. Count four red lines upwards. Find the clef before reading the notes. Change the frame to move from sign to sign.',
            'Читайте верхнюю строку слева направо. Отсчитайте четыре красные линии снизу вверх. Сначала найдите ключ. Перемещайте рамку от знака к знаку.',
            'Lies die oberste Zeile von links nach rechts. Zähle die vier roten Linien von unten nach oben. Suche zuerst den Schlüssel und bewege dann den Rahmen von Zeichen zu Zeichen.',
          )[lang]
        }
      </p>
      <figure className="workshop-score">
        <svg
          className={styles.detail}
          viewBox="90 65 380 122"
          aria-label={group.text[lang]}
        >
          <title>{group.text[lang]}</title>
          <image href="/met-96-32-8.jpg" width="896" height="1200" />
          <rect
            x={group.x}
            y="81"
            width={group.width}
            height="87"
            stroke="#fff"
            strokeWidth="5"
            fill="none"
          />
          <rect
            x={group.x}
            y="81"
            width={group.width}
            height="87"
            stroke="#062e61"
            strokeWidth="3"
            fill="none"
          />
        </svg>
        <figcaption>
          {
            t(
              'The Met · Antiphonary 96.32.8 · upper staff, left edge',
              'Метрополитен-музей · Антифонарий 96.32.8 · начало верхней строки',
              'The Met · Antiphonar 96.32.8 · Beginn der obersten Zeile',
            )[lang]
          }
        </figcaption>
      </figure>
      <label>
        {t('Frame', 'Рамка', 'Rahmen')[lang]}
        <select value={part} onChange={(e) => setPart(Number(e.target.value))}>
          {[
            t('Clef', 'Ключ', 'Schlüssel'),
            t('First square', 'Первый квадрат', 'Erstes Quadrat'),
            t('Descending pair', 'Нисходящая пара', 'Fallendes Paar'),
            t('Two steps', 'Две ступени', 'Zwei Stufen'),
            t('Rising pair', 'Восходящая пара', 'Steigendes Paar'),
          ].map((x, i) => (
            <option key={x.en} value={i}>
              {i + 1} · {x[lang]}
            </option>
          ))}
        </select>
      </label>
      <output>
        {group.text[lang]}{' '}
        {group.notes
          .map((i) => pitchLabel(keyboardPitch(opening[i]), lang))
          .join(' → ')}
      </output>
      <details>
        <summary>{full[lang]}</summary>
        <picture>
          <img
            className={styles.leaf}
            width={896}
            height={1200}
            src="/met-96-32-8.jpg"
            alt={
              t(
                'Four staves. The large decorated S begins a different chant below the rubric.',
                'Четыре нотных стана. Под красной рубрикой с крупной буквы S начинается другое песнопение.',
                'Vier Notensysteme. Unter der roten Rubrik beginnt mit dem verzierten S ein anderer Gesang.',
              )[lang]
            }
          />
        </picture>
        <p>
          Master of the Riccardiana Lactantius · The Metropolitan Museum of Art
          · Gift of Louis L. Lorillard, 1896 · CC0
        </p>
      </details>
      <p>
        {
          t(
            'Our modern score uses C4 as the clef reference and quarter = 160. Try two rhythms for the same seven pitches. Neither tempo nor exact lengths are copied from the page.',
            'В нашей записи линия ключа соответствует до первой октавы, четверть равна 160 ударам в минуту. Сравните два ритма для семи звуков. Темп и длительности выбраны для опыта.',
            'Unsere Umschrift setzt c′ auf die Schlüssellinie und die Viertel auf 160. Vergleiche zwei Rhythmen für sieben Töne. Tempo und Längen sind für den Versuch gewählt.',
          )[lang]
        }
      </p>
      <label>
        {t('Modern version', 'Современный вариант', 'Moderne Fassung')[lang]}
        <select
          value={version}
          onChange={(e) => {
            setVersion(Number(e.target.value));
            setSubmitted(false);
          }}
        >
          {editions.map((v, i) => (
            <option key={i} value={i}>
              {v.label[lang]}
            </option>
          ))}
        </select>
      </label>
      <figure className="workshop-score">
        <Staff
          lang={lang}
          pitches={opening.map((n) => keyboardPitch(n))}
          values={edition.pulses.map((v) => (v === 1 ? 'quarter' : 'half'))}
        />
        <figcaption>
          {opening
            .map(
              (n, i) =>
                pitchLabel(keyboardPitch(n), lang) + ' × ' + edition.pulses[i],
            )
            .join(' · ')}
        </figcaption>
      </figure>
      <WorkshopPlayback key={version} {...props} steps={[edition]} />
      <label>
        {
          t(
            'Which evidence supports your reading?',
            'Чем вы обоснуете чтение?',
            'Wie begründest du deine Lesung?',
          )[lang]
        }
        <select
          value={why}
          onChange={(e) => {
            setWhy(Number(e.target.value));
            setSubmitted(false);
          }}
        >
          {[
            t(
              'The squares prescribe a modern tempo.',
              'Квадраты задают современный темп.',
              'Die Quadrate schreiben das moderne Tempo vor.',
            ),
            t(
              'I use equal lengths to check the pitches.',
              'Беру ровные длительности для сверки высот.',
              'Gleiche Längen helfen mir bei der Tonhöhenkontrolle.',
            ),
            t(
              'I lengthen both edges to frame the excerpt.',
              'Удлиняю края, чтобы очертить фрагмент.',
              'Ich verlängere die Randtöne, um den Ausschnitt abzugrenzen.',
            ),
          ].map((v, i) => (
            <option key={i} value={i}>
              {v[lang]}
            </option>
          ))}
        </select>
      </label>
      <button type="button" onClick={() => setSubmitted(true)}>
        {check[lang]}
      </button>
      <output>
        {submitted &&
          (why === 0
            ? t(
                'Find a numerical tempo on the leaf. The number 160 belongs to this exercise.',
                'Попробуйте найти на листе число темпа. Число 160 введено для упражнения.',
                'Suche eine Tempozahl auf dem Blatt. Die Zahl 160 stammt aus dieser Übung.',
              )
            : why === version + 1
              ? t(
                  'Your reason matches the score. The pitch contour follows the page and the rhythm is an editorial choice. Now justify the other version.',
                  'Довод соответствует записи. Контур высот следует рукописи, ритм выбран редактором. Теперь обоснуйте второй вариант.',
                  'Die Begründung passt. Der Tonhöhenverlauf folgt dem Blatt, der Rhythmus ist eine editorische Wahl. Begründe nun die andere Fassung.',
                )
              : t(
                  'Compare the first and last note lengths with the middle. Does your explanation describe the selected version?',
                  'Сравните длительности крайних звуков с серединой. Относится ли объяснение к выбранному варианту?',
                  'Vergleiche die Längen der Randtöne mit der Mitte. Beschreibt deine Begründung die gewählte Fassung?',
                ))[lang]}
      </output>
    </fieldset>
  );
}
function Divisions({ lang }: WorkshopProps) {
  const [tempus, setTempus] = useState(3);
  const [prolatio, setProlatio] = useState(2);
  const model = mensuration(tempus, prolatio);
  return (
    <fieldset>
      <legend>
        {
          t(
            '2 · A separate mensural example',
            '2 · Отдельный мензуральный пример',
            '2 · Ein eigenes Mensurbeispiel',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Leave the chant aside. In this polyphonic model, split one breve into semibreves and each of those into minims. Try to make six in two ways.',
            'Отложите хорал. В модели многоголосия разделите бревис на семибревисы, а каждый из них — на минимы. Получите шесть двумя способами.',
            'Lege den Choral beiseite. Teile im mehrstimmigen Modell eine Brevis in Semibreven und jede davon in Minimen. Versuche, auf zwei Wegen sechs zu erhalten.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          Tempus
          <select
            value={tempus}
            onChange={(e) => setTempus(Number(e.target.value))}
          >
            <option>2</option>
            <option>3</option>
          </select>
        </label>
        <label>
          Prolatio
          <select
            value={prolatio}
            onChange={(e) => setProlatio(Number(e.target.value))}
          >
            <option>2</option>
            <option>3</option>
          </select>
        </label>
      </div>
      <div className={styles.blocks} aria-hidden="true">
        <svg viewBox="0 0 42 42">
          {tempus === 3 ? (
            <circle
              cx="21"
              cy="21"
              r="15"
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M31 10a15 15 0 1 0 0 22"
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
            />
          )}
          {prolatio === 3 && (
            <circle cx="21" cy="21" r="3" fill="currentColor" />
          )}
        </svg>
        {Array.from({ length: tempus }, (_, group) => (
          <div key={group}>
            {Array.from({ length: prolatio }, (_, i) => (
              <span key={i} />
            ))}
          </div>
        ))}
      </div>
      <output>
        {model.sign} · {tempus} × {prolatio} = {model.count}{' '}
        {t('minims', 'миним', 'Minimen')[lang]}.{' '}
        {
          t(
            'The circle sets the first division. A central dot makes the second division ternary.',
            'Форма круга задаёт первое деление. Точка внутри даёт тройное деление на втором уровне.',
            'Die Kreisform bestimmt die erste Teilung. Der Punkt in der Mitte macht die zweite Teilung dreifach.',
          )[lang]
        }
      </output>
    </fieldset>
  );
}

function Singing(props: WorkshopProps) {
  const { lang } = props;
  const [row, setRow] = useState(0);
  const [sharp, setSharp] = useState(0);
  const scale = recta[row];
  const sixth = penultimate[sharp];
  return (
    <fieldset>
      <legend>
        {
          t(
            '3 · Sing and compare',
            '3 · Пропойте и сравните',
            '3 · Singen und vergleichen',
          )[lang]
        }
      </legend>
      <label>
        {t('Hexachord', 'Гексахорд', 'Hexachord')[lang]}
        <select value={row} onChange={(e) => setRow(Number(e.target.value))}>
          {recta.map((h, i) => (
            <option value={i} key={i}>
              {h.name[lang]}
            </option>
          ))}
        </select>
      </label>
      <ol className={styles.scale}>
        {scale.notes.map((midi, i) => (
          <li key={midi}>
            <strong>{syllables[i]}</strong>
            {pitchLabel(
              midi === 58
                ? { letter: 6, accidental: -1, octave: 3, midi }
                : keyboardPitch(midi),
              lang,
            )}
          </li>
        ))}
      </ol>
      <p>
        {
          t(
            'Find the semitone mi–fa. Keep C fixed and switch rows. Its syllable changes.',
            'Найдите полутон mi–fa. Оставьте до на той же высоте и смените ряд. Меняется слог.',
            'Finde den Halbton mi–fa. Halte c fest und wechsle die Reihe. Die Silbe ändert sich.',
          )[lang]
        }
      </p>
      <WorkshopPlayback
        key={scale.name.en}
        {...props}
        steps={[{ label: scale.name, midis: scale.notes }]}
      />
      <p>
        {
          t(
            'Separate two-voice exercise. Keep the lower line E3 to D3. Compare the upper line with and without a sharp before D4.',
            'Отдельный пример на два голоса. Оставьте внизу ми и ре малой октавы. Сравните верхний голос с диезом и без него перед ре первой октавы.',
            'Eigene zweistimmige Übung. Behalte unten e und d bei. Vergleiche oben den Schritt zum d′ mit und ohne Kreuz.',
          )[lang]
        }
      </p>
      <label>
        {t('Before the octave', 'Перед октавой', 'Vor der Oktave')[lang]}
        <select
          value={sharp}
          onChange={(e) => setSharp(Number(e.target.value))}
        >
          {penultimate.map((dyad, i) => (
            <option key={i} value={i}>
              {dyad.label[lang]}
            </option>
          ))}
        </select>
      </label>
      <output>
        {[1, 0].map((i) => (
          <span className={styles.voice} key={i}>
            {pitchLabel(keyboardPitch(sixth.midis[i]), lang)} →{' '}
            {pitchLabel(keyboardPitch(resolution.midis[i]), lang)}
          </span>
        ))}
        {
          (sharp
            ? t(
                'The upper voice now rises a semitone. That favours a close approach. No sharp has been added to the chant.',
                'Теперь верхний голос поднимается на полутон. Это сближает его с целью. В хорал диез не добавлен.',
                'Die Oberstimme steigt nun einen Halbton. Das begünstigt die enge Annäherung. Der Choral bleibt unverändert.',
              )
            : t(
                'Both voices now move by whole tones. Try making the sixth major.',
                'Оба голоса движутся на целый тон. Попробуйте сделать сексту большой.',
                'Beide Stimmen bewegen sich um einen Ganzton. Versuche es mit der großen Sexte.',
              ))[lang]
        }
      </output>
      <WorkshopPlayback
        key={sixth.label.en}
        {...props}
        steps={[sixth, resolution]}
      />
    </fieldset>
  );
}

export function NeumesLab(props: WorkshopProps) {
  const [revision, setRevision] = useState(0);
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>{header[props.lang]}</h2>
      <div key={revision}>
        <Reading {...props} />
        <Divisions {...props} />
        <Singing {...props} />
      </div>
      <button type="button" onClick={() => setRevision(revision + 1)}>
        {reset[props.lang]}
      </button>
    </section>
  );
}
