import type { Source } from './schema';

export const donleyUrl =
  'https://www.arts.gov/honors/heritage/manuel-cowboy-donley';
export const whitakerUrl =
  'https://www.arts.gov/stories/blog/2020/just-have-fun-art-talk-jazz-musician-matthew-whitaker';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/listening-context.md'],
};
const sources: Source[] = [
  {
    ...checked,
    id: 'source-185',
    locales: ['en'],
    title: 'University of North Texas · College of Music · Ethnomusicology',
    edition: 'Online program description, undated',
    locator:
      'Opening two sentences after the ensemble list, on music in culture, fieldwork, interviews, participation and musical analysis',
    url: 'https://music.unt.edu/mhte/ethnomusicology/index.html',
  },
  {
    ...checked,
    id: 'source-186',
    locales: ['en'],
    title: 'Society for Ethnomusicology Ethics Committee · Ethics Statement',
    edition: '20 May 2018',
    locator:
      'pp. 1–2 · I Ethics are Dynamic · II Fieldwork, introductory paragraph and II.C.1 Recognition and Anonymity, II.C.2 Informed Consent',
    url: 'https://cdn.ymaws.com/www.ethnomusicology.org/resource/resmgr/ethics/ethics_statement_2018.pdf',
  },
  {
    ...checked,
    id: 'source-187',
    locales: ['en'],
    title:
      'René Rusch, Keith Salley and Chris Stover · Capturing the Ineffable. Three Transcriptions of a Jazz Solo by Sonny Rollins',
    edition: 'Music Theory Online 22/3, September 2016',
    locator:
      'Introduction, paragraphs [1.1]–[1.3] and [1.12]–[1.15] on descriptive and prescriptive notation, audience, rhythmic elasticity, pitch and timbre',
    url: 'https://mtosmt.org/issues/mto.16.22.3/mto.16.22.3.rusch.php',
  },
  {
    ...checked,
    id: 'source-188',
    locales: ['en'],
    title:
      'Manuel “Cowboy” Donley interviewed by Josephine Reed · National Endowment for the Arts',
    edition: '21 August 2014, edited by Lindsay Martin',
    locator:
      'Bio, first two paragraphs · Interview, question “How did you learn to read and write music on your own?” and Donley’s answer about playing by ear and reading chords',
    url: donleyUrl,
  },
  {
    ...checked,
    id: 'source-189',
    locales: ['en'],
    title:
      'Ann Meier Baker · Just Have Fun! An Art Talk with Jazz Musician Matthew Whitaker · National Endowment for the Arts',
    edition: '23 April 2020',
    locator:
      'Fourth interview question, “Which method do you use to learn music?”, and Whitaker’s answer on ear learning and checking difficult passages in braille music',
    url: whitakerUrl,
  },
  {
    ...checked,
    id: 'source-190',
    locales: ['en'],
    title:
      'Edwin K. C. Li, Chris Stover and Anna Yu Wang · Introduction. Music Theory in the Plural',
    edition:
      'Music Theory Online 30/4, December 2024 · DOI 10.30535/mto.30.4.6',
    locator:
      'Paragraphs [1]–[3], on historical Eurocentrism, oral knowledge, language and the translation of written and oral sources',
    url: 'https://mtosmt.org/issues/mto.24.30.4/mto.24.30.4.li_stover_yuwang.html',
  },
  {
    ...checked,
    id: 'source-191',
    locales: ['en'],
    title:
      'Timothy Jones · Braille Music Basics – How Music is Laid Out · Library of Congress, NLS Music Notes',
    edition: '17 November 2022',
    locator:
      'Opening two paragraphs on notes and octave signs, different formats, and bar-over-bar layout for piano and organ',
    url: 'https://blogs.loc.gov/nls-music-notes/2022/11/braille-music-basics-how-music-is-laid-out/',
  },
  {
    ...checked,
    id: 'source-192',
    locales: ['en'],
    title:
      'W3C WAI · Understanding SC 1.2.1 Audio-only and Video-only (Prerecorded)',
    edition: 'WCAG 2.2, informative explanation updated 6 September 2026',
    locator:
      'In Brief · Success Criterion, prerecorded audio-only · Intent, first and last paragraphs on alternatives and parallel presentation',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html',
  },
  {
    ...checked,
    id: 'source-193',
    locales: ['en'],
    title:
      'Bruno Nettl · Ethnomusicology. Definitions, Directions, and Problems · Musics of Many Cultures, ed. Elizabeth May · University of California Press',
    edition: 'Paperback, March 1983 · ISBN 9780520047785',
    locator:
      'Chapter 1, pp. 3–4 · points 1–3, on generalizing from Western art music, fieldwork close to home and the limits of inherited notation',
    url: 'https://content.ucpress.edu/title/9780520047785/9780520047785_chapter_one.pdf',
  },
];
export default sources;
