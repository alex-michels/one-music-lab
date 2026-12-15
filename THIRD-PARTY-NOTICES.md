# Third-party notices

## Antiphonary facsimile

`met-96-32-8.jpg` reproduces the [Manuscript Leaf with the Celebration of
a Mass in an Initial S, from an Antiphonary](https://www.metmuseum.org/art/collection/search/469055),
Master of the Riccardiana Lactantius, Florence, second half of the 15th century.
The Metropolitan Museum of Art, Gift of Louis L. Lorillard, 1896, transferred
from the Library, accession 96.32.8. Public domain artwork, chant and text.
The museum provides this image under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
through its [Open Access initiative](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access).
The JPEG is unchanged. The lesson displays an enlarged detail with a separate
highlight, a modern reading and two newly timed listening examples.
The original chant and museum reproduction remain outside the project's CC BY
grant. No historical performance or third-party sound recording is included.

Zod 4.6.4 validates authored content and local learning-data backups (MIT,
Colin McDonnell). Its upstream notice is retained in `LICENSES/zod-MIT.txt`.
The browser application does not import Zod or the content validator.

The project was initially scaffolded using `@openai/create-sites@0.3.0` with
the bundled Shadcn/Base UI catalog. Original project licensing does not replace
the licenses of the scaffold, copied components or installed dependencies.

## Copied components

The initial `components/ui/**`, `hooks/use-mobile.ts`, and `lib/utils.ts`
originate from the Sites Shadcn scaffold and the Shadcn UI ecosystem.
Preserve their upstream MIT notices. See
[Shadcn UI license](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md).
The canonical upstream MIT text is included in `LICENSES/shadcn-MIT.txt`.

### Local modifications to copied components

Copied files are linted with the same required rules as first-party code. The
list-role compatibility setting documented below is shared by both; no file
or rule is disabled to hide an error. The changes listed here are measured
against the initial repository import, not an independently verified current
upstream registry. Preserve each change's behavior, public exports, attributes
and applicable license when updating a copy; do not blindly overwrite files.

[UI provenance boundary](docs/ui-provenance.md) records the decision to retain
the current catalog, the coverage policy for modified copies, and the import
evidence. [The machine-readable inventory](docs/ui-provenance.json) classifies
all 62 imported UI/helper files: 13 modified, 49 unchanged relative to the
initial import. Tests detect an unregistered file or an edited copy incorrectly
labelled unchanged. This is provenance bookkeeping, not full license clearance.

- `hooks/use-mobile.ts`: `useSyncExternalStore` instead of setting state
  inside an effect; exports the viewport store for tests.
- `components/ui/breadcrumb.tsx`: `BreadcrumbPage` keeps `aria-current="page"`
  without `role="link"` and `aria-disabled`.
- `components/ui/button-group.tsx`, `components/ui/field.tsx`,
  `components/ui/input-group.tsx`: `<fieldset>` (implicit group role) instead
  of `<div role="group">`; `min-w-0` is added to button-group and field
  (input-group already had it); the input-group addon is `role="presentation"`
  because its click-to-focus handler is not allowed on a non-interactive group
  element, so the addon is no longer announced as a group (its buttons stay
  interactive).
- `components/ui/carousel.tsx`: `useSyncExternalStore` for the scroll state;
  a `<section aria-roledescription="carousel">` root whose props require an
  accessible name; `<fieldset aria-roledescription="slide">` items.
- `components/ui/chart.tsx`: accessor-function `dataKey` values are excluded
  from config-key lookups (`toConfigKey`).
- `components/ui/input-otp.tsx`: a native `<hr>` separator
  (`mx-[3px] h-px w-2.5 shrink-0 border-0 bg-current`) replaces the `MinusIcon`
  glyph with a 10×1px bar of the same footprint.
- `components/ui/item.tsx`: `ItemGroup` renders `<ul role="list">`; `Item` still
  defaults to a `<div>`, so render items inside a group as `<li>`
  (`render={<li />}`) for a valid list. The explicit list role is retained for
  WebKit when CSS hides list markers. Oxlint permits only the additional
  `ul`/`ol` + `list` pairs; redundant button/article/listitem roles remain errors.
- `components/ui/sidebar.tsx`: accepts translated mobile dialog titles and
  descriptions while preserving default labels. The entire MIT copy is included
  in maintained-code coverage.
- `components/ui/label.tsx`: `htmlFor` is passed explicitly.
- `components/ui/pagination.tsx`: `PaginationLink` renders its children inside
  the anchor explicitly.
- `components/ui/spinner.tsx`: an `<output>` wrapper
  (`inline-flex size-4 shrink-0 align-middle animate-spin`; props are now
  `ComponentProps<'output'>`) carries the status role and the `data-slot`; the
  icon inside is `aria-hidden`.

## Runtime and development dependencies

`package-lock.json` records the exact dependency versions. Each package retains
its own license; its distributed LICENSE/NOTICE files govern its use. The
present dependency set includes React, Base UI, Lucide, Vinext, Vite, Cloudflare
tools, and the Sites Vite plugin. This list is descriptive, not a complete
software bill of materials. A machine-generated license inventory and bundled
notice audit are required before the first independent public release.

The preliminary findings and per-material evidence still needed are in
[prelaunch review](docs/prelaunch-review.md). The portable archive carries the
existing license/notice files, but a complete audit of shipped dependency notices
is still pending. System font selection does not bundle font binaries.

## Music glyphs and the notation engine

The fourteen outlines in `lib/glyphs.json`, including the upward eighth-note
flag and the quarter and eighth rests used for dictation, come from
Verovio 6.3.0's **Leipzig** font (explicitly selected by the extractor). Copyright
(c) 2014 Etienne Darbellay, Jean-Francois Marti and Laurent Pugin; Reserved Font
Name "Leipzig". Preserve the upstream wording in
[Leipzig-OFL-1.1](LICENSES/Leipzig-OFL-1.1.txt). The outline data retains **SIL OFL
1.1**; it is not relabeled as original Apache-2.0 code. The original React and
geometry code remains Apache-2.0. No font binary is shipped.

`npm run glyphs:generate` extracts these outlines from an original MEI probe;
`npm run glyphs:check` proves the committed data reproduces from the pinned
version. Quarter-tone and long-layout fixtures produce ignored review artifacts,
not copied score illustrations. The browser uses only the committed outlines,
with no font download, CDN, or engraving runtime.

**Verovio 6.3.0** remains an unmodified development dependency under
**LGPL-3.0-or-later**. Its upstream license texts are retained verbatim as
[GPL-3.0](LICENSES/verovio-GPL-3.0.txt) and
[LGPL-3.0](LICENSES/verovio-LGPL-3.0.txt), retrieved from the `version-6.3.0`
tag's `COPYING` and `COPYING.LESSER`. Upstream source:
[Verovio version-6.3.0](https://github.com/rism-digital/verovio/tree/version-6.3.0).
The npm package retains its upstream metadata and license; its absence of bundled
license files no longer leaves this repository without those texts. A future
change that distributes the engine needs its own distribution review.

Sources checked 2026-09-08: upstream
[font inventory](https://github.com/rism-digital/verovio/blob/version-6.3.0/fonts/README.md)
and Leipzig license blob `9cb387723ea5009cf9793f5cf5ad2edebb0b939e`.
[Task 553 evidence](docs/notation-engine.md) documents the precise runtime and
artifact boundary. This resolves the notation prototype's notice work; it does
not close the separate site-wide dependency or content-rights audit.

## Research and learning sources

German terminology was checked against Beck/Bauser (BBMV/VBSM), Gorski, Helke
and Feilen/Schnauß/Gotham. See [exact sources and
scope](docs/german-localization.md). German teaching text is independently
phrased original CC BY 4.0 content; no third-party paragraphs, notation images
or recordings are copied.

Planned notation teaching takes its topic order, structure and German
terminology as orientation from Erich Wolf, *Die Musikausbildung* I
(Breitkopf & Härtel, recorded as S33 in the [source
register](ROADMAP.md)). Nothing is carried over from it: not its wording, not
its question and exercise apparatus, not its compiled term lists, not its music
examples, and not the Universal Edition facsimile it reproduces under a
permission granted to that publisher. Its statements are re-verified against
current sources before anything is taught, and the edition is dated when cited.

The original Chords lab takes product inspiration from OneMotion Chord Player;
no OneMotion code, assets, audio, compositions or embedded runtime are included.
[Chords lab provenance and source sections](docs/chords-lab.md) records the
verified Hutchinson, DeBenedetti, Open Music Theory and Фролов readings. Their
rights remain with their respective owners; original concise educational
explanations remain CC BY 4.0 and original implementation remains Apache-2.0.
No textbook notation images, musical examples or sound recordings are
redistributed.

The progression library names chord patterns read in Open Music Theory
(CC BY-SA 4.0) and in Robert Hutchinson's open text. A chord succession such as
`I–vi–IV–V` is a musical fact rather than an expressive work, and every
explanation, family name and translation shipped beside it was written for this
project. No sentence, notated example, audio, image or worksheet from either
text is copied, so the ShareAlike term of CC BY-SA 4.0 is not triggered and
this project's own licensing is unchanged. Attribution is given in the UI and in
[chords-lab.md](docs/chords-lab.md).

Current lessons link to UNSW, Open Music Theory and the University of Puget
Sound. External recordings, book scans, or extracted score images are not
bundled in this first version. Availability online does not imply reuse rights.

Open Music Theory content commonly carries CC BY-SA 4.0, with possible item
exceptions. MaqamWorld and Smithsonian Folkways audio must not be copied on
the assumption that they are freely licensed. Every future imported or adapted
item needs its own source, author, version, and rights record.
