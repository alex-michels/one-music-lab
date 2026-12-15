import type { Source } from './schema';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  locales: ['en'],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/interval-workshop.md'],
} satisfies Partial<Source>;

const wilson = {
  ...checked,
  edition: 'University of Idaho Library · 2025-01-06',
};

const sources: Source[] = [
  {
    ...checked,
    id: 'source-080',
    title: 'Mark Gotham et al. · Open Music Theory 2e · §1.15 Intervals',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.15%3A_Intervals',
    edition: 'Humanities LibreTexts · online revision 2025-08-29',
    locator:
      '§1.15 · Size, examples 1–3 · Quality, examples 4–8 · Compound Intervals, example 9 · Intervallic Inversion, examples 10–11 · Intervallic Enharmonic Equivalence, table 16',
  },
  {
    ...checked,
    id: 'source-081',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · §5.4 Inversion of Intervals Explained',
    url: 'https://musictheory.pugetsound.edu/mt21c/InversionOfIntervals.html',
    edition: 'University of Puget Sound · online edition, 2026-12-15',
    locator:
      '§5.4 · opening definition, minor sixth to major third, note on diminished and augmented sizes',
  },
  {
    ...wilson,
    id: 'source-082',
    title:
      'Miranda Wilson · Integrated Aural Skills · 4 Intervals Through Key Relationships',
    url: 'https://idaho.pressbooks.pub/auralskills/chapter/intervals-through-key-relationships/',
    locator: 'Chapter 4 · How to Listen, Seconds, Thirds and Sixths',
  },
  {
    ...wilson,
    id: 'source-083',
    title:
      'Miranda Wilson · Integrated Aural Skills · 5 Making Contexts for Intervals',
    url: 'https://idaho.pressbooks.pub/auralskills/chapter/making-contexts-for-intervals/',
    locator:
      'Chapter 5 · opening paragraph and ascending/descending table, rows m2, M2, m3, M3, P4 and P5',
  },
  {
    ...wilson,
    id: 'source-084',
    title:
      'Miranda Wilson · Integrated Aural Skills · 13 Hearing Intervals Harmonically',
    url: 'https://idaho.pressbooks.pub/auralskills/chapter/ear-training-hearing-intervals-harmonically/',
    locator:
      'Chapter 13 · What Are Harmonic Intervals? · Perfect and Imperfect Consonances Within the Major Triad',
  },
  {
    ...checked,
    id: 'source-085',
    locales: ['ru'],
    title:
      'Т. Н. Михайлова · Теория музыки для студентов хореографического отделения',
    url: 'https://kpfu.ru/docs/F81161869/Mihajlova.T.N.Teoriya.muzyki.dlya.horeografov.pdf#page=33',
    edition: 'Казань · Казанский федеральный университет, 2011',
    locator:
      'Глава 2, с. 33–34 · название по числу ступеней и качеству, тритоны, нона и децима. С. 36, задания 1–2, 4 и 7',
  },
  {
    ...checked,
    id: 'source-086',
    locales: ['de'],
    title:
      'Markus Gorski · Lehrklänge · Weiteres Wissenswertes über Intervalle',
    url: 'https://www.lehrklaenge.de/PHP/Intervalle/WeiteresWissenswertesIntervalle.php',
    edition: 'Lehrklänge · undated web edition, accessed 2026-12-15',
    locator:
      'Der Tritonus · Komplementärintervalle · Intervalle, größer als eine Oktave',
  },
  {
    ...checked,
    id: 'source-087',
    locales: ['de'],
    title: 'mu-sig.de · Intervalle I und II',
    url: 'https://www.mu-sig.de/Theorie/pdf/Intervalle.pdf',
    edition: 'Undated two-page PDF, accessed 2026-12-15',
    locator:
      'S. 1 · Intervall, Halbtöne, diatonische Intervalle. S. 2 · Komplementärintervalle, Intervalle größer als eine Oktave',
  },
  {
    ...checked,
    id: 'source-088',
    locales: ['ru'],
    title: 'Теория музыки · Составные интервалы',
    url: 'https://music-theory.ru/index.php?Itemid=225&id=26&lang=ru&option=com_content&view=article',
    edition: 'music-theory.ru · веб-редакция на 15.12.2026',
    locator:
      'Раздел «Составные интервалы», таблица названий от ноны до квинтдецимы, строки 9–15',
  },
];

export default sources;
