'use client';
import { useState } from 'react';
import type { Lang } from '@/lib/client-store';
import { studies } from '@/lib/content/adapters';
import { localizedText as text } from '@/lib/i18n';

const [sound] = studies.filter((study) => study.topicId === 'sound');
const frequencyUnit = text('Hz', 'Гц', 'Hz');
const timeUnit = text('ms', 'мс', 'ms');

// A fixed 1/110 s window lets learners count whole cycles for all eight settings.
// Start at a peak so that the time between peaks is exactly the marked period.
function WaveGraph({
  cycles,
  amplitude,
  lang,
}: {
  cycles: number;
  amplitude: number;
  lang: Lang;
}) {
  const width = 416;
  const peak = 96 - 60 * amplitude;
  const span = width / cycles;
  const points = Array.from({ length: 64 * cycles + 1 }, (_, i) => {
    const x = 32 + (i * span) / 64;
    const y = 96 - 60 * amplitude * Math.cos((2 * Math.PI * i) / 64);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  const decimal = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 2 });
  const period = `${decimal(1000 / (cycles * 110))} ${timeUnit[lang]}`;
  const windowSize = `${decimal(1000 / 110)} ${timeUnit[lang]}`;
  return (
    <figure className="w-full">
      <svg
        viewBox="0 0 488 192"
        className="w-full"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M32 36H448 M32 156H448 M240 36V156"
          stroke="var(--c-rule-strong)"
          strokeDasharray="4 4"
        />
        <path d="M32 36V156 M32 96H448" stroke="currentColor" />
        <g fill="currentColor" fontSize="18" textAnchor="end">
          <text x="24" y="42">
            1
          </text>
          <text x="24" y="102">
            0
          </text>
          <text x="24" y="162">
            −1
          </text>
          <text x="448" y="184">
            ≈ {windowSize}
          </text>
          <text x="32" y="184" textAnchor="start">
            0
          </text>
          <text x="240" y="184" textAnchor="middle">
            {text('Time', 'Время', 'Zeit')[lang]} →
          </text>
        </g>
        <polyline
          fill="none"
          stroke="var(--c-link)"
          strokeWidth="3"
          points={points.join(' ')}
        />
        <g stroke="currentColor" strokeWidth="2" fill="none">
          <path d={`M32 19 V29 M32 24 h${span} m0 -5 v10`} />
          <path d={`M454 ${peak} h10 M459 ${peak} V96 m-5 0 h10`} />
        </g>
        <g stroke="currentColor" strokeDasharray="3 4">
          <path d={`M32 30 V${peak} M${32 + span} 30 V${peak}`} />
        </g>
        <g
          fill="currentColor"
          fontSize="19"
          fontWeight="bold"
          textAnchor="middle"
        >
          <text x={32 + span / 2} y="17">
            T
          </text>
          <text x="476" y={(96 + peak) / 2 + 6}>
            A
          </text>
        </g>
      </svg>
      <figcaption className="text-sm leading-relaxed">
        <output>
          {
            text(
              'Cycles in view',
              'Число колебаний',
              'Anzahl der Schwingungen',
            )[lang]
          }{' '}
          · {cycles}
          {' · '}
          {text('Period', 'Период', 'Periodendauer')[lang]} T ≈ {period}
          {' · '}
          {text('Amplitude', 'Амплитуда', 'Amplitude')[lang]} A ={' '}
          {decimal(amplitude)}
        </output>
      </figcaption>
    </figure>
  );
}

export function FirstSound({ lang }: { lang: Lang }) {
  const [hz, setHz] = useState(220);
  const [amplitude, setAmplitude] = useState(0.5);
  const hzLabel = text('Frequency', 'Частота', 'Frequenz')[lang];
  const amplitudeLabel = text(
    'Relative amplitude',
    'Относительная амплитуда',
    'Relative Amplitude',
  )[lang];
  return (
    <div className="first-sound grid gap-4">
      <h2>
        {
          text(
            'See the wave without playing it',
            'Изучите волну без звука',
            'Untersuche die Kurve ohne Ton',
          )[lang]
        }
      </h2>
      <section
        className="grid gap-3"
        aria-label={
          text('Silent experiment', 'Опыт без звука', 'Versuch ohne Ton')[lang]
        }
      >
        <p>
          {
            text(
              'Read time across and the signal on a relative scale from −1 to 1 vertically. Set 440 Hz. The number of cycles doubles. Now set A to 1. Which distance stays the same?',
              'По горизонтали идёт время, по вертикали — значение сигнала по условной шкале от −1 до 1. Установите 440 Гц. Число колебаний удвоится. Теперь увеличьте A до 1. Какое расстояние осталось прежним?',
              'Waagerecht verläuft die Zeit, senkrecht liest du den Signalwert auf einer relativen Skala von −1 bis 1 ab. Stelle 440 Hz ein. Die Zahl der Schwingungen verdoppelt sich. Erhöhe nun A auf 1. Welcher Abstand bleibt gleich?',
            )[lang]
          }
        </p>
        <WaveGraph cycles={hz / 110} amplitude={amplitude} lang={lang} />
        <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2 print:hidden">
          <label className="grid min-w-0 content-end">
            <span>
              {hzLabel} ·{' '}
              <strong>
                {hz} {frequencyUnit[lang]}
              </strong>
            </span>
            <input
              type="range"
              min="110"
              max="880"
              step="110"
              value={hz}
              aria-label={hzLabel}
              aria-valuetext={`${hz} ${frequencyUnit[lang]}`}
              className="min-h-10 w-full accent-[var(--c-link)]"
              onChange={(e) => setHz(e.currentTarget.valueAsNumber)}
            />
          </label>
          <label className="grid min-w-0 content-end">
            <span>
              {amplitudeLabel} ·{' '}
              <strong>{amplitude.toLocaleString(lang)}</strong>
            </span>
            <input
              type="range"
              min="0.25"
              max="1"
              step="0.25"
              value={amplitude}
              aria-label={amplitudeLabel}
              aria-valuetext={amplitude.toLocaleString(lang)}
              className="min-h-10 w-full accent-[var(--c-link)]"
              onChange={(e) => setAmplitude(e.currentTarget.valueAsNumber)}
            />
          </label>
        </div>
        <button
          type="button"
          className="secondary-button justify-self-start print:hidden"
          onClick={() => {
            setHz(220);
            setAmplitude(0.5);
          }}
        >
          {text('Reset graph', 'Сбросить график', 'Kurve zurücksetzen')[lang]}
        </button>
        <details>
          <summary className="cursor-pointer py-2 font-semibold">
            {
              text(
                'Check your observation',
                'Проверьте своё наблюдение',
                'Prüfe deine Beobachtung',
              )[lang]
            }
          </summary>
          <p>
            {
              text(
                'As only A changes, the horizontal distance T between peaks stays the same. The graph controls only the drawing. It never changes your device volume.',
                'Когда меняется только A, расстояние T между вершинами по горизонтали остаётся прежним. Ползунки меняют только рисунок. Громкость устройства остаётся прежней.',
                'Änderst du nur A, bleibt der waagerechte Abstand T zwischen den Gipfeln gleich. Die Regler beeinflussen nur die Zeichnung. Die Lautstärke deines Geräts bleibt gleich.',
              )[lang]
            }
          </p>
        </details>
      </section>
      <h2>
        {
          text('Before you listen', 'Перед прослушиванием', 'Bevor du zuhörst')[
            lang
          ]
        }
      </h2>
      <p className="prose">
        {
          text(
            'The often quoted range of 20 to 20,000 Hz is approximate. The upper limit varies and tends to fall with age. This lab cannot test your hearing. If you cannot hear an example, stop and use the graph. Avoid turning up the volume to find your limit.',
            'Диапазон от 20 до 20 000 Гц — ориентир. Верхняя граница у людей разная и с возрастом обычно снижается. Проверить слух в этой лаборатории нельзя. Если пример не слышен, остановите звук и воспользуйтесь графиком. Не прибавляйте громкость в поисках границы слышимости.',
            'Der Bereich von 20 bis 20 000 Hz ist ein Richtwert. Die obere Grenze ist individuell und sinkt meist mit dem Alter. Mit dem Labor kannst du dein Gehör nicht testen. Falls du ein Beispiel nicht hörst, stoppe die Wiedergabe und nutze die Grafik. Drehe die Lautstärke auf der Suche nach deiner Hörgrenze nicht hoch.',
          )[lang]
        }
      </p>
      <p className="prose">
        {
          text(
            'The lab adjusts a digital signal. It cannot measure the sound pressure level at your ear in decibels (dB). Turn down the device before putting on headphones. If noise masks the example, try a quieter place or well-fitting headphones.',
            'Лаборатория меняет цифровой сигнал. Уровень звукового давления у вашего уха в децибелах (дБ) она не измеряет. Убавьте громкость устройства, прежде чем надеть наушники. Если мешает шум, перейдите в тихое место или подберите плотно прилегающие наушники.',
            'Das Labor regelt ein digitales Signal. Den Schalldruckpegel an deinem Ohr in Dezibel (dB) kann es nicht messen. Stelle das Gerät leise, bevor du Kopfhörer aufsetzt. Überdeckt Lärm das Beispiel, suche einen ruhigeren Ort oder nutze gut sitzende Kopfhörer.',
          )[lang]
        }
      </p>
      <p className="prose">
        {
          text(
            'Risk increases with the level, duration and repetition of loud sound. Take regular breaks in quiet surroundings. At a loud rehearsal, move away from speakers and use hearing protection such as earplugs. If ringing persists or following conversations becomes difficult, consult a hearing professional.',
            'Риск для слуха растёт с громкостью, длительностью и частотой воздействия громких звуков. Регулярно отдыхайте в тишине. На шумной репетиции отойдите от колонок и используйте беруши. Если звон в ушах не проходит или вам стало трудно разбирать речь, обратитесь к специалисту по слуху.',
            'Je lauter, länger und häufiger du lautem Schall ausgesetzt bist, desto größer ist das Risiko für dein Gehör. Mache regelmäßig Pausen in Ruhe. Halte bei lauten Proben Abstand zu den Lautsprechern und benutze Gehörschutz wie Ohrstöpsel. Bei anhaltendem Ohrgeräusch oder Schwierigkeiten, Gesprächen zu folgen, lass dein Gehör fachlich überprüfen.',
          )[lang]
        }
      </p>
      <div className="grid justify-items-start gap-2">
        {sound.sources.slice(0, 2).map((source) => (
          <a
            className="source-link"
            href={source.url}
            key={source.url}
            rel="noreferrer"
            target="_blank"
          >
            {source.title}
          </a>
        ))}
      </div>
    </div>
  );
}
