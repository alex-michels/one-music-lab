import type { Source } from './schema';

const common = {
  scopeId: 'acoustics',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/resonance.md'],
} satisfies Partial<Source>;
const unsw = {
  ...common,
  edition: 'UNSW Music Acoustics · online edition consulted 15 December 2026',
};
const sources: Source[] = [
  {
    ...common,
    id: 'source-311',
    title:
      'William Moebs, Samuel J. Ling and Jeff Sanny · University Physics Volume 1',
    edition: 'OpenStax · 19 September 2016, web edition',
    url: 'https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave',
    locator:
      '§17.4 Normal Modes of a Standing Sound Wave · text on displacement at the tube ends and equations 17.13–17.16',
  },
  {
    ...unsw,
    id: 'source-312',
    title: 'Joe Wolfe · Open vs Closed pipes (Flutes vs Clarinets)',
    url: 'https://newt.phys.unsw.edu.au/jw/flutes.v.clarinets.html',
    locator:
      'Standing wave diagrams · c ≈ 340 m/s and the two series. End effects and end corrections · reflection and pitch. Real instruments · holes and keys',
  },
  {
    ...unsw,
    id: 'source-313',
    title: 'Joe Wolfe · Pipes and harmonics: cylindrical and conical bores',
    url: 'https://phys.unsw.edu.au/jw/pipes.html',
    locator:
      'First diagram of three idealised air columns · pressure and motion at both boundaries. Discussion of the cylinder, truncated cone and measured impedance curves',
  },
  {
    ...unsw,
    id: 'source-314',
    title: 'Joe Wolfe · Voice Acoustics: an introduction',
    url: 'https://phys.unsw.edu.au/jw/voice.html',
    locator:
      'Introduction and brief overview · The source, The filter, Vowels, Source-filter interactions and The Source-Filter model and approximations',
  },
  {
    ...common,
    id: 'source-315',
    title:
      'J. Wolfe, D. T. W. Chu, J.-M. Chen and J. Smith · An Experimentally Measured Source–Filter Model: Glottal Flow, Vocal Tract Gain and Output Sound from a Physical Model',
    edition:
      'Acoustics Australia 44 (2016), pp. 187–191 · DOI 10.1007/s40857-016-0046-7',
    url: 'https://phys.unsw.edu.au/jw/reprints/Source-Filter.pdf#page=1',
    locator:
      'p. 187 introduction and footnote 1 · p. 189 Fig. 2 and p. 190 results, rows 1–5. Measured physical models of two tract shapes',
  },
  {
    ...common,
    id: 'source-316',
    title:
      'I. R. Titze et al. · Toward a consensus on symbolic notation of harmonics, resonances, and formants in vocalization',
    edition:
      'Journal of the Acoustical Society of America 137(5), 2015, pp. 3005–3007 · DOI 10.1121/1.4919349',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5392060/',
    locator:
      '§I, paragraphs on historical terminology and dual definitions · §III Table I and §IV conclusions on distinguishing resonances and formants',
  },
  {
    ...unsw,
    id: 'source-317',
    title: 'Joe Wolfe · Brass instrument (lip reed) acoustics: an introduction',
    url: 'https://phys.unsw.edu.au/jw/brassacoustics.html',
    locator:
      'Overview · The effects of the bell · The effect of the mouthpiece · Resonances and pedal notes · Harmonics of the natural trumpet and horn, including Intervals in the natural harmonic series',
  },
];
export default sources;
