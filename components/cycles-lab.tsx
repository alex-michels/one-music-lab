'use client';
import { useEffect, useRef, useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  checkLayer,
  cycles,
  cycleModeLabels,
  cycleStep,
  slotMs,
  type CycleMode,
  type Cycle,
} from '@/lib/cycles';
import { planListenStep } from '@/lib/lesson-listening';
import type { WorkshopProps } from './workshop-playback';
import styles from './cycles-lab.module.css';

const gridLabel = t('Slot', 'Позиция', 'Feld');
const selected = t('Your marks', 'Ваши отметки', 'Deine Markierungen');
const start = t('Follow the model', 'Следите за образцом', 'Folge dem Vorbild');
const repeat = t(
  'Now tap your layer',
  'Теперь отмечайте свой слой',
  'Jetzt deine Stimme tippen',
);
const tap = t('Tap', 'Отметить', 'Tippen');
const idle = t(
  'Set positions at your own pace or try two timed rounds.',
  'Расставьте отметки без спешки или попробуйте два круга по времени.',
  'Setze die Markierungen in Ruhe oder probiere zwei Runden im Takt.',
);
type Session = {
  cancel: () => void;
  cancelClock?: () => void;
  marks: number[];
};

// Schedule against a fixed origin so slow frames never add a beat to the loop.
function startRounds(
  size: number,
  position: (index: number) => void,
  finish: () => void,
) {
  const begin = performance.now();
  let timer: number;
  function advance() {
    const elapsed = performance.now() - begin;
    const cursor = Math.floor(elapsed / slotMs);
    if (cursor >= size * 2) {
      finish();
      return;
    }
    position(cursor);
    timer = window.setTimeout(
      advance,
      Math.max(1, Math.ceil((cursor + 1) * slotMs - elapsed)),
    );
  }
  advance();
  return () => window.clearTimeout(timer);
}

function Exercise({
  lang,
  listen,
  stopSound,
  cycle,
  part,
}: { cycle: Cycle; part: number } & WorkshopProps) {
  const layer = cycle.layers[part];
  const [marks, setMarks] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [mode, setMode] = useState<CycleMode | null>(null);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(-1);
  const [recorded, setRecorded] = useState<number[]>([]);
  const session = useRef<Session | null>(null);
  const sound = Boolean(listen && stopSound);
  const active = step < 0 ? null : (step % cycle.size) + 1;
  const second = step >= cycle.size;
  const holding = mode === 'hold';
  const mine = holding && second ? recorded : marks;
  const answerVisible = mode
    ? mode !== 'mine' && (!holding || !second)
    : reveal;
  const guide = cycle.layers.filter((_, i) => i !== part || answerVisible);
  const slots = Array.from({ length: cycle.size }, (_, i) => i + 1);
  const verdict = checkLayer(cycle, part, marks);
  function replace(next: number[]) {
    setMarks(next);
    setChecked(false);
  }
  useEffect(
    () => () => {
      session.current?.cancel();
      session.current = null;
    },
    [],
  );
  function stop() {
    session.current?.cancel();
    session.current = null;
    setStep(-1);
    setMode(null);
  }
  async function run(next: CycleMode) {
    const plan = planListenStep(cycleStep(cycle, part, marks, next));
    setMode(next);
    setChecked(false);
    setFailed(false);
    setRecorded([]);
    setReveal(false);
    setHint(false);
    const job: Session = {
      marks: [],
      cancel() {
        job.cancelClock?.();
        if (sound) stopSound?.();
      },
    };
    session.current = job;
    if (listen && stopSound) {
      try {
        await listen(plan);
      } catch {
        if (session.current === job) setFailed(true);
      }
    }
    if (session.current !== job) return;
    job.cancelClock = startRounds(cycle.size, setStep, () => {
      session.current = null;
      setMode(null);
      setStep(-1);
      if (next === 'hold') {
        setMarks(job.marks);
        setChecked(true);
      }
    });
  }
  function perform() {
    if (!mode) {
      void run('hold');
      return;
    }
    const job = session.current;
    if (!job || !active || !second || job.marks.includes(active)) return;
    job.marks.push(active);
    setRecorded([...job.marks]);
  }
  const stage = holding
    ? second
      ? repeat
      : start
    : mode
      ? cycleModeLabels[mode]
      : idle;
  return (
    <>
      <p>{cycle.task[lang]}</p>
      <p>
        {t('Your layer', 'Ваш слой', 'Deine Stimme')[lang]} ·{' '}
        <strong>{layer.label[lang]}</strong> · {layer.marks.length} /{' '}
        {cycle.size}
      </p>
      <div className="workshop-score">
        {guide.map((item) => (
          <p key={item.label.en}>
            <b>{item.label[lang]}</b> · {item.marks.join(' · ')}
          </p>
        ))}
        {!answerVisible && (
          <p>
            {layer.label[lang]} · {t('Hidden', 'Скрыто', 'Verdeckt')[lang]}
          </p>
        )}
        <div
          className={styles.guide}
          data-count={cycle.size}
          aria-hidden="true"
        >
          {slots.map((n) => (
            <div key={n} className={active === n ? styles.now : undefined}>
              <span>{n}</span>
              {cycle.layers.map((item, i) => (
                <span key={item.label.en}>
                  {i === part && !answerVisible
                    ? '?'
                    : item.marks.includes(n)
                      ? '●'
                      : '·'}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p>
          {cycle.layers.map((l) => l.label[lang]).join(' / ')} ·{' '}
          {
            t(
              'top to bottom. A dot marks a cue, ? hides your layer.',
              'сверху вниз. Кружок отмечает сигнал, ? скрывает ваш слой.',
              'von oben nach unten. Ein Kreis markiert ein Signal, ? verdeckt deine Stimme.',
            )[lang]
          }
        </p>
      </div>
      <fieldset disabled={mode !== null}>
        <legend>{selected[lang]}</legend>
        <div className={styles.cells} data-count={cycle.size}>
          {slots.map((n) => (
            <button
              type="button"
              className="secondary-button"
              key={n}
              aria-label={gridLabel[lang] + ' ' + n}
              aria-pressed={marks.includes(n)}
              onClick={() => {
                replace(
                  marks.includes(n)
                    ? marks.filter((m) => m !== n)
                    : [...marks, n].sort((a, b) => a - b),
                );
              }}
            >
              {n}
              {marks.includes(n) ? ' ✓' : ''}
            </button>
          ))}
        </div>
        <div className="workshop-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => setChecked(true)}
          >
            {t('Check layer', 'Проверить слой', 'Stimme prüfen')[lang]}
          </button>
          <button
            type="button"
            className="secondary-button"
            aria-pressed={hint}
            onClick={() => setHint(!hint)}
          >
            {t('Hint', 'Подсказка', 'Hinweis')[lang]}
          </button>
          <button
            type="button"
            className="secondary-button"
            aria-pressed={reveal}
            onClick={() => setReveal(!reveal)}
          >
            {t('Show solution', 'Показать ответ', 'Lösung zeigen')[lang]}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              replace([]);
              setHint(false);
              setReveal(false);
            }}
          >
            {t('Clear', 'Очистить', 'Leeren')[lang]}
          </button>
        </div>
      </fieldset>
      {hint && <p>{cycle.clue[lang]}</p>}
      <output>{checked ? verdict.feedback[lang] : ''}</output>
      <h3>{cycleModeLabels.hold[lang]}</h3>
      <p>
        {
          t(
            'In round one, watch the full pattern. In round two use Tap or Space on the same button while each required slot is highlighted. This replaces your marks when the round ends. Only slot numbers count. No microphone or timing score.',
            'В первом круге следите за образцом. Во втором нажимайте «Отметить» или пробел на той же кнопке, пока выделена нужная позиция. По окончании эти отметки заменят прежние. Проверяем номера позиций. Микрофон не нужен, точность во времени не оценивается.',
            'Beobachte in Runde eins das Vorbild. Benutze in Runde zwei Tippen oder die Leertaste auf derselben Taste, solange das gewünschte Feld markiert ist. Am Ende ersetzen die neuen Markierungen die alten. Nur die Feldnummern zählen. Kein Mikrofon und keine Zeitwertung.',
          )[lang]
        }
      </p>
      <p>
        {
          (sound
            ? t(
                'Use low volume. The soft tick keeps time. All cues are synthetic markers, including the wave.',
                'Выберите малую громкость. Тихий щелчок ведёт счёт. Все сигналы условные, включая звук для взмаха.',
                'Wähle geringe Lautstärke. Ein leiser Klick zählt mit. Alle Signale sind künstliche Markierungen, auch für das Winken.',
              )
            : t(
                'Silent mode. Follow the highlighted count or work above without a timer.',
                'Тихий режим. Следите за выделенным счётом или работайте выше без таймера.',
                'Lautlos. Folge der hervorgehobenen Zahl oder arbeite oben ohne Zeitvorgabe.',
              ))[lang]
        }
      </p>
      <div className="workshop-actions">
        {(['model', 'solo', 'mine'] as const).map((item) => (
          <button
            key={item}
            type="button"
            className="secondary-button"
            disabled={mode !== null}
            onClick={() => void run(item)}
          >
            {item === 'mine' && !sound
              ? t('Follow my version', 'Мой вариант', 'Meine Version')[lang]
              : cycleModeLabels[item][lang]}
          </button>
        ))}
      </div>
      <div className={styles.counter}>
        <b>{stage[lang]}</b>
        {active !== null && (
          <div>
            {second ? '2/2' : '1/2'} · <strong>{active}</strong> ·{' '}
            {guide
              .filter((l) => l.marks.includes(active))
              .map((l) => l.label[lang])
              .join(' + ')}
            {mode === 'mine' && marks.includes(active) ? ' ✓' : ''}
          </div>
        )}
      </div>
      <div className="workshop-actions">
        <button
          type="button"
          className="primary-button"
          disabled={!!mode && !holding}
          onClick={perform}
          onKeyDown={(e) => {
            if (e.repeat) e.preventDefault();
          }}
        >
          {holding ? tap[lang] : cycleModeLabels.hold[lang]}
        </button>
        <button
          type="button"
          className="secondary-button"
          disabled={!mode}
          onClick={stop}
        >
          {t('Stop', 'Стоп', 'Stopp')[lang]}
        </button>
      </div>
      <p>
        {selected[lang]} · {mine.join(' · ') || '—'}
      </p>
      {failed && (
        <p>
          {
            t(
              'Sound could not start. Follow the visual count.',
              'Звук не запустился. Следите за счётом на экране.',
              'Kein Ton. Folge der sichtbaren Zählung.',
            )[lang]
          }
        </p>
      )}
    </>
  );
}

export function CyclesLab(props: WorkshopProps) {
  const { lang } = props;
  const [index, setIndex] = useState(0);
  const [part, setPart] = useState(0);
  const cycle = cycles[index];
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>
        {
          t(
            'Build a layer and keep it going',
            'Соберите и удержите слой',
            'Eine Stimme bauen und halten',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Choose a cycle. Mark the numbered positions in your layer. Check, then switch layers. Changing the cycle or layer clears your marks.',
            'Выберите цикл. Отметьте нужные позиции своего слоя. Сверьте ответ и смените слой. Смена цикла или слоя очищает отметки.',
            'Wähle einen Zyklus und markiere die Felder deiner Stimme. Prüfe sie und wechsle dann die Stimme. Ein Wechsel des Zyklus oder der Stimme löscht die Markierungen.',
          )[lang]
        }
      </p>
      <div className="workshop-controls">
        <label>
          {t('Cycle', 'Цикл', 'Zyklus')[lang]}
          <select
            value={index}
            onChange={(e) => {
              setPart(0);
              setIndex(Number(e.target.value));
            }}
          >
            {cycles.map((c, i) => (
              <option value={i} key={c.label.en}>
                {c.label[lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Layer', 'Слой', 'Stimme')[lang]}
          <select
            value={part}
            onChange={(e) => setPart(Number(e.target.value))}
          >
            {cycle.layers.map((l, i) => (
              <option key={l.label.en} value={i}>
                {l.label[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Exercise key={index + '-' + part} {...props} cycle={cycle} part={part} />
    </section>
  );
}
