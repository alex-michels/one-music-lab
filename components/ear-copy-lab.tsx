'use client';
import { useState } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  compareCopy,
  copyRoots,
  copyPhrase,
  copyTips,
  direction,
  directions,
  type CopyNote,
  type CopyRoot,
} from '@/lib/ear-copy';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const labels = {
  model: t('Model', 'Образец', 'Vorlage'),
  mine: t('Your sketch', 'Ваша схема', 'Deine Skizze'),
  short: t('Eighth', 'Восьмая', 'Achtelnote'),
  long: t('Quarter', 'Четверть', 'Viertelnote'),
};

function Sketch({
  lang,
  notes,
  keys,
  total,
  title,
}: {
  lang: WorkshopProps['lang'];
  notes: CopyNote[];
  keys: LocalText[];
  total: number;
  title: LocalText;
}) {
  return (
    <figure className="workshop-score">
      <figcaption>{title[lang]}</figcaption>
      <div
        className="copy-grid"
        style={{ gridTemplateColumns: 'repeat(' + total + ',1fr)' }}
        aria-hidden="true"
      >
        {notes.map(({ degree, pulses }, i) => {
          const start = notes.slice(0, i).reduce((sum, n) => sum + n.pulses, 1);
          return (
            <span
              key={i}
              style={{
                gridColumn: start + ' / span ' + pulses,
                gridRow: 6 - degree,
              }}
            >
              {degree}
            </span>
          );
        })}
        {Array.from({ length: total }, (_, i) => (
          <small key={i} style={{ gridColumn: i + 1, gridRow: 6 }}>
            {['1', '+', '2', '+'][i % 4]}
          </small>
        ))}
      </div>
      <ol className="copy-notes">
        {notes.map(({ degree, pulses }, i) => (
          <li key={i}>
            <NoteText text={keys[degree - 1]} lang={lang} /> ({degree}) ·{' '}
            {(pulses === 1 ? labels.short : labels.long)[lang]}{' '}
            {i > 0 && directions[direction(notes[i - 1].degree, degree)][lang]}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function EarCopyLab(props: WorkshopProps) {
  const { lang } = props;
  const [index, setIndex] = useState(0);
  const [root, setRoot] = useState<CopyRoot>('C');
  const [retry, setRetry] = useState(0);
  return (
    <section className="pitch-workshop ear-copy">
      <h2>
        {
          t(
            'Listen, imagine, play',
            'Услышьте, представьте, подберите',
            'Hören, vorstellen, nachspielen',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'The five keys run from low to high. Find the tonic, listen, then replay the melody in your head. Enter pitches and lengths. Every box is one eighth note. Two boxes make a quarter. The numbers show degrees. The plus signs mark the second half of a beat.',
            'Пять клавиш идут от низкой к высокой. Найдите тонику, послушайте мелодию и повторите её про себя. Введите высоты и длительности. Клетка равна восьмой, две клетки — четверти. Цифры в схеме означают ступени. Плюс в строке счёта отмечает вторую половину доли.',
            'Die fünf Tasten gehen von tief nach hoch. Finde den Grundton, höre die Melodie und stelle sie dir innerlich vor. Gib Töne und Längen ein. Ein Feld ist eine Achtelnote, zwei eine Viertelnote. Die Zahlen zeigen Stufen. Pluszeichen markieren die zweite Hälfte eines Schlags.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Major key', 'Мажорная тональность', 'Durtonart')[lang]}
          <select
            value={root}
            onChange={(e) => setRoot(e.target.value as CopyRoot)}
          >
            {copyRoots.map((k) => (
              <option key={k} value={k}>
                {copyPhrase(0, k).keys[0][lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setRetry(retry + 1)}
        >
          {t('Try again', 'Заново', 'Erneut versuchen')[lang]}
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={() => setIndex(index + 1)}
        >
          {t('New tune', 'Другая мелодия', 'Nächste Melodie')[lang]}
        </button>
      </div>
      <Attempt
        key={[index, root, retry].join('/')}
        {...props}
        phrase={copyPhrase(index, root)}
      />
    </section>
  );
}

function Attempt({
  phrase,
  ...props
}: WorkshopProps & { phrase: ReturnType<typeof copyPhrase> }) {
  const { lang, listen, stopSound } = props;
  const [notes, setNotes] = useState<CopyNote[]>([]);
  const [pulses, setPulses] = useState<1 | 2>(1);
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState(false);
  const [started, setStarted] = useState(false);
  const filled = notes.reduce((n, note) => n + note.pulses, 0);
  const { model, keys, cue, total } = phrase;
  const shown = revealed || !listen || !stopSound;
  const error = compareCopy(phrase.notes, notes);
  const full = filled === total;
  function edit(next: CopyNote[]) {
    setNotes(next);
    setChecked(false);
  }
  const steps = [cue, model];
  if (notes.length)
    steps.push(
      phrase.listen(
        notes,
        t('Play your answer', 'Сыграть свой ответ', 'Eigene Antwort anhören'),
      ),
    );
  const grid = { keys, total, lang };
  return (
    <>
      <p>
        2/4 · {t('Bars', 'Тактов', 'Takte')[lang]} — {total / 4} ·{' '}
        {t('Quarter', 'Четверть', 'Viertelnote')[lang]} = 80
      </p>
      <WorkshopPlayback
        key={notes.length}
        {...props}
        steps={steps}
        onScheduled={(_, i) => {
          if (i === 1) setStarted(true);
        }}
      />
      {!shown && (
        <div className="workshop-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={hint}
            onClick={() => setHint(true)}
          >
            {
              t(
                'Show directions only',
                'Показать направления',
                'Nur Richtungen zeigen',
              )[lang]
            }
          </button>
          <button
            type="button"
            className="text-button"
            onClick={() => setRevealed(true)}
          >
            {
              t(
                'Study with the sketch',
                'Заниматься по схеме',
                'Mit Skizze üben',
              )[lang]
            }
          </button>
        </div>
      )}
      {hint && !shown && (
        <p>
          {phrase.notes
            .slice(1)
            .map(
              (n, i) =>
                directions[direction(phrase.notes[i].degree, n.degree)][lang],
            )
            .join(' · ')}
        </p>
      )}
      {shown && <Sketch {...grid} notes={phrase.notes} title={labels.model} />}
      <fieldset>
        <legend>
          {
            t(
              'Choose length, then key',
              'Сначала длительность, затем клавиша',
              'Erst Länge, dann Taste',
            )[lang]
          }
        </legend>
        <div className="workshop-actions">
          {([1, 2] as const).map((n) => (
            <button
              type="button"
              className={pulses === n ? 'primary-button' : 'secondary-button'}
              aria-pressed={pulses === n}
              key={n}
              onClick={() => setPulses(n)}
            >
              {(n === 1 ? labels.short : labels.long)[lang]} · {n}
            </button>
          ))}
        </div>
        <div className="workshop-actions copy-input">
          {keys.map((note, i) => (
            <button
              type="button"
              key={i}
              className="secondary-button"
              disabled={filled + pulses > total}
              onClick={() => edit([...notes, { degree: i + 1, pulses }])}
            >
              {i + 1} · <NoteText text={note} lang={lang} />
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {t('Eighth-note slots', 'Клетки восьмых', 'Achtelfelder')[lang]}{' '}
          {filled} / {total}
          {total - filled === 1 &&
            pulses === 2 &&
            ' · ' +
              t(
                'Choose an eighth for the last slot.',
                'Для последней клетки выберите восьмую.',
                'Wähle für das letzte Feld eine Achtelnote.',
              )[lang]}
        </p>
        {notes.length > 0 && (
          <Sketch {...grid} notes={notes} title={labels.mine} />
        )}
        <div className="workshop-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={!notes.length}
            onClick={() => edit(notes.slice(0, -1))}
          >
            {t('Undo', 'Отменить ввод', 'Rückgängig')[lang]}
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={!full}
            onClick={() => setChecked(true)}
          >
            {t('Compare', 'Сравнить', 'Vergleichen')[lang]}
          </button>
        </div>
        <output>
          {checked &&
            (error ? (
              <>
                {t('Check note', 'Проверьте ноту', 'Prüfe Ton')[lang]}{' '}
                {error.index + 1}. {copyTips[error.kind][lang]}
              </>
            ) : (
              t(
                'Pitches and durations match. Describe how you checked the leap or repeated note, then try another key.',
                'Высоты и длительности совпали. Объясните, как вы проверяли движение или повтор ноты. Попробуйте другую тональность.',
                'Tonhöhen und Dauern stimmen. Erkläre, wie du die Bewegung oder Wiederholung geprüft hast. Probiere eine andere Tonart.',
              )[lang]
            ))}
        </output>
      </fieldset>
      {checked && (
        <p>
          {shown || hint || !started
            ? t(
                'This comparison used a sketch, a hint or an unconfirmed play. Try recalling the next tune without support.',
                'В этом сравнении была доступна схема, подсказка или нет подтверждения запуска. Попробуйте вспомнить следующий пример самостоятельно.',
                'Bei diesem Vergleich gab es eine Skizze, einen Hinweis oder keinen bestätigten Start. Versuche die nächste Melodie ohne Hilfe.',
              )[lang]
            : t(
                'This compares your entry with the model. Only you can say how you imagined it.',
                'Проверена запись. Только вы можете описать, как представляли себе звук.',
                'Verglichen wurde die Eingabe. Nur du kannst deinen inneren Klangeindruck beschreiben.',
              )[lang]}
        </p>
      )}
    </>
  );
}
