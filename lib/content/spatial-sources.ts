import type { Source } from './schema';

const common = {
  scopeId: 'psychoacoustics',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/spatial.md'],
} satisfies Partial<Source>;

const sources: Source[] = [
  {
    ...common,
    id: 'source-371',
    title:
      'Alessandro Carlini, Camille Bordeau and Maxime Ambard · Auditory localization: a comprehensive practical review',
    edition:
      'Frontiers in Psychology 15 (2024), 1408073 · DOI 10.3389/fpsyg.2024.1408073',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11267622/',
    locator:
      '§2.3.1 Azimuth · §§3.1–3.4 ITD, ILD, limitations and HRTFs, Figs. 2–4 · §§3.5.3–4 front/back and externalization · §4.1 spectrum',
  },
  {
    ...common,
    id: 'source-372',
    title:
      'Edgar Y. Choueiri · Optimal Crosstalk Cancellation for Binaural Audio with Two Loudspeakers',
    edition:
      'Princeton University, 3D Audio and Applied Acoustics Lab · BACCHPaperV4d, consulted 15 December 2026',
    url: 'https://3d3a.princeton.edu/sites/g/files/toruqf931/files/documents/BACCHPaperV4d_0.pdf#page=1',
    locator:
      'p. 1 · opening discussion of contralateral loudspeaker sound, room reflections and headphone playback',
  },
  {
    ...common,
    id: 'source-373',
    title: 'W3C · Web Audio API · Spatialization',
    edition:
      'Paul Adenot and Hongchan Choi, eds. · W3C Recommendation, 17 June 2021',
    url: 'https://www.w3.org/TR/2021/REC-webaudio-20210617/#Spatialization',
    locator:
      '§6.3.1 PannerNode equalpower, steps 2–5 for mono input · §6.3.2 HRTF Panning (Stereo Only), directional impulse responses',
  },
  {
    ...common,
    id: 'source-374',
    title:
      'Ruth Y. Litovsky, H. Steven Colburn, William A. Yost and Sandra J. Guzman · The precedence effect',
    edition:
      'Journal of the Acoustical Society of America 106(4), October 1999, pp. 1633–1654',
    url: 'https://www.ee.columbia.edu/~dpwe/papers/LitovCYG99-precedence.pdf#page=1',
    locator:
      'pp. 1633–1634 · introduction and Fig. 2, lead and lag, fusion, echo threshold, localization dominance and stimulus dependence',
  },
  {
    ...common,
    id: 'source-375',
    title:
      'R. Y. Litovsky and B. G. Shinn-Cunningham · Investigation of the relationship among three common measures of precedence: Fusion, localization dominance, and discrimination suppression',
    edition:
      'Journal of the Acoustical Society of America 109(1), January 2001, pp. 346–358 · DOI 10.1121/1.1328792',
    url: 'https://www.cmu.edu/dietrich/psychology/shinn/publications/pdfs/2001/2001jasa_litovsky.pdf#page=1',
    locator:
      'p. 346, abstract · six listeners, 1-ms bursts, distinction between reports of separate sounds and independent positions',
  },
  {
    ...common,
    id: 'source-376',
    title: 'Albert S. Bregman · Auditory Scene Analysis',
    edition:
      'Author’s manuscript for International Encyclopedia of the Social and Behavioral Sciences · McGill, Bregman archive copy',
    url: 'https://themusiclab.github.io/bregman-archive/pdf/2004_%20Encyclopedia-Soc-Behav-Sci.pdf#page=6',
    locator:
      'Manuscript pp. 3–6 · §1 Sequential Grouping, Fig. 1 and speed effects · §2 Simultaneous grouping, common onsets and harmonicity',
  },
  {
    ...common,
    id: 'source-377',
    title: 'Eric W. Weisstein · Shepard Tone',
    edition:
      'MathWorld—A Wolfram Resource · web edition consulted 15 December 2026',
    url: 'https://mathworld.wolfram.com/ShepardTone.html',
    locator:
      'Definition and mathematical construction after the spectrum · octave components, fixed envelope and reindexing after twelve semitones',
  },
  {
    ...common,
    id: 'source-378',
    title:
      'Stephanie Malek · Pitch Class and Envelope Effects in the Tritone Paradox Are Mediated by Differently Pronounced Frequency Preference Regions',
    edition:
      'Frontiers in Psychology 9 (2018), 1590 · DOI 10.3389/fpsyg.2018.01590',
    url: 'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.01590/full',
    locator:
      'Abstract and §1 Introduction, Fig. 1A–B · chroma, ambiguous height, fixed log-frequency envelope, proximity and tritone pairs',
  },
  {
    ...common,
    id: 'source-379',
    title: 'Diana Deutsch · Tritone Paradox',
    edition:
      'University of California San Diego · author’s web account consulted 15 December 2026',
    url: 'https://deutsch.ucsd.edu/psychology/pages.php?i=206',
    locator:
      'Opening paragraphs and Figs. 1–3 · 1986 report, opposite pitch classes and differing direction judgments within and across listeners',
  },
];
export default sources;
