import type { Source } from './schema';

const checked = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/modes.md'],
};

const sources: Source[] = [
  {
    ...checked,
    id: 'source-331',
    locales: ['en'],
    title:
      'Daniel A. Russell · Vibrational Modeshapes of a Rectangular Membrane (fixed at the edges)',
    edition: 'The Pennsylvania State University · rewritten 2018-10-18',
    locator:
      'Opening equations for shape and frequency · Integer Frequency Ratios · Degenerate Modes',
    url: 'https://www.acs.psu.edu/drussell/Demos/rect-membrane/rect-mem.html',
  },
  {
    ...checked,
    id: 'source-332',
    locales: ['en'],
    title: 'Arthur W. Leissa · Vibration of Plates',
    edition:
      'NASA SP-160 · Scientific and Technical Information Division, 1969',
    locator:
      'Chapter 4, §4.1 · four simply supported sides · pp. 43–44, equations (4.18)–(4.20)',
    url: 'https://ntrs.nasa.gov/api/citations/19700009156/downloads/19700009156.pdf#page=52',
  },
  {
    ...checked,
    id: 'source-333',
    locales: ['en'],
    title: 'National Museum of American History · Chladni Plates',
    edition: 'Smithsonian Institution · online collection, undated',
    locator:
      'Opening two paragraphs · Supporting Artifacts, Chladni Plate PH*2010.3095.097, second descriptive paragraph about bowing and sand collecting at nodes',
    url: 'https://amhistory.si.edu/science/chladni.htm',
  },
  {
    ...checked,
    id: 'source-334',
    locales: ['en'],
    title:
      'Jens Holger Rindel · A Note on Modal Reverberation Times in Rectangular Rooms',
    edition:
      'Acta Acustica united with Acustica 102 (2016), 600–603 · DOI 10.3813/AAA.918977',
    locator:
      '§2 Directions of sound propagation · equations (1) and (2) for rigid boundaries, axial modes after (3c)',
    url: 'https://odeon.dk/pdf/A26-ActaAcustica_102_2016_Rindel.pdf',
  },
  {
    ...checked,
    id: 'source-335',
    locales: ['en'],
    title: 'Robert Maher · Reverb Topics',
    edition: 'Montana State University · EELE 217, Fall 2019',
    locator:
      'Basic Considerations for Reverberation · first paragraph on the source stopping, the 60 dB drop and frequency dependence',
    url: 'https://www.montana.edu/rmaher/eele217_fl19/lectures/lecture_12a.html',
  },
  {
    ...checked,
    id: 'source-336',
    locales: ['en'],
    title:
      'James Traer and Josh H. McDermott · Statistics of natural reverberation enable perceptual separation of sound and space',
    edition: 'PNAS 2016 · figures and captions, MIT Computational Audition Lab',
    locator:
      'Figure 1 A, C, E–F · direct sound, reflections, impulse response and convolution · Figure 3 D–G · decay by frequency band',
    url: 'https://mcdermottlab.mit.edu/Reverb/ReverbFigures.html',
  },
  {
    ...checked,
    id: 'source-337',
    locales: ['en'],
    title: 'Chris Donahue · Impulse response',
    edition:
      'Carnegie Mellon University · Introduction to Computer Music, online 2026',
    locator:
      '§9.4 · Designing impulse responses, identity and delay rows · Real-world impulse responses, first two paragraphs on linear time-invariant filtering and reverb',
    url: 'https://www.cs.cmu.edu/~15322/book/ch09/04.html',
  },
  {
    ...checked,
    id: 'source-338',
    locales: ['en'],
    title: 'Daniel A. Russell · Vibrational Modes of a Circular Membrane',
    edition:
      'The Pennsylvania State University · 1998, animations revised 2018, HTML revised 2025',
    locator:
      'Opening notation note for (d,c) · The (0,1) Mode and The (1,1) Mode on a struck timpani head',
    url: 'https://www.acs.psu.edu/drussell/Demos/MembraneCircle/Circle.html',
  },
];
export default sources;
