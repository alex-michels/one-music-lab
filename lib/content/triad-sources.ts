import type { Source } from './schema';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  locales: ['en'],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/triad-workshop.md'],
} satisfies Partial<Source>;

const hutchinson = {
  ...checked,
  edition: 'University of Puget Sound · online edition, 2026-12-15',
};
const gorski = {
  ...checked,
  locales: ['de'],
  edition: 'Lehrklänge · undated web edition, 2026-12-15',
} satisfies Partial<Source>;

const sources: Source[] = [
  {
    ...checked,
    id: 'source-100',
    title: 'Mark Gotham et al. · Open Music Theory 2e · §1.16 Triads',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.16%3A_Triads',
    edition: 'Humanities LibreTexts · online revision 2025-08-29',
    locator:
      'Triadic Qualities and Listening to Triads, example 4 · Spelling Triads · Identifying Triads, Doubling, and Spacing, examples 10–12',
  },
  {
    ...hutchinson,
    id: 'source-101',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · §6.4 Analyzing Chords',
    url: 'https://musictheory.pugetsound.edu/mt21c/AnalyzingChords.html',
    locator:
      '§6.4 · Three questions and analysis of D minor by two thirds, three and four half steps',
  },
  {
    ...hutchinson,
    id: 'source-102',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · §6.2 Lead-Sheet Symbols',
    url: 'https://musictheory.pugetsound.edu/mt21c/LeadSheetSymbols.html',
    locator:
      '§6.2 · Opening paragraph on voicing and four-row triad table before figure 6.2.1',
  },
  {
    ...hutchinson,
    id: 'source-103',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · §6.3.1 Slash Chords',
    url: 'https://musictheory.pugetsound.edu/mt21c/InvertedTriads.html',
    locator:
      '§6.3.1 · C/E and C/F♯, then the table of chord symbols and bass notes',
  },
  {
    ...checked,
    id: 'source-104',
    title:
      'Robin Wharton and Kris Shaffer, eds. · Open Music Theory 1e · §1.1 Triads and Seventh Chords',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_1e_%28Wharton_and_Shaffer_Eds%29/01%3A_Fundamentals/1.01%3A_Triads_and_Seventh_Chords',
    edition: 'Humanities LibreTexts · online revision 2023-07-16',
    locator:
      'Identifying and labeling triads · Lead-sheet symbols, four suffixes and the D♯dim/F♯ example · Building a triad, close and open position · Seventh chords, lead-sheet abbreviations',
  },
  {
    ...checked,
    id: 'source-105',
    locales: ['ru'],
    title: 'Евгений Климин · Трезвучие',
    url: 'https://www.solfo.ru/trezvu4iye.html',
    edition: 'Solfo.ru · © 2014–2016, веб-редакция на 15.12.2026',
    locator:
      'Абзацы о трёх тонах и четырёх видах, о мелодическом положении и расположении перед заключительным примером от ре',
  },
  {
    ...gorski,
    id: 'source-106',
    title: 'Markus Gorski · Lehrklänge · Allgemeines über Akkorde',
    url: 'https://www.lehrklaenge.de/PHP/Akkorde/AkkordeAllgemein.php',
    locator:
      'Ein Dur-Akkord · Ein Moll-Akkord · Ein verminderter Akkord · Ein übermäßiger Akkord',
  },
  {
    ...gorski,
    id: 'source-107',
    title: 'Markus Gorski · Lehrklänge · Die Umkehrungen der Akkorde',
    url: 'https://www.lehrklaenge.de/PHP/Akkorde/AkkordeUmkehrungen.php',
    locator:
      'C-Dur-Beispiel, Grundton, Terzton und Quintton · Sextakkord und Quartsextakkord',
  },
  {
    ...checked,
    id: 'source-108',
    title: 'Mark Gotham et al. · Open Music Theory 2e · §1.17 Seventh Chords',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.17%3A_Seventh_Chords',
    edition: 'Humanities LibreTexts · online revision 2025-08-29',
    locator:
      'Example 2 · Seventh Chord Qualities and Nomenclature, major-minor seventh chord',
  },
  {
    ...hutchinson,
    id: 'source-109',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · §16.1 Historical Context',
    url: 'https://musictheory.pugetsound.edu/mt21c/FiguredBassHistoricalContext.html',
    locator:
      '§16.1 · Opening comparison with lead-sheet symbols and discussion following figures 16.1.2–3',
  },
  {
    ...checked,
    id: 'source-120',
    title:
      'Golan Gur · Body, Forces, and Paths: Metaphor and Embodiment in Jean-Philippe Rameau’s Conceptualization of Tonal Space',
    url: 'https://mtosmt.org/issues/mto.08.14.1/mto.08.14.1.gur.html',
    edition: 'Music Theory Online · volume 14, number 1, 2008',
    locator:
      'Paragraphs 5.7, 6.4–6.5 · Rameau’s 1722 treatise, inversion, root and fundamental bass',
  },
];

export default sources;
