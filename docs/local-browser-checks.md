# Checking a learner’s path through the portable build

## Start the local course

After installing Node 24, open the repository root in a terminal. On Windows,
macOS or Linux, install the locked dependencies with `npm ci` once and after
changes to the lockfile. Start a new learning session with one command.

```sh
npm run learn
```

The command runs the static build first and starts the preview on success.
Open [the Russian course](http://127.0.0.1:4173/ru#/ru/read),
[the English course](http://127.0.0.1:4173/en#/en/read) or
[the German course](http://127.0.0.1:4173/de#/de/read) in your browser.
Keep the terminal open while you study. Press Ctrl+C there to stop.

Use `npm run preview:static` to open an existing successful static build
without rebuilding. If there is no complete export, run `npm run learn`.
If port 4173 is busy, stop your previous preview first. The server never
falls back to a public address or a different port. Keeping the same browser
profile and origin lets the course find your previous local progress.

The preview takes a snapshot of the four HTML documents in `dist/client`,
the favicon, the single [museum facsimile](neumes.md) and the generated JS and CSS bundles they reference, including
lazy imports. Changing a file on disk does not change a running session.
Stop it and rerun `npm run learn` to pick up edits. The preview rejects
links in the artifact paths, missing assets and unexpected bundler names.
It binds to IPv4 loopback, accepts only the expected Host and permits
GET and HEAD requests. Other files, including source maps and build metadata,
are outside the served set. The preview requires no remote service. Following
a link to a source outside the course opens that website in your browser.

## Run automated checks

The local checks for [№520](engineering.md#task-520) and
[№546](engineering.md#task-546) run on the generated HTML, CSS and JavaScript.
They use the version of Playwright in the lockfile. With Node 24 on Windows,
macOS or Linux, start in the repository root and run each command after the
previous one succeeds.

```sh
npm ci
npx playwright install chromium firefox webkit
npm test -- tests/local-preview.test.mjs
npm run build:static
npm run test:static
npm run test:journey
```

On Linux, use `npx playwright install --with-deps chromium firefox webkit`
if the operating system still needs the browser libraries. The Workers build
also writes to `dist`, so rerun the static build if you switched targets.

The journey suite serves an in-memory copy of the necessary static files on
an ephemeral port at `127.0.0.1`. Each scenario uses a fresh browser profile
with service workers blocked. Requests outside the test origin and uncaught
page errors fail the test. The server closes at the end. No account,
microphone, tunnel, hosting credentials or external service is needed to run it.
The baseline workflow runs this suite on the same static build it packages.
It also checks glyphs and notation examples against the pinned renderer.

On the headless Ubuntu runner a Firefox context without an audio device
can stall before the first note. The packaging step loads a 48 kHz
[PulseAudio null sink](https://www.freedesktop.org/projects/pulseaudio/Documentation/User/Modules/)
and selects it for the test process. It verifies the device before running
the suite and unloads the module on exit. The real browser still renders
the signal, and the same frequency and silence assertions apply. This
runner setup does not change the sound preferences on a learner's machine.

## What the tests establish

The component suite runs in CI with `npm run test:browser -- --maxWorkers=1`.
This keeps concurrent pages from competing for keyboard input. The cadence,
modal centre and rhythm dictation checks send Enter once and wait for the
resulting change of view, answer or exercise before checking the new state.
The chords suite runs progression changes separately from accompaniment
timing and timbre. Both exercise the same authentic cadence.
The independent site journey below still tests the built assets.

The 360 px component tour navigates to 50 lessons in each language through
real fragment changes. It uses `location.replace`, waits for the browser's
`hashchange` event and checks the address, the history length and the lesson
before measuring the layout. Keeping one history entry for the tour leaves
room for the separate Back and Forward tests. Rapidly calling
`replaceState` for the whole tour had exhausted WebKit's history update
budget and interrupted the cleanup of later tests.

- Each engine opens [rhythmic dictation](rhythm-dictation.md) in Russian.
  The test checks a gesture, the bar frequency after the count-in and
  cancellation where Web Audio is available, or the failure message otherwise.
  It reads the silent version, corrects the second beat, follows the practice
  link and changes the bar. No samples reach the speakers.

- Chromium follows the 50 lesson links in the course index on a 360 px
  viewport in each language. For every lesson it opens Read, Play, Drill
  and Define, checks the heading, language, selected route and horizontal
  fit, opens the local bibliography and checks for edition and section
  details, then submits an answer in each foundation study with the keyboard.
  The focused explanation must include the correct answer. Asking for a new
  example must clear the result and focus the new question.
  These 600 view checks cover the present course inventory. They do not
  establish that all planned topics have been authored.

- Each language path returns its own document before hydration. Tests
  compare the preview's response with the HTML file selected by the
  corresponding literal route alias in the private Caddyfile.
  To check Caddy itself, use the separate
  [private HTTP validation](private-staging.md#verify-and-roll-back).
- A keyboard user can open and reload a lesson, place E4 on the bottom
  line of the treble staff, switch to Russian, ask for a practice hint,
  open the Russian glossary, reload a specific entry, switch to German,
  return to theory and retrace the route. Returning to the lab retains
  the original pitch as *e′*. Each change of view places focus on the title.
- The generator clamps out-of-range values on blur and Enter, accepts a
  fractional frequency and preserves it when an empty field loses focus.
  A deliberately unavailable Web Audio API produces a translated alert.
  The learner can leave the lab and continue reading.
- In engines with Web Audio, the first play gesture creates a native audio
  context. The harness inserts an analyser followed by a muted gain stage
  before the speakers. Positive zero crossings of the generated sine wave
  establish 220 Hz and 440 Hz within 1 Hz. Escape, a late return from
  `resume()`, a visibility change and leaving the lab must each leave
  the signal below 0.00001 peak amplitude after 250 ms on the audio clock.

The headless visibility event and the delayed resolution of `resume()` are
controlled test inputs. The audio graph renders on the browser’s own clock.
Playwright WebKit builds without Web Audio explicitly skip the signal case.
This suite leaves real Safari, mobile interruptions, physical audio devices
and listening checks to [№521](engineering.md#task-521). The sample values
describe the digital signal and cannot measure acoustic pressure.

## Short generated audio examples

The lessons use the same gesture, stop and navigation controls as the free
lab. Each sample preview is copied before a suspended audio context resumes.
If another request or stop replaces it while suspended, it cannot start.
The usual window is 120 to 16,800 frames at 12 kHz. A spatial demonstration
can run to 60,000 frames so the listener can follow a complete pitch-class
cycle. These caps apply before device resampling. Every value must be finite
and bounded in magnitude by 0.7. A spatial example may use matched stereo
buffers or a mono source at an azimuth from −90° to +90° through the browser's
HRTF panner. The signal cannot select both at once.

See the [Web Audio recommendation of 17 June 2021](https://www.w3.org/TR/2021/REC-webaudio-20210617/),
§1.9 on AudioBufferSourceNode and §6.3.2 on HRTF panning. The browser
supplies the HRTF. No personal measurements are collected. The tests in
`audio.browser.test.mjs`, `hearing.browser.test.mjs` and
`effects.browser.test.mjs` render signals through OfflineAudioContext where
available. They check the onset and decay of a reflection, the region occupied
by a probe and the level match after resampling. The [room](modes.md),
[spatial hearing](spatial.md) and [effects](effects.md) guides describe
the models, reproducible settings and limits of a silent comparison.

## Local verification on Windows

On 2026-12-15 the static export built with Node 24.18.0. The private
server check used a local copy of the [allowlisted files](private-staging.md)
and the official [Caddy 2.11.9 Windows archive](https://github.com/caddyserver/caddy/releases/tag/v2.11.9).
The archive's SHA-256 matched the release metadata before extraction.
The configuration validated, then both `test:site` and `test:private`
passed all five cases each on 127.0.0.1. The checks included all three
localized documents, requests for excluded files, the Host restriction and
rejection of uploads. Caddy was stopped after testing. No remote server or
tunnel was used. A separate local Wrangler run passed the five site checks
against the Workers build.
