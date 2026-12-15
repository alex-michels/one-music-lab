import type { Source } from './schema';

const common = {
  version: 1,
  scopeId: 'reference-context',
  prerequisites: [],
  verification: 'checked' as const,
  reviewer: 'OpenAI Codex',
  checkedOn: '2026-12-15',
  evidence: ['docs/midi.md'],
};
const sources: Source[] = [
  {
    ...common,
    id: 'source-471',
    locales: ['en'],
    title: 'The MIDI Association · MIDI 1.0 Messages',
    edition:
      'Online message summary, updated by the MIDI Manufacturers Association, undated',
    locator:
      'Table 1 · Channel Voice Messages · Note On, Note Off, Channel Pressure, Control Change and Pitch Bend Change',
    url: 'https://midi.org/summary-of-midi-1-0-messages',
  },
  {
    ...common,
    id: 'source-472',
    locales: ['en'],
    title: 'The MIDI Association · MIDI 1.0 Control Change Messages',
    edition: 'Online controller tables, undated',
    locator:
      'Table 3a Registered Parameter Numbers · selection steps 1–3 and row 00H 00H Pitch Bend Sensitivity',
    url: 'https://midi.org/midi-1-0-control-change-messages',
  },
  {
    ...common,
    id: 'source-473',
    locales: ['en'],
    title: 'The Complete MIDI 1.0 Detailed Specification',
    edition:
      'MIDI Manufacturers Association · third edition, document version 96.1, 1996 · copy at Carleton College',
    locator:
      'MIDI and Wavetable Synthesis Tutorial pp. 8–9, Running Status and MIDI Sequencers and Standard MIDI Files · Standard MIDI Files 1.0, Calculating Delta Times, division 96 and 500000 µs per quarter',
    url: 'https://people.carleton.edu/~jellinge/cs312_w2020/pdf/_complete_midiSpec1_0.pdf',
  },
  {
    ...common,
    id: 'source-474',
    locales: ['en'],
    title: 'MIDI Polyphonic Expression (MPE) Specification',
    edition:
      'MMA and AMEI · M1-100-UM v1.1, 2022-04-14 · PDF hosted by VCV Community',
    locator:
      '§2.2.1 Lower and Upper Zone · §§2.2.5–6 Pitch Bend Sensitivity and Pitch Bend · §2.4 initial state · Appendix C.2–C.6, pp. 24–25, example sender and receiver arithmetic',
    url: 'https://community.vcvrack.com/uploads/short-url/d96VkDiPYCVqyBTk2JOjzv82oAJ.pdf#page=14',
  },
  {
    ...common,
    id: 'source-475',
    locales: ['en'],
    title:
      'The MIDI Association · The v1.1 Update to the MIDI Polyphonic Expression Specification',
    edition: 'Release announcement, 2022-05-01',
    locator:
      'First two paragraphs · v1.0 in January 2018 and the 2022 clarification of implementation rules in section 2',
    url: 'https://midi.org/the-midi-association-announces-the-v1-1-update-to-the-midi-polyphonic-expression-mpe-specification',
  },
  {
    ...common,
    id: 'source-476',
    locales: ['en'],
    title: 'Universal MIDI Packet (UMP) Format and MIDI 2.0 Protocol',
    edition: 'MMA and AMEI · M2-104-UM v1.1.2, 2023-10-27 · AMEI publication',
    locator:
      '§7.4.2 Velocity · §7.4.5 Per-Note Management · §§7.4.11–13, figures 66–68 · message layout table p. 119, MIDI 2.0 Channel Voice rows 6, 8 and 9',
    url: 'https://amei-music.github.io/midi2.0-docs/amei-pdf/M2-104-UM_v1-1-2_UMP_and_MIDI_2-0_Protocol_Specification.pdf#page=57',
  },
  {
    ...common,
    id: 'source-477',
    locales: ['en'],
    title: 'The MIDI Association · MIDI Tuning (Updated Specification)',
    edition: 'Online description of CA-020, CA-021 and RP-020, undated',
    locator:
      'Summary following the list of addenda · Bulk Tuning Dump, Single-note Tuning Change, 128-key and repeating Scale/Octave tuning',
    url: 'https://midi.org/midi-tuning-updated-specification',
  },
  {
    ...common,
    id: 'source-478',
    locales: ['en'],
    title:
      'The MIDI Association · MIDI 1.0 Universal System Exclusive Messages',
    edition: 'Online SysEx tables, undated',
    locator:
      'MIDI Tuning Standard rows 08 · non-real time and real time, sub-IDs 02, 07, 08 and 09',
    url: 'https://midi.org/midi-1-0-universal-system-exclusive-messages',
  },
  {
    ...common,
    id: 'source-479',
    locales: ['en'],
    title: 'Chris Donahue · Steps and pitch',
    edition:
      'Carnegie Mellon University · Introduction to Computer Music, online 2026',
    locator:
      '§4.1 · Definition 11 Pitch and figure 10 · MIDI pitch 69 as an A4 reference and the twelve-step frequency conversion',
    url: 'https://www.cs.cmu.edu/~15322/book/ch04/01.html',
  },
  {
    ...common,
    id: 'source-480',
    locales: ['en'],
    title: 'Ableton · Editing MIDI',
    edition: 'Live Reference Manual, version 12, online',
    locator:
      '§10.1 item 3 time and pitch axes · §§10.5.4–5 position and length · §10.5.12 Editing Velocities',
    url: 'https://www.ableton.com/en/manual/editing-midi/',
  },
];
export default sources;
