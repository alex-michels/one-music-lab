import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/beats.md'],
} satisfies Partial<Source>;
const sources: Source[] = [
  {
    ...common,
    id: 'source-231',
    title:
      'R. Plomp & W. J. M. Levelt · Tonal Consonance and Critical Bandwidth',
    edition: 'Journal of the Acoustical Society of America 38 (1965), 548–560',
    url: 'https://www.mpi.nl/world/materials/publications/levelt/Plomp_Levelt_Tonal_1965.pdf',
    locator:
      'pp. 548–549, Introduction and Beats between Harmonics · pp. 553–555, seven-point judgments, subjects, discussion and figures 8–9 · p. 556, figure 10 and scale limitation',
  },
  {
    ...common,
    id: 'source-232',
    title:
      'Kongmeng Liew, PerMagnus Lindborg, Ruth Rodrigues & Suzy J. Styles · Cross-Modal Perception of Noise-in-Music: Audiences Generate Spiky Shapes in Response to Auditory Roughness in a Novel Electroacoustic Concert Setting',
    edition:
      'Frontiers in Psychology 9 (2018), 178 · DOI 10.3389/fpsyg.2018.00178',
    url: 'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.00178/full',
    locator:
      'Auditory Roughness as Noise, paragraphs on rapid amplitude fluctuations and pure sinusoidal dyads. Sensory description only.',
  },
  {
    ...common,
    id: 'source-233',
    title:
      'Josh H. McDermott, Alan F. Schultz, Eduardo A. Undurraga & Ricardo A. Godoy · Indifference to dissonance in native Amazonians reveals cultural variation in music perception',
    edition: 'Nature 535 (2016), 547–550 · DOI 10.1038/nature18635',
    url: 'https://mcdermottlab.mit.edu/papers/McDermott_etal_2016_consonance.pdf',
    locator:
      'p. 547, summary and Study 1 · p. 548, figure 2 and Study 2 · p. 549, diotic and dichotic presentation, ratings of narrow intervals',
  },
  {
    ...common,
    id: 'source-234',
    title: 'Open Music Theory · Intervals and dyads',
    edition:
      'Hybrid Pedagogy Publishing · original web edition, 2022 site imprint, consulted 2026-12-15',
    url: 'https://openmusictheory.github.io/intervals.html',
    locator:
      'Consonance and dissonance, Melodic consonance and dissonance and Harmonic consonance and dissonance, lists of intervals in strict voice-leading',
  },
  {
    ...common,
    id: 'source-235',
    title:
      'Julius O. Smith III · Mathematics of the Discrete Fourier Transform (DFT)',
    edition:
      'Second edition · author’s online book at DSPRelated, consulted 2026-12-15',
    url: 'https://www.dsprelated.com/freebooks/mdft/Sinusoids_Same_Frequency.html',
    locator:
      'Sinusoids at the Same Frequency, opening paragraph and derivation of the sum of two copies with separate amplitudes and phase offsets',
  },
  {
    ...common,
    id: 'source-236',
    title:
      'P. M. C. Harrison & M. T. Pearce · Simultaneous consonance in music perception and composition',
    edition:
      'Psychological Review 127 (2020), 216–244 · DOI 10.1037/rev0000169',
    url: 'https://cms.mus.cam.ac.uk/publications/harrison-pearce-simultaneous-consonance/',
    locator:
      'Authors’ abstract at the University of Cambridge, sentences 1 and 3–4. Definition, proposed three factors and corpus scope only.',
  },
];
export default sources;
