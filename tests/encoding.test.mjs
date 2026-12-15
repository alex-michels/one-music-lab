import { test, expect, vi } from 'vitest';
import {
  examples,
  encodingListening,
  playBar,
  encodingQuestion,
} from '../lib/encoding.ts';
import {
  describeBar,
  readBar,
  readScoreFile,
  scoreLimit,
  ScoreError,
  writeBar,
  exchange,
} from '../lib/score-exchange.ts';
import { planListenStep } from '../lib/lesson-listening.ts';
import { localTextSchema, sourceSchema } from '../lib/content/schema.ts';
import content from '../lib/content/topics/encoding.ts';
import sources from '../lib/content/encoding-sources.ts';
const [a, b, c, d] = examples.map((e) => e.bar);
const xml = writeBar(a, 'musicxml');
const mei = writeBar(a, 'mei');
const pair = writeBar(c, 'mei');
const repeated = writeBar(c, 'musicxml');
const [half] = [{ letter: 0, alter: 0, ticks: 16 }];

test('N06 connects exchange and engraving. The source list includes the two reference specifications, typography and XML grammar.', () => {
  expect(content.topic.roadmapIds).toEqual(['141', '142']);
  expect(content.topic.prerequisites).toEqual(['staff', 'listening-context']);
  expect(content.lesson.prerequisites).toEqual(['ensemble', 'durations']);
  for (const entry of sources) {
    expect(sourceSchema.parse(entry).verification).toBe('checked');
    expect(entry.evidence).toContain('docs/encoding.md');
    expect(content.exercises[0].sourceIds).toContain(entry.id);
  }
  expect(content.concepts.map((c) => c.title.ru)).toEqual(
    expect.arrayContaining([
      'Формат MusicXML',
      'Формат MEI',
      'Нотная гравировка',
    ]),
  );
  expect(
    content.lesson.paragraphs.some((p) => p.ruMarkup?.includes('[[до-диез]]')),
  ).toBe(true);
});

test('The MusicXML voice carries its own duration, printed dots and cancellation. MEI records base values and a written natural.', () => {
  expect(xml).toContain('<measure number="1">');
  expect(xml).toContain('<divisions>8</divisions>');
  expect(xml).toContain('<beats>2</beats><beat-type>4</beat-type>');
  expect(xml).toContain(
    '<step>F</step><alter>1</alter><octave>4</octave></pitch><duration>6</duration><type>eighth</type><dot/><accidental>sharp</accidental>',
  );
  expect(xml).toContain(
    '<step>F</step><octave>4</octave></pitch><duration>8</duration><type>quarter</type><accidental>natural</accidental>',
  );
  expect(mei).toContain(
    'xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.1"',
  );
  expect(mei).toContain('meter.count="2" meter.unit="4"');
  expect(mei).toContain('<note pname="f" oct="4" dur="8" dots="1" accid="s"/>');
  expect(mei).toContain('<note pname="f" oct="4" dur="4" accid="n"/>');
  expect(writeBar(b, 'musicxml')).toContain(
    '<duration>14</duration><type>quarter</type><dot/><dot/><accidental>flat</accidental>',
  );
  expect(writeBar(b, 'mei')).toContain('dur="4" dots="2" accid="f"');
  expect(repeated.match(/<alter>1/g)).toHaveLength(2);
  expect(repeated.match(/<accidental>sharp/g)).toHaveLength(1);
  expect(pair).toContain('accid.ges="s"');
  expect(describeBar(c).map((n) => n.sign)).toEqual(['sharp', null, 'natural']);
  expect(describeBar(d).map((n) => n.pitch.midi)).toEqual([61, 61]);
  expect(describeBar(d).map((n) => n.pitch.letter)).toEqual([0, 1]);
});
test('Both conversions preserve every supported duration and spelling, including opposite alterations and 8 short events.', () => {
  const short = Array.from({ length: 8 }, (_, i) => ({
    letter: i % 7,
    alter: i % 2 ? 1 : -1,
    ticks: 2,
  }));
  for (const bar of [
    a,
    b,
    c,
    d,
    [half],
    [
      { ...half, ticks: 12 },
      { ...half, ticks: 4 },
    ],
    short,
  ]) {
    for (const format of ['musicxml', 'mei']) {
      const result = exchange(bar, format);
      expect(result.matches).toBe(true);
      expect(result.text).not.toContain('DOCTYPE');
      expect(readBar(result.text)).toEqual({ format, bar });
      const other = format === 'mei' ? 'musicxml' : 'mei';
      expect(readBar(writeBar(readBar(result.text).bar, other))).toEqual({
        format: other,
        bar,
      });
    }
  }
  for (const alter of [-1, 0, 1])
    for (let letter = 0; letter < 7; letter++) {
      const bar = [{ ...half, letter, alter }];
      expect(readBar(writeBar(bar, 'musicxml')).bar).toEqual(bar);
      expect(readBar(writeBar(bar, 'mei')).bar).toEqual(bar);
    }
});
test('Whitespace, attribute order, BOM and XML quote styles have no musical effect', () => {
  const shuffled = mei.replace(
    'pname="g" oct="4" dur="16"/>',
    "dur = '16'   oct='4' pname='g' />",
  );
  expect(readBar('\uFEFF' + shuffled.replaceAll('\n', '\r\n')).bar).toEqual(a);
  expect(
    readBar(xml.slice(xml.indexOf('<score-partwise')).replaceAll('><', '>\t<'))
      .bar,
  ).toEqual(a);
  expect(readBar(mei.padEnd(scoreLimit)).bar).toEqual(a);
});
function reject(text, reason, position = 0) {
  expect(() => readBar(text)).toThrow(ScoreError);
  try {
    readBar(text);
  } catch (error) {
    expect(error).toMatchObject({ reason, position });
  }
}
test('Only the bounded literal teaching grammar is accepted. No URI, declaration or extra data is interpreted.', () => {
  reject('', 'format');
  reject(xml.replaceAll('score-partwise', 'score-timewise'), 'format');
  reject(mei.replaceAll('<mei ', '<root '), 'format');
  reject(xml.padEnd(scoreLimit + 1), 'size');
  reject(mei.padEnd(scoreLimit - 1) + 'ё', 'size');
  for (const text of [
    '<!DOCTYPE mei>',
    '<!-- comment -->',
    '<?other?>',
    '&copy;',
    '\u0000',
    '\u00a0',
  ]) {
    reject(text + mei.slice(mei.indexOf('<mei ')), 'markup');
  }
  for (const input of [
    mei.replace('5.1', '5.0'),
    mei.replace(
      'http://www.music-encoding.org/ns/mei',
      'https://example.invalid/',
    ),
    mei.replace('meter.unit="4"', 'meter.unit="8"'),
    mei.replace('layer n="1"', 'layer n="1" n="1"'),
    mei.replace('clef.line="2"', 'clef.line="2" href="file:local"'),
    mei.replace('clef.line="2"', 'clef.line="2"class="q"'),
    mei.replace('pname="f"', 'pname=f'),
    mei.replace('Music', 'Other'),
    mei.replace('</layer>', '<rest dur="2"/></layer>'),
    xml.replace('id="P1"', 'id="P2"'),
    xml.replace('8</divisions>', '16</divisions>'),
    xml.replace('</part>', '</part><extra/>'),
    xml.replace('<note>', '<note test="x">'),
    mei.replace('pname="f"', 'pname="f" /> <other pname="c"'),
    mei + '</mei>',
    mei.replace('<music>', '<music><body>'),
  ])
    reject(input, 'structure');
  for (const bad of [
    mei.replace('oct="4"', 'oct="3"'),
    mei.replace('accid="s"', 'accid="ss"'),
    mei.replace('oct="4"', 'oct="4" oct="4"'),
    mei.replace('pname="f"', 'pname="h"'),
    mei.replace('oct="4"', 'oct="4" facs="ref"'),
    xml.replace('<step>F', '<step>H'),
    xml.replace('<alter>1', '<alter>-2'),
    xml.replace('<pitch>', '<chord/><pitch>'),
    xml.replace('<octave>4', '<octave>5'),
    xml.replace('<duration>6', '<duration>06'),
  ])
    reject(bad, 'structure', 1);
});
test('Reject inconsistencies in rhythm or sign memory and locate the first bad note', () => {
  reject(xml.replace('duration>6', 'duration>4'), 'duration', 1);
  reject(xml.replace('type>16th', 'type>eighth'), 'duration', 2);
  reject(mei.replace('dur="8"', 'dur="32"'), 'duration', 1);
  reject(mei.replace('dur="16"', 'dur="8"'), 'meter');
  reject(mei.replace(' dots="1"', ''), 'meter');
  reject(xml.replace(/<note>.*<\/note>/gu, ''), 'meter');
  reject(
    mei.replace(
      '</layer>',
      '<note pname="c" oct="4" dur="16"/>'.repeat(7) + '</layer>',
    ),
    'meter',
  );
  reject(xml.replace('<accidental>natural</accidental>', ''), 'sign', 3);
  reject(pair.replace('accid.ges="s"', 'accid="s"'), 'sign', 2);
  reject(pair.replace(' accid.ges="s"', ''), 'sign', 2);
  reject(pair.replace('accid="s"', 'accid.ges="s"'), 'sign', 1);
  reject(repeated.replace('<accidental>sharp', '<accidental>flat'), 'sign', 1);
  for (const invalid of [
    { letter: -1 },
    { letter: 0.5 },
    { letter: 7 },
    { alter: 2 },
    { alter: '1' },
  ])
    expect(() => writeBar([{ ...half, ...invalid }], 'mei')).toThrow('pitch');
  expect(() => playBar([{ ...half, ticks: 0 }], examples[0].label)).toThrow(
    'duration',
  );
  expect(() => describeBar([])).toThrow('meter');
});
test('Reject large files before reading and report invalid UTF-8 without replacing characters', async () => {
  const arrayBuffer = vi.fn();
  await expect(readScoreFile({ size: 8193, arrayBuffer })).rejects.toThrow(
    'size',
  );
  expect(arrayBuffer).not.toHaveBeenCalled();
  await expect(
    readScoreFile(new Blob([Uint8Array.of(0xff, 0xff)])),
  ).rejects.toThrow('encoding');
  const accepted = await readScoreFile(
    new Blob(['\uFEFF', mei.padEnd(scoreLimit - 3)]),
  );
  expect(readBar(accepted).bar).toEqual(a);
});
test('One second per bar, no sound outside the gates. The same key has identical waves for the two spellings.', () => {
  const plans = encodingListening.map(planListenStep);
  for (const {
    total,
    sample: { sampleRate, pcm },
  } of plans) {
    expect(total).toBe(1);
    expect(sampleRate).toBe(12000);
    expect(pcm.length).toBe(12000);
    expect(Math.max(...pcm)).toBeCloseTo(0.26, 2);
    expect(Math.min(...pcm)).toBeCloseTo(-0.26, 2);
  }
  const first = plans[0].sample.pcm;
  for (const i of [0, 4499, 4500, 5999, 6000, 11999])
    expect(Math.abs(first[i])).toBe(0);
  const doubles = plans[3].sample.pcm;
  expect(doubles.slice(0, 6000)).toEqual(doubles.slice(6000));
  const a440 = playBar([{ ...half, letter: 5 }], examples[0].label).synth().pcm;
  expect(
    a440.filter((sample, i) => sample > 0 && a440[i - 1] <= 0),
  ).toHaveLength(440);
});
test('Exercises distinguish units, repeated signs, spelling, spacing and reader limitations. Hints remain useful after changing the divisions scale.', () => {
  const tasks = Array.from({ length: 24 }, (_, i) => encodingQuestion(i));
  expect(tasks.slice(0, 8).map((q) => q.options[q.answer].label.ru)).toEqual([
    '6',
    'alter = 1',
    'Одна шестнадцатая',
    'Нет',
    'Расстановка нот',
    'duration → 6',
    'Вне учебного профиля',
    'accid="n"',
  ]);
  expect(tasks[8].options[tasks[8].answer].label.en).toBe('12');
  expect(tasks[16].options[tasks[16].answer].label.en).toBe('18');
  for (const q of tasks) {
    for (const text of [
      q.prompt,
      ...q.hints,
      ...q.options.flatMap((o) => [o.label, o.feedback]),
    ])
      localTextSchema.parse(text);
    for (const lang of ['en', 'ru', 'de']) {
      expect(q.hints[0][lang]).not.toBe(q.hints[1][lang]);
      expect(new Set(q.options.map((o) => o.label[lang])).size).toBe(2);
      expect(new Set(q.options.map((o) => o.feedback[lang])).size).toBe(2);
    }
  }
  for (const bad of [-1, 0.2, Infinity, NaN])
    expect(() => encodingQuestion(bad)).toThrow(RangeError);
});
