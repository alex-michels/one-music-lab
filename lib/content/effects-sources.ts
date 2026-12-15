import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  locales: ['en'],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/effects.md'],
} satisfies Partial<Source>;
const sources: Source[] = [
  {
    ...common,
    id: 'source-451',
    title: 'Robert Bristow-Johnson · Audio EQ Cookbook',
    edition: 'W3C Working Group Note, 8 June 2021 · edited by Raymond Toy',
    url: 'https://www.w3.org/TR/2021/NOTE-audio-eq-cookbook-20210608/',
    locator:
      'Biquad transfer function and direct form · definitions of A, ω₀ and α for Q · peakingEQ coefficient set',
  },
  {
    ...common,
    id: 'source-452',
    title:
      'Dimitrios Giannoulis, Michael Massberg and Joshua D. Reiss · Digital Dynamic Range Compressor Design — A Tutorial and Analysis',
    edition:
      'Journal of the Audio Engineering Society, vol. 60, no. 6, June 2012, pp. 399–408',
    url: 'https://joshreiss.github.io/documents/2012/GiannoulisMassbergReiss-dynamicrangecompression-JAES2012.pdf',
    locator:
      'p. 400, threshold, ratio and time controls · §2.2 eq. (3), p. 401 · §§2.3 and 2.3.1, p. 401 · §2.3.4 eq. (16), p. 403',
  },
  {
    ...common,
    id: 'source-453',
    title: 'Julius O. Smith III · Comb Filters',
    edition:
      'Physical Audio Signal Processing, author’s online edition at DSPRelated, consulted 15 December 2026',
    url: 'https://www.dsprelated.com/freebooks/pasp/Comb_Filters.html',
    locator:
      'Fig. 2.23 and the difference equation of the feedforward comb filter · direct and delayed paths',
  },
  {
    ...common,
    id: 'source-454',
    title: 'Audio Engineering Society · Loudness Basics',
    edition: 'AES Loudness Project, online edition consulted 15 December 2026',
    url: 'https://aes.org/resources/audio-topics/loudness-project/loudness-basics/',
    locator:
      'The Other Element of Loudness — Frequency Weighting · Combining The Elements of Time and Frequency For Loudness Measurement, K-weighting and block selection',
  },
  {
    ...common,
    id: 'source-455',
    title:
      'Steven W. Smith · The Scientist and Engineer’s Guide to Digital Signal Processing',
    edition: 'Author’s online edition, consulted 15 December 2026',
    url: 'https://www.dspguide.com/ch6/3.htm',
    locator:
      'Chapter 6, The Input Side Algorithm, Fig. 6-5 and the explanation of scaled and shifted copies',
  },
];
export default sources;
