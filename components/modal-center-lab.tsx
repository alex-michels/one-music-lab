'use client';
import { useId, useState } from 'react';
import {
  checkPhrase,
  compareModes,
  layerStudy,
  lineStep,
  modalPhrase,
  modeNames,
  phraseCount,
  supports,
  type Mode,
  type PhraseAttempt,
} from '@/lib/modal-center';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import { keyboardPitch, pitchName, type SpelledPitch } from '@/lib/notation';
import { NoteText } from './note-text';
import { Staff } from './staff';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './modal-center-lab.module.css';

const aName = t('Reference A', 'Образец A', 'Vergleich A');
const bName = t('Scale B', 'Ряд B', 'Skala B');
const centre = t('Centre', 'Центр', 'Zentrum');
const mode = t('Mode', 'Лад', 'Modus');
const seminote = t('semitones', 'полутонов', 'Halbtöne');
const none = t('Choose', 'Выберите', 'Wählen');
const keyNames = [60, 62, 64, 65, 67, 69, 71].map((n) => keyboardPitch(n));

function Pitch({ n, lang }: { n: SpelledPitch; lang: Lang }) {
  return <NoteText lang={lang} text={pitchName(n, lang)} pitch />;
}
function Pitches({ notes, lang }: { notes: SpelledPitch[]; lang: Lang }) {
  return (
    <span>
      {notes.map((n, i) => (
        <span key={n.midi}>
          {i > 0 ? ' · ' : null}
          <Pitch n={n} lang={lang} />
        </span>
      ))}
    </span>
  );
}
function Picker({
  name,
  labels,
  lang,
  value,
  set,
}: {
  name: LocalText;
  labels: string[];
  lang: Lang;
  value: number;
  set: (v: number) => void;
}) {
  return (
    <label>
      {name[lang]}
      <select
        value={value}
        onChange={(event) => set(Number(event.target.value))}
      >
        {value === -1 && (
          <option disabled value={-1}>
            {none[lang]}
          </option>
        )}
        {labels.map((label, i) => (
          <option value={i} key={label}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
function Scale({
  row,
  lang,
  name,
}: {
  row: Mode;
  lang: Lang;
  name: LocalText;
}) {
  return (
    <figure className={'workshop-score ' + styles.scale}>
      <figcaption>
        {name[lang]} · <Pitch n={row.pitches[0]} lang={lang} /> ·{' '}
        {modeNames[row.mode][lang]}
      </figcaption>
      <div className={styles.blocks}>
        {[0, 4].map((start) => (
          <div key={start}>
            <Staff pitches={row.pitches.slice(start, start + 4)} lang={lang} />
            <p>
              <Pitches
                notes={row.pitches.slice(start, start + 4)}
                lang={lang}
              />
            </p>
            <p>
              {row.intervals.slice(start, start + 3).join(' + ')} ={' '}
              {start === 0 ? row.lower : row.upper}
            </p>
          </div>
        ))}
      </div>
      <p>
        {t('Connecting step', 'Соединительный шаг', 'Verbindungsschritt')[lang]}{' '}
        · {row.join}
      </p>
      <p>
        {
          t(
            'Degrees differing from major',
            'Отличия от мажора',
            'Änderungen gegenüber Dur',
          )[lang]
        }{' '}
        · {row.alterations.join(' ') || '—'}
      </p>
      <p>
        {
          t(
            'Same notes as major on',
            'Те же ноты, что в мажоре от',
            'Gleiche Töne wie Dur auf',
          )[lang]
        }{' '}
        <Pitch n={row.majorRoot} lang={lang} />
      </p>
    </figure>
  );
}

function Comparison(props: WorkshopProps) {
  const { lang } = props;
  const [fixed, setFixed] = useState(0);
  const [tonic, setTonic] = useState(1);
  const [pattern, setPattern] = useState(1);
  const { a, b, changed } = compareModes(
    pattern,
    fixed === 0 ? 'collection' : 'centre',
    tonic,
  );
  return (
    <>
      <fieldset>
        <legend>
          {
            t(
              'Change one thing',
              'Измените одно условие',
              'Eine Bedingung ändern',
            )[lang]
          }
        </legend>
        <div className="workshop-controls">
          <Picker
            lang={lang}
            name={t('Keep fixed', 'Сохранить', 'Beibehalten')}
            labels={[
              t('White-key collection', 'Набор белых клавиш', 'Weiße Tasten')[
                lang
              ],
              t('Same centre', 'Общий центр', 'Gleiches Zentrum')[lang],
            ]}
            value={fixed}
            set={setFixed}
          />
          {fixed === 1 && (
            <Picker
              lang={lang}
              name={centre}
              labels={keyNames.map((n) => pitchName(n, lang))}
              value={tonic}
              set={setTonic}
            />
          )}
          <Picker
            lang={lang}
            name={t('Mode B', 'Лад B', 'Modus B')}
            labels={modeNames.map((n) => n[lang])}
            value={pattern}
            set={setPattern}
          />
        </div>
      </fieldset>
      <p>
        {
          t(
            'Read four notes at a time. The three numbers underneath are steps in semitones. Add the connecting step between the two groups. Each complete row spans twelve semitones.',
            'Читайте по четыре ноты. Три числа внизу — шаги в полутонах. Прибавьте соединительный шаг между группами. Весь ряд занимает двенадцать полутонов.',
            'Lies jeweils vier Töne. Die drei Zahlen darunter sind Schritte in Halbtönen. Addiere den Verbindungsschritt zwischen den Gruppen. Jede ganze Reihe umfasst zwölf Halbtöne.',
          )[lang]
        }
      </p>
      <Scale row={a} lang={lang} name={aName} />
      <Scale row={b} lang={lang} name={bName} />
      <output>
        {changed.length > 0 ? (
          <>
            {
              t(
                'Changed degrees in B',
                'Изменённые ступени B',
                'Geänderte Stufen in B',
              )[lang]
            }{' '}
            · {changed.join(', ')}
          </>
        ) : a.tonic === b.tonic ? (
          t(
            'Same pattern and centre. Select another mode.',
            'Рисунок и центр совпали. Выберите другой лад.',
            'Gleiches Muster und Zentrum. Wähle einen anderen Modus.',
          )[lang]
        ) : (
          t(
            'Same seven pitch classes. The centre has moved.',
            'Те же семь высотных классов. Сменился центр.',
            'Gleiche sieben Tonklassen. Das Zentrum hat sich verschoben.',
          )[lang]
        )}{' '}
        {b.lower === 6 || b.upper === 6
          ? t(
              'A six-semitone group fails the strict perfect-fourth test. It is still a four-note segment.',
              'Группа в шесть полутонов не отвечает строгому условию чистой кварты. Это по-прежнему отрезок из четырёх нот.',
              'Die Gruppe mit sechs Halbtönen verfehlt das strenge Quartenkriterium. Sie bleibt ein Viertonausschnitt.',
            )[lang]
          : t(
              'Both groups span a perfect fourth.',
              'Обе группы охватывают чистую кварту.',
              'Beide Gruppen umfassen eine reine Quarte.',
            )[lang]}
      </output>
      <WorkshopPlayback
        {...props}
        key={fixed + '-' + tonic + '-' + pattern}
        steps={[lineStep(a.pitches, aName), lineStep(b.pitches, bName)]}
      />
    </>
  );
}

const responses = {
  missing: t(
    'Complete all four choices.',
    'Сделайте все четыре выбора.',
    'Vervollständige alle vier Angaben.',
  ),
  centre: t(
    'Compare the long notes. Which pitch returns there three times? The first and last notes can mislead.',
    'Сравните длинные ноты. Какая из них встречается трижды? Первая и последняя ноты могут сбить с пути.',
    'Vergleiche die langen Töne. Welcher erscheint dort dreimal? Anfang und Ende können täuschen.',
  ),
  proof: t(
    'The centre fits. Check the numbers of the bars whose last note supports it.',
    'Центр найден. Проверьте номера тактов, где его поддерживает последняя нота.',
    'Das Zentrum stimmt. Prüfe, welche Takte mit diesem Ton enden.',
  ),
  collection: t(
    'Start from the major tonic you chose. Do its seven notes agree with the phrase, including every accidental?',
    'Постройте мажор от выбранной тоники. Совпадут ли с фразой все семь нот с учётом знаков?',
    'Bilde Dur auf dem gewählten Grundton. Stimmen alle sieben Töne samt Vorzeichen mit der Phrase überein?',
  ),
  mode: t(
    'The set and centre fit. Start from that centre and check the order of whole and half steps.',
    'Набор и центр верны. От выбранного центра проверьте порядок тонов и полутонов.',
    'Tonvorrat und Zentrum stimmen. Prüfe vom Zentrum aus die Folge der Ganz- und Halbtöne.',
  ),
  correct: t(
    'All four choices match the construction. Compare the long arrivals with the same collection starting on its major tonic.',
    'Все четыре ответа согласуются с построением. Сравните долгие опоры с тем же набором от мажорной тоники.',
    'Alle vier Angaben passen zum Aufbau. Vergleiche die langen Zieltöne mit dem gleichen Vorrat vom Durgrundton aus.',
  ),
};

function Phrase({ index, props }: { index: number; props: WorkshopProps }) {
  const { lang } = props;
  const [answer, set] = useState<PhraseAttempt>({
    centre: -1,
    mode: -1,
    proof: -1,
    root: -1,
  });
  const [checked, check] = useState(false);
  const [hint, show] = useState(false);
  const { built, bars, step } = modalPhrase(index);
  const pick = (key: keyof PhraseAttempt) => (v: number) => {
    set({ ...answer, [key]: v });
    check(false);
  };
  const options = built.collection.map((p) => pitchName(p, lang));
  const result = checked ? checkPhrase(index, answer) : null;
  return (
    <fieldset>
      <legend>
        {t('Support the centre', 'Обоснуйте центр', 'Zentrum begründen')[lang]}{' '}
        · {index + 1}/{phraseCount}
      </legend>
      <p>
        {
          t(
            'Each bar in 2/4 has two eighths and one quarter. Width shows duration. Find the pitch held at three bar endings, then name its mode and the major scale sharing the same seven notes. This rule identifies the intended centre only in these exercises.',
            'В такте 2/4 две восьмые и четверть. Ширина показывает длительность. Найдите долгую опору в конце трёх тактов. Назовите лад и мажор с теми же семью нотами. Правило определяет задуманный центр только в этих заданиях.',
            'Jeder 2/4-Takt enthält zwei Achtel und eine Viertel. Die Breite zeigt die Dauer. Finde den langen Ton an drei Taktenden. Bestimme Modus und Durtonleiter mit denselben sieben Tönen. Diese Regel findet nur in diesen Aufgaben das beabsichtigte Zentrum.',
          )[lang]
        }
      </p>
      <div className={styles.bars}>
        {bars.map((bar, i) => (
          <div key={bar.map((p) => p.midi).join('-') + '-' + i}>
            <b>
              {t('Bar', 'Такт', 'Takt')[lang]} {i + 1}
            </b>
            <div className={styles.pulses}>
              {bar.map((n, j) => (
                <span key={n.midi}>
                  <Pitch n={n} lang={lang} />
                  <small>{j === 2 ? '1/4' : '1/8'}</small>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p>
        {
          t(
            'Pitch classes in letter order',
            'Звуки в порядке названий',
            'Tonklassen in Stammtonfolge',
          )[lang]
        }{' '}
        · <Pitches lang={lang} notes={built.collection} />
      </p>
      <WorkshopPlayback {...props} steps={[step]} />
      <div className="workshop-controls">
        <Picker
          name={centre}
          lang={lang}
          labels={options}
          value={answer.centre}
          set={pick('centre')}
        />
        <Picker
          name={t('Supporting bars', 'Такты с опорой', 'Belegt in Takt')}
          lang={lang}
          labels={supports.map((s) => s.join(', '))}
          value={answer.proof}
          set={pick('proof')}
        />
        <Picker
          name={t('Major tonic', 'Тоника мажора', 'Durgrundton')}
          lang={lang}
          labels={options}
          value={answer.root}
          set={pick('root')}
        />
        <Picker
          name={mode}
          lang={lang}
          labels={modeNames.map((n) => n[lang])}
          value={answer.mode}
          set={pick('mode')}
        />
      </div>
      <div className="workshop-actions">
        <button
          type="button"
          className="primary-button"
          onClick={() => check(true)}
        >
          {t('Check phrase', 'Проверить фразу', 'Phrase prüfen')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          aria-expanded={hint}
          onClick={() => show(!hint)}
        >
          {t('Hint', 'Подсказка', 'Hinweis')[lang]}
        </button>
      </div>
      {hint && (
        <p>
          {
            t(
              'Start the seven notes on different pitches. Major has the gaps 2–2–1–2–2–2–1. Rotate this pattern to begin on the long returning note.',
              'Начинайте ряд с разных нот. У мажора шаги 2–2–1–2–2–2–1. Сдвиньте этот рисунок по кругу к долгой повторяющейся ноте.',
              'Beginne den Tonvorrat auf verschiedenen Tönen. Dur hat die Schritte 2–2–1–2–2–2–1. Drehe dieses Muster bis zum langen wiederkehrenden Ton.',
            )[lang]
          }
        </p>
      )}
      <output>
        {result && responses[result][lang]}
        {result === 'correct' && (
          <>
            {' '}
            <b>
              <Pitch n={built.pitches[0]} lang={lang} /> ·{' '}
              {modeNames[built.mode][lang]}
            </b>{' '}
            · {built.intervals.join('–')} {seminote[lang]}
          </>
        )}
      </output>
    </fieldset>
  );
}

function Layers(props: WorkshopProps) {
  const { lang } = props;
  const [split, setSplit] = useState(0);
  const model = layerStudy(split === 1);
  return (
    <fieldset>
      <legend>
        {
          t(
            'Two layers at once',
            'Два слоя одновременно',
            'Zwei Schichten gleichzeitig',
          )[lang]
        }
      </legend>
      <p>
        {
          t(
            'Each layer sketches I–V–I with roots and thirds. Follow each row, then combine the columns. The layers occupy different octaves.',
            'В каждом слое основные тоны и терции намечают I–V–I. Пройдите вдоль строк, затем соедините вертикали. Слои в разных октавах.',
            'Jede Schicht skizziert I–V–I mit Grundtönen und Terzen. Verfolge beide Zeilen einzeln und lies dann die Spalten zusammen. Die Schichten liegen in verschiedenen Oktaven.',
          )[lang]
        }
      </p>
      <Picker
        lang={lang}
        value={split}
        set={setSplit}
        name={t('Upper layer', 'Верхний слой', 'Obere Schicht')}
        labels={[
          t('C major', '[[До]] мажор', 'C-Dur')[lang],
          t('D major', '[[Ре]] мажор', 'D-Dur')[lang],
        ]}
      />
      <div className={styles.layers}>
        {[model.upper, model.lower].map((row, i) => (
          <div key={row[0][0].midi}>
            <b>
              {i === 0
                ? t('Upper', 'Верх', 'Oben')[lang]
                : t('Lower', 'Низ', 'Unten')[lang]}
            </b>
            <div>
              {row.map((pair, j) => (
                <span key={j + '-' + pair[0].midi}>
                  <Pitches notes={pair} lang={lang} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <WorkshopPlayback {...props} key={split} steps={[model.step]} />
      <output>
        {split === 0
          ? t(
              'The same key appears in two registers. The number of voices does not decide the number of keys.',
              'Два регистра одной тональности. По числу голосов нельзя определить число тональностей.',
              'Eine Tonart in zwei Registern. Die Stimmenzahl bestimmt nicht die Zahl der Tonarten.',
            )[lang]
          : t(
              'The two designed progressions return to different roots at the same time. That supports a bitonal reading. A single chord alone would not demonstrate this plan.',
              'Две задуманные последовательности одновременно возвращаются к разным основным тонам. Это поддерживает битональное чтение. Одно созвучие само по себе такого замысла не показывает.',
              'Beide geplanten Folgen kehren gleichzeitig zu verschiedenen Grundtönen zurück. Das stützt eine bitonale Lesart. Ein einzelner Zusammenklang würde diesen Plan nicht zeigen.',
            )[lang]}
      </output>
    </fieldset>
  );
}

export function ModalCenterLab(props: WorkshopProps) {
  const { lang } = props;
  const heading = useId();
  const [index, next] = useState(0);
  return (
    <section className="pitch-workshop" aria-labelledby={heading}>
      <h2 id={heading}>
        {
          t(
            'Which pitch holds the phrase together?',
            'Какой звук объединяет фразу?',
            'Welcher Ton hält die Phrase zusammen?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Compare the diagrams first. You can listen by choice. These are modern diatonic exercises. No historical chant is reconstructed.',
            'Сначала сравните схемы. Звук включайте по желанию. Опыты посвящены современной диатонике. Исторический распев здесь не реконструируется.',
            'Vergleiche zuerst die Darstellungen. Anhören ist freiwillig. Die Beispiele zeigen moderne Diatonik. Historischer Gesang wird hier nicht rekonstruiert.',
          )[lang]
        }
      </p>
      <Comparison {...props} />
      <Phrase key={index} index={index} props={props} />
      <div className="workshop-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => next((index + phraseCount - 1) % phraseCount)}
        >
          {t('Previous phrase', 'Предыдущая фраза', 'Vorige Phrase')[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => next((index + 1) % phraseCount)}
        >
          {t('Next phrase', 'Следующая фраза', 'Nächste Phrase')[lang]}
        </button>
      </div>
      <Layers {...props} />
    </section>
  );
}
