# OML — One Music Lab

A music and sound learning workspace prototype in English, Russian and German.

The project was renamed from Open Music Lab to **One Music Lab** in September
2026. The owner has registered **onemusiclab.org** as the future public address;
**Public launch is blocked** until the Germany/EU compliance and rights review
in ROADMAP P10 is complete and the owner explicitly authorizes publication.
Private VPS staging uses loopback and an SSH tunnel. DNS and public HTTPS remain
pending. The page metadata uses
`https://onemusiclab.org/` as its canonical URL. The GitHub repository is
`alex-michels/one-music-lab`.
The OML abbreviation, saved language preference, and WAV filename prefix remain
compatible with the existing prototype.

**Finding your place and hearing the lesson:** the navigation panel shows the
whole course as a map — sections, chapters, lessons, the lesson you are in and
your own *worked through* markers — and the Read index opens with the lesson to
continue. Every lesson leads through its topic: the question it answers, the
explanation, one example step by step, the rule at a glance, a card to try and
hear it, a common mix-up, an exercise and what to keep. The buttons on that
**Try it in the lab** card play the sounds the lesson describes without leaving
the page, beside the text on a wide screen; a lesson's Play view repeats its
task above the instrument. The top bar stays in view with the language and the
light, dark or device theme. See the [learning shell guide](docs/learning-shell.md)
for use, sound limits, accessibility and evidence.

**Learning data** at the end of every page saves your current position,
personal lesson markers, graded theory/Drill answer counts, language, theme,
navigation width and main laboratory settings in this browser. Open it to export
a JSON backup, import one with a replacement confirmation, or reset everything
with confirmation. Returning without a specific lesson link resumes your last
position; restored instruments remain silent until you play them. There is no
account, database, cloud synchronization or upload. Browser profiles and site
addresses have separate storage; export before changing either or clearing site
data. See [local learning data](docs/local-learning-data.md) for scope, recovery,
format versions and limitations.

**Practice feedback (№539):** Read and Drill offer two optional hints, explain
errors and queue a changed example after three further completed questions.
Play → Intervals tracks hearing separately and transposes later checks.
Play → Chords → Try a challenge offers three explicit self-assessment criteria
for your creative experiment. Learning data distinguishes attempts with/without
hints and creative reflection; these are observations, not a mastery certificate.
Version-1 backups migrate to version 2 without losing existing work.
See [practice feedback](docs/practice-feedback.md) for use, sources and limits.

Original code is **Apache-2.0**; original educational content is **CC BY 4.0**.
See [LICENSE](LICENSE), [CONTENT-LICENSE.md](CONTENT-LICENSE.md) and
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). Paid hosted services or optional
features may be offered without withdrawing the rights granted by these licenses.

The [roadmap](ROADMAP.md) is a checklist grouped by subject, with permanent task
numbers: ask for “task 003” to work on note and octave names. It is the only
completion register. The [roadmap guide](docs/roadmap-guide.md) maps the original
511 topic IDs and 128 modules to these numbers and links to the requirements,
sources, engineering evidence and historical audit. Each learning topic must
pass [gate G](docs/release-criteria.md); publication has a separate checklist item
and still requires the owner's authorization.

## Included

**Start here for self-study.** Open `/#/ru/t/sound/read` locally. Compare wave
height and spacing without playing audio, try the [listening precautions](docs/first-sound.md),
then follow the next lesson to find keys and count repeated sounds on the
[interactive keyboard](docs/keyboard-foundations.md). Replace `ru` with `en`
or `de` for the other editions. All 50 lessons have dedicated practice.
The [37 topic studies and teaching review](docs/foundation-practice.md)
explain what you can check yourself. These self-checks are separate from the
saved notation, ear training and creative work records.
Use [the metre comparison](docs/metre-lab.md) to group the same six notes
in different ways. In [rhythmic dictation](docs/rhythm-dictation.md), open
`/#/ru/t/beat-division/drill`, listen to two count-in clicks and transcribe
one bar in 2/4. Play your answer, compare your score with a diagram or
work through all 16 bars without sound. At 0% volume the lessons omit
playback controls and dictation shows its diagram. Change the volume in
the Sound lab to hear examples again. In the tuning lesson, [match two pure tones](docs/beat-tuning.md)
by listening for beats or following the amplitude envelope without audio.
In chapter four, use the workshops on [intervals](docs/interval-workshop.md),
[scales](docs/scale-workshop.md) and [triads](docs/triad-workshop.md) in Read
and Drill. Then open [How a phrase ends](docs/cadences.md) at
`/#/ru/t/cadences/read`. The lab compares four cadences in 15 major and 15
minor keys. Hear each outside voice or reconstruct the bass from memory.
The lab checks the notes of your answer. Your impression of finality is yours to describe.

Open chapter five at `/#/ru/c/making-music/read`. Vary a [motive](docs/motives.md),
shape two phrases in [song form](docs/song-form.md) and choose a passage
to practise. The [practice diary](docs/practice-plan.md) only stores entries
you save on this device. Export or erase them in the diary itself. Profile
backup and reset are separate. Finish with [melodic transcription](docs/ear-copy.md).
In chapter six, change one partial or the attack in the [timbre workshop](docs/timbre-workshop.md),
then compare [what you heard with a musician’s account](docs/listening-context.md).

Chapter seven at `/#/ru/c/tuning-systems/read` starts with
[beats and roughness](docs/beats.md). Compare thirds in
[historical tunings](docs/temperaments.md), then try an octave in 19 steps,
a 3∶1 period and a keyboard with missing keys. The [Scala lab](docs/scala.md)
includes examples and reads local `.scl` and `.kbm` files separately. No upload
or MIDI hardware is needed.

Chapter eight follows [strings](docs/strings.md) and [air columns](docs/resonance.md)
to [vibrating surfaces, room modes and reflections](docs/modes.md).
In chapter nine compare [what is in the signal](docs/hearing.md) with
[what you hear in space](docs/spatial.md). Each experiment includes
numbers or a diagram for a silent comparison. These exercises cannot
establish a hearing threshold.

Chapter ten at `/#/ru/c/digital-audio/read` starts with
[sampling and spectrum analysis](docs/sampling.md). Set the partials
in a [filter exercise](docs/filters.md), build and compare
[synthesizer patches](docs/synthesis.md), then match two versions of
a phrase by RMS in the [effects rack](docs/effects.md). Follow the
events in the [virtual MIDI sequencer](docs/midi.md) without a hardware
controller or device permissions.

Chapter eleven pairs [syncopation and accent](docs/accents.md) with
[written and sounding pitch in an ensemble](docs/ensemble.md). In chapter
twelve open `/#/ru/t/neumes/play` to compare a [Florentine manuscript
and a modern transcription](docs/neumes.md). The image is included locally.
Read [tablatures and playing instructions](docs/tablature.md) and try
[a one-bar MusicXML and MEI exchange](docs/encoding.md). The reader accepts
the lesson's restricted 2/4 format, up to 8192 UTF-8 bytes. Keep your
originals. The browser does not upload the score.

Chapter thirteen compares [melodic centers](docs/modal-center.md) and
[pitch collections](docs/collections.md). Build a scale and write an answer
with its notes. Chapter fourteen offers [rhythmic cycles](docs/cycles.md).
Hold one part across two rounds while the other parts continue.

Chapter fifteen builds [seventh chords and extensions](docs/sevenths.md).
In chapter sixteen compare [altered sonorities](docs/altered.md), choose
[chord symbols](docs/chord-symbols.md) for a specific question and
[realize a figured bass](docs/figured-bass.md) in several ways.

The [scope and spectrum guide](docs/signal-display.md)
explains the units and normalization in the sound lab. The
[encyclopedia search](docs/term-search.md) accepts all three languages.
Expand **Further reading** at the end of a lesson to find the editions and
sections behind its examples and exercises. The labels are available offline.
Opening the original publications requires internet access.

- **Notation prototype (№553):** the Notes lab draws four clefs, ledger lines and accidentals locally. Practice → Reading notation → Read a note supports choices, typed EN/RU/DE note names and pointer/keyboard placement. See the [user guide, engine evidence and limits](docs/notation-engine.md).

- **Notation programme (№558):** thirteen connected EN/RU/DE lessons, bounded Notes-lab experiments, per-note practice feedback and sourced reference entries. Start with **Read → Note names and octaves** and follow the previous/next lesson links; use the four views of each topic to read, experiment, practise and look up terms. In **Play → Notes**, choose a note, accidental, octave and clef; compare its written and sounding pitch, play short examples, place notes on the staff, and compare key signatures and octave shifts. Labelled menus support keyboard selection and readable light/dark themes; scores use light ink in dark mode, while piano keys retain their colours. The [PDF coverage and evidence record](docs/notation-programme.md) explains the programme's scope and checks for personal learning. Public release remains separate.

**Connected chapters (№537/542):** Read groups all 50 existing lessons into sixteen
chapters on foundations, expression, acoustics, score reading, modes, rhythm and harmony. Each has goals,
prerequisites, contents and previous/next lesson links; Play, Drill and Define
share the same chapter indexes. The optional five-question starting check suggests
an explanation to revisit without restricting access or claiming mastery.
Direct chapter links include the language, for example `/#/de/c/rhythm/read`.
The [learning-route guide](docs/learning-routes.md) explains the order, diagnostic,
returning to experiments and how to add future lessons. The full numbered
curriculum remains separate from this structure for the available material.

Lessons present a learning goal, a guiding question, the explanation and a
step-by-step example before practice, then name a common mix-up and close with
what to keep. The walk-through may only restate or apply its lesson's own text;
an editorial check, not a test, guards that (see the
[content schema](docs/content-schema.md)).
The practice ledger groups skills by topic with headings in the selected language;
glossary headings use consistent capitalization and retain existing article links.
Russian note names in learning text and exercises are italicized — «от *до* до
*соль*» — so they can be distinguished from ordinary words and prepositions.
The [EN/RU/DE editorial review](docs/learning-editorial-review.md) records the
terminology, explanation and example corrections across the shipped material;
the [accuracy review of 2026-11-14](docs/content-review-2026-11.md) lists the
201 confirmed findings of the later pass with an abridged basis for each, and
what is still open. Both are AI-assisted
reviews for personal learning, not external approval or source verification.

- **Chords lab** (`/#chords`): editable and transposable progressions with full undo and redo, 16 chord types through ninths, inversions, EN/RU/DE pitch spelling, a visual keyboard, applied-dominant marking, and a sourced library of 22 starting points — cadences, classical schemas, pop and rock loops, jazz turnarounds, blues forms and mode mixture — with a per-chord register control, one-click fitting of a progression to its scale, eight accompaniment figures (block chords, arpeggios, Alberti bass, afterbeats, offbeats) and root-identification feedback. See the [user guide, research and limitations](docs/chords-lab.md).
- Continuous 20–20,000 Hz oscillator, four waveforms, logarithmic frequency control, cents readout and live analyser waveform.
- Editable A4 reference from 20–2,000 Hz, presets, and 12-TET plus specific A-anchored just and Pythagorean chromatic ratio maps.
- Two-octave keyboard with register controls; computer keys A W S E D F T G Y H U J K play a chromatic octave. Space toggles continuous sound, Escape stops all audio, and arrows adjust frequency.
- Intervals, ten scale collections and seven chord types with sequential/simultaneous playback. All notes are calculated from the selected tuning.
- Band-limited Web Audio rendering of five-second mono PCM WAV files with attack/release ramps.
- Nineteen introductory lessons, including thirteen notation lessons, in EN/RU/DE with sources and linked experiments, a glossary searchable in all three languages, and interval ear training with feedback and session scoring.
- The scale lab spells pitches by scale degree in the active locale (for example, C minor is C–D–E♭–F–G–A♭–B♭), and includes natural, harmonic, and ascending/descending melodic minor forms. See [localized notation](docs/music-notation.md).
- Russian Sound lab intentionally combines Russian names in “A little experiment” with international labels in its other existing panels. These displays are accepted. New Russian theory, teaching material, trainers and ordinary encyclopedia articles use traditional Russian notation; articles about international systems show those systems' notation. In new Russian laboratory material, traditional Russian notation has priority and international notation remains valid. See the [notation scope](docs/music-notation.md#scope-of-future-localization-work).
- An explicitly marked curriculum roadmap covering early music, European traditions 1600–1900, blues/jazz/pop, world traditions and contemporary musical languages.

This is the first product slice, not an exhaustive encyclopedia or a universal instrument synthesizer. Real instrument synthesis, additive synthesis, noise, arbitrary temperament imports, detailed rhythmic training, full score editing, historical courses and culturally contextualized world-music modules are future work. No medical or special-health claims are made for alternate concert pitches.

## Deutsch

Choose **DE** in the header. All five areas, lessons, chord examples and
feedback are translated. German notation uses H/B, C-Dur/c-Moll and classical
octave labels such as a′. The language preference stays in this browser. See the
[German guide and verified sources](docs/german-localization.md).

## Development

For local study in this checkout, install Node.js 24 and run `npm ci`
once. Then use `npm run learn` to build the portable site and start it on
loopback. Open [the Russian course](http://127.0.0.1:4173/ru#/ru/read).
Stop with Ctrl+C. Use `npm run preview:static` to reopen that build.
If you have since run the Workers build, run `npm run learn` again.
See the [local checks and limitations](docs/local-browser-checks.md).

Install **Node.js 24** (including npm) and Git. These commands work in PowerShell,
macOS Terminal, and Linux shells:

```sh
git clone https://github.com/alex-michels/one-music-lab.git
cd one-music-lab
npm ci
npm run dev
```

If Windows PowerShell blocks `npm.ps1` under its execution policy, use
`npm.cmd` in place of `npm` in these commands; no policy change is needed.

Open the URL printed by the development server (normally `http://localhost:3000`).
Keep that terminal running; stop it with Ctrl+C. Changes to React/CSS reload in
development. Start audio with an explicit click/key gesture. The application
does not require an account, API key, database, or audio upload for local use.
Do not create or commit credentials. The existing Sites service controls access
to its hosted preview, independently of the application.

In a second terminal in the repository:

```sh
npm test
npm run test:browser
npm run test:coverage
npm run typecheck
npm run lint
npm run format:check
npm run notation:check
npm run glyphs:check
npm run build
```

`npm test` covers tuning identities, inverse note mapping, cents, WAV structure,
audio scheduling/cancellation with a mocked AudioContext, roadmap integrity, the
URL-hash/localStorage client store, and the viewport (`useIsMobile`) store.
It also checks copied UI provenance, rendered `ItemGroup` list semantics and
the narrow lint allowance for explicit native-list roles. See the
[UI provenance boundary](docs/ui-provenance.md) before editing catalog copies.
`test:coverage` reports **every authored file**, including files no test loads
yet, so an untested module appears at 0% instead of disappearing. The current
measurement is complete, the coverage itself is not. Task-specific results and
remaining gaps are recorded in the [notation programme evidence](docs/notation-programme.md).

The notation regression suites also check that feedback describes the selected
mistake, that all thirteen lessons are connected in reading order, that duration
options require reading similar symbols, and that metronome questions respect
the printed beat unit. Source links distinguish
current terminology from historically bounded performance conventions.

`npm run test:browser` runs the audio and component suites in real Chromium,
Firefox and WebKit, so run `npx playwright install` once first. The audio tests
render the oscillator graph through `OfflineAudioContext` and measure the
result — frequency, attack, fade-out, the Nyquist limit, sequence timing and a
decoded WAV export — because a mocked `AudioContext` cannot show what would be
heard. Playwright's WebKit ships without Web Audio, so those tests report as
skipped there and real Safari, iOS and Android checks on devices stay open in
ROADMAP P00. Run the three-engine suite separately from coverage. On a
busy machine, use `npm test -- --pool=threads --maxWorkers=2` and then
`npm run test:browser -- --maxWorkers=1`. The practice tests exercise each
language separately, including wrong answers, hints and keyboard focus.
The 24 lint errors found by the audit are fixed (ROADMAP P00); `npm run lint`
and `npm run format:check` must pass, and the Baseline checks GitHub workflow
fails on a lint or formatting error. `npm run format` rewrites the authored
source; the imported `components/ui` copies and prose, data and configuration
files are outside the formatter, as `.oxfmtrc.json` records.
The workflow reproduces tests/types/lint/build, the Worker HTTP check and the
static export check; it is not a publication gate until P00 is completed.

To check the rendered site identity, keep `npm run dev` (or `npm start` for the
built Worker) running and use its printed URL in a second terminal:

```powershell
# Windows PowerShell
$env:OML_TEST_BASE_URL = 'http://localhost:3000'
npm run test:site
```

```sh
# macOS / Linux
OML_TEST_BASE_URL=http://localhost:3000 npm run test:site
```

Replace the port with the one printed by your server. This read-only HTTP test
checks the rendered document title, canonical URL, and accessible lab home link.
It requires an explicit target so it does not accidentally test a public site;
it does not configure DNS, start playback, or replace browser interaction tests.

To try the built Worker locally after a successful build:

```sh
npm start
```

Open the URL Wrangler prints. **This runs a local Wrangler development emulator;
it is not a production command for a Linux VPS.** The generated stack uses
Vinext, React, Vite, Sites/Cloudflare plugins, Base UI/Shadcn, and Web Audio.
For the separate portable target, see [private staging](docs/private-staging.md):
`npm run build:static` and `npm run test:static`. Run `npm run test:journey`
against that same build for [browser, navigation and audio checks](docs/local-browser-checks.md).
GitHub Actions builds a static
artifact for private review; it does not deploy or receive VPS credentials.
The documented Windows static-build shutdown failure must not be treated as a
successful build. Use a successful Linux CI artifact for the private Caddy setup.
The shared public web server is not part of that setup.

The [prelaunch review](docs/prelaunch-review.md) records current findings on
storage, data protection, German provider information, accessibility, brand and
content/software rights. It is a preliminary audit, not legal clearance. Device
fonts replace external Google Fonts requests; app storage still needs review.

If installation fails, verify `node --version` reports v24, ensure registry access,
and rerun `npm ci`; do not delete or regenerate the lockfile to bypass errors.
If PowerShell blocks `npm.ps1`, use `npm.cmd` for these commands. If a port is
busy, stop your previous server or use the alternative URL/port printed by the
tool. If sound is suspended, use the explicit play control and check browser/OS
output settings. An out-of-range note may be unavailable at the current tuning.

Use a feature branch and PR for further changes. Every code change needs tests
and documentation, with a target of 100% meaningful coverage across all
first-party code. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md)
for the rule, current gaps, source checks, and the four-layer release criteria.

The persistent oscillator and previews stop on navigation, page hiding, page exit, or Escape. Playback requires an explicit gesture; the initial volume is 18% of a gain-limited output. Browser volume does not measure acoustic loudness. Waveforms above the device's Nyquist limit cannot be synthesized; notes outside the lab's frequency range are unavailable on its keyboard.

## Content model

The site uses versioned files, with no database. `lib/content/topics/` holds the
50 existing topics and their EN/RU/DE lessons, experiments, exercises and
concepts; `lib/content/sources.ts` and `assets.ts` hold citations and provenance.
The [content schema](docs/content-schema.md) documents stable IDs, scope,
prerequisites, revisions and inherited source gaps. Run `npm run content:check`
to validate authoring; both build commands run it automatically. `lib/learning.ts`
retains the existing UI access patterns and scale/chord patterns.

`lib/music.ts` is the independent pitch/ratio model; `lib/audio.ts` owns browser
audio. `components/learning.tsx` connects reading, listening and practice.
Tuning maps are specific A-based chromatic choices; just intonation does not
have one universal chromatic scale. MIDI labels use scientific pitch notation;
A4 corresponds to ля первой октавы in Russian notation. The keyboard retains
its existing sharp-based pitch labels.

## Validation limits

Automated checks cover numerical calculations, WAV structure and scheduling logic, and the browser suites render the audio graph offline and measure the result. An interactive review of the running application was carried out on 2026-11-14 in a desktop browser at desktop and phone widths, in both themes, in Russian ([what it found and changed](docs/learning-shell.md)); nobody listened to the output in that review, so audible quality on real speakers, and Safari, iOS and Android devices, remain unchecked. Optional WebMCP tools (`read_sound_lab`, `configure_sound_lab`, `stop_lab_audio`) are feature-detected and use the same application state. No supported live WebMCP test context was available, so those integration contracts have not been verified in a live browser.

## References

- Starting reference: https://www.szynalski.com/tone-generator/
- UNSW musical acoustics: https://newt.phys.unsw.edu.au/jw/notes.html
- UNSW temperament: https://newt.phys.unsw.edu.au/music/temperament/WhatFor.html
- Open Music Theory: https://viva.pressbooks.pub/openmusictheory/
- University of Puget Sound: https://musictheory.pugetsound.edu/mt21c/IntervalsIntroduction.html
- Web Audio: https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode
