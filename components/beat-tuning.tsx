'use client';
import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import {
  BEAT_LIMIT,
  BEAT_STEP,
  beatEnvelope,
  beatPair,
  nextBeatOffset,
} from '@/lib/beat-tuning';
import type { Lang } from '@/lib/client-store';
import { localizedText as text } from '@/lib/i18n';
import type { ListenPlan } from '@/lib/lesson-listening';
import { START_ALLOWANCE } from './lesson-listen';
import './beat-tuning.css';

type Props = {
  lang: Lang;
  listen?: (plan: ListenPlan) => Promise<void>;
  stopSound?: () => void;
};

const copy = {
  title: text(
    'Tune a unison by beats',
    'Настройка унисона по биениям',
    'Einklang nach Schwebungen stimmen',
  ),
  goal: text(
    'Two sine tones have the same amplitude. The first stays at 440 Hz. Adjust the second until the pulses slow down and disappear.',
    'У двух синусоидальных тонов одинаковая амплитуда. Первый звучит на частоте 440 Гц. Настройте второй так, чтобы биения замедлились и исчезли.',
    'Zwei Sinustöne haben die gleiche Amplitude. Der erste bleibt bei 440 Hz. Stimme den zweiten so, dass die Schwebungen langsamer werden und verschwinden.',
  ),
  visual: text(
    'You can work in silence. Try one step. If the peaks move closer together, reverse direction. Aim for a flat line.',
    'Можно заниматься без звука. Сделайте один шаг. Если вершины на графике сблизились, идите в обратную сторону. Цель — горизонтальная линия.',
    'Du kannst ohne Ton üben. Probiere einen Schritt. Rücken die Gipfel im Diagramm näher zusammen, wechsle die Richtung. Das Ziel ist eine waagerechte Linie.',
  ),
  ear: text(
    'Play the pair, take one step and play it again. If the pulses speed up, reverse direction. Listen to the current pair before checking.',
    'Послушайте пару, сделайте шаг и послушайте снова. Если биения участились, смените направление. Перед проверкой послушайте пару с текущей настройкой.',
    'Höre beide Töne, mache einen Schritt und höre noch einmal hin. Werden die Schwebungen schneller, wechsle die Richtung. Höre die aktuelle Stimmung vor dem Prüfen an.',
  ),
  byEar: text('Practise by ear', 'Тренироваться на слух', 'Nach Gehör üben'),
  show: text(
    'Practise with the graph',
    'Тренироваться по графику',
    'Mit Diagramm üben',
  ),
  play: text('Play both tones', 'Послушать оба тона', 'Beide Töne abspielen'),
  stop: text(
    '4 seconds at lab volume. Press again or use Escape to stop.',
    '4 секунды на громкости лаборатории. Чтобы остановить звук, нажмите ещё раз или используйте Escape.',
    '4 Sekunden mit der Lautstärke des Labors. Drücke erneut oder nutze Escape zum Stoppen.',
  ),
  failed: text(
    'Sound could not start. Try again or practise with the graph.',
    'Не удалось включить звук. Попробуйте ещё раз или занимайтесь по графику.',
    'Der Ton konnte nicht starten. Versuche es erneut oder übe mit dem Diagramm.',
  ),
  controls: text(
    'Adjust the second tone',
    'Измените высоту второго тона',
    'Zweiten Ton stimmen',
  ),
  lower: text('Lower by 0.5 Hz', 'Понизить на 0,5 Гц', 'Um 0,5 Hz senken'),
  raise: text('Raise by 0.5 Hz', 'Повысить на 0,5 Гц', 'Um 0,5 Hz erhöhen'),
  shift: text('Your change', 'Ваше изменение', 'Deine Änderung'),
  second: text('Second tone', 'Второй тон', 'Zweiter Ton'),
  rate: text('Beat rate', 'Частота биений', 'Schwebungsfrequenz'),
  cents: text(
    'Deviation in cents',
    'Отклонение в центах',
    'Abweichung in Cent',
  ),
  hz: text('Hz', 'Гц', 'Hz'),
  seconds: text('s', 'с', 's'),
  graph: text(
    'Ideal envelope. The curve shows relative amplitude from 0 to 1 over two seconds. One peak to the next marks one beat.',
    'Идеальная огибающая. Кривая показывает относительную амплитуду от 0 до 1 за две секунды. От одной вершины до следующей проходит одно биение.',
    'Ideale Hüllkurve. Die Kurve zeigt die relative Amplitude von 0 bis 1 über zwei Sekunden. Von einem Gipfel zum nächsten vergeht eine Schwebung.',
  ),
  check: text('Check tuning', 'Проверить настройку', 'Stimmung prüfen'),
  high: text(
    'The second tone is too high. Lower it one step at a time and compare the beat rate.',
    'Второй тон выше эталона. Понижайте его по одному шагу и сравнивайте частоту биений.',
    'Der zweite Ton ist zu hoch. Senke ihn schrittweise und vergleiche die Schwebungsfrequenz.',
  ),
  low: text(
    'The second tone is too low. Raise it one step at a time and compare the beat rate.',
    'Второй тон ниже эталона. Повышайте его по одному шагу и сравнивайте частоту биений.',
    'Der zweite Ton ist zu tief. Erhöhe ihn schrittweise und vergleiche die Schwebungsfrequenz.',
  ),
  correct: text(
    'Unison! Both tones are at 440 Hz. The amplitude is steady and there are no beats.',
    'Унисон! Оба тона звучат на частоте 440 Гц. Амплитуда постоянна, биений нет.',
    'Einklang! Beide Töne haben 440 Hz. Die Amplitude bleibt konstant und die Schwebungen verschwinden.',
  ),
  again: text('New attempt', 'Новая попытка', 'Neuer Versuch'),
};

/** One player per setting. Changing the pair also cancels a late resume. */
function BeatPlayer({
  lang,
  listen,
  stopSound,
  plan,
  onPlayed,
}: Required<Props> & {
  plan: ListenPlan;
  onPlayed: () => void;
}) {
  const [status, setStatus] = useState<
    'idle' | 'pending' | 'playing' | 'error'
  >('idle');
  const playback = useRef<{ cancel?: () => void }>({});
  useEffect(() => {
    const owner = playback.current;
    // The page stops the shared engine on these events. Yield ownership so a
    // later edit here cannot interrupt an example in a different player.
    const release = () => {
      owner.cancel = undefined;
      setStatus('idle');
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') release();
    };
    const visibility = () => {
      if (document.hidden) release();
    };
    window.addEventListener('keydown', keydown);
    window.addEventListener('pagehide', release);
    window.addEventListener('oml:lesson-sound', release);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      owner.cancel?.();
      owner.cancel = undefined;
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('pagehide', release);
      window.removeEventListener('oml:lesson-sound', release);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  const active = status === 'playing' || status === 'pending';
  useEffect(() => {
    if (!active) return;
    const waiting = status === 'pending';
    const timer = setTimeout(
      () => {
        if (waiting) playback.current.cancel?.();
        playback.current.cancel = undefined;
        setStatus(waiting ? 'error' : 'idle');
      },
      (waiting ? START_ALLOWANCE : plan.total) * 1000,
    );
    return () => clearTimeout(timer);
  }, [active, status, plan.total]);

  async function toggle() {
    const owner = playback.current;
    if (owner.cancel) {
      owner.cancel();
      owner.cancel = undefined;
      setStatus('idle');
      return;
    }
    window.dispatchEvent(new Event('oml:lesson-sound'));
    const cancel = () => stopSound();
    owner.cancel = cancel;
    setStatus('pending');
    try {
      await listen(plan);
    } catch {
      if (owner.cancel === cancel) {
        owner.cancel = undefined;
        setStatus('error');
      }
      return;
    }
    if (owner.cancel === cancel) {
      setStatus('playing');
      onPlayed();
    }
  }
  return (
    <div>
      <button
        type="button"
        className="listen-button"
        aria-pressed={active}
        onClick={() => void toggle()}
      >
        {active ? (
          <Square size={16} aria-hidden="true" />
        ) : (
          <Play size={16} aria-hidden="true" />
        )}
        {copy.play[lang]}
      </button>
      <p className="beat-note">{copy.stop[lang]}</p>
      <output className="beat-error">
        {status === 'error' && copy.failed[lang]}
      </output>
    </div>
  );
}

function Envelope({ rate, lang }: { rate: number; lang: Lang }) {
  const points = beatEnvelope(rate)
    .map((level, i) => i + ',' + (104 - level * 100).toFixed(2))
    .join(' ');
  return (
    <figure>
      <svg viewBox="0 0 480 108" aria-hidden="true" preserveAspectRatio="none">
        <path
          d="M0 4H480M0 54H480M0 104H480M0 4V104M240 4V104M480 4V104"
          fill="none"
          stroke="currentColor"
          opacity=".35"
        />
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="beat-axis" aria-hidden="true">
        <span>0 {copy.seconds[lang]}</span>
        <span>1 {copy.seconds[lang]}</span>
        <span>2 {copy.seconds[lang]}</span>
      </div>
      <figcaption>{copy.graph[lang]}</figcaption>
    </figure>
  );
}

export function BeatTuning({ lang, listen, stopSound }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [start, setStart] = useState(2);
  const [shift, setShift] = useState(0);
  const [checked, setChecked] = useState(false);
  const [played, setPlayed] = useState(false);
  const [byEar, setByEar] = useState(false);
  const ear = byEar && !!listen && !!stopSound;
  const pair = beatPair(start, shift);
  const canCheck = !checked && (!ear || played);
  const hz = ' ' + copy.hz[lang];
  const signed = (value: number) =>
    value.toLocaleString(lang, {
      maximumFractionDigits: 2,
      signDisplay: 'exceptZero',
    });
  function adjust(value: number) {
    if (Math.abs(value) > BEAT_LIMIT) return;
    setShift(value);
    setChecked(false);
    setPlayed(false);
  }
  function next() {
    setStart(nextBeatOffset(start, Math.random()));
    adjust(0);
    heading.current?.focus();
  }
  return (
    <section className="beat-tuning">
      <h2 tabIndex={-1} ref={heading}>
        {copy.title[lang]}
      </h2>
      <p>{copy.goal[lang]}</p>
      {listen && stopSound && (
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setByEar(!ear);
            if (!ear) next();
          }}
        >
          {(ear ? copy.show : copy.byEar)[lang]}
        </button>
      )}
      <p>{(ear ? copy.ear : copy.visual)[lang]}</p>
      {listen && stopSound && (
        <BeatPlayer
          key={[start, shift, checked, ear].join('/')}
          lang={lang}
          listen={listen}
          stopSound={stopSound}
          plan={pair.plan}
          onPlayed={() => setPlayed(true)}
        />
      )}
      <fieldset>
        <legend>{copy.controls[lang]}</legend>
        <div className="beat-actions">
          <button
            type="button"
            className="secondary-button"
            aria-disabled={shift === -BEAT_LIMIT}
            onClick={() => adjust(shift - BEAT_STEP)}
          >
            {copy.lower[lang]}
          </button>
          <button
            type="button"
            className="secondary-button"
            aria-disabled={shift === BEAT_LIMIT}
            onClick={() => adjust(shift + BEAT_STEP)}
          >
            {copy.raise[lang]}
          </button>
        </div>
      </fieldset>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>{copy.shift[lang]}</dt>
          <dd>
            {signed(shift)}
            {hz}
          </dd>
        </div>
        {(!ear || checked) && (
          <>
            <div>
              <dt>{copy.second[lang]}</dt>
              <dd>
                {pair.second.toLocaleString(lang)}
                {hz}
              </dd>
            </div>
            <div>
              <dt>{copy.rate[lang]}</dt>
              <dd>
                {pair.rate.toLocaleString(lang)}
                {hz}
              </dd>
            </div>
            <div>
              <dt>{copy.cents[lang]}</dt>
              <dd>{signed(pair.cents)}</dd>
            </div>
          </>
        )}
      </dl>
      {(!ear || checked) && <Envelope lang={lang} rate={pair.rate} />}
      <div className="beat-actions">
        <button
          type="button"
          className="primary-button"
          aria-disabled={!canCheck}
          onClick={() => {
            if (canCheck) setChecked(true);
          }}
        >
          {copy.check[lang]}
        </button>
        <button type="button" className="secondary-button" onClick={next}>
          {copy.again[lang]}
        </button>
      </div>
      <output>
        {checked &&
          (pair.rate === 0
            ? copy.correct
            : pair.cents > 0
              ? copy.high
              : copy.low)[lang]}
      </output>
    </section>
  );
}
