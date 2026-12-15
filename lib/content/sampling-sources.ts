import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/sampling.md'],
};

function chapter(
  id: string,
  name: string,
  locator: string,
  path: string,
): Source {
  return {
    ...common,
    id,
    locales: ['en'],
    title: `Brian McFee · Digital Signals Theory · ${name}`,
    edition: 'Online book, © 2020–2022',
    locator,
    url: `https://brianmcfee.net/dstbook-site/content/${path}.html`,
  };
}

const sources: Source[] = [
  chapter(
    'source-391',
    'Aliasing',
    '§§2.2.1–2.2.3 · equation (2.3), figure 2.3 and proof of Theorem 2.1 with the sampled cosine',
    'ch02-sampling/Aliasing',
  ),
  chapter(
    'source-392',
    'The Nyquist-Shannon sampling theorem',
    '§§2.3.2–2.3.4.2 · Theorem 2.2, history note, low-pass filtering before sampling, real-signal symmetry, equation (2.5) and Nyquist frequency',
    'ch02-sampling/Nyquist',
  ),
  {
    ...common,
    id: 'source-393',
    locales: ['en'],
    title: 'Chris Donahue · Quantization and decibels',
    edition:
      'Carnegie Mellon University · Introduction to Computer Music, online 2026',
    locator:
      '§7.4 · How many bits are enough? · sample spacing, bit depth and approximate dynamic range per bit',
    url: 'https://www.cs.cmu.edu/~15322/book/ch07/04.html',
  },
  {
    ...common,
    id: 'source-394',
    locales: ['en'],
    title: 'Walt Kester · Taking the Mystery out of the Infamous Formula',
    edition: 'Analog Devices · MT-001 tutorial, 2009',
    locator:
      'Introduction · equations (5)–(9) and paragraph following (9) · full-scale sine, ideal converter and complete Nyquist bandwidth',
    url: 'https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf',
  },
  {
    ...common,
    id: 'source-395',
    locales: ['en'],
    title:
      'Robert A. Wannamaker, Stanley P. Lipshitz, John Vanderkooy and J. Nelson Wright · A Theory of Non-Subtractive Dither',
    edition:
      'Author-hosted manuscript, version with numbered theorems, undated',
    locator:
      'Abstract · §§3.3–3.4, p. 36, Theorems 5 and 6 on triangular dither, two independent uniform variates and the first two error moments',
    url: 'https://www.robertwannamaker.com/writings/ieee.pdf#page=36',
  },
  chapter(
    'source-396',
    'The Discrete Fourier Transform',
    '§§5.5.2–5.5.2.1 · Definition 5.2, equations (5.11)–(5.12), facts 1–4, frequency index and magnitude',
    'ch05-fourier/DFT',
  ),
  chapter(
    'source-397',
    'Radix-2 Cooley-Tukey',
    '§8.2.3 · A radix-2 algorithm, even and odd transforms and their combination · §8.2.3.1 Time analysis',
    'ch08-fft/FFT',
  ),
  chapter(
    'source-398',
    'Spectral leakage and windowing',
    '§6.4.1 · Definition 6.2, periodic Hann window and its history · §6.4.2 and §6.4.2.1 · figures 6.11–6.12, sidelobes and width of peaks',
    'ch06-dft-properties/Leakage',
  ),
  chapter(
    'source-399',
    'Defining the STFT',
    '§9.2 · figure 9.3 and §§9.2.3–9.2.5 · frame length, hop size, windowing and time-frequency trade-off',
    'ch09-stft/STFT',
  ),
  {
    ...common,
    id: 'source-400',
    locales: ['en'],
    title:
      'Steven W. Smith · The Scientist and Engineer’s Guide to Digital Signal Processing · The Sampling Theorem',
    edition: 'California Technical Publishing · online book, © 1997–2026',
    locator:
      'Chapter 3 · opening definition of reconstruction, figure 3-3 b–d and the 2000 samples/s example',
    url: 'https://www.dspguide.com/ch3/2.htm',
  },
  {
    ...common,
    id: 'source-401',
    locales: ['en'],
    title:
      'Steven W. Smith · The Scientist and Engineer’s Guide to Digital Signal Processing · Analog Filters for Data Conversion',
    edition: 'California Technical Publishing · online book, © 1997–2026',
    locator:
      'Chapter 3 · figure 3-7, input low-pass filter · figure 3-12 and discussion of finite roll-off',
    url: 'https://www.dspguide.com/ch3/4.htm',
  },
];
export default sources;
