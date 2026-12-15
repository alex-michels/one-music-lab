import { pitchAtStep } from './staff';

/** A strict teaching profile. All notes have written octave 4 and occupy one layer. */
export type ScoreFormat = 'musicxml' | 'mei';
export type BarNote = Readonly<{
  letter: number;
  alter: number;
  ticks: number;
}>;
export type Bar = readonly BarNote[];
export const scoreLimit = 8192;

export class ScoreError extends Error {
  constructor(
    public readonly reason:
      | 'size'
      | 'encoding'
      | 'markup'
      | 'format'
      | 'structure'
      | 'pitch'
      | 'duration'
      | 'meter'
      | 'sign',
    public readonly position = 0,
  ) {
    super(reason);
  }
}
export async function readScoreFile(file: File) {
  if (file.size > scoreLimit) throw new ScoreError('size');
  try {
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
      await file.arrayBuffer(),
    );
  } catch {
    throw new ScoreError('encoding');
  }
}

const lengths = [
  { ticks: 16, type: 'half', dur: '2', dots: 0 },
  { ticks: 8, type: 'quarter', dur: '4', dots: 0 },
  { ticks: 12, type: 'quarter', dur: '4', dots: 1 },
  { ticks: 14, type: 'quarter', dur: '4', dots: 2 },
  { ticks: 4, type: 'eighth', dur: '8', dots: 0 },
  { ticks: 6, type: 'eighth', dur: '8', dots: 1 },
  { ticks: 2, type: '16th', dur: '16', dots: 0 },
];
const letters = 'CDEFGAB';
const signs = ['flat', 'natural', 'sharp'] as const;
const meiSigns = 'fns';
function details(note: BarNote, state: number[], index: number) {
  const { letter, alter, ticks } = note;
  if (
    !Number.isInteger(letter) ||
    letter < 0 ||
    letter > 6 ||
    ![-1, 0, 1].includes(alter)
  )
    throw new ScoreError('pitch', index + 1);
  const length = lengths.find((l) => l.ticks === ticks);
  if (!length) throw new ScoreError('duration', index + 1);
  const sign = state[letter] === alter ? null : signs[alter + 1];
  state[letter] = alter;
  return {
    ...length,
    step: letters[letter],
    pitch: pitchAtStep(letter - 2, 'treble', alter),
    sign,
  };
}
export function describeBar(bar: Bar) {
  if (!bar.length || bar.length > 8) throw new ScoreError('meter');
  const state = Array.from({ length: 7 }, () => 0);
  const notes = bar.map((note, index) => details(note, state, index));
  if (notes.reduce((sum, n) => sum + n.ticks, 0) !== 16)
    throw new ScoreError('meter');
  return notes;
}
type Written = ReturnType<typeof details>;

const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
const wrappers = {
  musicxml: [
    '<score-partwise version="4.0">\n  <part-list><score-part id="P1"><part-name>Music</part-name></score-part></part-list>\n  <part id="P1"><measure number="1">\n    <attributes><divisions>8</divisions><key><fifths>0</fifths></key>\n      <time><beats>2</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>',
    '  </measure></part>\n</score-partwise>',
  ],
  mei: [
    '<mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.1">\n  <meiHead><fileDesc><titleStmt><title>Music</title></titleStmt><pubStmt/></fileDesc></meiHead>\n  <music><body><mdiv><score>\n    <scoreDef keysig="0" meter.count="2" meter.unit="4">\n      <staffGrp><staffDef n="1" lines="5" clef.shape="G" clef.line="2"/></staffGrp>\n    </scoreDef>\n    <section><measure n="1"><staff n="1"><layer n="1">',
    '    </layer></staff></measure></section>\n  </score></mdiv></body></music>\n</mei>',
  ],
};
function writeNote(note: Written, format: ScoreFormat) {
  const {
    step,
    pitch: { accidental: alter },
    ticks,
    sign,
    dur,
    dots,
    type,
  } = note;
  if (format === 'mei') {
    const attr = sign ? 'accid' : 'accid.ges';
    return (
      '<note pname="' +
      step.toLowerCase() +
      '" oct="4" dur="' +
      dur +
      '"' +
      (dots ? ' dots="' + dots + '"' : '') +
      (sign || alter ? ' ' + attr + '="' + meiSigns[alter + 1] + '"' : '') +
      '/>'
    );
  }
  return (
    '<note><pitch><step>' +
    step +
    '</step>' +
    (alter ? '<alter>' + alter + '</alter>' : '') +
    '<octave>4</octave></pitch>' +
    '<duration>' +
    ticks +
    '</duration><type>' +
    type +
    '</type>' +
    '<dot/>'.repeat(dots) +
    (sign ? '<accidental>' + sign + '</accidental>' : '') +
    '</note>'
  );
}
export function writeBar(bar: Bar, format: ScoreFormat) {
  const [before, after] = wrappers[format];
  return [
    declaration,
    before,
    ...describeBar(bar).map((n) => '      ' + writeNote(n, format)),
    after,
  ].join('\n');
}

// Fold only whitespace between elements, attribute order and quotes. Never
// interpret a tree, URI, entity or instruction in the browser's document.
function compact(body: string) {
  return body
    .replace(/>[ \t\r\n]+</g, '><')
    .replace(
      /<([A-Za-z][\w.-]*)([^<>]*)>/g,
      (_, name: string, tail: string) => {
        const empty = tail.endsWith('/');
        const attrs = empty ? tail.slice(0, -1) : tail;
        const tokens: string[] = [];
        const field = /\s+([\w.-]+)\s*=\s*(?:"([\w.:/-]+)"|'([\w.:/-]+)')/y;
        let offset = 0;
        for (;;) {
          const match = field.exec(attrs);
          if (!match) break;
          tokens.push(' ' + match[1] + '="' + (match[2] ?? match[3]) + '"');
          offset = field.lastIndex;
        }
        if (attrs.slice(offset).trim()) throw new ScoreError('structure');
        // Duplicates remain visible. Exact header and note checks reject them.
        return '<' + name + tokens.sort().join('') + (empty ? '/>' : '>');
      },
    );
}
function musicNote(xml: string, position: number): BarNote {
  const match =
    /^<note><pitch><step>([A-G])<\/step>(?:<alter>(-?1)<\/alter>)?<octave>4<\/octave><\/pitch><duration>([1-9]\d?)<\/duration><type>([\w]+)<\/type>((?:<dot\/>)*)(?:<accidental>\w+<\/accidental>)?<\/note>$/.exec(
      xml,
    );
  if (!match) throw new ScoreError('structure', position);
  const [, step, alter, ticks, type, dots] = match;
  if (
    !lengths.some(
      (l) =>
        l.type === type &&
        l.ticks === Number(ticks) &&
        l.dots * 6 === dots.length,
    )
  )
    throw new ScoreError('duration', position);
  return {
    letter: letters.indexOf(step),
    alter: Number(alter ?? 0),
    ticks: Number(ticks),
  };
}
function meiNote(xml: string, position: number): BarNote {
  const match =
    /^<note(?: accid(?:\.ges)?="([fns])")?(?: dots="([12])")? dur="(\d+)" oct="4" pname="([a-g])"\/>$/.exec(
      xml,
    );
  if (!match) throw new ScoreError('structure', position);
  const [, inflection, dots, dur, step] = match;
  const length = lengths.find(
    (l) => l.dur === dur && l.dots === Number(dots ?? 0),
  );
  if (!length) throw new ScoreError('duration', position);
  return {
    letter: letters.indexOf(step.toUpperCase()),
    alter: meiSigns.indexOf(inflection ?? 'n') - 1,
    ticks: length.ticks,
  };
}

export function readBar(input: string): { bar: Bar; format: ScoreFormat } {
  if (
    input.length > scoreLimit ||
    new TextEncoder().encode(input).length > scoreLimit
  )
    throw new ScoreError('size');
  let body = input.replace(/^\uFEFF/, '');
  if (body.startsWith(declaration)) body = body.slice(declaration.length);
  if (/[^ -~\r\n\t]|[&]|<[!?]/.test(body)) throw new ScoreError('markup');
  const xml = compact(body.trim());
  const format = xml.startsWith('<score-partwise ')
    ? 'musicxml'
    : xml.startsWith('<mei ')
      ? 'mei'
      : null;
  if (!format) throw new ScoreError('format');
  const [before, after] = wrappers[format].map((part) => compact(part.trim()));
  if (!xml.startsWith(before) || !xml.endsWith(after))
    throw new ScoreError('structure');
  const contents = xml.slice(before.length, -after.length);
  const fragments =
    contents.match(
      format === 'mei' ? /<note [^<>]*\/>/g : /<note>.*?<\/note>/g,
    ) ?? [];
  if (fragments.join('') !== contents) throw new ScoreError('structure');
  if (fragments.length > 8) throw new ScoreError('meter');
  const bar = fragments.map((fragment, i) =>
    (format === 'mei' ? meiNote : musicNote)(fragment, i + 1),
  );
  describeBar(bar).forEach((note, i) => {
    if (compact(writeNote(note, format)) !== fragments[i])
      throw new ScoreError('sign', i + 1);
  });
  return { format, bar };
}
export function exchange(bar: Bar, format: ScoreFormat) {
  const text = writeBar(bar, format);
  const copy = readBar(text).bar;
  return {
    text,
    matches:
      copy.length === bar.length &&
      copy.every(
        (note, i) =>
          note.letter === bar[i].letter &&
          note.alter === bar[i].alter &&
          note.ticks === bar[i].ticks,
      ),
  };
}
