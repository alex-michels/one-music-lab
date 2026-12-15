import type { Source } from './schema';
const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/cycles.md'],
} satisfies Partial<Source>;
const sources: Source[] = [
  {
    ...common,
    id: 'source-631',
    title:
      'Samuel Brady and Chelsey Hamm · Twentieth-Century Rhythmic Techniques · Asymmetrical Meter',
    edition:
      'Open Music Theory · VIVA Pressbooks, web edition consulted 2026-12-15',
    locator:
      'Asymmetrical Meter · definition and examples 1–3, grouping signs and beams',
    url: 'https://viva.pressbooks.pub/openmusictheory/chapter/twentieth-century-rhythmic-techniques/',
  },
  {
    ...common,
    id: 'source-632',
    title:
      'Martin Clayton · Theory and Practice of Long-form Non-isochronous Meters · The Case of the North Indian rūpak tāl',
    edition: 'Music Theory Online 26.1, March 2020 · DOI 10.30535/mto.26.1.2',
    locator:
      '§§1, 8–11, Example 1 · group level, history of additive rhythm and aksak, groupings of seven',
    url: 'https://mtosmt.org/issues/mto.20.26.1/mto.20.26.1.clayton.html',
  },
  {
    ...common,
    id: 'source-633',
    title:
      'Nathan Bernacki · Microtiming Analysis of Two Dance-Songs from the Pirin-Macedonia Region of Bulgaria',
    edition:
      'Konservatoryum 10, Suppl. 1, 2023, S76–S86 · DOI 10.26650/CONS2023-1245746',
    locator:
      'pp. S81–S82 · Figures 2–3 and beat proportions. S84 · Contextualizing the Data',
    url: 'https://dergipark.org.tr/tr/download/article-file/2930763',
  },
  {
    ...common,
    id: 'source-634',
    title: 'Gareth E. Roberts · Polyrhythmic Music',
    edition:
      'College of the Holy Cross · MATH 110, Math and Music, 1 February 2018',
    locator:
      'Slides 2–4, 8 · simultaneous patterns, 3 versus 2, 4 versus 3, least common multiple',
    url: 'https://mathcs.holycross.edu/~groberts/Courses/MA110/Lectures/Polyrhythms-web.pdf',
  },
  {
    ...common,
    id: 'source-635',
    title:
      'Cambridge IGCSE Music 0978 · Teachers’ Guide to set works and the World Focus',
    edition:
      'Cambridge Assessment International Education · examinations 2023, version 2',
    locator:
      'p. 25 (PDF p. 27) · ii Time cycle, tīntāl gesture row, thekā, sam and the vocal line',
    url: 'https://www.cambridgeinternational.org/Images/635773-2023-teachers-guide-to-set-works-and-the-world-focus.pdf',
  },
  {
    ...common,
    id: 'source-636',
    title: 'Johnny Farraj · Arabic Rhythmic Cycles',
    edition: 'MaqamWorld · English web edition consulted 2026-12-15',
    locator:
      'Arabic Rhythmic Cycles · first two paragraphs, dum and tak, prototype and ornamentation',
    url: 'https://maqamworld.com/en/iqaa.php',
  },
  {
    ...common,
    id: 'source-637',
    title: 'Johnny Farraj · Iqa‘ Maqsum 4/4',
    edition: 'MaqamWorld · English web edition consulted 2026-12-15',
    locator:
      'Iqa‘ Maqsum 4/4 · title and opening paragraph, comparison with other 4/4 cycles',
    url: 'https://maqamworld.com/en/iqaa/maqsum.php',
  },
  {
    ...common,
    id: 'source-638',
    title: 'Maqsum, Baladi and Saidi · The 4/4 Rhythms',
    edition: 'Darbuka.org · teaching notes consulted 2026-12-15',
    locator:
      'RHY-007 and RHY-012 · Maqsum, eight slots and comparison of stroke positions',
    url: 'https://darbuka.org/study/rhythms/maqsum-baladi-saidi/',
  },
  {
    ...common,
    id: 'source-639',
    title:
      'Ter Ellingson · Music Cultures of the World, Asia · CD 3, Southeast Asia',
    edition: 'University of Washington, Music 316 · Winter 2006',
    locator:
      'p. 2, no. 4 Udan Mas (Java) · Bubaran gongan, two examples and legend for gong with kenong, kempul, kethuk and wela',
    url: 'https://staff.washington.edu/ellingsn/06CD3SEA.pdf',
  },
  {
    ...common,
    id: 'source-640',
    title: 'The Metropolitan Museum of Art · Saron Panerus Slendro',
    edition:
      'Musical Instruments collection · online record 501374, consulted 2026-12-15',
    locator:
      'Object identification and opening paragraph · 19th-century Javanese instrument within a gamelan ensemble',
    url: 'https://www.metmuseum.org/art/collection/search/501374',
  },
];
export default sources;
