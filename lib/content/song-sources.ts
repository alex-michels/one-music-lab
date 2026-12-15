import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'reference-context',
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/song-form.md'],
} satisfies Partial<Source>;
const omt = {
  ...common,
  edition:
    'Open Music Theory · Kris Shaffer and Robin Wharton, eds. · Hybrid Pedagogy Publishing, web edition consulted 2026-12-15',
};
const book = {
  ...common,
  edition:
    'University of Puget Sound · Music Theory for the 21st-Century Classroom · web edition consulted 2026-12-15',
};
const base = 'https://musictheory.pugetsound.edu/mt21c/';
const libre = 'https://human.libretexts.org/Bookshelves/Music/';
const sources: Source[] = [
  {
    ...common,
    id: 'source-140',
    title:
      'Catherine Schmidt-Jones · Understanding Basic Music Theory · §7.7 Form',
    edition: 'Humanities LibreTexts · revision 2023-07-16',
    url:
      libre +
      'Music_Theory/Understanding_Basic_Music_Theory_%28Schmidt-Jones%29/07%3A_Harmony_and_Form/7.07%3A_Form',
    locator:
      'Labeling Form With Letters · paragraphs before figure 1, exercises 1–2 and figure 2 · Binary Form and Ternary Form in closing list',
  },
  {
    ...common,
    id: 'source-141',
    locales: ['ru'],
    title:
      'И. Дубовский, С. Евсеев, И. Способин, В. Соколов · Учебник гармонии',
    edition: 'Москва · Музыка, 1965',
    url: 'https://prepod.nspu.ru/pluginfile.php/310989/mod_resource/content/1/Dubovskij_Uchebnik_garmoniya.pdf',
    locator:
      'Тема 8, §§2–3, с. 45–46 · Период, предложение · Каденции в периоде',
  },
  {
    ...omt,
    id: 'source-142',
    title: 'Open Music Theory · The period',
    url: 'https://openmusictheory.github.io/period.html',
    locator:
      'Opening paragraphs · Antecedent phrase (mm. 1–4) and Consequent phrase (mm. 5–8) · Haydn, Hob. XV:27, III',
  },
  {
    ...omt,
    id: 'source-143',
    title: 'Open Music Theory · The sentence',
    url: 'https://openmusictheory.github.io/sentence.html',
    locator:
      'Presentation phrase (mm. 1–4) · Continuation phrase (mm. 5–10) · Phrase length · Mozart, K. 283, I',
  },
  {
    ...common,
    id: 'source-144',
    locales: ['de'],
    title: 'Ulrich Kaiser · Periode und Satz',
    edition: 'musikanalyse.net · Fassung vom 01.01.2017',
    url: 'https://musikanalyse.net/downloadfiles/periode-satz.pdf',
    locator:
      'Die Periode und Der Satz · erste Definitionen unter den Schemata, Vordersatz und Nachsatz, Fortspinnung',
  },
  {
    ...book,
    id: 'source-145',
    title: 'Robert Hutchinson · Rounded Binary',
    url: base + 'RoundedBinary.html',
    locator:
      '§24.4 · Opening description and first phrase diagram, return within the second section',
  },
  {
    ...book,
    id: 'source-146',
    title: 'Robert Hutchinson · Binary Principle',
    url: base + 'BinaryPrinciple.html',
    locator:
      '§24.6 · Opening paragraph and figure 24.6.1, tonal plan of many Baroque binary forms',
  },
  {
    ...book,
    id: 'source-147',
    title: 'Robert Hutchinson · Ternary Form',
    url: base + 'TernaryForm.html',
    locator: '§24.7 · Opening ABA description and first example',
  },
  {
    ...book,
    id: 'source-148',
    title:
      'Robert Hutchinson · Distinguishing between Rounded Binary and Ternary',
    url: base + 'DistinguishingBetweenRoundedBinaryAndTernary.html',
    locator:
      '§24.8 · Criteria 1–2, proportions and nature of the contrasting section, caution at criterion 3',
  },
  {
    ...common,
    id: 'source-149',
    title: 'Elliott Jones · Music Appreciation I · §6.15 Art Song',
    edition: 'Humanities LibreTexts · revision 2023-07-16',
    url:
      libre +
      'Music_Appreciation/Music_Appreciation_I_%28Jones%29/06%3A_Early_Romantic_Era/6.15%3A_Art_Song',
    locator:
      'Introduction on Romantic Lieder · Art Song Formal Design, three paragraphs on strophic, modified strophic and through-composed setting',
  },
  {
    ...common,
    id: 'source-150',
    title:
      'Clark, Heflin, Kluball and Kramer · Understanding Music: Past and Present · §2.6 Glossary',
    edition: 'Humanities LibreTexts · revision 2023-05-01',
    url:
      libre +
      'Music_Appreciation/Understanding_Music_-_Past_and_Present_%28Clark_et_al.%29/02%3A_Music_of_the_Middle_Ages/2.06%3A_Glossary',
    locator: 'Entries Melisma and Syllabic',
  },
  {
    ...common,
    id: 'source-151',
    title: 'Pat Pattison · The Art of Setting Your Words to Music',
    edition:
      'Berklee Online · Songwriting Handbook, web PDF consulted 2026-12-15',
    url: 'https://assets.online.berklee.edu/handbooks/berklee-online-songwriting-handbook.pdf#page=69',
    locator:
      'Printed pp. 69–74 · speech exercise, primary stress, contrast and setting words to a melody, English examples',
  },
  {
    ...common,
    id: 'source-152',
    title: 'Eron Smith · Prosodic Dissonance',
    edition: 'Music Theory Online · volume 30, number 2, 2024',
    url: 'https://mtosmt.org/issues/mto.24.30.2/mto.24.30.2.smith.html',
    locator:
      'Abstract, six listening steps · Introduction, paragraphs 1.4–1.6 and 1.10–1.11 on language-specific stress and text setting',
  },
  {
    ...omt,
    id: 'source-153',
    title: 'Open Music Theory · Form in pop/rock music · Formal functions',
    url: 'https://openmusictheory.github.io/popRockForm-functions.html',
    locator:
      'Chorus (C) and Verse (V), first paragraphs on stable and changing lyrics',
  },
];
export default sources;
