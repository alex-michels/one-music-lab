import type { Source } from './schema';
const common = {
  version: 1,
  scopeId: 'chord-structure',
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/chord-symbols.md'],
} satisfies Partial<Source>;
const hutchinson =
  'Music Theory for the 21st-Century Classroom, University of Puget Sound, online version consulted 15 December 2026';
const base = 'https://musictheory.pugetsound.edu/mt21c/';
const sources: Source[] = [
  {
    ...common,
    id: 'source-721',
    title: 'Robert Hutchinson · Quartal, Quintal, and Secundal Harmony',
    edition: hutchinson,
    url: base + 'QuintalHarmony.html',
    locator:
      '§32.3 · first paragraph comparing fourths, fifths, seconds and thirds, and discussion of practice after 1900',
  },
  {
    ...common,
    id: 'source-722',
    title: 'Barbara Murphy · Terms and Concepts of 20th C. Music',
    edition:
      'University of Tennessee, School of Music, undated teaching handout',
    url: 'https://music.utk.edu/wp-content/uploads/2023/05/20thCterms.pdf#page=3',
    locator:
      'Glossary entries mixed-interval chords, open-fifth chord, parallelism / planing, quartal / quintal chord, secundal chords and tone cluster',
  },
  {
    ...common,
    id: 'source-723',
    title:
      'Justin Henry Rubin · Music Composition & Theory · A Step-by-Step Method for the Student Composer',
    edition: 'University of Minnesota Libraries Publishing, 2024',
    url: 'https://open.lib.umn.edu/musiccomposition/open/download?type=pdf#page=119',
    locator:
      'Quartal Harmony · opening discussion before printed p. 112 and A. Ternary Piece using Quartal Harmony, first paragraph · fourths in different arrangements and coexistence of tertian and quartal writing',
  },
  {
    ...common,
    id: 'source-724',
    locales: ['de'],
    title: 'Open Music Academy · Kurzanleitung: Perspektiven auf Harmonik',
    edition: 'Online tutorial consulted 15 December 2026',
    url: 'https://openmusic.academy/docs/U4ebkK3nBPKDYzHBBDuqGH/kurzanleitung-perspektiven-auf-harmonik',
    locator:
      'Generalbass, Stufentheorie and Symbole der Funktionstheorie · T/S/D, historical Riemann connection, figure positions and the paragraph after the Mozart example on parentheses',
  },
  {
    ...common,
    id: 'source-725',
    locales: ['de'],
    title: 'Erzbistum Paderborn · C-Kurs Musiktheorie',
    edition: 'Klangraum Kirche, course script posted September 2025',
    url: 'https://klangraum-kirche.de/wp-content/uploads/sites/31/2025/09/Skript-C-Kurs-1.pdf#page=15',
    locator:
      'I.B.1 Der Sextakkord, printed p. 14 · functional 3 and thoroughbass 6 · I.C.5 Zwischendominanten, printed p. 21, first paragraphs and item d on a separate double-dominant convention',
  },
  {
    ...common,
    id: 'source-726',
    locales: ['de'],
    title: 'Olof Schmalz · Funktionen 3 · Zwischenharmonien',
    edition: 'Schostakowitsch-Musikschule, signed 28 July 2017',
    url: 'https://www.schostakowitsch-musikschule.de/theorie/Funktionen_3_Zwischenharmonien.pdf#page=1',
    locator:
      'Klammerdominanten · opening and paragraph after first example on relation to the following function · Fehlender Bezugsakkord, square brackets for a silent reference chord',
  },
  {
    ...common,
    id: 'source-727',
    title:
      'Andre Mount and Lee Rothfarb · Fundamentals, Function, and Form · Figured Bass',
    edition: 'Humanities LibreTexts §2.11, 24 November 2022',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Fundamentals_Function_and_Form_%28Mount%29/02%3A_Diatonic_Polyphony_and_Functional_Harmony/2.11%3A_Figured_Bass',
    locator:
      'Original chapter 21 · interval quality and key signature before Activity 21–1 · §21.3 Chromatic alterations, opening paragraph · §21.4 Roman numeral analysis with figured bass, examples 21–14 to 21–16',
  },
  {
    ...common,
    id: 'source-728',
    title: 'Robert Hutchinson · Tonicization',
    edition: hutchinson,
    url: base + 'Tonicization.html',
    locator:
      '§17.2 · opening definitions of tonicization and secondary dominant and principle 17.2.2, Roman numeral after the slash',
  },
  {
    ...common,
    id: 'source-729',
    title: 'Robert Hutchinson · Secondary Dominants in Major and Minor',
    edition: hutchinson,
    url: base + 'SecondaryDominantsInMajorAndMinor.html',
    locator:
      '§17.3 · opening and discussion following figure 17.3.2, lowered pitch in V7/IV in major',
  },
  {
    ...common,
    id: 'source-730',
    title: 'Gotham et al. · Open Music Theory 2e · Inversion and Figured Bass',
    edition: 'Humanities LibreTexts, revision of 29 August 2025',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.18%3A_Inversion_and_Figured_Bass',
    locator:
      '§1.18 · explanation of full and abbreviated triadic figures, examples 4–7, and root-position seventh chord notation after example 14',
  },
];
export default sources;
