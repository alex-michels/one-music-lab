import type { Source } from './schema';
const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/figured-bass.md'],
} satisfies Partial<Source>;
const hutchinson =
  'Music Theory for the 21st-Century Classroom · University of Puget Sound, online version consulted 2026-12-15';
const sources: Source[] = [
  {
    ...common,
    id: 'source-751',
    locales: ['de', 'en'],
    title: 'Johann Christian Kittel · Generalbass Schule / Thoroughbass School',
    edition:
      'ZGMTH 16/2 (2019), pp. 143–165 · ed. and trans. Derek Remeš · DOI 10.31751/1013',
    locator:
      'pp. 143–145 [1–5], 149 [14], 150 [15], 151 [17], 152 [19], 154–157 [21, 23, 25, 27] · figures, three positions, accidentals and resolutions',
    url: 'https://storage.gmth.de/zgmth/pdf/1013',
  },
  {
    ...common,
    id: 'source-752',
    title: 'Derek Remeš · Thoroughbass Pedagogy Near Johann Sebastian Bach',
    edition: 'ZGMTH 16/2 (2019), pp. 95–108 · DOI 10.31751/997',
    locator:
      'Johann Christian Kittel (1732–1809), Generalbass Schule · opening paragraph and discussion of three right-hand positions, pp. [5–9] of the manuscript',
    url: 'https://www.gmth.de/zeitschrift/artikel/997.aspx',
  },
  {
    ...common,
    id: 'source-753',
    title: 'Clifford Bartlett · Reading from figured bass',
    edition:
      'Saraband Music · article on seventeenth-century continuo, consulted 2026-12-15',
    locator:
      'Reading figured bass · paragraphs on early seventeenth-century practice, placement and slashes, avoiding consecutive octaves and fifths, rhythmic precision',
    url: 'https://www.saraband.com.au/figured_bass.htm',
  },
  {
    ...common,
    id: 'source-754',
    title: 'Robert Hutchinson · Figured Bass Inversion Symbols',
    edition: hutchinson,
    locator:
      '§16.2 · Figures 16.2.1–2 and paragraph on 6/5, 4/3 and 4/2 before Figure 16.2.4',
    url: 'https://musictheory.pugetsound.edu/mt21c/FiguredBassInversionSymbols.html',
  },
  {
    ...common,
    id: 'source-755',
    title: 'Robert Hutchinson · Rules of Spacing',
    edition: hutchinson,
    locator: '§26.6 · first paragraph and Figure 26.6.1',
    url: 'https://musictheory.pugetsound.edu/mt21c/RulesOfSpacing.html',
  },
  {
    ...common,
    id: 'source-756',
    title: 'Robert Hutchinson · Objectionable Parallels',
    edition: hutchinson,
    locator:
      '§26.3 · first paragraph and Figure 26.3.1, fifths and octaves including compound equivalents',
    url: 'https://musictheory.pugetsound.edu/mt21c/ObjectionableParallels.html',
  },
  {
    ...common,
    id: 'source-757',
    title: 'Robert Hutchinson · Rules of Melody',
    edition: hutchinson,
    locator:
      '§26.5 · stylistic scope in opening paragraph and point 1 on the leading tone',
    url: 'https://musictheory.pugetsound.edu/mt21c/RulesOfMelody.html',
  },
  {
    ...common,
    id: 'source-758',
    title: 'Robert Hutchinson · Voice Leading Seventh Chords',
    edition: hutchinson,
    locator: '§27.1 · Principle 27.1.1 and exception after Figure 27.1.3',
    url: 'https://musictheory.pugetsound.edu/mt21c/VoiceLeadingSeventhChordsIntro.html',
  },
  {
    ...common,
    id: 'source-759',
    title: 'Robert Hutchinson · Voice Leading First-Inversion Triads',
    edition: hutchinson,
    locator:
      '§§26.8–26.8.1 · first paragraphs on smooth motion and doubling the root or fifth',
    url: 'https://musictheory.pugetsound.edu/mt21c/VoiceLeadingFirstInversionTriads.html',
  },
];
export default sources;
