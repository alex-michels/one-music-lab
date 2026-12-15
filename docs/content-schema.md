# Content schema — task 530

The personal learning site remains file-based. No database, account, upload
flow or deployment is introduced. Canonical learning records live in
`lib/content/topics/<permanent-topic-id>.ts`: 50 topics, 50 lessons, 50 experiment
presets, 22 generated exercise rules, one rhythmic dictation series,
37 topic studies, five entry diagnostic questions and 557
encyclopedia concepts. `sources.ts` and `assets.ts` in the same directory hold
shared citations and asset provenance.

The `facsimile` asset kind records a complete reproduction with provenance,
rights for its parts and a localized description. The [first example](neumes.md)
has a fixed public path, a checked SHA-256 and one explicit preview entry.
It is a separate image, so it has no JSON figure key.

## Contract

`lib/content/schema.ts` defines strict Zod schemas and inferred TypeScript types.
`lib/content/catalog.ts` assembles the files. Authoring files contain typed data;
they are trusted repository code reviewed through PRs, not an import format for
executing files supplied by learners. There is no MDX or user-content evaluator.

| Record | Owns | Links |
| --- | --- | --- |
| Topic | Kind, permanent module/task assignments, prerequisites | Lessons, experiments, exercises, concepts |
| Lesson | Localized title, goal/summary, paragraphs, formula, guided walk-through, optional notation reading | Topic, primary source, experiment, reading sources/assets |
| Experiment | Localized instructions and bounded sound/notation presets | Topic; existing laboratory engine |
| Exercise | Notation rule, rhythmic dictation, topic study or diagnostic prompt with feedback | Topic, sources |
| Concept | Stable identity, localized heading/definition/aliases, display order | Topic, required primary citation in the graph, optional further sources, related topics, forward modules |
| Source | Original title/URL, inherited edition/locator, verification limitation, evidence paths | Source-specific context |
| Asset | Repository path/JSON entry, optional existing description, licenses by constituent part | Context, provenance documents |

Every record has an `id`, positive integer `version`, `scopeId` and topic-ID
`prerequisites`. Educational records declare locales in canonical order
`en`, `ru`, `de`; every LocalText has three nonblank translations. Sources
declare their language; language-independent notation assets use an empty locale
list. Optional `ruMarkup` must produce exactly the stored plain Russian text
when explicit note markers are removed. Existing international pitch labels
and Russian note-name markup are preserved.

Scopes specify tradition, style, period and limitations. The initial scopes
distinguish physical acoustics, modern teaching of Western notation with the
named EN/RU/DE systems, and source-specific contexts. They do not make 12-TET or
common-practice harmony universal. New material outside these contexts needs an
appropriate scope. Topic prerequisites follow existing chapter prerequisites
in `lib/course.ts`; tests detect drift. The course continues to own section and
chapter organization and connecting prose.

## The guided walk-through

Every lesson carries a `guide`, and the schema rejects one without it: the
question it answers, one example in three to five steps, what to notice in its
listening examples, one common confusion and three or four things to keep. It is
how the lesson leads its reader, not a second source of facts. **A guide may only restate or apply what the same lesson's
paragraphs, formula, reading text, experiment, exercises, feedback and
definitions already say, or do plain arithmetic on their numbers.** A statement
that would need a source of its own belongs in the lesson text with that source,
not in the guide. Scope limits of the lesson («in equal temperament», «in this
notation») carry over. The `listen` text describes exactly the sounds in
`lib/lesson-listening.ts` for that topic. The three languages follow the same
conventions as all lesson text (Russian traditional note names with `ruMarkup`,
German H/B and du-form). The schema checks the shape; `tests/lesson-guides.test.mjs`
checks that every lesson has a guide and its form. Whether a guide adds no fact
is an editorial review, recorded in
[content-review-2026-11.md](content-review-2026-11.md#guided-walk-throughs).

Guides are exposed as `lessonGuides` beside the existing `lessons` view rather
than inside it, so the lesson fingerprint below keeps meaning «the lesson text».

## Identities and revisions

The H04 editorial review on 2026-12-15 disambiguated the German headword
for accompaniment practice and alphabetized the English entry for a fourth
moving to a third. The [figured bass guide](figured-bass.md) records both.
Only the titles and aliases of `concept-821` and `concept-828` changed in
this correction. Reinstating their previous display strings reproduced both
previous fingerprints in memory. The term-search suite checks the retained
queries. The lesson walk-through test renders all 50 lessons separately for
each language so one language failure can be diagnosed on its own.

IDs are unique within each collection. A topic and its first lesson/experiment
may intentionally share a slug; edges identify the target collection. Existing
topic slugs, exercise rule IDs, module assignments and roadmap task IDs remain
unchanged. Concept IDs store the previous explicit ID or English anchor identity,
including spaces, punctuation and case. Renaming or translating a heading now
leaves its URL intact. Source IDs (`source-001`, etc.) are allocated once, never
regenerated from array position or title. Asset IDs identify existing figures.

`schemaVersion: 1` identifies the format; `version: 1` is each migrated record's
initial revision. Increase a record's version when its content or meaning
changes, keeping its ID: once per pull request, however many edits it took, so
a changed record stands exactly one above the base branch. A lesson's version
rises when its walk-through changes; an asset's version rises when its
description changes or when the figure it points to is engraved differently. A breaking format change needs a new supported schema
version, explicit migration and compatibility tests. Unknown schema versions
currently fail validation. These revisions are not learner progress or the
readiness states of task 531.

## Authoring and checks

1. Edit the topic file and shared citations/assets. For a new topic, append its
   permanent ID in `ids.ts`, import its file in the catalog and connect the course.
2. Maintain both sides of ownership links. Use existing generator IDs and real
   lab controls. New generators require implementation and meaningful musical
   tests; a record alone cannot create one.
3. Verify exact edition/page/section/timecode from source material and preserve
   third-party rights. A table of contents is not evidence. Add EN/RU/DE text
   and explicit scope before review.
4. Run `npm run content:check` and `npm run typecheck`, then the normal unit,
   browser, coverage, lint, formatting and build checks in CONTRIBUTING.

`content:check` runs `tests/content-catalog.test.mjs` with development-only
Vitest/Zod. It checks strict fields, versions, locales, Russian markup, duplicate
IDs/references, ownership, missing targets, prerequisite cycles, diagnostic
answers/choices, actual asset entries, rights/evidence paths and integration
with the course, rule registry and notation controls. Both build commands run
it through npm prebuild hooks; CI also runs it within the unit suite. Browser
modules import data, types and small view adapters, not Zod or the validator.
This does not implement the lazy content loading of task 533.

Existing modules (`learning`, `topics`, `notation-programme`, `notation-tasks`,
`notation-experiments`, `entry-diagnostic`) retain their public access patterns
through `lib/content/adapters.ts` and `references.ts`. Musical algorithms,
parameterized practice generation and UI translations remain in their existing
code modules; they are not duplicated as static lesson text.

## Migration evidence and limitations

The baseline is Git revision
`7048228e64a88a7eeedbc957b9fa5d9ac815adf8` (merged tasks 537/542).
`tests/fixtures/content-v1.json` stores SHA-256 fingerprints of resolved public
views at that revision, with object keys sorted and concept IDs made explicit.
The regression test compares all 50 lessons, 557 definitions, 432 standalone
references, notation readings/descriptions, source aliases, rules, presets,
diagnostics and course text. It catches text/markup loss, altered sources,
reordering and changed presets. For an intentional later educational edit,
review the textual diff and sources before updating its affected fingerprint;
never blindly rebaseline failures. Existing musical/browser tests remain the
behavioral evidence.

Fingerprints updated since the migration are listed in the fixture's `reviewed`
array with the date, the fingerprints concerned and the record of the review.
The earliest recorded review took place on 2026-11-14. Lessons, terms, programme, figures, references,
rules and diagnostic changed with the corrections in
[content-review-2026-11.md](content-review-2026-11.md), which gives the count
of changed, added and removed values per view. The [foundation review](foundation-practice.md)
records the subsequent changes to lessons, definitions, the programme,
references and source aliases. The original notation presets and the relative
order of the original lessons are preserved. Later chapters have dated records
in the fixture, including the additions described in the [acoustics curriculum](curriculum/acoustics.md).

Imported sources retain `inherited-unverified` until a check is recorded.
A `checked` source requires a nonblank edition, locator, reviewer,
ISO calendar date in `checkedOn` and an evidence document. This records the
claims specified in the document only. All 50 lessons, supplemental readings,
exercises (including the diagnostic) and the primary citations of 557 concepts
must point to checked records. The version 1 parser still reads an older
concept without a citation so the graph validator can identify it by name
and report the missing primary source. The build rejects this case.
An inherited source may provide additional context. The historical Wolf
reference 042 has an edition and page but was not rechecked against a copy.
It is retained for provenance only. [Gehrkens §127](performance-source-review.md)
supplies the historical example in the article on mancando, record 079.
The [source review](foundation-practice.md) explains the limits of these checks.
Full gate validation and publication states belong to task 531.

The `study` exercise uses `study-<topicId>` and checked sources. Register it
in the topic and `lib/foundation-study.ts`. Keep the notation ledger and the
diagnostic separate. Validate unique choices and feedback in all three languages
and test the learning path in the lesson and its direct practice route.

The `dictation` exercise is scoped to `rhythm-dictation` in `beat-division`.
Its source IDs join the offline bibliography. The [worked example](rhythm-dictation.md)
records the change to this lesson, two added terms and its programme links
to №025–026. The rhythmic model checks one bar independently of the generated
notation rules. It keeps no result in the practice ledger or local profile.

Original educational text retains CC BY 4.0 and original code Apache-2.0.
Notation SVGs combine original compositions with Leipzig font outlines: asset
records retain the font's OFL-1.1 separately. See `CONTENT-LICENSE.md`,
`THIRD-PARTY-NOTICES.md` and `docs/notation-engine.md`. Referencing an external
source does not relicense its text.

This document holds task 530 requirements/evidence. ROADMAP.md remains the only
completion register, following PR acceptance and `docs/roadmap-guide.md`.

## Validation evidence — 2026-09-14

On Windows / Node 24.18.0: 61 content checks, 333 unit tests and 495 tests in the
complete coverage run passed. The three-engine matrix passed 468 tests with 18
existing capability skips (Playwright WebKit Web Audio and Firefox offline
suspend); no test or engine was removed. Typecheck, lint, formatting, Worker
build, static build, five Worker HTTP checks and five portable-artifact checks
passed. Portable checks exercise lab/chapter routes with external requests
blocked. The generated client JavaScript contains no Zod validator code.

All 27 new `lib/content/` modules have 100% statement, branch, function and line
coverage. The full 92-file denominator remains included: 86.71% statements,
86.10% branches, 82.63% functions and 87.68% lines. Existing coverage debt stays
with task 518; no exclusions or suppression were added. The existing V8 mapping
limitation is tracked in [issue 39](https://github.com/alex-michels/one-music-lab/issues/39)
by the repository maintainer; it does not exempt new code from tests.

The first sandboxed matrix attempts failed before tests because Firefox could
not open a page, even in an isolated blank-page probe. All engines passed that
probe outside the restricted environment; the complete matrix then passed with
two workers. Wrangler likewise needed normal process/filesystem permissions
for its temporary loopback-only HTTP check. The temporary server was stopped.
Neither build nor these checks publish the site; acceptance and public release
remain separate owner-controlled actions.
