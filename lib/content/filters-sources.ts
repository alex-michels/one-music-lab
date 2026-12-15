import type { Source } from './schema';

const common = {
  scopeId: 'reference-context',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  verification: 'checked',
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/filters.md'],
} satisfies Partial<Source>;
const smith = {
  ...common,
  edition:
    'Introduction to Digital Filters with Audio Applications · author’s online edition at DSPRelated, consulted 2026-12-15',
};
const mcfee = {
  ...common,
  edition: 'Digital Signals Theory · online book, © 2020–2022',
};
const sources: Source[] = [
  {
    ...common,
    id: 'source-411',
    title: 'Miller Puckette · The Theory and Technique of Electronic Music',
    edition:
      'Author’s PDF, v0.11, draft dated 30 December 2006, World Scientific © 2007',
    url: 'https://msp.ucsd.edu/techniques/v0.11/book.pdf',
    locator:
      'pp. 14–15, Fig. 1.9 and following paragraph · pp. 23–24, More additive synthesis, Fig. 1.14 · §§8.1.1–8.1.2, pp. 224–226, Figs. 8.2–8.3 · §8.4.1, pp. 250–251, Fig. 8.24',
  },
  {
    ...smith,
    id: 'source-412',
    title: 'Julius O. Smith III · Finding the Frequency Response',
    url: 'https://www.dsprelated.com/freebooks/filters/Finding_Frequency_Response.html',
    locator:
      'Chapter 1, Figs. 1.5–1.7 · gain, phase difference, testing at a quarter of the sample rate and the LTI condition',
  },
  {
    ...smith,
    id: 'source-413',
    title: 'Julius O. Smith III · Elementary Filter Sections',
    url: 'https://www.dsprelated.com/freebooks/filters/Elementary_Filter_Sections.html',
    locator:
      'Appendix B, One-Zero, Figs. B.1–B.2 and equations between them, coefficient signs and response',
  },
  {
    ...mcfee,
    id: 'source-414',
    title: 'Brian McFee · Convolutional Filtering',
    url: 'https://brianmcfee.net/dstbook-site/content/ch10-convtheorem/Filtering.html',
    locator:
      '§10.2, opening convolution theorem · §§10.2.1–10.2.1.1, low-pass, high-pass by subtraction and moving averages, Fig. 10.1',
  },
  {
    ...mcfee,
    id: 'source-415',
    title: 'Brian McFee · Phase and group delay',
    url: 'https://brianmcfee.net/dstbook-site/content/ch10-convtheorem/Phase.html',
    locator:
      '§10.4, opening shift theorem · §10.4.2, Figs. 10.9–10.10, delay filters and phase unwrapping',
  },
  {
    ...common,
    id: 'source-416',
    title: 'Jeffrey Hass · Filters',
    edition:
      'Introduction to Computer Music, An Electronic Textbook · web edition © 2026',
    url: 'https://cmtext.com/synthesis/chapter4_filters.php',
    locator:
      'Chapter 4, §3, opening paragraphs, Lowpass, Highpass, Bandpass and cutoff frequency definitions',
  },
];
export default sources;
