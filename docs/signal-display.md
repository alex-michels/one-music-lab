# Reading the Sound lab graphs

The [№528](engineering.md#task-528) display supports the lessons on sound
and timbre. All comparisons below also work with playback off.

## Try a silent comparison

1. Open **Play → Tone generator**, select **Sine** and enter **220 Hz**.
   The preview fits four periods into 18.18 ms. With **One octave up**,
   four periods now occupy 9.09 ms. The time scale changed, so counting
   the peaks across the whole screen alone would miss the difference.
2. Return to **220 Hz** and expand **Ideal harmonic spectrum**. Each row
   gives the harmonic number, frequency and amplitude relative to the
   fundamental. Compare row 3 at 660 Hz as you change the waveform.
3. Expect **0** for sine, **1/9** for triangle and **1/3** for square
   and sawtooth. To distinguish these last two, check row 2 at 440 Hz.
   Square has zero there and sawtooth has **1/2**. The numbers convey
   the same information as the bar lengths.

## What the scales mean

The horizontal axis covers a time interval in milliseconds. One division
is one quarter of the window. The vertical scale is linear from −1 to +1.
The frequency next to the shape is the generator setting.

- **Preview** shows the selected ideal shape. At frequency `f` in Hz,
  the interval lasts `4000 / f` ms. A reduced-motion preference keeps
  this view even during playback. Switching preferences changes both
  the label and the trace without restarting sound.
- **Live signal** plots the browser audio graph after its master gain,
  before the computer's audio output. For `N` samples at `R` samples
  per second, the window covers `1000 × N / R` ms. For example, 2048
  samples at 48000 Hz cover 42.67 ms. The graph centres each byte at
  128 and divides the deviation by the largest absolute deviation in
  that window, with a minimum divisor of one for silence. This makes
  small signals easier to see but hides overall gain differences. A
  very small signal can also show visible steps from byte quantization.
  At high frequencies many cycles may fit into a few pixels.
- **Ideal harmonic spectrum** shows the first eight integer multiples
  of the selected frequency. The bar length and fraction give the
  magnitude of a Fourier coefficient divided by the fundamental's
  magnitude. The calculation uses the mathematical wave shape, with
  no sampled analysis window or FFT. High harmonics listed here can
  lie outside the audio output bandwidth. Playback may filter them
  to avoid aliasing.

Neither view uses a microphone or measures sound pressure at the ear.
The graph has no calibration for speakers, headphones or system volume.

## Source and verification record

Paul Adenot and Hongchan Choi (eds.), *Web Audio API*, W3C Recommendation,
17 June 2021, English. Codex checked the specification and calculations
on 2026-12-15 for this browser oscillator model.

- [§1.1.1, sampleRate](https://www.w3.org/TR/2021/REC-webaudio-20210617/#dom-baseaudiocontext-samplerate)
  and [§1.8.3, getByteTimeDomainData](https://www.w3.org/TR/2021/REC-webaudio-20210617/#dom-analysernode-getbytetimedomaindata)
  establish the time unit, sample window and unsigned byte conversion.
- [§1.26 and §1.26.5, OscillatorNode and basic waveform phase](https://www.w3.org/TR/2021/REC-webaudio-20210617/#oscillatornode)
  describe bandwidth, the ideal shapes and possible playback differences.
  [§1.28.6, oscillator coefficients](https://www.w3.org/TR/2021/REC-webaudio-20210617/#PeriodicWave)
  gives the coefficients used to derive the amplitude ratios.

The labels and illustrations are original. No third-party graph, recording
or waveform data is included. Code follows Apache-2.0 and teaching prose
follows CC BY 4.0.

Run `npm test -- tests/signal-display.test.mjs` for waveform values,
relative levels, absent harmonics, frequency bounds and the four-cycle
preview in a server-rendered document before the browser opens audio. Run
`npm run test:browser -- tests/browser/play-lens.browser.test.mjs`
for the mobile EN/RU/DE table, keyboard-accessible controls, timing,
analyser failure, motion preference changes and redraw lifecycle. The
previous reduced-motion view retained a live label on a frozen image.
The regression test exercises that change during a sustained tone.
Further tests check the transition to the preview after a cancelled start,
the stop button, hiding the page, playing an interval, or stopping and
reconfiguring through the existing sound lab controls registered on a
test document. Reading or modifying these settings must never start audio.
The [built-app checks](local-browser-checks.md) separately measure
the browser's rendered signal.
