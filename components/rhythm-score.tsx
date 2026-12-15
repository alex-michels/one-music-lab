import type { Lang } from '@/lib/client-store';
import { localizedText as text } from '@/lib/i18n';
import { glyphs } from '@/lib/glyphs';
import {
  rhythmCells,
  rhythmEvents,
  type RhythmBar,
  type RhythmCell,
} from '@/lib/rhythm-dictation';

// One-line rhythm notation. A beat has a fixed amount of space. The
// schematic below, not the engraved head spacing, shows elapsed time.
function headX(cell: RhythmCell, index: number) {
  const count = rhythmCells[cell].parts.length;
  return 60 + (index - (count - 1) / 2) * (count === 2 ? 56 : 38);
}

function Cell({ cell }: { cell: RhythmCell }) {
  const parts = rhythmCells[cell].parts;
  const beamed = parts.length > 1 && parts.every((n) => n > 0);
  const x = (n: number) => headX(cell, n) + 6;
  return (
    <g>
      {parts.map((n, i) => {
        const pos = headX(cell, i);
        const outline =
          n === -12
            ? glyphs.restQuarter
            : n === -6
              ? glyphs.rest8th
              : glyphs.noteheadBlack;
        return (
          <g key={i} transform={`translate(${pos} 64)`}>
            <path transform="translate(-7 0) scale(.044 -.044)" d={outline} />
            {n > 0 && (
              <path d="M6 0 V-38" stroke="currentColor" strokeWidth="1.6" />
            )}
            {n === 6 && !beamed && (
              <path
                transform="translate(5.2 -38) scale(.044 -.044)"
                d={glyphs.flag8thUp}
              />
            )}
            {n === 9 && <circle cx="14" cy="-6" r="2.1" />}
            {n === 3 && (
              <rect x={i === 0 ? 6 : -9} y="-30" width="15" height="4.5" />
            )}
          </g>
        );
      })}
      {beamed && (
        <rect
          x={x(0) - 0.8}
          y="26"
          width={x(parts.length - 1) - x(0) + 1.6}
          height="5"
        />
      )}
      {cell === 'triplet' && (
        <text
          x="66"
          y="21"
          fontSize="18"
          fontStyle="italic"
          fontWeight="bold"
          textAnchor="middle"
        >
          3
        </text>
      )}
    </g>
  );
}

export function RhythmScore({ bar, lang }: { bar: RhythmBar; lang: Lang }) {
  const { first, second, tie } = bar;
  const start = headX(first, rhythmCells[first].parts.length - 1) + 2;
  const end = 120 + headX(second, 0) - 2;
  return (
    <figure className="rhythm-score">
      <svg viewBox="-4 0 248 92" fill="currentColor" aria-hidden="true">
        <path
          d="M0 64 H240 M0 46 V78 M240 46 V78"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M120 24 V72"
          stroke="currentColor"
          strokeDasharray="2 4"
          opacity="0.5"
        />
        <Cell cell={first} />
        <g transform="translate(120 0)">
          <Cell cell={second} />
        </g>
        {tie && (
          <path
            d={`M${start} 73 Q${(start + end) / 2} 94 ${end} 73 Q${(start + end) / 2} 88 ${start} 73`}
          />
        )}
      </svg>
      <figcaption>
        1 · {rhythmCells[first].label[lang]} / 2 ·{' '}
        {rhythmCells[second].label[lang]}{' '}
        {tie &&
          text(
            '· tied across the beat',
            '· связующая лига между долями',
            '· Haltebogen über die Zählzeitgrenze',
          )[lang]}
      </figcaption>
    </figure>
  );
}

// The model and the graphic share the same 24 ticks. No note names or
// written values here, so the learner still has to transcribe the pattern.
export function RhythmDiagram({ bar, lang }: { bar: RhythmBar; lang: Lang }) {
  const events = rhythmEvents(bar);
  return (
    <figure className="rhythm-diagram">
      <svg viewBox="0 0 312 55" aria-hidden="true" fill="currentColor">
        {Array.from({ length: 25 }, (_, i) => (
          <path
            key={i}
            d={`M${12 + i * 12} 16 v32`}
            opacity={i % 12 === 0 ? 1 : 0.25}
            stroke="currentColor"
          />
        ))}
        <text x="81" y="12" fontSize="14">
          1
        </text>
        <text x="225" y="12" fontSize="14">
          2
        </text>
        {events.map(({ start, ticks }) => (
          <g key={start} transform={`translate(${12 + start * 12} 32)`}>
            <rect y="-3" width={ticks * 12 - 4} height="6" rx="2" />
            <circle r="6" />
          </g>
        ))}
      </svg>
      <figcaption>
        {
          text(
            'Each beat has 12 steps. A dot starts a sound, a line holds it. Blank space is silence. The number after each word gives the duration in steps.',
            'В доле 12 делений. Точка — начало звука, линия — продолжение, пустое место — пауза. Число после каждого слова показывает длительность в делениях.',
            'Jeder Schlag hat 12 Teile. Ein Punkt zeigt den Einsatz, eine Linie den gehaltenen Ton. Lücken sind Pausen. Die Zahl nach jedem Wort gibt die Dauer in diesen Teilen an.',
          )[lang]
        }
        {([bar.first, bar.second] as const).map((part, i) => (
          <span key={i}>
            {i + 1} ·{' '}
            {rhythmCells[part].parts
              .map((n, j) => {
                const state =
                  n < 0
                    ? text('silence', 'пауза', 'Pause')
                    : bar.tie && i === 1 && j === 0
                      ? text('hold', 'продолжение', 'halten')
                      : text('start', 'начало', 'Einsatz');
                return state[lang] + ' ' + Math.abs(n);
              })
              .join(' + ')}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
