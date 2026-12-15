import type { ContentCatalog } from './schema';
import sources from './sources';
import assets from './assets';
import topic0 from './topics/sound';
import topic1 from './topics/tuning';
import topic2 from './topics/intervals';
import topic3 from './topics/timbre';
import topic4 from './topics/scales';
import topic5 from './topics/chords';
import topic6 from './topics/note-names';
import topic7 from './topics/staff';
import topic8 from './topics/clefs';
import topic9 from './topics/accidental-signs';
import topic10 from './topics/accidental-scope';
import topic11 from './topics/enharmonics';
import topic12 from './topics/durations';
import topic13 from './topics/dots-ties';
import topic14 from './topics/beat-division';
import topic15 from './topics/tempo';
import topic16 from './topics/dynamics';
import topic17 from './topics/articulation';
import topic18 from './topics/repeats';
import topic19 from './topics/cadences';
import topic20 from './topics/motives';
import topic21 from './topics/song-form';
import topic22 from './topics/practice-plan';
import topic23 from './topics/ear-copy';
import topic24 from './topics/listening-context';
import topic25 from './topics/beats';
import topic26 from './topics/temperaments';
import topic27 from './topics/scala';
import topic28 from './topics/strings';
import topic29 from './topics/resonance';
import topic30 from './topics/acoustic-modes';
import topic31 from './topics/hearing';
import topic32 from './topics/spatial';
import topic33 from './topics/sampling';
import topic34 from './topics/filters';
import topic35 from './topics/synthesis';
import topic36 from './topics/effects';
import topic37 from './topics/midi';
import topic38 from './topics/accents';
import topic39 from './topics/ensemble';
import topic40 from './topics/neumes';
import topic41 from './topics/tablature';
import topic42 from './topics/encoding';
import topic43 from './topics/modal-center';
import topic44 from './topics/collections';
import topic45 from './topics/cycles';
import topic46 from './topics/sevenths';
import topic47 from './topics/altered';
import topic48 from './topics/chord-symbols';
import topic49 from './topics/figured-bass';

export const bundles = [
  topic0,
  topic1,
  topic2,
  topic3,
  topic4,
  topic5,
  topic6,
  topic7,
  topic8,
  topic9,
  topic10,
  topic11,
  topic12,
  topic13,
  topic14,
  topic15,
  topic16,
  topic17,
  topic18,
  topic19,
  topic20,
  topic21,
  topic22,
  topic23,
  topic24,
  topic25,
  topic26,
  topic27,
  topic28,
  topic29,
  topic30,
  topic31,
  topic32,
  topic33,
  topic34,
  topic35,
  topic36,
  topic37,
  topic38,
  topic39,
  topic40,
  topic41,
  topic42,
  topic43,
  topic44,
  topic45,
  topic46,
  topic47,
  topic48,
  topic49,
];
export const contentCatalog: ContentCatalog = {
  schemaVersion: 1,
  scopes: [
    {
      id: 'chord-structure',
      tradition:
        'Tonal harmony and modern chord notation with explicit contrasts of analytical systems',
      style:
        'Tertian and other sonorities, figured bass realizations, functional and lead-sheet readings',
      period:
        'Historical and contemporary teaching contexts identified in each example',
      limits:
        'A chord label is tied to a notation system. It cannot determine a unique arrangement, a historical performance, or harmonic function in isolation.',
    },
    {
      id: 'pitch-collections',
      tradition:
        'Contemporary teaching of pitch organization, with historical comparisons',
      style: 'Diatonic modes, melodic centers and finite pitch collections',
      period: 'Modern analytical and compositional examples',
      limits:
        'Equal semitones are a coordinate system in these models. A pitch inventory alone cannot identify a center, historical mode or cultural practice.',
    },
    {
      id: 'time-cycles',
      tradition:
        'Rhythmic relationships and situated examples of cyclic practice',
      style: 'Pulse layers, additive groups and separately documented cycles',
      period: 'Teaching reductions of the practices identified by each source',
      limits:
        'A grid can compare onset positions. The gestures, sounds, roles and social setting of one tradition cannot stand in for another.',
    },
    {
      id: 'notation-traditions',
      tradition:
        'Historical manuscripts, instrument-specific practices and score interchange',
      style: 'Each example identifies its source, notation and assumptions',
      period: 'From medieval sources to present-day digital formats',
      limits:
        'Signs take their meanings from a particular practice. A modern realization or a restricted interchange profile leaves performance choices open.',
    },
    {
      id: 'digital-audio',
      tradition: 'Digital signal processing and electronic music',
      style: 'Discrete signals and short synthesized examples',
      period: 'Contemporary teaching and studio practice',
      limits:
        'Each demonstration uses explicit rates and simplified signals. Rendered levels describe samples, not acoustic pressure or a mandatory production aesthetic.',
    },
    {
      id: 'psychoacoustics',
      tradition: 'Physical acoustics and hearing research',
      style: 'Two-tone and partial comparisons',
      period: 'Contemporary teaching and research',
      limits:
        'Measured frequencies cannot determine a listener’s preferences, hearing or cultural practice.',
    },
    {
      id: 'historical-tuning',
      tradition: 'European keyboard tuning and the theory of intervals',
      style: 'Selected rational and tempered models',
      period: 'Historical accounts and modern reconstructions',
      limits:
        'Explicit chains, wolf positions and frequency choices are teaching examples. They do not reconstruct a particular performance.',
    },
    {
      id: 'tuning-systems',
      tradition: 'Mathematical models and digital instrument mapping',
      style: 'Equal divisions and Scala interchange formats',
      period: 'Contemporary tuning practice',
      limits:
        'A repeating table of pitch ratios and a MIDI map do not document the musical practice or origin of a tuning.',
    },
    {
      id: 'musical-context',
      tradition: 'Ethnomusicological listening and accessible music education',
      style: 'Situated accounts of learning, making and documenting music',
      period: 'Contemporary teaching and individual accounts',
      limits:
        'People describe their own experience. A demonstration isolates one musical feature and cannot represent a community or stand in for consent to document it.',
    },
    {
      id: 'practice-method',
      tradition: 'Individual music practice and learning research',
      style: 'Short self-observation and practice-order experiments',
      period: 'Contemporary teaching and learning',
      limits:
        'Self-reports describe one session. They cannot establish general effects or diagnose learning difficulties.',
    },
    {
      id: 'acoustics',
      tradition: 'Physical acoustics',
      style: 'Periodic tones and introductory instrument timbre',
      period: 'Contemporary pedagogical examples',
      limits:
        'Physical descriptions do not define universal musical value or tuning.',
    },
    {
      id: 'western-notation',
      tradition: 'Western staff notation and the named EN/RU/DE pitch systems',
      style:
        'Introductory tonal examples; tuning assumptions are stated in the lesson or experiment',
      period: 'Modern teaching of common-practice notation',
      limits:
        '12-TET playback and common-practice examples are scoped models, not universal musical correctness. Historical, graphic and other systems retain their stated context.',
    },
    {
      id: 'reference-context',
      tradition: 'As identified by the cited work',
      style: 'Source-specific; no universal authority implied',
      period:
        'Edition and locator recorded when inherited from the existing citation',
      limits:
        'Migration preserves references, including incomplete legacy citations. Claim-level verification and release readiness require separate review.',
    },
  ],
  topics: bundles.map((b) => b.topic),
  lessons: bundles.map((b) => b.lesson),
  experiments: bundles.map((b) => b.experiment),
  exercises: bundles.flatMap((b) => b.exercises),
  concepts: bundles
    .flatMap((b) => b.concepts)
    .sort((a, b) => a.order - b.order),
  sources,
  assets,
};
