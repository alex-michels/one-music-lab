import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/strings.md'],
} satisfies Partial<Source>;
const textbook = {
  ...common,
  edition: 'OpenStax · University Physics Volume 1 (2016), web edition',
};
const sources: Source[] = [
  {
    ...common,
    id: 'source-291',
    title: 'Kenyon College · Sonometers',
    edition:
      'Early Apparatus collection, undated online exhibit consulted 2026-12-15',
    url: 'https://physics.kenyon.edu/EarlyApparatus/Acoustics/Sonometer/Sonometer.html',
    locator:
      'Opening paragraph, Mersenne’s laws, small-amplitude conditions and three proportionalities (a)–(c)',
  },
  {
    ...textbook,
    id: 'source-292',
    title:
      'William Moebs, Samuel J. Ling and Jeff Sanny · Wave Speed on a Stretched String',
    url: 'https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string',
    locator:
      '§16.3, linear density, equation 16.7 and Speed of a Wave on a String Under Tension, equation 16.8',
  },
  {
    ...textbook,
    id: 'source-293',
    title:
      'William Moebs, Samuel J. Ling and Jeff Sanny · Standing Waves and Resonance',
    url: 'https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance',
    locator:
      '§16.6, a node at each end, figure 16.29, first four modes and equations 16.15–16.16',
  },
  {
    ...common,
    id: 'source-294',
    title:
      'Xavier Gràcia and Tomás Sanz-Perela · The wave equation for stiff strings and piano tuning',
    edition:
      'Universitat Politècnica de Catalunya · manuscript revised 16 June 2016, accepted for Reports@SCM',
    url: 'https://web.mat.upc.edu/tomas.sanz/static/assets/papers/GraciaSanz-pianotuning.pdf',
    locator:
      'p. 2, ratio of the first two partials · §2, pp. 5–6, pinned boundary conditions, equations (15)–(16) and distinction between f° and f₁',
  },
  {
    ...common,
    id: 'source-295',
    title: 'Julius O. Smith III · Stiff Piano Strings',
    edition:
      'Physical Audio Signal Processing · author’s online edition at DSPRelated, consulted 2026-12-15',
    url: 'https://www.dsprelated.com/freebooks/pasp/Stiff_Piano_Strings.html',
    locator:
      'Opening paragraphs on stretched partials and tuning · Dispersion Filter-Design, equation (10.32)',
  },
  {
    ...common,
    id: 'source-296',
    title:
      'Sneha Shah and Vesa Välimäki · Automatic Tuning of High Piano Tones',
    edition: 'Applied Sciences 10 (2020), 1983 · DOI 10.3390/app10061983',
    url: 'https://www.mdpi.com/2076-3417/10/6/1983',
    locator:
      '§2.2, matching rules m1 and m2 · §5.3, figure 6 and comparison of two sets of high piano notes',
  },
  {
    ...common,
    id: 'source-297',
    title:
      'Jussi Jaatinen and Jukka Pätynen · Effect of inharmonicity on pitch perception and subjective tuning of piano tones',
    edition:
      'Journal of the Acoustical Society of America 152 (2022), 1146–1157 · DOI 10.1121/10.0013572',
    url: 'https://acris.aalto.fi/ws/portalfiles/portal/98111997/Effect_of_inharmonicity_on_pitch_perception_and_subjective_tuning_of_piano_tones.pdf',
    locator:
      'pp. 1146–1147, Introduction and figure 1, historical account of the 16 upright pianos and average via Schuck and Young (1943) · p. 1148, matching partials',
  },
];
export default sources;
