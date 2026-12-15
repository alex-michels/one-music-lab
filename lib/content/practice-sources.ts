import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/practice-plan.md'],
} satisfies Partial<Source>;
const frontiers =
  'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.';
const sources: Source[] = [
  {
    ...common,
    id: 'source-160',
    title:
      'Friedrich Platz, Reinhard Kopiez, Andreas C. Lehmann & Anna Wolf · The influence of deliberate practice on musical achievement: a meta-analysis',
    edition:
      'Frontiers in Psychology 5 (2014), 646 · DOI 10.3389/fpsyg.2014.00646',
    url: frontiers + '2014.00646/full',
    locator:
      'Introduction, opening paragraphs from the Ericsson framework through the warning about estimating deliberate practice by duration',
  },
  {
    ...common,
    id: 'source-161',
    title: 'Jeffrey Agrell · How to Practice Etudes and Solos',
    edition:
      'University of Iowa, Horn Studio · undated online guide consulted 2026-12-15',
    url: 'https://horn.studio.uiowa.edu/how-practice',
    locator:
      'Steps 1, 4 and 5, isolating a short passage, adapting it and rejoining fragments',
  },
  {
    ...common,
    id: 'source-162',
    title: 'Bob Duke & Amy Simmons · Tips for Effective Practice',
    edition:
      'Center for Music Learning, University of Texas at Austin · undated online guide consulted 2026-12-15',
    url: 'https://cml.music.utexas.edu/online-resources/intelligent-music-practice/10-tips-for-effective-practice',
    locator:
      'How much to try and change at one time · How to make difficult challenges more manageable (doable) · How to organize practice time over the week',
  },
  {
    ...common,
    id: 'source-163',
    title:
      'Christine E. Carter & Jessica A. Grahn · Optimizing Music Learning: Exploring How Blocked and Interleaved Practice Schedules Affect Advanced Performance',
    edition:
      'Frontiers in Psychology 7 (2016), 1251 · DOI 10.3389/fpsyg.2016.01251',
    url: frontiers + '2016.01251/full',
    locator:
      'Abstract, schedule definitions and last two paragraphs on clarinetists and raters · Materials and Methods, Participants and Procedure',
  },
  {
    ...common,
    id: 'source-164',
    title:
      'Joel J. Katz, Momo Ando & Melody Wiseheart · Optimizing song retention through the spacing effect',
    edition:
      'Cognitive Research: Principles and Implications 6 (2021), 79 · DOI 10.1186/s41235-021-00345-7',
    url: 'https://www.yorku.ca/ncepeda/publications/KAW2021.pdf',
    locator:
      'p. 1, Abstract · p. 11, Discussion · p. 13, Conclusions, especially the open question of tunes without words',
  },
  {
    ...common,
    id: 'source-165',
    title:
      'Guadalupe López-Íñiguez & Gary E. McPherson · Using a music microanalysis protocol to enhance instrumental practice',
    edition:
      'Frontiers in Psychology 15 (2024), 1368074 · DOI 10.3389/fpsyg.2024.1368074',
    url: frontiers + '2024.1368074/full',
    locator:
      'Abstract · §§2.1–2.2, goals and cycle before, during and after practice · §3, diary reports · §4.2, non-comparative design',
  },
  {
    ...common,
    id: 'source-166',
    title:
      'Eleonora Concina · The Role of Metacognitive Skills in Music Learning and Performing: Theoretical Features and Educational Implications',
    edition:
      'Frontiers in Psychology 10 (2019), 1583 · DOI 10.3389/fpsyg.2019.01583',
    url: frontiers + '2019.01583/full',
    locator:
      'Abstract and An Overview of Metacognition and Its Correlates, opening paragraph on planning, monitoring and assessment',
  },
  {
    ...common,
    id: 'source-167',
    title:
      'Benjamin Gardner, Phillippa Lally & Jane Wardle · Making health habitual: the psychology of ‘habit-formation’ and general practice',
    edition:
      'British Journal of General Practice 62 (2012), 664–666 · DOI 10.3399/bjgp12X659466',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3505409/',
    locator:
      'Habit formation and health, first four paragraphs · Making healthy habits, Box 1, steps 1–3. Context cues only, outside music.',
  },
  {
    ...common,
    id: 'source-168',
    title:
      'University of Delaware · Transfer Talk – Definitions and Types of Transfer',
    edition:
      'University of Delaware · undated teaching resource consulted 2026-12-15',
    url: 'https://www1.udel.edu/dssep/transfer/definitions_of_trasfer.htm',
    locator:
      'Definitions of Transfer, items 1–3 · Types of Transfer, Near transfer and Far transfer',
  },
];
export default sources;
