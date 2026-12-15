import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/cadences.md'],
} satisfies Partial<Source>;
const book = {
  ...common,
  edition:
    'University of Puget Sound · Music Theory for the 21st-Century Classroom · online edition, 2026-12-15',
};
const base = 'https://musictheory.pugetsound.edu/mt21c/';
const content: Source[] = [
  {
    ...book,
    id: 'source-110',
    title: 'Robert Hutchinson · Roman Numeral Chord Symbols',
    url: base + 'RomanNumeralChordSymbols.html',
    locator:
      '§7.1, first three paragraphs and the table of scale degrees, chord roots and Roman numerals',
  },
  {
    ...book,
    id: 'source-111',
    title: 'Robert Hutchinson · Diatonic Chords in Major',
    url: base + 'DiatonicChordsInMajor.html',
    locator: '§7.2, figure 7.2.1 and opening paragraph',
  },
  {
    ...book,
    id: 'source-112',
    title: 'Robert Hutchinson · Diatonic Chords in Minor',
    url: base + 'DiatonicChordsInMinor.html',
    locator:
      '§7.3, figure 7.3.1 and following examples in A minor, including V, VII and vii°',
  },
  {
    ...book,
    id: 'source-113',
    title: 'Robert Hutchinson · Harmonic Function',
    url: base + 'HarmonicFunction.html',
    locator:
      '§9.4, numbered functions 1–4, then the exceptions for IV–I and V–vi following the harmonic flowchart',
  },
  {
    ...book,
    id: 'source-114',
    title: 'Robert Hutchinson · Cadences',
    url: base + 'cadences.html',
    locator:
      '§7.4, four introductory definitions and §§7.4.1–7.4.4, especially the exception in §7.4.3',
  },
  {
    ...book,
    id: 'source-115',
    title: 'Robert Hutchinson · The Perfect Authentic Cadence',
    url: base + 'PerfectAuthenticCadence.html',
    locator: '§13.1, opening criteria 1–3, root position and final soprano',
  },
  {
    ...common,
    id: 'source-116',
    title:
      'VanderCook College of Music · Teacher Candidacy Skills Assessment · A Study Guide',
    edition:
      'VanderCook College of Music · TCSA written theory study guide, online PDF consulted 2026-12-15',
    url: 'https://www.vandercook.edu/wp-content/uploads/TCSA_Written_Theory_Study_Guide-1.pdf#page=5',
    locator:
      'Examples of Cadences · Authentic 4–6, Half, Plagal in minor 1–3, Deceptive in minor 1–3. Minor-key pairs only.',
  },
];
export default content;
