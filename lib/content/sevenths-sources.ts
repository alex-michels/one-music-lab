import type { Source } from './schema';
const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/sevenths.md'],
} satisfies Partial<Source>;
const omt =
  'Open Music Theory · VIVA Pressbooks, online edition consulted 2026-12-15';
const classroom =
  'Music Theory for the 21st-Century Classroom · University of Puget Sound, online edition consulted 2026-12-15';
const sources: Source[] = [
  {
    ...common,
    id: 'source-651',
    title: 'Chelsey Hamm · Seventh Chords',
    locator:
      'Seventh Chord Qualities and Nomenclature, examples 2–5 · chord components, five qualities, bass after a slash',
    url: 'https://viva.pressbooks.pub/openmusictheorycopy/chapter/seventh-chords/',
    edition: omt,
  },
  {
    ...common,
    id: 'source-652',
    title: 'Chelsey Hamm and Samuel Brady · Inversion and Figured Bass',
    locator:
      'Seventh Chord Inversion and Figures, examples 11–14 · four bass positions, figures above the bass',
    url: 'https://viva.pressbooks.pub/openmusictheorycopy/chapter/inversion-and-figured-bass/',
    edition: omt,
  },
  {
    ...common,
    id: 'source-653',
    title: 'Chelsey Hamm and Bryn Hughes · Intervals',
    locator:
      'Consonance and Dissonance, opening paragraph and examples 12–13 · harmonic and melodic categories within a practice',
    url: 'https://viva.pressbooks.pub/openmusictheorycopy/chapter/intervals/',
    edition: omt,
  },
  {
    ...common,
    id: 'source-654',
    title: 'Megan Lavengood · Jazz Voicings',
    locator:
      'Omitting Notes, example 2 · Guidelines versus Rules · comparing voicings with and without a fifth',
    url: 'https://viva.pressbooks.pub/openmusictheorycopy/chapter/jazz-voicings/',
    edition: omt,
  },
  {
    ...common,
    id: 'source-655',
    title: 'Robert Hutchinson · Introduction to Seventh Chords',
    locator: '§8.1 · Figure 8.1.1 and following third-stack diagram',
    url: 'https://musictheory.pugetsound.edu/mt21c/SeventhChordsIntroduction.html',
    edition: classroom,
  },
  {
    ...common,
    id: 'source-656',
    title: 'Robert Hutchinson · Jazz Chord Basics',
    locator:
      '§31.1 · items 1–5, 7 · 9 and add9, sevenths in lead-sheet symbols, theoretical stacks through 13 and enharmonic spelling',
    url: 'https://musictheory.pugetsound.edu/mt21c/JazzChordBasics.html',
    edition: classroom,
  },
  {
    ...common,
    id: 'source-657',
    title: 'Robert Hutchinson · How to Analyze Jazz Chords',
    locator:
      '§31.6 · second worked example, F13sus(♭9), paragraphs on the absent third, omitted fifth and sus versus 11',
    url: 'https://musictheory.pugetsound.edu/mt21c/HowToAnalyzeJazzChords.html',
    edition: classroom,
  },
  {
    ...common,
    id: 'source-658',
    title: 'Robert Hutchinson · Figured Bass Inversion Symbols',
    locator:
      '§16.2 · figures 16.2.2–16.2.4 and following explanation of symbols for seventh chord inversions',
    url: 'https://musictheory.pugetsound.edu/mt21c/FiguredBassInversionSymbols.html',
    edition: classroom,
  },
  {
    ...common,
    id: 'source-660',
    title: 'Т. С. Кюрегян · Гармония для начинающих, часть I',
    locator:
      'С. 13–15, §§32–35, 37, 41 · виды, обращения и неизменные названия аккордовых тонов. С. 41, §82 · обращения доминантсептаккорда',
    url: 'https://www.mosconsv.ru/upload/images/Documents/kuregyan%20I_print.pdf',
    edition: 'Москва · Московская консерватория, 2011 · ISBN 978-5-89598-260-0',
    locales: ['ru'],
  },
  {
    ...common,
    id: 'source-661',
    title: 'Trombone Tools · Jazz Chord Symbols',
    locator:
      'PDF pp. 2–3 · Other Bits of Useful Information, minor seventh in first inversion and added sixth. Tall Chords table, C13 omitting 11',
    url: 'https://trombonetools.com/wp-content/uploads/2024/04/jazz-chord-notation-2.pdf',
    edition:
      'Trombone Tools · undated chart, April 2024 upload, consulted 2026-12-15',
  },
];
export default sources;
