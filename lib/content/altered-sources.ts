import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'chord-structure',
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/altered.md'],
} satisfies Partial<Source>;
const mount = 'Andre Mount · Fundamentals, Function, and Form';
const suny = {
  ...common,
  edition: 'Milne Publishing, SUNY, digital edition · ISBN 978-1-942341-99-4',
};
const hutchinson = {
  ...common,
  edition:
    'Robert Hutchinson · Music Theory for the 21st-Century Classroom · University of Puget Sound, 30 March 2026',
};
const gorski = {
  ...common,
  locales: ['de'],
  edition:
    'Markus Gorski · Lehrklänge, online edition consulted 15 December 2026',
} satisfies Partial<Source>;

const sources: Source[] = [
  {
    ...suny,
    id: 'source-691',
    title: mount + ' · 34. Other Chromatic Harmonies',
    url: 'https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/34-other-chromatic-harmonies/',
    locator:
      '§34.2 Examples 34–1 to 34–4, 34–7 and 34–10 · augmented dominant, symmetry and chromatic lower neighbor in Schubert. §34.3 Examples 34–13, 34–15 to 34–19 · altered fifths of V7',
  },
  {
    ...suny,
    id: 'source-692',
    title: mount + ' · 32. Augmented Sixth Sonorities',
    url: 'https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/32-augmented-sixth-sonorities/',
    locator:
      '§§32.2–32.6 · geographical nicknames, doubling and retained degree 2. Examples 32–13 to 32–17 · parallel fifths, cadential six-four and German sixth',
  },
  {
    ...common,
    id: 'source-693',
    title: 'Justin Rubin · Music Composition & Theory · Augmented Sixth Chords',
    edition:
      'University of Minnesota Duluth, 1 October 2024 · ISBN 978-1-959870-07-4',
    url: 'https://open.lib.umn.edu/musiccomposition/chapter/augmented-sixth-chords/',
    locator:
      'List a–d, Resolutions, Irregular Resolution of the German Augmented Sixth and Alternate Resolutions · inner voices, direct and delayed motion, enharmonic dominant seventh',
  },
  {
    ...common,
    id: 'source-694',
    title: mount + ' · 2.10 Fully-diminished Seventh Chords',
    edition: 'Humanities LibreTexts edition consulted 15 December 2026',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Fundamentals_Function_and_Form_%28Mount%29/02%3A_Diatonic_Polyphony_and_Functional_Harmony/2.10%3A_Fully-diminished_Seventh_Chords',
    locator:
      '§§20.2–20.3, Examples 20–5 to 20–9 · two tritones and their motion. §§20.5–20.6, Examples 20–14 to 20–16 · raised leading tone sonorities in major and dominant substitutes',
  },
  {
    ...hutchinson,
    id: 'source-695',
    title: 'The Fully Diminished Seventh as Pivot Chord',
    url: 'https://musictheory.pugetsound.edu/mt21c/TheFullyDiminishedSeventhAsPivotChord.html',
    locator:
      '§23.3, Fig. 23.3.1 and paragraph immediately below · four possible leading tones and their semitone resolutions',
  },
  {
    ...hutchinson,
    id: 'source-696',
    title: 'The V7 and Ger+6 as Pivot Chords',
    url: 'https://musictheory.pugetsound.edu/mt21c/TheV7andGer6asPivotChords.html',
    locator:
      '§23.2, Figs. 23.2.1–23.2.3 · enharmonic relation, key implied by spelling, example from The Nutcracker',
  },
  {
    ...hutchinson,
    id: 'source-697',
    title: 'Voice Leading Augmented Sixth Chords',
    url: 'https://musictheory.pugetsound.edu/mt21c/VoiceLeadingAugmentedSixthChords.html',
    locator:
      '§29.4, Figs. 29.4.1–29.4.4 · raised fourth moves to degree 5 in V and cadential six-four, different treatment for V7',
  },
  {
    ...hutchinson,
    id: 'source-698',
    evidence: ['docs/altered.md', 'docs/sevenths.md'],
    title: 'Voice Leading the V7 to I Progression',
    url: 'https://musictheory.pugetsound.edu/mt21c/V7toIVoiceLeading.html',
    locator:
      '§27.3, items 1 and 2 before Fig. 27.3.1 · complete and incomplete dominant seventh chords and their resolutions',
  },
  {
    ...gorski,
    id: 'source-699',
    title: 'Der verkürzte Dominantseptakkord mit Quintton im Bass',
    url: 'https://www.lehrklaenge.de/PHP/Harmonielehre1/DominantseptakkordVerkuerzt.php',
    locator:
      'First two paragraphs and discussion of Terzton and Septimton before Generalbassnotation · omitting the root, fifth in the bass and treatment of the seventh in this school',
  },
  {
    ...gorski,
    id: 'source-700',
    title: 'Der verkürzte Dominantseptnonenakkord in Moll',
    url: 'https://www.lehrklaenge.de/PHP/Harmonielehre2/Dv.php',
    locator:
      'Derivation and Intervallanalyse · missing root, minor ninth, meaning of Dᵛ and the stack of three minor thirds',
  },
  {
    ...gorski,
    id: 'source-701',
    title: 'Der übermäßige und der verminderte Dominantseptakkord',
    url: 'https://www.lehrklaenge.de/PHP/Harmonielehre2/UebermaessigerVerminderterDominantsept.php',
    locator:
      'Opening discussion of altered fifths and paragraph beginning Werden die Leittöne · omitted fifth in the tonic, doubled third after V7 with raised fifth',
  },
  {
    ...suny,
    id: 'source-702',
    title: mount + ' · 17. The vii° Chord',
    url: 'https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/17-the-viio-chord/',
    locator:
      '§§17.1–17.2, first inversion and Examples 17–4 to 17–8 · expansion and contraction of the tritone and alternative similar motion',
  },
  {
    ...common,
    locales: ['ru'],
    id: 'source-703',
    title: 'В. А. Вахромеев · Нонаккорд',
    edition:
      'Музыкальная энциклопедия, 1973–1982 · электронная публикация Belcanto.ru',
    url: 'https://www.belcanto.ru/nonaccord.html',
    locator:
      'Абзацы 1–2 до нотного примера · объём малого нонаккорда и добавление малой терции над доминантсептаккордом в миноре',
  },
];
export default sources;
