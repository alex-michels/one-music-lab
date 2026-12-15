import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/timbre-workshop.md'],
} satisfies Partial<Source>;
const hass = {
  ...common,
  edition:
    'Jeffrey Hass · Introduction to Computer Music, An Electronic Textbook · web edition © 2026',
};
const cmu = {
  ...common,
  edition:
    'Chris Donahue · CMU Intro to Computer Music · pyquist API, web edition © 2026',
};
const w3c = {
  ...common,
  edition:
    'Paul Adenot and Hongchan Choi, eds. · Web Audio API · W3C Recommendation, 17 June 2021',
};
const sources: Source[] = [
  {
    ...hass,
    id: 'source-205',
    title: 'Jeffrey Hass · Wave shapes and spectral content',
    url: 'https://cmtext.com/acoustics/chapter1_shape.php',
    locator:
      'Chapter 1, §8, page 1 · partials and overtones before the A diagram, inharmonicity after it',
  },
  {
    ...hass,
    id: 'source-206',
    title: 'Jeffrey Hass · Wave shapes and spectral content, page 2',
    url: 'https://cmtext.com/acoustics/chapter1_shape2.php',
    locator:
      'Chapter 1, §8, page 2 · spectrum and Fourier’s Principles of Complex Periodic Waves',
  },
  {
    ...hass,
    id: 'source-207',
    title: 'Jeffrey Hass · What is Timbre?',
    url: 'https://cmtext.com/acoustics/chapter1_timbre.php',
    locator:
      'Chapter 1, §17 · opening piano example, relative partial strengths and Helmholtz: Sensations of Tone',
  },
  {
    ...hass,
    id: 'source-208',
    title: 'Jeffrey Hass · What is Loudness?',
    url: 'https://cmtext.com/acoustics/chapter1_loudness.php',
    locator:
      'Chapter 1, §16 · opening three paragraphs, frequency, timbre and equal-loudness contours',
  },
  {
    ...hass,
    id: 'source-209',
    title: 'Jeffrey Hass · Envelopes and Gates',
    url: 'https://cmtext.com/synthesis/chapter4_envelopes.php',
    locator:
      'Chapter 4, §5 · four classic envelope stages, examples 1–4 and the key on / key off discussion',
  },
  {
    ...cmu,
    id: 'source-210',
    title: 'Chris Donahue · pyquist.audio',
    url: 'https://www.cs.cmu.edu/~15322/pyquist/api/audio.html',
    locator:
      'peak_amplitude property and normalize(peak_dbfs) · digital peak 1.0 at full scale, half-scale comparison',
  },
  {
    ...cmu,
    id: 'source-211',
    title: 'Chris Donahue · pyquist.helper',
    url: 'https://www.cs.cmu.edu/~15322/pyquist/api/helper.html',
    locator:
      'amplitude_to_db · formula, reference 1.0, examples for 0.5 and 0.1, zero-amplitude limit',
  },
  {
    ...common,
    id: 'source-212',
    title: '40 CFR §204.2 · Definitions',
    edition:
      'Electronic Code of Federal Regulations · Legal Information Institute, Cornell Law School · consulted 2026-12-15',
    url: 'https://www.law.cornell.edu/cfr/text/40/204.2',
    locator:
      '§204.2(a)(16) · acoustical definition only, root-mean-square pressure and 20 micropascal reference',
  },
  {
    ...common,
    id: 'source-213',
    title: 'OpenStax · University Physics I · Sound Intensity',
    edition: 'Physics LibreTexts · online revision 2025-03-16',
    url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29/17%3A_Sound/17.04%3A_Sound_Intensity',
    locator:
      '§17.4 · equations 17.8–17.10 on spherical spreading, example 1A solution step 3 for intensity levels',
  },
  {
    ...common,
    id: 'source-214',
    title: 'OSHA Technical Manual · Noise',
    edition:
      'US Department of Labor, Occupational Safety and Health Administration · update 2022-07-06',
    url: 'https://www.osha.gov/otm/section-3-health-hazards/chapter-5',
    locator:
      'Section III, Chapter 5 · Basic Qualities of Sound, 6. Sound Fields · near and far fields, figure 4 and following discussion of reflections',
  },
  {
    ...common,
    id: 'source-215',
    title:
      'Robert Hutchinson · Music Theory for the 21st-Century Classroom · The Elements of Music',
    edition: 'Humanities LibreTexts · online revision 2023-07-16',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Music_Theory_for_the_21st-Century_Classroom_%28Hutchinson%29/15%3A_Creating_Contrast_Between_Sections/15.01%3A_The_Elements_of_Music',
    locator: '§15.1, table 15.1.1 · Timbre, Texture, Dynamics, Register',
  },
  {
    ...w3c,
    id: 'source-216',
    title: 'W3C · Web Audio API · Oscillator coefficients',
    url: 'https://www.w3.org/TR/2021/REC-webaudio-20210617/#PeriodicWave',
    locator:
      '§1.28.6 · sine, square, sawtooth and triangle coefficients, ratios of absolute magnitudes',
  },
  {
    ...w3c,
    id: 'source-217',
    title: 'W3C · Web Audio API · GainNode',
    url: 'https://www.w3.org/TR/2021/REC-webaudio-20210617/#gainnode',
    locator: '§1.20 · input samples multiplied by the computed gain parameter',
  },
];
export default sources;
