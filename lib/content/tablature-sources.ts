import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/tablature.md'],
};
const sources: Source[] = [
  {
    ...common,
    id: 'source-551',
    locales: ['en'],
    title: 'Fender · How to Read Tabs',
    edition: 'Online teaching article, undated',
    locator:
      'Tabs 101 · Strings and Frets · line order, standard tuning, left-to-right reading and zero for an open string',
    url: 'https://www.fender.com/articles/techniques/how-to-read-tabs',
  },
  {
    ...common,
    id: 'source-552',
    locales: ['en'],
    title:
      'Yamaha · The Structure of the Acoustic Guitar · Six strings, each with a higher pitch',
    edition: 'Musical Instrument Guide, online, undated',
    locator:
      'Moving one fret increases the pitch by one semitone · first two paragraphs',
    url: 'https://www.yamaha.com/en/musical_instrument_guide/acoustic_guitar/mechanism/mechanism002.html',
  },
  {
    ...common,
    id: 'source-553',
    locales: ['en'],
    title: 'Stefan Lundgren · Method for the Renaissance Lute',
    edition: 'Tree Edition, 6th printing, 2011 · English text hosted by NORVIS',
    locator:
      'II Tablature · French and Italian line order and fret symbols · III Tuning, opening paragraph and Tuning the Lute, first course stopped at fret 2',
    url: 'https://norvis.org.uk/wp-content/uploads/2022/11/renaissance-method_english.pdf#page=10',
  },
  {
    ...common,
    id: 'source-554',
    locales: ['en'],
    title:
      'Stephen Stubbs, ed. Daniel Heiman · French Tablature Transcription Guide',
    edition:
      'The Lute Society of America, 2002 · 6-course Renaissance lute in G tuning',
    locator: 'Single-page chart, First Course, positions a through e',
    url: 'https://storage.googleapis.com/lsa-files/wp-content/uploads/for-public/Fr-G.pdf',
  },
  {
    ...common,
    id: 'source-555',
    locales: ['en'],
    title: 'The Lute Society · Thinking of Taking up the Lute',
    edition: 'Online guide, undated',
    locator:
      'Which repertoire? · first two paragraphs on pairs of strings and the six-course Renaissance lute',
    url: 'https://www.lutesociety.org/pages/thinking-of-taking-up-the-lute',
  },
  {
    ...common,
    id: 'source-556',
    locales: ['en'],
    title:
      'Jeffery T. Kite-Powell · Intabulation Usage in the Levoča Manuscripts · Appendix',
    edition: 'Journal of Seventeenth-Century Music 27/1, 2021',
    locator:
      'An introduction to NGOT notation · §1.1 development of letter notation · §§2.2–2.5 voices, b and h, rhythm, register and exceptions',
    url: 'https://sscm-jscm.org/jscm-issues/volume-27-no-1/notating-accompanying-conducting-appendix/',
  },
  {
    ...common,
    id: 'source-557',
    locales: ['en'],
    title:
      'John Bewley, curator · Morton Feldman, A Celebration of His 80th Birthday',
    edition:
      'University at Buffalo Music Library · exhibition, 2006-06-01 to 2006-09-15',
    locator:
      'Projection I · manuscript caption and instruction page for solo cello, indications of timbre, relative pitch and duration',
    url: 'https://library.buffalo.edu/content/dam/library/pdf/libraries/exhibitions/Morton%20Feldman-%20A%20Celebration%20of%20His%2080th%20Birthday.pdf#page=15',
  },
  {
    ...common,
    id: 'source-558',
    locales: ['en'],
    title: 'Getty Research Institute · Score for Projection 1 for solo cello',
    edition:
      'The Scores Project, ed. Michael Gallope, Natilee Harren and John Hicks, 2025',
    locator:
      'Object 046 · date and catalogue paragraph on the 1950 draft and 1962 publication',
    url: 'https://www.getty.edu/publications/scores/object-index/046/',
  },
  {
    ...common,
    id: 'source-559',
    locales: ['en'],
    title: 'Rūta Vitkauskaitė · Kragraga',
    edition: 'Composers Edition · score preview ce-rv1k1-dl-s, 2016',
    locator:
      'Signed introductory note after title · eight players, transition from individual lines to shared interpretation, page timings of 20–35 seconds',
    url: 'https://composersedition.com/docs/previews/ce-rv1k1-dl_prev.pdf#page=4',
  },
  {
    ...common,
    id: 'source-560',
    locales: ['en'],
    title: 'ANU Chinese Classical Music Ensemble · Jianpu',
    edition: 'Ensemble teaching guide, online, undated',
    locator:
      'Chinese Numbered Notation · degree numbers, key, octave dots and durations · An example score, Yún qìng and closing two paragraphs on instrumental signs and explanations to newcomers',
    url: 'https://anuccme.com/jianpu',
  },
  {
    ...common,
    id: 'source-561',
    locales: ['en'],
    title:
      'Frederick Lau · Lost in Time? Sources of the 20th Century Dizi Repertory',
    edition: 'Pacific Review of Ethnomusicology 7, 1995',
    locator:
      'Printed pp. 35–36, paragraphs spanning figure 13 and ending before The Music · gongche and jianpu in collections for dizi, editorial aims and verbal instruction',
    url: 'https://ethnomusicologyreview.ucla.edu/sites/default/files/prevol7.pdf#page=41',
  },
];
export default sources;
