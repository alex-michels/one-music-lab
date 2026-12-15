import type { StudyQuestion } from './foundation-study';
import { localizedText as text, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { pitchName, spellPattern, type SpelledPitch } from './notation';

/** Each row follows the circle from seven flats to seven sharps. The minor
 * examples use a raised leading tone at V, not an extra signature accidental. */
export const tonalities = {
  major: [
    'Cb',
    'Gb',
    'Db',
    'Ab',
    'Eb',
    'Bb',
    'F',
    'C',
    'G',
    'D',
    'A',
    'E',
    'B',
    'F#',
    'C#',
  ],
  minor: [
    'Ab',
    'Eb',
    'Bb',
    'F',
    'C',
    'G',
    'D',
    'A',
    'E',
    'B',
    'F#',
    'C#',
    'G#',
    'D#',
    'A#',
  ],
} as const;
export type Mode = keyof typeof tonalities;

export const endings = [
  {
    label: text(
      'Perfect authentic',
      'Совершенная автентическая',
      'Vollkommener Ganzschluss',
    ),
    degrees: [1, 4, 5, 1],
    reason: text(
      'After V the bass reaches 1. Both chords have their roots in the bass and the top voice ends on 1.',
      'После V бас приходит на I ступень. Оба аккорда взяты в основном виде, в верхнем голосе в конце тоника.',
      'Nach V erreicht der Bass Stufe 1. Beide Akkorde stehen in Grundstellung und die Oberstimme endet auf Stufe 1.',
    ),
  },
  {
    label: text('Half', 'Половинная', 'Halbschluss'),
    degrees: [1, 4, 5],
    reason: text(
      'The phrase pauses on V. There is no following tonic chord in this phrase.',
      'Фраза останавливается на доминанте. В этой фразе за ней уже нет тонического аккорда.',
      'Die Phrase hält auf V inne. In dieser Phrase folgt kein Tonikaakkord mehr.',
    ),
  },
  {
    label: text('Deceptive', 'Прерванная', 'Trugschluss'),
    degrees: [1, 4, 5, 6],
    reason: text(
      'V leads to the chord on degree 6. In this example the top voice reaches 1 and the bass reaches 6.',
      'После доминанты звучит трезвучие VI ступени. В нашем примере верхний голос приходит к тонике, а бас делает шаг на VI ступень.',
      'Auf V folgt der Dreiklang der 6. Stufe. In diesem Beispiel erreicht die Oberstimme Stufe 1 und der Bass Stufe 6.',
    ),
  },
  {
    label: text('Plagal', 'Плагальная', 'Plagalschluss'),
    degrees: [1, 4, 1],
    reason: text(
      'The bass moves from degree 4 to 1. The chord on degree 4 goes straight to the tonic.',
      'Последний ход баса идёт с IV ступени на I. Субдоминантовое трезвучие переходит прямо в тоническое.',
      'Der Bass geht von Stufe 4 zu Stufe 1. Der Subdominantdreiklang führt direkt zur Tonika.',
    ),
  },
] as const;
const numerals = {
  major: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
  minor: ['i', 'ii°', 'III', 'iv', 'V', 'VI', 'vii°'],
};
type Degree = 1 | 4 | 5 | 6;
// Four written voices, numbered by scale step with 8 the octave.
// Retain a common top note at IV and lead 7 to 8 over both V–I and V–vi.
const voicing: Record<Degree, number[]> = {
  1: [1, 10, 12, 15],
  4: [4, 11, 13, 15],
  5: [5, 9, 12, 14],
  6: [6, 8, 10, 15],
};

function noteList(pitches: SpelledPitch[]): LocalText {
  return text(
    pitches.map((p) => pitchName(p, 'en')).join(' – '),
    pitches.map((p) => '[[' + pitchName(p, 'ru') + ']]').join(' – '),
    pitches.map((p) => pitchName(p, 'de')).join(' – '),
  );
}

export function cadence(mode: Mode, keyIndex: number, ending: number) {
  if (
    !Number.isInteger(ending) ||
    !endings[ending] ||
    !Number.isInteger(keyIndex) ||
    !tonalities[mode][keyIndex]
  )
    throw new RangeError('Choose a listed key and phrase ending');
  const root = tonalities[mode][keyIndex];
  const minor = mode === 'minor';
  const scale = spellPattern(
    root,
    {
      degrees: [0, 1, 2, 3, 4, 5, 6],
      steps: minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11],
    },
    3,
  );
  const tonic = scale[0];
  const key = text(
    pitchName(tonic, 'en') + (minor ? ' minor' : ' major'),
    '[[' + pitchName(tonic, 'ru') + ']] ' + (minor ? 'минор' : 'мажор'),
    minor
      ? pitchName(tonic, 'de').toLowerCase() + '-Moll'
      : pitchName(tonic, 'de') + '-Dur',
  );
  function chordPitch(number: number, chord: number) {
    const degree = (number - 1) % 7;
    const shift = Math.floor((number - 1) / 7);
    const pitch = scale[degree];
    const raise = minor && degree === 6 && (chord === 5 || chord === 7) ? 1 : 0;
    return {
      letter: pitch.letter,
      accidental: pitch.accidental + raise,
      octave: pitch.octave + shift,
      midi: pitch.midi + shift * 12 + raise,
    };
  }
  const palette = numerals[mode].map((symbol, index) => {
    const degree = index + 1;
    const notes = [degree, degree + 2, degree + 4].map((n) =>
      chordPitch(n, degree),
    );
    return { symbol, degree, notes, names: noteList(notes) };
  });
  const result = endings[ending];
  const chords = result.degrees.map((degree) => ({
    ...palette[degree - 1],
    voices: voicing[degree].map((n) => chordPitch(n, degree)),
  }));
  const bass = chords.map((chord) => chord.voices[0]);
  const top = chords.map((chord) => chord.voices[3]);
  const steps: ListenStep[] = [
    {
      label: text('Play the phrase', 'Сыграть фразу', 'Phrase spielen'),
      midis: chords.flatMap((c) => c.voices.map((p) => p.midi)),
      voicesPerChord: 4,
    },
    {
      label: text('Bass alone', 'Только бас', 'Nur Bass'),
      midis: bass.map((p) => p.midi),
    },
    {
      label: text('Top voice alone', 'Только верхний голос', 'Nur Oberstimme'),
      midis: top.map((p) => p.midi),
    },
  ];
  return {
    key,
    palette,
    chords,
    steps,
    result,
    bass: noteList(bass),
    top: noteList(top),
  };
}

/** Four contrasting endings per key before returning to the same material. */
export function cadenceQuestion(index: number): StudyQuestion {
  const answer = index % 4;
  const mode = Math.floor(index / 4) % 2 ? 'minor' : 'major';
  // Teach the most familiar signatures first. Each cycle of eight examples
  // introduces another key for each ending in both modes.
  const bySignature = [7, 8, 6, 9, 5, 10, 4, 11, 3, 12, 2, 13, 1, 14, 0];
  const keyIndex = bySignature[(Math.floor(index / 8) + answer) % 15];
  const { key, chords, bass, top, result } = cadence(mode, keyIndex, answer);
  const roman = chords.map((c) => c.symbol).join(' – ');
  const pattern = (s: LocalText) => s.ruMarkup!;
  return {
    prompt: text(
      key.en +
        '. Bass: ' +
        bass.en +
        '. Top voice: ' +
        top.en +
        '. Each chord has its root in the bass. Which ending closes this phrase?',
      pattern(key) +
        '. Бас — ' +
        pattern(bass) +
        '. Верхний голос — ' +
        pattern(top) +
        '. Все аккорды в основном виде. Какая каденция завершает фразу?',
      key.de +
        '. Bass: ' +
        bass.de +
        '. Oberstimme: ' +
        top.de +
        '. Alle Akkorde stehen in Grundstellung. Welcher Schluss beendet die Phrase?',
    ),
    hints: [
      text(
        'Locate the last bass note in the key. If it is the tonic, check where the bass came from.',
        'Определите ступень последней ноты баса. Если это тоника, посмотрите, откуда пришёл бас.',
        'Bestimme die letzte Stufe im Bass. Ist es die Tonika, prüfe, woher der Bass kommt.',
      ),
      text(
        'The chords are ' + roman + '. Read the final pair.',
        'Ступени аккордов — ' + roman + '. Разберите последнюю пару.',
        'Die Akkorde sind ' + roman + '. Lies das letzte Paar.',
      ),
    ],
    options: endings.map(({ label, reason }, i) => ({
      label,
      feedback: text(
        (i === answer ? '' : 'For your choice: ' + reason.en + ' ') +
          roman +
          '. ' +
          result.reason.en,
        (i === answer
          ? ''
          : 'Для выбранного вами варианта действует такой признак. ' +
            reason.ru +
            ' ') +
          roman +
          '. ' +
          result.reason.ru,
        (i === answer ? '' : 'Für deine Wahl gilt: ' + reason.de + ' ') +
          roman +
          '. ' +
          result.reason.de,
      ),
    })),
    answer,
  };
}
