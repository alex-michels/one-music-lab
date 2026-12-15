import type { Source } from './schema';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/scale-workshop.md'],
};
const book =
  'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/';
const libre = '2e, LibreTexts revision 2025-08-29';
const sources: Source[] = [
  {
    ...checked,
    id: 'source-090',
    locales: ['en'],
    title:
      'Gotham et al. · Open Music Theory 2e · Humanities LibreTexts · Major Scales, Scale Degrees, and Key Signatures',
    edition: libre,
    url:
      book +
      '01%3A_Fundamentals/1.12%3A_Major_Scales_Scale_Degrees_and_Key_Signatures',
    locator:
      '§1.12 · Major Scales, examples 1–2 (C and B♭) · Scale Degrees, Solfège, and Scale-Degree Names, examples 3–6 · Key Signatures, examples 7–15 · The Circle of Fifths, example 16',
  },
  {
    ...checked,
    id: 'source-091',
    locales: ['en'],
    title:
      'Gotham et al. · Open Music Theory 2e · Humanities LibreTexts · Minor Scales, Scale Degrees, and Key Signatures',
    edition: libre,
    url:
      book +
      '01%3A_Fundamentals/1.13%3A_Minor_Scales_Scale_Degrees_and_Key_Signatures',
    locator:
      '§1.13 · Natural, Harmonic and Melodic Minor, examples 1–4 · Minor Scale Degrees, examples 5–8 · The Parallel and Relative Relationships · Minor Key Signatures, examples 9–11 · Minor Keys and the Circle of Fifths, example 12 · Major or Minor?, example 13 and note 1',
  },
  {
    ...checked,
    id: 'source-092',
    locales: ['en'],
    title:
      'Gotham et al. · Open Music Theory 2e · Humanities LibreTexts · Introduction to Diatonic Modes and the Chromatic “Scale”',
    edition: libre,
    url:
      book +
      '01%3A_Fundamentals/1.14%3A_Introduction_to_Diatonic_Modes_and_the_Chromatic_Scale',
    locator:
      '§1.14 · Modes and the Parallel Relationship, examples 1, 3, 5–6 and 9',
  },
  {
    ...checked,
    id: 'source-093',
    locales: ['en'],
    title:
      'Samuel Brady, Chelsey Hamm and Kris Shaffer · Open Music Theory · The Basics of Sight-Singing and Dictation',
    edition: '2, VIVA Pressbooks',
    url: 'https://viva.pressbooks.pub/openmusictheory/chapter/the-basics-of-sight-singing-and-dictation/',
    locator:
      'Strategies for Sight-Singing and Sight-Counting · melodic solmization and the following list on contour, steady beat and shorter fragments',
  },
  {
    ...checked,
    id: 'source-094',
    locales: ['en'],
    title:
      'Preston Weber · Aural Skills Exercises with Solfège, Sight-Singing, and Rhythm · Solfège Practice',
    edition: '2023, Minnesota Libraries Publishing Project',
    url: 'https://mlpp.pressbooks.pub/auralskills/chapter/chapter-1/',
    locator:
      'Solfège Practice · first two paragraphs, reference pitch and comfortable octave',
  },
  {
    ...checked,
    id: 'source-095',
    locales: ['en'],
    title:
      'Stefano Mengozzi · The Renaissance Reform of Medieval Music Theory · Guido of Arezzo between Myth and History',
    edition: 'Cambridge University Press, 2010 · ISBN 978-0-521-88415-0',
    url: 'https://assets.cambridge.org/97805218/84150/excerpt/9780521884150_excerpt.pdf',
    locator:
      'Introduction, Guido’s hexachord: old facts and new questions · pp. 1–2, Epistola ad Michahelem and example I.1',
  },
  {
    ...checked,
    id: 'source-096',
    locales: ['de'],
    title: 'Markus Gorski · Lehrklänge · Der Quintenzirkel',
    edition: 'Online, undated',
    url: 'https://www.lehrklaenge.de/PHP/Tonarten/Quintenzirkel.php',
    locator:
      'Tonarten · Der Quintenzirkel, paragraphs following the third diagram on Vorzeichen and Paralleltonarten',
  },
  {
    ...checked,
    id: 'source-097',
    locales: ['en'],
    title:
      'Gotham et al. · Open Music Theory 2e · Humanities LibreTexts · Blues Melodies and the Blues Scale',
    edition: libre,
    url: book + '06%3A_Jazz/6.09%3A_Blues_Melodies_and_the_Blues_Scale',
    locator:
      '§6.9 · Key Takeaways, third bullet on the minor pentatonic collection and added passing tone · The Blues Scale, example 4',
  },
  {
    ...checked,
    id: 'source-098',
    locales: ['en'],
    title:
      'Tilo Hähnel · Commentary on Microtonal Analysis of “Blue Notes” and the Blues Scale by Court B. Cutting',
    edition: 'Empirical Musicology Review 13 (1–2), 2018, © 2019',
    url: 'https://pdfs.semanticscholar.org/5f67/8ecacb8ca08d3bfb97f2bd36afa31de88da6.pdf',
    locator:
      'PDF pp. 1–2 · second methodological concern, pitch slides in vocal and bottleneck guitar performance',
  },
  {
    ...checked,
    id: 'source-099',
    locales: ['en'],
    title:
      'Dennis Edward Linsley · Melodic Inversion in J. S. Bach’s Keyboard Suites',
    edition:
      'University of Oregon, School of Music and Dance · MA thesis, June 2008',
    url: 'https://scholarsbank.uoregon.edu/server/api/core/bitstreams/9bfe0888-406d-4dd9-9cf4-6dc181d00310/content#page=38',
    locator:
      'Chapter 2, printed p. 24 (PDF p. 38) · paragraph preceding example 2.5 and footnote 13 on degrees 6 and 7 in minor',
  },
];
export default sources;
