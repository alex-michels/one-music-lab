'use client';
import { useState, useRef, useEffect } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  schedules,
  patterns,
  compareContour,
  roundScore,
  maxEntries,
  maxNote,
  encodeDiary,
  decodeDiary,
  diaryKey,
  type Pattern,
  type Order,
  type JournalEntry,
} from '@/lib/practice-plan';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import { NoteText } from './note-text';
import styles from './practice-lab.module.css';

const title = t('My practice diary', 'Мой дневник занятий', 'Mein Übetagebuch');
const up = t('Up', 'Вверх', 'Aufwärts');
const down = t('Down', 'Вниз', 'Abwärts');
const goalLabel = t('Goal and reason', 'Цель и мотив', 'Ziel und Grund');
const cueLabel = t(
  'When will you return?',
  'Когда вы вернётесь?',
  'Wann kommst du zurück?',
);
const reflectionLabel = t(
  'What surprised you? Which pair will you check next?',
  'Что вас удивило? Какую пару проверите в следующий раз?',
  'Was hat dich überrascht? Welches Paar prüfst du als Nächstes?',
);
const orders = {
  blocked: t('Blocked', 'Блоками', 'Im Block'),
  interleaved: t('Interleaved', 'С чередованием', 'Im Wechsel'),
};
const recall = t('Recall A', 'Вспомните A', 'A abrufen');
const transfer = t('Transfer to X', 'Перенос на X', 'Transfer auf X');
const modified = t(
  'In memory only. Save again to keep these changes.',
  'Изменения только в памяти. Сохраните их на устройстве, чтобы они остались.',
  'Änderungen nur im Speicher. Sichere sie, um sie zu behalten.',
);
const inaccessible = t(
  'Storage unavailable or diary unreadable. No device data changed. You can still practise and export this session.',
  'Хранилище недоступно или дневник не читается. Данные устройства не изменились. Можно заниматься и выгрузить эту сессию.',
  'Speicher nicht verfügbar oder Eintrag unlesbar. Gerätedaten unverändert. Du kannst weiterüben und diese Sitzung exportieren.',
);
const existing = t(
  'Another copy exists. Nothing was overwritten. Export this session before leaving, then open the saved copy in a fresh session.',
  'Есть другая копия. Она сохранена без изменений. Выгрузите текущие записи перед выходом, затем откройте сохранённую копию в новой сессии.',
  'Eine andere Kopie ist vorhanden. Sie blieb unverändert. Exportiere diese Sitzung vor dem Verlassen und öffne dann die gespeicherte Kopie in einer neuen Sitzung.',
);

type Lang = WorkshopProps['lang'];
function directions(s: string, lang: Lang) {
  return s
    .split('')
    .map((d) => (d === '↑' ? up : down)[lang])
    .join(' · ');
}

function Diagram({ id, lang }: { id: Pattern; lang: Lang }) {
  const phrase = patterns[id];
  const points = phrase.midis.map((midi, i) => [
    18 + 64 * i,
    14 + (64 - midi) * 12,
  ]);
  return (
    <figure className="workshop-score">
      <svg className={styles.graph} viewBox="0 0 228 78" aria-hidden="true">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          points={points.map((p) => p.join(',')).join(' ')}
        />
        {points.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={6} fill="currentColor" />
        ))}
      </svg>
      <figcaption>
        <NoteText lang={lang} text={phrase.label} /> ·{' '}
        <span>{directions(compareContour(id, '').target, lang)}</span> ·{' '}
        {
          t(
            'Left to right, higher means higher pitch.',
            'Первая октава. Читайте слева направо. Чем выше точка, тем выше звук.',
            'Von links nach rechts. Je höher der Punkt, desto höher der Ton.',
          )[lang]
        }
      </figcaption>
    </figure>
  );
}

type AttemptProps = WorkshopProps & {
  id: Pattern;
  fromMemory: boolean;
  position: string;
  next: LocalText;
  onAnswer: (answer: string) => void;
};
function Attempt({
  id,
  fromMemory,
  position,
  next,
  onAnswer,
  ...audio
}: AttemptProps) {
  const { lang } = audio;
  const [stage, setStage] = useState<'study' | 'draw' | 'feedback'>(
    fromMemory ? 'draw' : 'study',
  );
  const [answer, setAnswer] = useState('');
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => ref.current!.focus(), [stage]);
  const { target, first, matches } = compareContour(id, answer);
  return (
    <fieldset>
      <legend>
        <span ref={ref} tabIndex={-1}>
          {position} ·{' '}
          {fromMemory ? recall[lang] : id === 'X' ? transfer[lang] : id}
        </span>
      </legend>
      {stage !== 'draw' && <Diagram lang={lang} id={id} />}
      {stage === 'study' && (
        <>
          <p>
            {
              t(
                'Look at the four points. Predict the hardest pair. Read each direction before hiding the line.',
                'Посмотрите на четыре точки. Предскажите самую трудную пару. Определите каждый ход, затем скройте линию.',
                'Sieh dir die vier Punkte an. Vermute, welches Paar am schwersten ist. Bestimme jede Richtung vor dem Ausblenden.',
              )[lang]
            }
          </p>
          <WorkshopPlayback {...audio} steps={[patterns[id]]} />
          <button className="primary-button" onClick={() => setStage('draw')}>
            {
              t(
                'Hide and draw',
                'Скрыть и восстановить',
                'Verdecken und nachzeichnen',
              )[lang]
            }
          </button>
        </>
      )}
      {stage === 'draw' && (
        <>
          <p>
            {
              t(
                'Enter three moves from memory. Each arrow compares the next note with the previous one.',
                'Укажите три хода по памяти. Каждая стрелка сравнивает следующий звук с предыдущим.',
                'Gib drei Bewegungen aus dem Gedächtnis ein. Vergleiche jeden Folgeton mit dem vorigen.',
              )[lang]
            }
          </p>
          <p aria-live="polite">
            {answer.length} / 3 · {answer} {directions(answer, lang)}
          </p>
          <div className="workshop-actions">
            {['↑', '↓'].map((direction) => (
              <button
                key={direction}
                className="secondary-button"
                disabled={answer.length === 3}
                onClick={() => setAnswer(answer + direction)}
              >
                {direction} {directions(direction, lang)}
              </button>
            ))}
            <button
              className="text-button"
              disabled={!answer}
              onClick={() => setAnswer(answer.slice(0, -1))}
            >
              {t('Undo', 'Отменить ход', 'Zurück')[lang]}
            </button>
          </div>
          <button
            className="primary-button"
            disabled={answer.length !== 3}
            onClick={() => setStage('feedback')}
          >
            {t('Check', 'Проверить', 'Prüfen')[lang]}
          </button>
        </>
      )}
      {stage === 'feedback' && (
        <>
          <output>
            {matches} / 3 · {t('Your line', 'Ваш контур', 'Deine Kontur')[lang]}{' '}
            {answer} ({directions(answer, lang)})<br />
            {t('Model', 'Образец', 'Vorlage')[lang]} {target} (
            {directions(target, lang)})<br />
            {first === -1 ? (
              t(
                'All three moves match. Was your prediction right?',
                'Все три хода совпали. Оправдался ли прогноз?',
                'Alle drei Bewegungen stimmen. Traf deine Vermutung zu?',
              )[lang]
            ) : (
              <>
                {
                  t(
                    'First difference between notes',
                    'Первое расхождение между звуками',
                    'Erste Abweichung zwischen Ton',
                  )[lang]
                }{' '}
                {first + 1}–{first + 2} · {directions(target[first], lang)}.{' '}
                {
                  t(
                    'Trace this pair and then the whole line.',
                    'Пройдите эту пару и затем всю линию.',
                    'Gehe dieses Paar durch und dann die ganze Linie.',
                  )[lang]
                }
              </>
            )}
          </output>
          <button className="primary-button" onClick={() => onAnswer(answer)}>
            {next[lang]}
          </button>
        </>
      )}
    </fieldset>
  );
}

function Details({ row, lang }: { row: JournalEntry; lang: Lang }) {
  const check = row.followUp;
  return (
    <>
      <p>
        {row.goal}
        <br />
        {row.cue}
      </p>
      <details>
        <summary>
          {
            t(
              'Attempts and models',
              'Попытки и образцы',
              'Versuche und Vorlagen',
            )[lang]
          }
        </summary>
        {row.answers.map((answer, i) => {
          const id = schedules[row.order][i];
          const result = compareContour(id, answer);
          return (
            <p key={i}>
              {id} · {directions(answer, lang)} ({result.matches}/3) ·{' '}
              {t('Model', 'Образец', 'Vorlage')[lang]}{' '}
              {directions(result.target, lang)}
            </p>
          );
        })}
      </details>
      {check && (
        <p>
          {new Date(check.at).toLocaleString(lang)}
          <br />
          {recall[lang]} · {directions(check.recall, lang)} (
          {compareContour('A', check.recall).matches}/3)
          <br />
          {transfer[lang]} · {directions(check.transfer, lang)} (
          {compareContour('X', check.transfer).matches}/3)
          <br />
          {check.reflection}
        </p>
      )}
    </>
  );
}

type Run = { entry: number | null; answers: string[] };
export function PracticeLab(props: WorkshopProps) {
  const { lang } = props;
  const [order, setOrder] = useState<Order>('blocked');
  const [goal, setGoal] = useState('');
  const [cue, setCue] = useState('');
  const [reflection, setReflection] = useState('');
  const [run, setRun] = useState<Run | null>(null);
  const [rows, setRows] = useState<JournalEntry[]>([]);
  const [notice, setNotice] = useState<LocalText | null>(null);
  const [confirm, setConfirm] = useState(false);
  const saved = useRef<string | null>(null);
  const focus = useRef<HTMLHeadingElement>(null);
  const review = useRef<HTMLSpanElement>(null);
  const returnFocus = useRef(false);
  useEffect(() => {
    review.current?.focus();
    if (!run && returnFocus.current) {
      focus.current!.focus();
      returnFocus.current = false;
    }
  }, [run]);
  function screen(newRun: Run | null) {
    returnFocus.current = true;
    setRun(newRun);
    setConfirm(false);
    setReflection('');
  }
  function record(next: JournalEntry[]) {
    setRows(next);
    setNotice(modified);
    screen(null);
  }
  function save() {
    try {
      if (localStorage.getItem(diaryKey) !== saved.current) {
        setNotice(existing);
        return;
      }
      const copy = encodeDiary(rows);
      localStorage.setItem(diaryKey, copy);
      saved.current = copy;
      setNotice(
        t(
          'Saved on this device.',
          'Сохранено на этом устройстве.',
          'Auf diesem Gerät gespeichert.',
        ),
      );
    } catch {
      setNotice(inaccessible);
    }
  }
  function load() {
    try {
      const copy = localStorage.getItem(diaryKey);
      if (copy === null) {
        setNotice(
          t(
            'No saved diary here.',
            'Здесь нет сохранённого дневника.',
            'Hier ist kein Tagebuch gespeichert.',
          ),
        );
        return;
      }
      setRows(decodeDiary(copy));
      saved.current = copy;
      setNotice(
        t(
          'Saved diary opened.',
          'Сохранённый дневник открыт.',
          'Gespeichertes Tagebuch geöffnet.',
        ),
      );
    } catch {
      setNotice(inaccessible);
    }
  }
  function clear() {
    try {
      localStorage.removeItem(diaryKey);
      saved.current = null;
      setRows([]);
      setGoal('');
      setCue('');
      setReflection('');
      setNotice(
        t(
          'Diary cleared here and on this device.',
          'Дневник очищен здесь и на устройстве.',
          'Tagebuch hier und auf dem Gerät gelöscht.',
        ),
      );
    } catch {
      setNotice(inaccessible);
    }
    setConfirm(false);
  }
  const schedule = schedules[order];
  const finish = t(
    'Add to diary',
    'Внести в дневник',
    'Ins Tagebuch eintragen',
  );
  const next = t('Next attempt', 'Следующая попытка', 'Nächster Versuch');
  const following = run !== null && run.entry !== null;
  const step = run?.answers.length ?? 0;
  const reviewing = following && step === 2;
  return (
    <section className={'pitch-workshop ' + styles.sheet}>
      <h2 tabIndex={-1} ref={focus}>
        {title[lang]}
      </h2>
      {!run && (
        <>
          <p>
            {
              t(
                'Read four notes, hide them and rebuild the three rises or falls. Try both orders in separate rounds. The same examples recur, so familiarity and order can affect the comparison.',
                'Прочитайте четыре звука, скройте их и восстановите три подъёма или спуска. Испытайте оба порядка в отдельных сериях. Примеры повторяются, поэтому знакомство с ними и очерёдность серий могут влиять на сравнение.',
                'Lies vier Töne, verdecke sie und gib die drei Auf- oder Abwärtsbewegungen wieder. Probiere beide Reihenfolgen getrennt aus. Die Beispiele wiederholen sich. Vertrautheit und Abfolge können den Vergleich beeinflussen.',
              )[lang]
            }
          </p>
          <fieldset>
            <legend>{t('My plan', 'Мой план', 'Mein Plan')[lang]}</legend>
            <p>
              {
                t(
                  'Fill in both fields to start. Keep personal details out of your notes.',
                  'Чтобы начать, заполните оба поля. Оставьте личные сведения за пределами дневника.',
                  'Fülle beide Felder aus, um anzufangen. Verzichte auf persönliche Angaben.',
                )[lang]
              }
            </p>
            <label>
              {goalLabel[lang]}
              <textarea
                maxLength={maxNote}
                rows={2}
                placeholder={
                  t(
                    'I want to remember a tune. Check the middle pair.',
                    'Хочу запомнить мотив. Проверю среднюю пару.',
                    'Ich möchte eine Melodie behalten. Das mittlere Paar prüfen.',
                  )[lang]
                }
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              />
            </label>
            <label>
              {cueLabel[lang]}
              <textarea
                maxLength={maxNote}
                rows={2}
                placeholder={
                  t(
                    'Tomorrow after breakfast',
                    'Завтра после завтрака',
                    'Morgen nach dem Frühstück',
                  )[lang]
                }
                value={cue}
                onChange={(e) => setCue(e.target.value)}
              />
            </label>
            <label>
              {
                t('Practice order', 'Порядок упражнений', 'Übereihenfolge')[
                  lang
                ]
              }
              <select
                value={order}
                onChange={(e) => setOrder(e.target.value as Order)}
              >
                <option value="blocked">
                  {orders.blocked[lang]} · A A B B
                </option>
                <option value="interleaved">
                  {orders.interleaved[lang]} · A B A B
                </option>
              </select>
            </label>
            <p>
              {
                t(
                  'One point per complete contour (3/3), up to 4. After a break, check A from memory and apply the skill to X. Only the first encounter with X is new.',
                  'Один балл за каждый полный контур (3/3), максимум 4. После паузы вспомните A и примените навык к X. Рисунок X новый только при первой встрече.',
                  'Ein Punkt je vollständiger Kontur (3/3), höchstens 4. Rufe nach einer Pause A ab und wende die Fertigkeit auf X an. Nur beim ersten Mal ist X neu.',
                )[lang]
              }
            </p>
            {rows.length === maxEntries ? (
              <p>
                {
                  t(
                    'Diary full. Export it before clearing.',
                    'Дневник заполнен. Выгрузите его перед очисткой.',
                    'Tagebuch voll. Exportiere es vor dem Löschen.',
                  )[lang]
                }
              </p>
            ) : (
              <button
                className="primary-button"
                disabled={!goal.trim() || !cue.trim()}
                onClick={() => screen({ entry: null, answers: [] })}
              >
                {t('Start round', 'Начать серию', 'Runde beginnen')[lang]}
              </button>
            )}
          </fieldset>
          <h3>
            {t('Compare rounds', 'Сравнение серий', 'Runden vergleichen')[lang]}
          </h3>
          <p>
            {
              t(
                'Before reviewing attempts, test yourself after your planned pause. Compare dates, complete lines and each delayed result. One difference cannot establish the better method.',
                'После намеченной паузы проверьте себя до просмотра попыток. Сравните даты, число целых контуров и каждый отложенный результат. Одного различия недостаточно, чтобы выбрать лучший метод.',
                'Prüfe dich nach der geplanten Pause vor dem Nachsehen. Vergleiche Zeiten, vollständige Linien und beide späteren Ergebnisse. Ein Unterschied belegt noch keine bessere Methode.',
              )[lang]
            }
          </p>
          {rows.map((row, i) => (
            <article key={i} className={styles.entry}>
              <h3>
                {orders[row.order][lang]} · {roundScore(row)}/4 ·{' '}
                {new Date(row.finished).toLocaleString(lang)}
              </h3>
              <Details row={row} lang={lang} />
              {!row.followUp && (
                <button
                  className="secondary-button"
                  onClick={() => screen({ entry: i, answers: [] })}
                >
                  {
                    t(
                      'Check after the break',
                      'Проверить после паузы',
                      'Nach der Pause prüfen',
                    )[lang]
                  }{' '}
                  · {i + 1}
                </button>
              )}
            </article>
          ))}
          <fieldset>
            <legend>
              {
                t('Keep my entries', 'Хранение записей', 'Einträge sichern')[
                  lang
                ]
              }
            </legend>
            <p>
              {
                t(
                  'Entries vanish when you leave unless you save here. Save again after changes. Open a saved diary before starting a new round. Only completed rounds and checks are kept in this browser, separate from your profile. Other people using it can read them.',
                  'При выходе записи исчезнут, если их здесь не сохранить. После изменений сохраните снова. Откройте прежний дневник до начала новой серии. Сохраняются только завершённые серии и проверки в этом браузере, отдельно от профиля. Другие пользователи браузера могут их прочесть.',
                  'Beim Verlassen gehen ungesicherte Einträge verloren. Sichere nach jeder Änderung erneut. Öffne ein vorhandenes Tagebuch vor der nächsten Runde. Nur fertige Runden und Prüfungen bleiben in diesem Browser, getrennt vom Profil. Andere Nutzer des Browsers können sie lesen.',
                )[lang]
              }
            </p>
            <div className="workshop-actions">
              {!rows.length ? (
                <button className="secondary-button" onClick={load}>
                  {
                    t(
                      'Open saved diary',
                      'Открыть сохранённый дневник',
                      'Gespeichertes Tagebuch öffnen',
                    )[lang]
                  }
                </button>
              ) : (
                <>
                  <button className="secondary-button" onClick={save}>
                    {
                      t(
                        'Save on this device',
                        'Сохранить на устройстве',
                        'Auf diesem Gerät speichern',
                      )[lang]
                    }
                  </button>
                  <a
                    download="practice-plan.json"
                    className="text-button"
                    href={
                      'data:application/json;charset=utf-8,' +
                      encodeURIComponent(encodeDiary(rows))
                    }
                  >
                    {
                      t('Export JSON', 'Выгрузить JSON', 'JSON exportieren')[
                        lang
                      ]
                    }
                  </a>
                </>
              )}
              <button
                className="text-button"
                onClick={() => setConfirm(!confirm)}
              >
                {confirm
                  ? t('Cancel', 'Отмена', 'Abbrechen')[lang]
                  : t('Clear diary', 'Очистить дневник', 'Tagebuch löschen')[
                      lang
                    ]}
              </button>
              {confirm && (
                <button className="secondary-button" onClick={clear}>
                  {
                    t(
                      'Delete all entries here and on this device',
                      'Удалить все записи здесь и на устройстве',
                      'Alle Einträge hier und auf dem Gerät löschen',
                    )[lang]
                  }
                </button>
              )}
            </div>
            <output>{notice?.[lang]}</output>
          </fieldset>
        </>
      )}
      {run && (
        <>
          {reviewing ? (
            <fieldset>
              <legend>
                <span ref={review} tabIndex={-1}>
                  {t('Review', 'Разбор', 'Auswertung')[lang]}
                </span>
              </legend>
              <p>
                {recall[lang]} · {compareContour('A', run.answers[0]).matches}/3
                · {transfer[lang]} ·{' '}
                {compareContour('X', run.answers[1]).matches}/3
              </p>
              <p>
                {
                  t(
                    'Describe your evidence. Did your goal hold up after the break? Choose one change or justify keeping the plan.',
                    'Опишите наблюдение. Удалось ли выполнить цель после паузы? Выберите одно изменение или объясните, зачем оставить план.',
                    'Beschreibe deine Beobachtung. Hast du nach der Pause dein Ziel erreicht? Wähle eine Änderung oder begründe, warum du den Plan beibehältst.',
                  )[lang]
                }
              </p>
              <p>{rows[run.entry!].goal}</p>
              <label>
                {reflectionLabel[lang]}
                <textarea
                  rows={3}
                  maxLength={maxNote}
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                />
              </label>
              <button
                className="primary-button"
                disabled={!reflection.trim()}
                onClick={() =>
                  record(
                    rows.map((row, i) =>
                      i === run.entry
                        ? {
                            ...row,
                            followUp: {
                              at: Date.now(),
                              recall: run.answers[0],
                              transfer: run.answers[1],
                              reflection: reflection.trim(),
                            },
                          }
                        : row,
                    ),
                  )
                }
              >
                {finish[lang]}
              </button>
            </fieldset>
          ) : (
            <Attempt
              {...props}
              key={step}
              position={step + 1 + (following ? ' / 2' : ' / 4')}
              id={following ? (step === 0 ? 'A' : 'X') : schedule[step]}
              fromMemory={following && step === 0}
              next={
                following && step === 1
                  ? t('Review my plan', 'Разобрать план', 'Plan auswerten')
                  : step === 3
                    ? finish
                    : next
              }
              onAnswer={(answer) => {
                const answers = [...run.answers, answer];
                if (answers.length === 4)
                  record([
                    ...rows,
                    {
                      order,
                      goal: goal.trim(),
                      cue: cue.trim(),
                      finished: Date.now(),
                      answers,
                      followUp: null,
                    },
                  ]);
                else setRun({ ...run, answers });
              }}
            />
          )}
          <button className="text-button" onClick={() => screen(null)}>
            {
              t(
                'Discard unfinished attempt',
                'Отменить незавершённую попытку',
                'Offenen Versuch verwerfen',
              )[lang]
            }
          </button>
        </>
      )}
    </section>
  );
}
