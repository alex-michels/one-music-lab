import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/accents.md'],
} satisfies Partial<Source>;
const omt = {
  ...common,
  edition:
    'Open Music Theory 2e · Humanities LibreTexts, web edition consulted 2026-12-15',
};
const dictionary = {
  ...common,
  locales: ['ru'],
  edition:
    'Музыкальная энциклопедия, 1973–1982 · электронная публикация Belcanto.ru',
} satisfies Partial<Source>;
const sources: Source[] = [
  {
    ...omt,
    id: 'source-491',
    title: 'Mark Gotham et al. · Simple Meter and Time Signatures',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.09%3A_Simple_Meter_and_Time_Signatures',
    locator:
      '§1.9 · Conducting Patterns, downbeat · Counting in Simple Meter, Examples 10 and 13 · Beaming, Stems, Flags, and Multi-Measure Rests, Examples 15–16',
  },
  {
    ...omt,
    id: 'source-492',
    title: 'Mark Gotham et al. · Compound Meter and Time Signatures',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.10%3A_Compound_Meter_and_Time_Signatures',
    locator:
      '§1.10 · Time Signatures and Counting in Compound Meter · Beaming, Stems, and Flags, Examples 7–8',
  },
  {
    ...omt,
    id: 'source-493',
    title: 'Mark Gotham et al. · Other Rhythmic Essentials',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.11%3A_Other_Rhythmic_Essentials',
    locator:
      '§1.11 · Meter Beyond Measure, Example 3 · Syncopation, Example 4, measures 1–4 (ties, dots, rests and dynamics)',
  },
  {
    ...omt,
    id: 'source-494',
    title: 'Mark Gotham et al. · Metrical Dissonance',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/11%3A_Rhythm_and_Meter/11.06%3A_Metrical_Dissonance',
    locator:
      '§11.6 · Grouping Dissonance, Examples 4a and 5, Handel’s Alla hornpipe, mm. 9–10',
  },
  {
    ...common,
    id: 'source-495',
    title:
      'Samuel Brady and Chelsey Hamm · Twentieth-Century Rhythmic Techniques',
    edition:
      'Open Music Theory · VIVA Pressbooks, web edition consulted 2026-12-15',
    url: 'https://viva.pressbooks.pub/openmusictheory/chapter/twentieth-century-rhythmic-techniques/',
    locator:
      'Perceived vs. Notated meter, Examples 6–7 · Changing Meter, Examples 8–9, change of signature and beat division',
  },
  {
    ...common,
    id: 'source-496',
    title: 'Ian D. Bent and Anthony Pople · Analysis',
    edition: 'The New Grove, online edition 2001 · paginated PDF',
    url: 'https://hugoribeiro.com.br/area-restrita/Bent_Pople-Analysis-Grove.pdf#page=24',
    locator:
      '§II.3, History 1840–1910, pp. 24–25 · Riemann, list of transformations, (d) Generalauftakt',
  },
  {
    ...common,
    id: 'source-497',
    locales: ['ru'],
    title: 'Е. В. Назайкинский · Логика музыкальной композиции',
    edition: 'Москва, Музыка, 1982 · электронный текст с печатной нумерацией',
    url: 'https://krispen.ru/knigi/nezajkinskij_ev_02.pdf#page=75',
    locator:
      'Глава 2, «Вступление как часть музыкальной композиции», с. 108–109 (PDF, л. 75), начало плясовой мелодии в «Камаринской» Глинки',
  },
  {
    ...dictionary,
    id: 'source-498',
    title: 'М. Г. Харлап · Метр',
    url: 'https://www.belcanto.ru/metr.html',
    locator:
      'Абзацы о становлении современного такта к началу XVII века, о метрическом качестве у Римана и о соотношении тактовой черты с реальным акцентом',
  },
  {
    ...dictionary,
    id: 'source-499',
    title: 'М. Г. Харлап · Синкопа',
    url: 'https://www.belcanto.ru/sinkopa.html',
    locator:
      'Вводное определение и пример продления звука со слабого времени, далее абзацы о паузе и акценте длительностью',
  },
  {
    ...common,
    id: 'source-500',
    title: 'Patricia Petersen · Q & A, Hemiola',
    edition: 'American Recorder, September 2005, p. 33',
    url: 'https://americanrecorder.org/docs/ARsep05body.pdf#page=33',
    locator:
      'p. 33 · Hemiola in Renaissance Music, patterns of 3/4 in 6/8 · Hemiola in Baroque Music, cadences across two triple bars',
  },
];
export default sources;
