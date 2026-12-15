import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'western-notation',
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/ensemble.md'],
} satisfies Partial<Source>;
const vsl =
  'Vienna Symphonic Library · Academy, English online edition consulted 15 December 2026';
const sources: Source[] = [
  {
    ...common,
    id: 'source-511',
    title: 'Susan de Ghizé · Steps to Music Theory · Transposing Instruments',
    edition:
      'The Mary and Jeff Bell Library, Texas A&M University–Corpus Christi, 8 December 2022',
    url: 'https://odp.library.tamu.edu/stepstomusictheory/chapter/transposing-instruments/',
    locator:
      '§§10.1–10.2, Examples 10.2.1, 10.2.4, 10.2.6–7 · §10.4, Examples 10.4.1–5, 10.4.11–12 · reading, reverse interval for parts, keys, range and register',
  },
  {
    ...common,
    id: 'source-512',
    title:
      'The Open University · Understanding musical scores · Week 4, Understanding orchestral scores',
    edition: 'OpenLearn, online edition consulted 15 December 2026',
    url: 'https://www.open.edu/openlearn/mod/oucontent/view.php?id=26860&section=1',
    locator:
      '§4.1 Score order · Fig. 1 with instrument families and surrounding paragraphs, woodwind, brass, percussion and harp, strings',
  },
  {
    ...common,
    id: 'source-513',
    title: 'Central Michigan University Libraries · Music Education: Scores',
    edition: 'Research guide, updated 13 August 2026',
    url: 'https://libguides.cmich.edu/c.php?g=103957&p=8217248',
    locator:
      'Definitions, Formats · Full score, Parts, Piano reduction (piano score), Close score',
  },
  {
    ...common,
    id: 'source-514',
    title:
      'Georgia State University · HyperPhysics · Some Data on Orchestral Instruments',
    edition: 'HyperPhysics, online edition consulted 15 December 2026',
    url: 'https://hyperphysics.gsu.edu/hbase/Music/orchins.html',
    locator:
      'Playing Ranges of Instruments table · Cello, Flute, Clarinet (Bb), Horn (double, F & Bb), lower and approximate upper limits with frequencies',
  },
  {
    ...common,
    id: 'source-515',
    title: 'Concert flute',
    edition: vsl,
    url: 'https://www.vsl.co.at/academy/woodwinds/concert-flute',
    locator:
      'Footjoint description and §§Notation, Range · treble clef, non-transposing in C, low end depends on footjoint',
  },
  {
    ...common,
    id: 'source-516',
    title: 'Viennese Horn',
    edition: vsl,
    url: 'https://www.vsl.co.at/academy/brass/horn-f',
    locator:
      'Notation, subsections Modern notation, Concert notation and Older notation · Range · F horn fifth, historical bass-clef exception, sounding B1–F5',
  },
  {
    ...common,
    id: 'source-517',
    title: 'Cello',
    edition: vsl,
    url: 'https://www.vsl.co.at/academy/strings/cello',
    locator:
      'Notation, opening two paragraphs and Range · bass clef, concert pitch, historical treble exception and upper reach beyond E5',
  },
  {
    ...common,
    id: 'source-518',
    title: 'Michael Clark · Baylor Piano Basics · Sight-Reading',
    edition: 'Baylor University, online edition ©2026',
    url: 'https://openbooks.library.baylor.edu/pianobasics/chapter/sight-reading/',
    locator:
      'Chapter 14, Sight-Reading Tips and instructions before 14.1 · preview clefs, key, meter and hand shifts, tap, keep pulse, review and transpose',
  },
  {
    ...common,
    id: 'source-519',
    title: 'Michael Clark · Baylor Piano Basics · Introduction to Chorales',
    edition: 'Baylor University, online edition ©2026',
    url: 'https://openbooks.library.baylor.edu/pianobasics/chapter/introduction-to-chorales/',
    locator:
      'Chapter 91 opening and redistribution of tenor at m. 14 beat 4 · Chorale Preparation Reading before 91.1, dyads and single notes',
  },
  {
    ...common,
    id: 'source-520',
    title: 'ABRSM · Practical Music Grades: Piano Syllabus 2025 & 2026',
    edition: '2025–2026 syllabus, accessible PDF, version 20240524',
    url: 'https://www.abrsm.org/sites/default/files/2024-06/Piano%202025%20%26%202026%20Prac%20syllabus%2020240524_access.pdf#page=16',
    locator:
      'Printed p. 15 Sight-reading, About the test · unseen short piece with preparation before playing',
  },
  {
    ...common,
    id: 'source-521',
    title: 'Open Music Theory · Transposition',
    edition: 'Hybrid Pedagogy Publishing ©2022, online edition',
    url: 'https://openmusictheory.github.io/transposition.html',
    locator:
      'Opening example, Debussy mm. 1 and 18 · same directed distance for all pitches, preservation of intervallic content',
  },
];
export default sources;
