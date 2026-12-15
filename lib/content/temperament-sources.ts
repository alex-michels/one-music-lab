import type { Source } from './schema';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/temperaments.md'],
};

const sources: Source[] = [
  {
    ...checked,
    id: 'source-251',
    locales: ['en'],
    title:
      'Kenneth P. Scholtz · Algorithms for Mapping Diatonic Keyboard Tunings and Temperaments',
    edition: 'Music Theory Online 4/4, July 1998',
    locator:
      '[2.2]–[2.3] chain and keyboard range · [3.1]–[3.3] Pythagorean fifths and wolf · [4.1]–[4.2] equal temperament · [6.1]–[6.4] meantone. For the schisma use source-253, see the correction in the notes.',
    url: 'https://www.mtosmt.org/issues/mto.98.4.4/mto.98.4.4.scholtz.html',
  },
  {
    ...checked,
    id: 'source-252',
    locales: ['en'],
    title:
      'Ross W. Duffin · Just Intonation in Renaissance Theory and Practice',
    edition: 'Music Theory Online 12/3, October 2006',
    locator:
      '[3] alternative whole tones · [9] early theoretical accounts · [16] and Table 2 discussion, 81/64, 5/4 and the syntonic comma',
    url: 'https://mtosmt.org/issues/mto.06.12.3/mto.06.12.3.duffin.php',
  },
  {
    ...checked,
    id: 'source-253',
    locales: ['en'],
    title:
      'John C. Baez · The Mathematics of Tuning Systems · University of California, Riverside',
    edition: 'Author’s online draft dated 25 February 2026',
    locator:
      'Just Intonation (Part 3), Tonnetz and 128/125 · Well-Tempered Scales (Part 2), The primes 2 and 3, The primes 2, 3, and 5, equations for the Pythagorean comma and schisma',
    url: 'https://math.ucr.edu/home/baez/tuning_book/',
  },
  {
    ...checked,
    id: 'source-254',
    locales: ['en'],
    title:
      'Johan Norrback · A Passable and Good Temperament. A New Methodology for Studying Tuning and Temperament in Organ Music · Göteborg University',
    edition: '2002, Department of Musicology',
    locator:
      '§2.1 Descriptions of tunings and temperaments, p. 19 discussion of Musicalische Temperatur (1691), p. 21 fig. 7 Werckmeister III and its four marked links',
    url: 'https://gupea.ub.gu.se/server/api/core/bitstreams/f26b54f3-bebb-489c-9ab4-648aa4f62e0a/content',
  },
  {
    ...checked,
    id: 'source-255',
    locales: ['en'],
    title:
      'Albrecht Schneider · Aspects of Sound Structure in Historic Organs of Europe · Sonic Design, Springer',
    edition:
      'Current Research in Systematic Musicology 12, 10 May 2024, pp. 225–258 · DOI 10.1007/978-3-031-57892-2_13',
    locator:
      '§5 Sound Structure and Tuning, discussion of Table 7 and following paragraphs on eight pure thirds, the wide wolf, split keys and Werckmeister III',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-57892-2_13',
  },
  {
    ...checked,
    id: 'source-256',
    locales: ['en'],
    title:
      'Gotham et al. · Open Music Theory 2e · Humanities LibreTexts · Mediants',
    edition: '2e, LibreTexts revision 2025-08-29',
    locator:
      '§5.15 Key Takeaways and example 1 · Diatonic Mediants (Grade 1) and Chromatic Mediants (Grade 2), examples from C major',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/05%3A_Chromaticism/5.15%3A_Mediants',
  },
];
export default sources;
