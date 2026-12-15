import type { Source } from './schema';
const common = {
  version: 1,
  scopeId: 'pitch-collections',
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/modal-center.md'],
} satisfies Partial<Source>;
const hutchinson =
  'Robert Hutchinson · Music Theory for the 21st-Century Classroom · University of Puget Sound, 30 March 2026';
const libre =
  'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Sound_Reasoning_%28Brandt_and_McClure%29/';
const sources: Source[] = [
  {
    ...common,
    id: 'source-591',
    title: 'The Major Scale',
    edition: hutchinson,
    url: 'https://musictheory.pugetsound.edu/mt21c/TheMajorScale.html',
    locator:
      '§2.2 opening and Figs. 2.2.1–2.2.2 · four-note segment, lower and upper tetrachords plus whole-step connection in D major',
  },
  {
    ...common,
    id: 'source-592',
    title: 'William Smyth Rockstro · Tetrachord',
    edition:
      'A Dictionary of Music and Musicians, vol. 4 · English Wikisource transcription, revision 12213494, 12 March 2022',
    url: 'https://en.wikisource.org/wiki/A_Dictionary_of_Music_and_Musicians/Tetrachord',
    locator:
      'Entry signed W. S. R. · opening definition bounded by a perfect fourth and the paragraph on the major scale',
  },
  {
    ...common,
    id: 'source-593',
    title: 'Open Music Theory · Collections and Scales',
    edition: 'Hybrid Pedagogy Publishing ©2022, online text',
    url: 'https://openmusictheory.github.io/scales2.html',
    locator:
      'Opening distinction between a collection and scale · Diatonic Collection (modes), seven solfège formulas and transposition note. See evidence for a typo in the inline pitch list.',
  },
  {
    ...common,
    id: 'source-594',
    title:
      'Anthony Brandt and Robert McClure · Sound Reasoning · Musical Emphasis',
    edition:
      'Humanities LibreTexts · online edition consulted 15 December 2026',
    url: libre + '01%3A_Part_I_-_Sound_Reasoning/1.04%3A_Musical_Emphasis',
    locator:
      '§1.4 Duration · Bach chorale endings, Chopin Prelude in A major and repeated emphasis in Stravinsky',
  },
  {
    ...common,
    id: 'source-595',
    title: 'Open Music Theory · Symmetry and Centricity',
    edition: 'Hybrid Pedagogy Publishing ©2022, online text',
    url: 'https://openmusictheory.github.io/symmetryAndCentricity.html',
    locator:
      'First paragraph before Pitch Symmetry · recurring duration and register as means of establishing centricity beyond tonal harmony',
  },
  {
    ...common,
    id: 'source-596',
    title: 'Mark Evan Bonds · A History of Music in Western Culture',
    edition: 'Pearson, 4th ed., 2013 · ISBN 9780205867226',
    url: 'https://www.pearsonhighered.com/assets/samplechapter/0/2/0/5/0205867227.pdf#page=23',
    locator:
      'Chapter 1, Mode, printed pp. 38–39 and Example 1–3 · eightfold chant classification, final, range, authentic/plagal pairs, recitation tone',
  },
  {
    ...common,
    id: 'source-597',
    title: 'Tonality',
    edition:
      'Collins English Dictionary, Complete & Unabridged, 2012 Digital Edition, via Dictionary.com',
    url: 'https://www.dictionary.com/browse/tonality',
    locator:
      'British, Music, senses 1a–b · presence of a key and the historical major/minor system',
  },
  {
    ...common,
    id: 'source-598',
    title: 'Polytonality',
    edition:
      'Dictionary.com, American entry and Collins English Dictionary, Complete & Unabridged, 2012 Digital Edition',
    url: 'https://www.dictionary.com/browse/polytonality',
    locator:
      'American, Music, sense 1 and British, Music, sense 1 · simultaneous keys and differing minimum counts',
  },
  {
    ...common,
    id: 'source-599',
    title:
      'Jane Vial Jaffe · Program notes for the American String Quartet · Béla Bartók, String Quartet No. 2, BB 75, Op. 17',
    edition:
      'Manhattan School of Music, John C. Borden Auditorium, 19 October 2015',
    url: 'https://digitalcollections.msmnyc.edu/digital/api/collection/programs/id/687/download#page=7',
    locator:
      'p. 7, paragraph preceding the first-movement discussion · two concurrent keys and multiple keys',
  },
  {
    ...common,
    id: 'source-600',
    title: 'Polychords',
    edition: hutchinson,
    url: 'https://musictheory.pugetsound.edu/mt21c/polychords.html',
    locator:
      '§32.4 opening paragraph and Rite of Spring example · simultaneous chords as a description of a sonority',
  },
  {
    ...common,
    id: 'source-601',
    title: 'Ethan Haimo · Schoenberg’s Transformation of Musical Language',
    edition:
      'Cambridge University Press, first edition 2006 · ISBN 9780521865425',
    url: 'https://assets.cambridge.org/97805218/65425/excerpt/9780521865425_excerpt.pdf#page=3',
    locator:
      'Chapter 1 “Atonality”: a revisionist thesis, pp. 2–5 · limits of definitions by absence of tonic and local triads in post-tonal works',
  },
  {
    ...common,
    id: 'source-602',
    title: 'Anthony Brandt and Robert McClure · Sound Reasoning · The Tonic',
    edition: 'Humanities LibreTexts, 16 July 2023',
    url: libre + '02%3A_Part_II-_Hearing_Harmony/2.09%3A_The_Tonic',
    locator:
      '§2.9 opening, Dvořák and Bartók examples and concluding contrast with Babbitt · stability, cadences and non-tonal music',
  },
];
export default sources;
