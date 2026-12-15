import type { Source } from './schema';
const common = {
  version: 1,
  scopeId: 'pitch-collections',
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/collections.md'],
} satisfies Partial<Source>;
const base =
  'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/';
const techniques = base + '08%3A_20th-_and_21st-Century_Techniques/';
const second =
  'Open Music Theory 2e, Humanities LibreTexts revision of 29 August 2025';
const sources: Source[] = [
  {
    ...common,
    id: 'source-611',
    title: 'Gotham et al. · Collections',
    edition: second,
    url: techniques + '8.09%3A_Collections',
    locator:
      '§8.9 · Pentatonic Collection, ex. 1 · Whole-Tone Collection, ex. 2 · Octatonic Collection, ex. 3 and following discussion through ex. 7 · New Ways of Organizing Pitch, Messiaen and distance model modes · Important Considerations with Collections, symmetry',
  },
  {
    ...common,
    id: 'source-612',
    title:
      'PGCC Open Music Theory, Fundamentals · Introduction to Diatonic Modes and the Chromatic Scale',
    edition:
      'Prince George’s Community College, Humanities LibreTexts, 8 November 2022',
    url: 'https://human.libretexts.org/Courses/Prince_Georges_Community_College/PGCC_Open_Music_Theory-Fundamentals/03%3A_Scales/3.03%3A_Introduction_to_Diatonic_Modes_and_the_Chromatic_Scale',
    locator:
      '§3.3 · Chromatic “Scales”, paragraphs surrounding example 10 · twelve adjacent half steps, direction, spellings and white-key semitones',
  },
  {
    ...common,
    id: 'source-613',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · Scales',
    edition:
      'University of Puget Sound, online text consulted 15 December 2026',
    url: 'https://musictheory.pugetsound.edu/mt21c/JazzScales.html',
    locator:
      '§31.9.1 The Blues Scale, opening formula for minor pentatonic · §31.9.3 introductory paragraph and table 31.9.4, Whole Tone, Octatonic (Half-Whole) and Octatonic (Whole-Half)',
  },
  {
    ...common,
    id: 'source-614',
    title:
      'Gotham et al. · Pitch-Class Sets, Normal Order, and Transformations',
    edition: second,
    url:
      techniques + '8.04%3A_Pitch-Class_Sets_Normal_Order_and_Transformations',
    locator:
      '§8.4 · Key Takeaways · transposition and inversion of sets, adding modulo 12 and subtracting from the inversion index · examples 5–7, mirror and clock interpretation',
  },
  {
    ...common,
    id: 'source-615',
    title:
      'David W. Hughes · Scales and modes in Japan, Hugh de Ferranti et al.',
    edition:
      'Grove Music Online, 2001, bibliography updated 25 July 2013 · doi:10.1093/gmo/9781561592630.article.43335',
    url: 'https://musc102.blogs.wesleyan.edu/files/2021/03/Hugh-de-Ferranti-et-al._Japan.pdf#page=6',
    locator:
      '§I.4 Scales and modes, printout pp. 5–6 of 134 · diversity of modal theories and closing paragraphs on variable intonation and the two yona-nuki scales',
  },
  {
    ...common,
    id: 'source-616',
    title:
      'Wharton and Shaffer, eds. · General Post-Tonal Resources · Glossary of Atonal Musical Terms',
    edition:
      'Open Music Theory 1e, Humanities LibreTexts revision of 16 July 2023',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_1e_%28Wharton_and_Shaffer_Eds%29/07%3A_Post-Tonal_Music_%28II%29/7.09%3A_General_Post-Tonal_Resources_-_Glossary_of_Atonal_Musical_Terms',
    locator:
      '§7.9 · collection, ordered pitch interval, ordered pitch-class interval, pitch, pitch class, pitch-class set',
  },
  {
    ...common,
    id: 'source-617',
    title: 'Gotham et al. · Pentatonic Harmony',
    edition:
      'Open Music Theory 2e, Humanities LibreTexts, online version consulted 15 December 2026',
    url: base + '07%3A_Popular_Music/7.13%3A_Pentatonic_Harmony',
    locator:
      '§7.13 · discussion before and after example 1, two rotations in popular music and pentatonic roots in rock · analytical questions following the multiple readings of example 3',
  },
];
export default sources;
