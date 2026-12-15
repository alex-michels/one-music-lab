import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/hearing.md'],
} satisfies Partial<Source>;
const sources: Source[] = [
  {
    ...common,
    id: 'source-351',
    title: 'Brian Moore · Psychoacoustics',
    edition:
      'Springer Handbook of Acoustics, first edition (2007), chapter 13, pp. 459–501',
    url: 'https://www.math.ucdavis.edu/~saito/data/auditory/moore_psychoacoustics.pdf',
    locator:
      '§§13.2–13.2.1, pp. 461–462, frequency selectivity and masking · §13.2.3, pp. 463–464, Fig. 13.5 · §13.3.1, pp. 468–469, Fig. 13.10 and discussion · §13.5.3, p. 480, The Phenomenon of the Missing Fundamental',
  },
  {
    ...common,
    id: 'source-352',
    title:
      'Yôiti Suzuki, Hisashi Takeshima and Kenji Kurakata · Revision of ISO 226 “Normal Equal-Loudness-Level Contours” from 2003 to 2023 edition',
    edition:
      'Acoustical Science and Technology 45(1), 2024, pp. 1–8 · DOI 10.1250/ast.e23.66',
    url: 'https://www.jstage.jst.go.jp/article/ast/45/1/45_e23.66/_pdf/-char/en',
    locator:
      '§1, p. 1, definition of phon, 40-phon example and history · §3, pp. 4–5, comparison of editions',
  },
  {
    ...common,
    id: 'source-353',
    title: 'ISO 226:2023 · Acoustics — Normal equal-loudness-level contours',
    edition: 'Third edition, March 2023 · public scope only',
    url: 'https://www.iso.org/standard/83117.html',
    locator:
      'Public abstract, opening sentence and conditions (a)–(f) for continuous pure tones',
  },
  {
    ...common,
    id: 'source-354',
    title:
      'Jane E. Bairnsfather et al. · Conceptual coherence but methodological mayhem: A systematic review of absolute pitch phenotyping',
    edition:
      'Behavior Research Methods 57, article 61 (2025) · DOI 10.3758/s13428-024-02577-z',
    url: 'https://link.springer.com/content/pdf/10.3758/s13428-024-02577-z.pdf',
    locator:
      'p. 1, Abstract and Introduction · p. 5, Results, Definition of AP · p. 7, Scoring and Thresholds',
  },
  {
    ...common,
    id: 'source-355',
    title:
      'Yetta Kwailing Wong et al. · Learning fast and accurate absolute pitch judgment in adulthood',
    edition:
      'Psychonomic Bulletin & Review 32 (2025), pp. 1676–1688 · DOI 10.3758/s13423-024-02620-2',
    url: 'https://link.springer.com/content/pdf/10.3758/s13423-024-02620-2.pdf',
    locator:
      'pp. 1676–1677, Introduction and Table 1 · p. 1679, Participants · pp. 1682–1684, Pre-post tests, Results, Fig. 3 and post hoc tests',
  },
];
export default sources;
