import type { Source } from './schema';

const common = {
  scopeId: 'digital-audio',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/synthesis.md'],
} satisfies Partial<Source>;
const cmu = 'Chris Donahue · CMU Intro to Computer Music · 2026 web edition';
const sources: Source[] = [
  {
    ...common,
    id: 'source-431',
    title:
      'John M. Chowning · The Synthesis of Complex Audio Spectra by Means of Frequency Modulation',
    edition:
      'Computer Music Journal 1(2), April 1977, pp. 46–54, reprinted from JAES 21(7), September 1973',
    url: 'https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf#page=2',
    locator:
      'pp. 46–47 Frequency Modulation, Eq. (1) and Figs. 1–2 · deviation, modulation index, spacing, signed weights and Bessel functions',
  },
  {
    ...common,
    id: 'source-432',
    title: 'Frequency modulation',
    edition: cmu,
    url: 'https://www.cs.cmu.edu/~15322/book/ch06/05.html',
    locator:
      '§6.5 Definition 19 and derivation from angular frequency · sinusoidal phase term and ratio of depth to modulator frequency',
  },
  {
    ...common,
    id: 'source-433',
    title: 'Barry Truax · Tutorial for Frequency Modulation Synthesis',
    edition:
      'Simon Fraser University · online tutorial consulted 15 December 2026',
    url: 'https://www.sfu.ca/~truax/fmtut.html',
    locator:
      'Calculating Sidebands · upper and reflected lower components and phase effects where frequencies coincide, including C:M = 1:2',
  },
  {
    ...common,
    id: 'source-434',
    title: 'Sampling Theory · Summary',
    edition: cmu,
    url: 'https://www.cs.cmu.edu/~15322/book/ch07/06.html',
    locator:
      '§7.6 bullets on Nyquist frequency, alias formula using modulo and filtering before downsampling',
  },
  {
    ...common,
    id: 'source-435',
    title: 'Wavetable synthesis',
    edition: cmu,
    url: 'https://www.cs.cmu.edu/~15322/book/ch03/04.html',
    locator:
      '§3.4 Building the wavetable, Reading the wavetable, Fig. 6 and Linear interpolation · phase increment, wrap, truncation and two adjacent entries',
  },
  {
    ...common,
    id: 'source-436',
    title: 'Gary P. Scavone · Wavetable Interpolation',
    edition: 'McGill University, MUMT 307, week 3 · web edition ©2004–2025',
    url: 'https://caml.music.mcgill.ca/~gary/307/week3/node9.html',
    locator:
      '56.7 index example, Figs. 2–3 and concluding comparison of lookup methods and table length',
  },
  {
    ...common,
    id: 'source-437',
    title: 'Barry Truax · Granular Synthesis',
    edition: 'Simon Fraser University · web account consulted 15 December 2026',
    url: 'https://www.sfu.ca/~truax/gran.html',
    locator:
      'Opening paragraphs through Riverrun · synthetic and sampled grains, density, processing demand and real-time PODX implementation in 1986',
  },
  {
    ...common,
    id: 'source-438',
    title: 'Granular synthesis',
    edition: cmu,
    url: 'https://www.cs.cmu.edu/~15322/book/ch10/03.html',
    locator:
      '§10.3 Fig. 66, rectangular vs Hann demonstration and Manipulating grains through Fig. 68 · overlap, duration and spacing',
  },
  {
    ...common,
    id: 'source-439',
    title:
      'Kevin Karplus and Alex Strong · Digital Synthesis of Plucked-String and Drum Timbres',
    edition: 'Computer Music Journal 7(2), Summer 1983, pp. 43–55',
    url: 'https://www.moforte.com/wp-content/uploads/2020/05/Karplus-Strong-CMJ-1983.pdf#page=2',
    locator:
      'pp. 44–45 Plucked-String Algorithm and Fig. 2 · random initial load, averaging, harmonic decay, period p + ½',
  },
  {
    ...common,
    id: 'source-440',
    title: 'Physical modeling',
    edition: cmu,
    url: 'https://www.cs.cmu.edu/~15322/book/ch12/01.html',
    locator:
      '§12.1 Fig. 84 and opening model components · Damping via filters, Definition 35 and M = 2 example, attenuation per trip',
  },
  {
    ...common,
    id: 'source-441',
    title: 'Ableton · Managing CPU load when using Wavetable',
    edition: 'Ableton Knowledge Base · consulted 15 December 2026',
    url: 'https://help.ableton.com/hc/en-us/articles/360000036930-Managing-CPU-load-when-using-Wavetable',
    locator:
      'Polyphony and Unison Voices · simultaneous notes, voice cap and load from active voices in this instrument',
  },
  {
    ...common,
    id: 'source-442',
    title: 'Roland · SE-02 Owner’s Manual',
    edition: 'Roland Corporation, English edition SE-02_eng02_W, 2017',
    url: 'https://static.roland.com/assets/media/pdf/SE-02_eng02_W.pdf#page=1',
    locator:
      'p. 1 · Using Patch Mode, Comparing Patches (COMP) and Saving a Patch (Patch Write) · comparison of stored and edited sound settings',
  },
];
export default sources;
