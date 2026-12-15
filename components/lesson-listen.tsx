'use client';
import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { localizedText as text, type LocalText } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import type { TopicId } from '@/lib/content/ids';
import {
  lessonListening,
  namesOwnTuning,
  planListenStep,
  type ListenPlan,
  type ListenStep,
} from '@/lib/lesson-listening';
import { NoteText } from './note-text';

const labels = {
  group: text('Listen here', 'Послушайте здесь', 'Hier anhören'),
  sounding: text('Sounding', 'Звучит', 'Es erklingt'),
  failed: text(
    'The sound could not start. Check the browser’s sound settings and try again.',
    'Звук не запустился. Проверьте настройки звука в браузере и попробуйте ещё раз.',
    'Der Klang konnte nicht starten. Prüfe die Klangeinstellungen des Browsers und versuche es erneut.',
  ),
  hertz: text(
    'These examples use exact frequencies in hertz. The level scales the lab volume. It does not measure sound pressure.',
    'Частоты примеров заданы в герцах. Уровень меняет долю громкости лаборатории. По нему нельзя определить звуковое давление.',
    'Die Frequenzen sind direkt in Hertz angegeben. Der Pegel skaliert die Lautstärke des Labors. Er misst keinen Schalldruck.',
  ),
  generated: text(
    'These sounds are generated on this device. Use a low, comfortable volume. The level control cannot measure sound pressure at your ears.',
    'Звуки создаются на этом устройстве. Слушайте на небольшой комфортной громкости. Регулятор не измеряет звуковое давление у ушей.',
    'Diese Klänge entstehen auf deinem Gerät. Höre bei angenehm niedriger Lautstärke. Der Regler misst keinen Schalldruck am Ohr.',
  ),
  equal: text(
    'These examples sound in equal temperament at A4 = 440 Hz, at the laboratory’s volume.',
    'Примеры звучат в равномерной темперации при [[ля]] первой октавы = 440 Гц, на громкости лаборатории.',
    'Die Beispiele erklingen gleichstufig gestimmt mit a′ = 440 Hz in der Lautstärke des Labors.',
  ),
  named: text(
    'Each example sounds at A4 = 440 Hz in the tuning its button names, at the laboratory’s volume.',
    'Каждый пример звучит при [[ля]] первой октавы = 440 Гц в том строе, который назван на его кнопке, на громкости лаборатории.',
    'Jedes Beispiel erklingt mit a′ = 440 Hz in der Stimmung, die sein Knopf nennt, in der Lautstärke des Labors.',
  ),
  stop: text(
    'Select an example again or press Escape to stop it.',
    'Чтобы остановить пример, выберите его ещё раз или нажмите Escape.',
    'Wähle ein Beispiel erneut oder drücke Escape, um es zu stoppen.',
  ),
};

/** Seconds allowed for a suspended audio context to resume before the tones. */
export const START_ALLOWANCE = 2;

/**
 * The lesson's own sounds, beside the sentence that describes them.
 *
 * Every example starts from a click or a key press, is a few seconds long and
 * ends by itself; selecting it again, starting another one or pressing Escape
 * stops it at once. The example that is sounding is named in a caption and by
 * the pressed state of its button, so a reader who cannot hear the tone still
 * sees that it started. A sound that could not start is announced in the same
 * place, beside the button that was pressed rather than at the top of a long
 * page.
 */
export function LessonListen({
  topic,
  sequence,
  lang,
  play,
  stop,
}: {
  topic: TopicId;
  /** One locally authored practice pattern. Key this player by pattern. */
  sequence?: { label: LocalText; midis: readonly number[] };
  lang: Lang;
  /** Resolves once the tones are scheduled; rejects when audio is unavailable. */
  play: (plan: ListenPlan) => Promise<void>;
  stop: () => void;
}) {
  return (
    <LessonExamples
      lang={lang}
      steps={sequence ? [sequence] : lessonListening[topic]}
      namedTuning={!sequence && namesOwnTuning(topic)}
      play={play}
      stop={stop}
    />
  );
}

/** Callers remount the player when they replace the musical example. */
export function LessonExamples({
  lang,
  steps,
  namedTuning,
  onScheduled,
  play,
  stop,
}: {
  lang: Lang;
  steps: readonly ListenStep[];
  namedTuning: boolean;
  onScheduled?: (plan: ListenPlan, index: number) => void;
  play: (plan: ListenPlan) => Promise<void>;
  stop: () => void;
}) {
  const { active, failed, toggle } = useLessonPlayback(stop);
  function choose(index: number) {
    const plan = planListenStep(steps[index]);
    void toggle(
      index,
      plan.total,
      () => play(plan),
      () => onScheduled?.(plan, index),
    );
  }
  return (
    <div className="lesson-listen">
      <ul role="list" aria-label={labels.group[lang]}>
        {steps.map((step, index) => (
          <li key={step.label.en}>
            <button
              type="button"
              className="listen-button"
              aria-pressed={active === index}
              onClick={() => choose(index)}
            >
              {active === index ? (
                <Square size={14} aria-hidden="true" />
              ) : (
                <Play size={14} aria-hidden="true" />
              )}
              <span>
                <NoteText text={step.label} lang={lang} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {/* Keep speech off the tones. Announce failed attempts only. */}
      <div className={failed ? 'listen-status failed' : 'listen-status'}>
        {active !== null && (
          <>
            {labels.sounding[lang]}:{' '}
            <NoteText text={steps[active].label} lang={lang} />
          </>
        )}
        <output>{active === null && failed && labels.failed[lang]}</output>
      </div>
      <p className="listen-note">
        <NoteText
          text={
            steps.some(
              (step) =>
                'acoustic' in step ||
                'masking' in step ||
                'spatial' in step ||
                'synth' in step,
            )
              ? labels.generated
              : steps.some((step) => 'sineHertz' in step)
                ? labels.hertz
                : namedTuning
                  ? labels.named
                  : labels.equal
          }
          lang={lang}
        />{' '}
        {labels.stop[lang]}
      </p>
    </div>
  );
}

/** Lesson cards and dictation share one engine and one playback indicator. */
export function useLessonPlayback(stop?: () => void) {
  // Which example is sounding and for how long. The clock is an effect of this
  // state, so replacing or clearing the state is all it takes to stop it.
  const [sounding, setSounding] = useState<{
    index: number;
    seconds: number;
    pending: boolean;
  } | null>(null);
  const [failed, setFailed] = useState(false);
  // Only the latest request may change the state: an earlier example that
  // resolves or fails late must not touch the one chosen after it.
  const playback = useRef<{ request: number; cancel?: () => void }>({
    request: 0,
  });
  useEffect(() => {
    if (!sounding) return;
    const owner = playback.current;
    const timer = setTimeout(() => {
      // Do not let a resume that took too long sound under a new question.
      if (sounding.pending) {
        owner.request++;
        owner.cancel?.();
        setFailed(true);
      }
      owner.cancel = undefined;
      setSounding(null);
    }, sounding.seconds * 1000);
    return () => clearTimeout(timer);
  }, [sounding]);
  useEffect(() => {
    const owner = playback.current;
    // The page silences every sound on Escape, when the tab is hidden and when
    // the page is left. The caption follows it, so no button goes on claiming
    // a sound the page has already stopped.
    const silence = () => {
      owner.request++;
      owner.cancel = undefined;
      setSounding(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') silence();
    };
    const hidden = () => {
      if (document.hidden) silence();
    };
    window.addEventListener('keydown', escape);
    window.addEventListener('pagehide', silence);
    // The page has a single engine. Starting a practice pattern stops the
    // example in the sidebar (and vice versa), so drop its caption too.
    window.addEventListener('oml:lesson-sound', silence);
    document.addEventListener('visibilitychange', hidden);
    return () => {
      owner.request++;
      owner.cancel?.();
      window.removeEventListener('keydown', escape);
      window.removeEventListener('pagehide', silence);
      window.removeEventListener('oml:lesson-sound', silence);
      document.removeEventListener('visibilitychange', hidden);
    };
  }, []);
  function cancel() {
    const owner = playback.current;
    owner.request++;
    owner.cancel?.();
    owner.cancel = undefined;
    setSounding(null);
    setFailed(false);
  }
  async function toggle(
    index: number,
    seconds: number,
    start: () => Promise<void | boolean>,
    scheduled?: () => void,
  ) {
    window.dispatchEvent(new Event('oml:lesson-sound'));
    const owner = playback.current;
    const current = ++owner.request;
    setFailed(false);
    if (sounding?.index === index) {
      stop?.();
      setSounding(null);
      return;
    }
    // Named at once, so the caption does not wait for the audio to be ready.
    owner.cancel = stop;
    setSounding({
      index,
      seconds: seconds + START_ALLOWANCE,
      pending: true,
    });
    try {
      if ((await start()) === false && current === owner.request) {
        owner.cancel = undefined;
        setSounding(null);
        return;
      }
    } catch {
      // The button must not claim a sound that never began; say so here.
      if (current === owner.request) {
        owner.cancel = undefined;
        setSounding(null);
        setFailed(true);
      }
      return;
    }
    // The tones are scheduled now: count their length from this moment.
    if (current === owner.request) {
      setSounding({ index, seconds, pending: false });
      scheduled?.();
    }
  }
  const active = sounding?.index ?? null;
  return { active, failed, toggle, cancel };
}
