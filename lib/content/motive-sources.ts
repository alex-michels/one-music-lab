import type { Source } from './schema';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/motives.md'],
};

const shelf = 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/';
const basics = shelf + 'Understanding_Basic_Music_Theory_%28Schmidt-Jones%29/';
const hutchinson = 'https://musictheory.pugetsound.edu/mt21c/';
const sources: Source[] = [
  {
    ...checked,
    id: 'source-121',
    locales: ['en'],
    title:
      'Gotham et al. · Open Music Theory 2e · Humanities LibreTexts · Foundational Concepts for Phrase-Level Forms',
    edition: '2e, LibreTexts revision 2025-08-29',
    locator:
      '§3.1 · Hierarchy, example 1 · Motives, text around examples 2–5 and list of transformations · The Idea Level, the Phrase, and Segmentation Analysis, opening paragraphs',
    url:
      shelf +
      'Open_Music_Theory_2e_%28Gotham_et_al.%29/03%3A_Form/3.01%3A_Foundational_Concepts_for_Phrase-Level_Forms',
  },
  {
    ...checked,
    id: 'source-122',
    locales: ['en'],
    title:
      'Catherine Schmidt-Jones · Understanding Basic Music Theory · Humanities LibreTexts · Melody',
    edition: 'LibreTexts revision 2023-07-16',
    locator:
      '§4.3 · The Shape or Contour of a Melody, figure 1 · Melodic Motion, figure 2 · Melodic Phrases, paragraphs around figures 3–4 · Motif, figure 5 and following paragraph',
    url: basics + '04%253A_Defintions/4.03%253A_Melody',
  },
  {
    ...checked,
    id: 'source-123',
    locales: ['en'],
    title: 'University System of Georgia · Resonances · The Elements of Music',
    edition: 'UEN Pressbooks, online edition, undated chapter',
    locator:
      'Form · first four paragraphs on repetition, variation, contrast and ostinato',
    url: 'https://uen.pressbooks.pub/musc1010hagen/chapter/the-dimensions-of-sound/',
  },
  {
    ...checked,
    id: 'source-124',
    locales: ['en'],
    title:
      'Catherine Schmidt-Jones · Understanding Basic Music Theory · Humanities LibreTexts · Transposition – Changing Keys',
    edition: 'LibreTexts revision 2023-07-16',
    locator:
      '§8.4 · Learning Objectives · How to Transpose Music, steps 2–4 (new key signature, note intervals and accidentals)',
    url: basics + '08%3A_Challenges/8.04%3A_Transposition-_Changing_Keys',
  },
  {
    ...checked,
    id: 'source-125',
    locales: ['en'],
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · Melodic Alteration',
    edition: 'Online edition 2026-03-30',
    locator:
      '§11.2.2 Intervallic Change, figures 11.2.3–4 · §11.2.4 Rhythmic Change, figures 11.2.7–9 · §11.2.7 Retrograde, figure 11.2.11',
    url: hutchinson + 'MelodicAlteration.html',
  },
  {
    ...checked,
    id: 'source-126',
    locales: ['en'],
    title:
      'Timothy Chenette · Foundations of Aural Skills · Formalizing Chunks',
    edition: 'UEN Pressbooks, 2022',
    locator:
      'Chapter 5 Musical Memory · Formalizing Chunks, items 1–4 · Chunk improvisation, steps 1–2 · Chunk listening, steps 1–5 and progression to longer melodies · Chunk reading, goal',
    url: 'https://uen.pressbooks.pub/auralskills/chapter/formalizing-chunks/',
  },
  {
    ...checked,
    id: 'source-127',
    locales: ['en'],
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · Phrase',
    edition: 'Online edition 2026-03-30',
    locator:
      '§11.4 · opening paragraphs on completion, cadences, lyric lines and lengths · text introducing figures 11.4.1–3',
    url: hutchinson + 'PhraseSection.html',
  },
];

export default sources;
