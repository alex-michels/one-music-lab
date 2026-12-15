import { chordQualities } from './chords';
import { localizedText as text } from './i18n';
import type { ListenStep } from './lesson-listening';
import {
  experimentTonics,
  pitchName,
  spellPattern,
  type MusicLanguage,
  type SpelledPitch,
} from './notation';

export const triadTypes = [
  'major',
  'minor',
  'diminished',
  'augmented',
] as const;
export type TriadType = (typeof triadTypes)[number];
export type TriadMode = 'read' | 'build' | 'ear';
export type TriadSettings = {
  tonic: string;
  quality: TriadType;
  inversion: number;
  spread: boolean;
};

function higher(pitch: SpelledPitch): SpelledPitch {
  return { ...pitch, midi: pitch.midi + 12, octave: pitch.octave + 1 };
}

/**
 * Keep the written root and both thirds even when two spellings play the
 * same keys. Inversion rotates the stack. Spreading only lifts its middle
 * voice, keeping the bass (and therefore the inversion) fixed.
 */
export function voiceTriad(settings: TriadSettings) {
  const { tonic, quality, inversion, spread } = settings;
  if (!experimentTonics.includes(tonic)) throw new RangeError('Unknown root');
  if (!triadTypes.includes(quality)) throw new RangeError('Unknown triad type');
  if (![0, 1, 2].includes(inversion)) throw new RangeError('Unknown inversion');
  if (typeof spread !== 'boolean') throw new RangeError('Unknown spacing');
  const pattern = chordQualities[quality];
  // Use roots around middle C, with D♭ and C♯ in the same sounding register.
  const members = spellPattern(
    tonic,
    pattern,
    tonic !== 'Gb' && /^[GAB]/.test(tonic) ? 3 : 4,
  );
  const roles = [inversion, (inversion + 1) % 3, (inversion + 2) % 3];
  const voices = roles.map((i) =>
    i < inversion ? higher(members[i]) : members[i],
  );
  if (spread) {
    [voices[1], voices[2]] = [voices[2], higher(voices[1])];
    [roles[1], roles[2]] = [roles[2], roles[1]];
  }
  return { ...settings, members, voices, roles, steps: pattern.steps };
}

export type VoicedTriad = ReturnType<typeof voiceTriad>;

/** Match the Chords lab's German roots and international lead-sheet labels. */
export function triadSymbol(chord: VoicedTriad, lang: MusicLanguage) {
  const notation = lang === 'de' ? 'de' : 'en';
  return (
    pitchName(chord.members[0], notation) +
    chordQualities[chord.quality].symbol +
    (chord.inversion ? '/' + pitchName(chord.voices[0], notation) : '')
  );
}

/** Neutral labels keep an unanswered ear task free of visual clues. */
export function triadSteps(chord: VoicedTriad): ListenStep[] {
  const midis = chord.voices.map((pitch) => pitch.midi);
  return [
    {
      label: text(
        'Root, then bass',
        'Основной тон, затем бас',
        'Grundton, dann Basston',
      ),
      midis: [chord.members[0].midi, midis[0]],
    },
    { label: text('Low to high', 'Снизу вверх', 'Von tief nach hoch'), midis },
    {
      label: text(
        'All three together',
        'Три звука вместе',
        'Alle drei zusammen',
      ),
      midis,
      together: true,
    },
  ];
}

// Each type occurs once in each inversion, across both spacings.
export const triadTasks: readonly TriadSettings[] = [
  { tonic: 'G', quality: 'major', inversion: 1, spread: false },
  { tonic: 'D', quality: 'minor', inversion: 2, spread: true },
  { tonic: 'B', quality: 'diminished', inversion: 0, spread: false },
  { tonic: 'F', quality: 'augmented', inversion: 0, spread: false },
  { tonic: 'Bb', quality: 'major', inversion: 2, spread: false },
  { tonic: 'C#', quality: 'diminished', inversion: 1, spread: true },
  { tonic: 'C', quality: 'minor', inversion: 0, spread: true },
  { tonic: 'C', quality: 'augmented', inversion: 2, spread: false },
  { tonic: 'G', quality: 'minor', inversion: 1, spread: true },
  { tonic: 'F#', quality: 'major', inversion: 0, spread: true },
  { tonic: 'A', quality: 'augmented', inversion: 1, spread: true },
  { tonic: 'D', quality: 'diminished', inversion: 2, spread: false },
];

/** Do not expose the same chord in ear mode that was just read on screen. */
export function anotherTriad(index: number, draw: number) {
  if (!(draw >= 0 && draw < 1)) throw new RangeError('Invalid random draw');
  return (
    (index + 1 + Math.floor(draw * (triadTasks.length - 1))) % triadTasks.length
  );
}

// Enough choices to distinguish, for example, E♯ from the same key named F.
export const triadSpellings = [
  'Cb',
  'C',
  'C#',
  'Db',
  'D',
  'D#',
  'Eb',
  'E',
  'E#',
  'Fb',
  'F',
  'F#',
  'Gb',
  'G',
  'G#',
  'Ab',
  'A',
  'A#',
  'Bb',
  'B',
  'B#',
];

export function namedPitch(name: string, lang: MusicLanguage) {
  return pitchName(spellPattern(name, { steps: [0], degrees: [0] })[0], lang);
}

export const questions = {
  read: ['root', 'quality', 'bass', 'top'],
  ear: ['quality', 'bass'],
  build: ['lowNote', 'middleNote', 'highNote'],
} as const;
export type TriadField = (typeof questions)[TriadMode][number];

/** Answer IDs are language independent. A spelling exercise grades notation,
 * while ear mode asks only for things the reference and the sound establish. */
export function triadResult(
  chord: VoicedTriad,
  mode: TriadMode,
  answer: Partial<Record<TriadField, string>>,
) {
  const fields = questions[mode];
  if (fields.some((field) => !answer[field])) return 'missing';
  const [lowNote, middleNote, highNote] = chord.voices.map((pitch) =>
    pitchName(pitch, 'en').replace('♯', '#').replace('♭', 'b'),
  );
  const expected = {
    root: chord.tonic,
    quality: chord.quality,
    bass: String(chord.inversion),
    top: String(chord.roles[2]),
    lowNote,
    middleNote,
    highNote,
  };
  return fields.find((field) => answer[field] !== expected[field]) ?? 'correct';
}
