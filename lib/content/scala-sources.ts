import type { Source } from './schema';

const common = {
  scopeId: 'tuning-systems',
  version: 1,
  locales: ['en'],
  prerequisites: [],
  reviewer: 'OpenAI Codex',
  verification: 'checked',
  checkedOn: '2026-12-15',
  evidence: ['docs/scala-study.md'],
} satisfies Partial<Source>;

const sources: Source[] = [
  {
    ...common,
    id: 'source-271',
    title: 'Manuel Op de Coul · Scala scale file format',
    edition: 'Stichting Huygens-Fokker · web edition © 2001–2026',
    url: 'https://www.huygens-fokker.org/scala/scl_format.html',
    locator:
      'The rules · description and count, pitch syntax and implicit 1/1, sample valid pitch lines, paragraph on keyboard mappings before Scale Archive',
  },
  {
    ...common,
    id: 'source-272',
    title: 'Scala help · scale degrees and keyboard mappings',
    edition: 'Stichting Huygens-Fokker · Scala 1.88 and 2.48',
    url: 'https://www.huygens-fokker.org/scala/help.htm',
    locator:
      'Scales, opening paragraphs · Pitches · EQUALTEMP · Introduction, equal 13 3 example · Mappings, paragraphs 1–5 and template · SHOW MAPPING, first two paragraphs',
  },
  {
    ...common,
    id: 'source-273',
    title: 'Manuel Op de Coul · Logarithmic Interval Measures',
    edition: 'Stichting Huygens-Fokker · web edition 2001–2023',
    url: 'https://www.huygens-fokker.org/docs/measures.html',
    locator:
      'Opening paragraphs on roots, exponents and adding intervals · cent, first two paragraphs · comma, discussion of 53 divisions',
  },
  {
    ...common,
    id: 'source-274',
    title: 'Scala Downloads · Scale Archive',
    edition: 'Stichting Huygens-Fokker · archive version 94, March 2026',
    url: 'https://www.huygens-fokker.org/scala/downloads.html',
    locator:
      'Scale Archive · version and date, link to the contents listing and descriptions of individual scale files',
  },
  {
    ...common,
    id: 'source-275',
    title:
      'Nora-Louise Müller · The Bohlen-Pierce Clarinet. Theoretical Aspects and Contemporary Applications',
    edition: 'Dissertation · Hochschule für Musik und Theater Hamburg, 2019',
    url: 'https://ediss.sub.uni-hamburg.de/bitstream/ediss/6335/1/Dissertation.pdf#page=10',
    locator:
      'Glossary and List of Abbreviations, p. i · tritave, 12-edo, 24div2, 13div3, 41-edo and the example of frequency ratios',
  },
];
export default sources;
