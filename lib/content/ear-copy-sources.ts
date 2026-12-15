import type { Source } from './schema';
const common = {
  scopeId: 'reference-context',
  version: 1,
  prerequisites: [],
  locales: ['en'],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/ear-copy.md'],
  edition:
    'Timothy Chenette · Foundations of Aural Skills · Utah Education Network Pressbooks · 2022, online text viewed 2026-12-15',
} satisfies Partial<Source>;
const base = 'https://uen.pressbooks.pub/auralskills/chapter/';
const sources: Source[] = [
  {
    ...common,
    id: 'source-180',
    title: 'Chenette · Working with Short Tonal Melodies',
    url: base + 'working-with-short-tonal-melodies/',
    locator:
      '6.3 · Connecting listening, imagining, singing, and playing · Instructions 1–4',
  },
  {
    ...common,
    id: 'source-181',
    title: 'Chenette · Playing Back Pitches',
    url: base + 'playing-back-pitches/',
    locator:
      '9.3 · paragraphs on locating the tonic and first note, cases 1 and 2 (steps and leaps)',
  },
  {
    ...common,
    id: 'source-182',
    title: 'Chenette · Contour and Shape',
    url: base + 'countour-and-shape/',
    locator: '8.3 · paragraphs 1–3 before Orienting to a major key',
  },
  {
    ...common,
    id: 'source-183',
    title: 'Chenette · Guide to Protonotation',
    url: base + 'guide-to-protonotation/',
    locator:
      'Guide to Protonotation · opening definition, beat marks and scale degrees before Example: Protonotation in simple meter',
  },
  {
    ...common,
    id: 'source-184',
    title: 'Chenette · Transcription with Notation Shorthand',
    url: base + 'transcription-with-notation-shorthand/',
    locator:
      '10.11 · first two paragraphs, meter, placeholder stems and attacks',
  },
];
export default sources;
