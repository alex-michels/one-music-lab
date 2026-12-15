import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  locales: ['en'],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/neumes.md'],
} satisfies Partial<Source>;
const sources: Source[] = [
  {
    ...common,
    id: 'source-531',
    title: 'Master of the Riccardiana Lactantius · Leaf from an Antiphonary',
    edition:
      'The Metropolitan Museum of Art · Florence, second half of the 15th century · accession 96.32.8',
    url: 'https://www.metmuseum.org/art/collection/search/469055',
    locator:
      'Object information, Public Domain image 947819 · upper staff, C clef and first seven pitches · large S below the red rubric',
  },
  {
    ...common,
    id: 'source-532',
    title:
      'Sister Mary Demetria, B.V.M. · Basic Gregorian Chant and Sight Reading',
    edition: 'Movable Do edition, Gregorian Institute of America, 1960',
    url: 'https://media.churchmusicassociation.org/books/basicgregorianchant_1960.pdf',
    locator:
      'PDF pages 13–15 on movable clefs · PDF p. 33, Two-Note Neumes · PDF pp. 62–63, modes table and Modal Patterns',
  },
  {
    ...common,
    id: 'source-533',
    title: 'Music Encoding Initiative · Repertoire, Neume Notation',
    edition: 'MEI Guidelines v5, online edition, consulted 15 December 2026',
    url: 'https://music-encoding.org/guidelines/v5/content/neumes.html',
    locator:
      '§6.1 and §6.1.1 on syllables, groups and components · §6.3, first three paragraphs on memory, staff lines and regional variation',
  },
  {
    ...common,
    id: 'source-534',
    title: 'Williams College · Polyphonic Music Notation in 1487',
    edition:
      'Obrecht Mass project, Explore the Era, online edition consulted 15 December 2026',
    url: 'https://sites.williams.edu/obrechtmass/era/notation/',
    locator:
      'White mensural note values and paragraphs on tempus, prolatio and coloration · Obrecht, Missa de Sancto Donatione, Gloria example',
  },
  {
    ...common,
    id: 'source-535',
    title: 'Music Encoding Initiative · Mensural notation',
    edition: 'MEI Guidelines v5, online edition, consulted 15 December 2026',
    url: 'https://music-encoding.org/guidelines/v5/content/mensural.html',
    locator:
      '§5.2, division levels, tempus and prolatio · §§5.2.1–2 on changes and implicit mensuration',
  },
  {
    ...common,
    id: 'source-536',
    title: 'Margo Schulter · Hexachords, solmization, and musica ficta',
    edition: 'Medieval.org, online essay consulted 15 December 2026, part 1',
    url: 'https://medieval.org/emfaq/harmony/hex1.html',
    locator:
      '§§1.2–1.4, syllables, three standard hexachords, gamut and the Dorian octave mutation example',
  },
  {
    ...common,
    id: 'source-537',
    title: 'Margo Schulter · Expanding the gamut',
    edition:
      'Hexachords, solmization, and musica ficta, online essay consulted 15 December 2026, part 2',
    url: 'https://medieval.org/emfaq/harmony/hex2.html',
    locator:
      '§2.1 on two meanings of ficta and unmarked B flat · §2.2, fourteenth-century preference for close approach, major sixth to octave',
  },
  {
    ...common,
    id: 'source-538',
    title:
      'Charles Downey and Joseph Metzinger · Sacerdos in aeternum Christus',
    edition:
      'Cantus Database · A-VOR 287, 14th century · inventory record 506839 consulted 15 December 2026',
    url: 'https://cantusdatabase.org/chant/506839/',
    locator:
      'Vorau, Stiftsbibliothek, 287, fol. 114r · Cantus ID 204335, Mode 1, Differentia 1a and inventory credits',
  },
];
export default sources;
