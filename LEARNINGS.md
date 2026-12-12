# Learnings

An append-only holding area for candidate rule changes. This file is NOT the
rules. A human reviews it periodically and decides which entries graduate into
CLAUDE.md, CODING-STANDARDS.md, or CONSTITUTION.md. Nothing here is binding
until it is promoted. See docs/CONSTITUTION.md, rule 7.

## How to use this file

- When a task surfaces a real learning, append a dated entry below.
- A learning is: a missed convention, a correction that recurred, a sharp edge
  in the codebase, or a decision future work should know about.
- Do NOT log routine work or every prompt. Only entries that would change how
  a future task is done.
- Do NOT edit the rule files directly. Propose here. Promotion is a deliberate
  human decision.

## Entry format

    ### YYYY-MM-DD  Short title
    What happened. The takeaway. Which rule file it might belong in, if any.
    Status: proposed.

## Log

### YYYY-MM-DD File created

Holding area for candidate rule changes established. Replace this entry with
the first real learning.

### 2026-07-17 oxlint cannot run the design system's adherence config [PROMOTED to CLAUDE.md 2026-07-18]

The design system ships _adherence.oxlintrc.json, and CLAUDE.md's quality-gates
section names oxlint as the design-system adherence linter and says both
linters run. That premise is false. Every substantive check in that file (raw
hex, raw px, font-family, and the per-component prop rules) is a
no-restricted-syntax selector. oxlint does not implement no-restricted-syntax,
and per oxlint's own docs it is unsupported and unplanned, so oxlint hard-fails
to parse the config. The file is an ESLint-dialect config despite its name; only
its no-restricted-imports guard would run on oxlint, duplicating what ESLint
already covers. Resolution this task: dropped oxlint (dependency, script,
lint-staged entry, CI step) and had eslint.config.mjs import .oxlintrc.json and
derive the adherence rules from it, raised warn to error, scoped to app,
components, lib, models.
Takeaway: CLAUDE.md "Quality gates" and "Design system" sections are now wrong
where they say oxlint runs and both linters run. A human should correct them to
say ESLint enforces adherence from the shipped config. Might belong in CLAUDE.md.
Status: promoted to CLAUDE.md 2026-07-17. The developer rewrote the Quality
gates section: ESLint is the only linter, adherence is derived from
.oxlintrc.json at config load and raised to error, oxlint is not used.

### 2026-07-17 Design system shipped no importable components, only a bundle [PROMOTED to CLAUDE.md 2026-07-18]

design/_ds/.../ contains the token CSS, styles.css, the adherence config, and a
_ds_bundle.js. It does NOT contain a components/ source tree or an index.js. The
manifest and readme describe components/, ui_kits/, foundations/, and slides/,
plus assets (mark-team-black.png, badge-team.png), that were never exported.
Treat neither the manifest nor the readme as an inventory of what is on disk.
The 16 components exist in _ds_bundle.js as complete transpiled source, each
preceded by a comment marking its original path (for example
// components/brand/AwardRow.jsx). Recovering them is a self-contained task, not
blocked externally: convert React.createElement back to JSX, split one file per
component under components/design-system/, wrap as ES modules, and write the
index.js barrel the manifest describes so imports go through one entry point as
CLAUDE.md requires.
Two adherence problems come with that recovery, because the config was written
for consumers of the design system, not its internals:

- The recovered components fail the config's own raw-value rules on their
  internal styles (for example Badge computes padding: "2px 8px", a raw px
  literal, and components carry raw hex the same way). components/design-system/
  needs an exemption from the raw-hex and raw-px rules in eslint.config.mjs, or
  the vendored internals will fail lint.
- The import guard patterns in .oxlintrc.json (components/brand/**,
  components/core/**, components/forms/**, ui_kits/event-site/**) no longer
  match once the code lives under components/design-system/brand/**. They must
  be rewritten for the nested path. Note: that rewrite now lands in the ESLint
  config's no-restricted-imports (derived from .oxlintrc.json), not in oxlint,
  since oxlint was dropped.
  Status: RESOLVED 2026-07-17. Recovered all 15 exports (14 files) into
  components/design-system/{brand,core,forms}/ as .js ES modules plus index.js.
  Both adherence problems were handled as app-layer eslint.config.mjs
  adjustments: a design-system block applies the prop-shape selectors with
  raw-hex and raw-px dropped, and the import guard patterns were rewritten to
  the nested paths. Correction to the count: 15 exports, not 16. The manifest
  and the adherence config both name a SelectOption that does not exist in the
  bundle (Select takes an options array), and TeamMember does not exist either.

### 2026-07-17 lint-staged 16 backup fails under old git; hook needs --no-stash

lint-staged 16.4.0's "Backing up original state" step runs git stash create and
then stores the result, but under git 2.36.1.windows on this machine it captures
the created stash as empty and the next git command fails with "Needed a single
revision", aborting the commit before any linter runs. Run directly, git stash
create returns a valid SHA, so the fault is in lint-staged's capture on this git
version, not in git. The pre-commit hook was set to npx lint-staged --no-stash,
which skips the backup and lets eslint and prettier run. Verified: a staged raw
hex literal is blocked by the hook via eslint and nothing commits.
Takeaway: the --no-stash tradeoff is that unstaged changes are not protected
during the run. A newer git on developer machines may fix the capture and allow
removing --no-stash to restore the backup. Worth a note in CLAUDE.md or the lint
setup docs about the minimum git version. Might belong in CLAUDE.md.
Status: proposed.

### 2026-07-17 Design system tokens/fonts.css @import is now redundant; human decision needed

Fonts are now loaded and self-hosted by next/font at the app layer (see
PROGRESS.md and the entry below). The design system's tokens/fonts.css contains
nothing but the remote @import url('https://fonts.googleapis.com/...') that
loads Lato and JetBrains Mono. That import is now redundant twice over: Next
strips it from the build so it already does nothing, and even where it survived
it would double-load the two families next/font already self-hosts. The file is
vendored verbatim.
Decision made by the developer 2026-07-17 and promoted into CLAUDE.md's Design
system section: styles/design-system/** is vendored and never edited; the dead
@import stays wrong and untouched, and the fix belongs upstream at the next
design-system regeneration. So tokens/fonts.css stays as-is. Note for whoever
regenerates the design system: styles.css still @imports fonts.css, so a future
cleanup that drops fonts.css must also update the vendored styles.css.
Status: resolved by CLAUDE.md rule; one upstream note left for regeneration.

### 2026-07-17 Next drops the design system's Google Fonts @import; webfonts do not load (RESOLVED) [PROMOTED to CLAUDE.md 2026-07-18]

Resolved 2026-07-17: fonts are now loaded with next/font/google at the app
layer, self-hosted, with the design system's font tokens redefined in
app/fonts.css to point at the self-hosted families. Verified by computed style
in the browser and by a clean runtime network log (no googleapis or gstatic).
The original finding, kept for context:

tokens/fonts.css loads Lato and JetBrains Mono with a single remote
@import url('https://fonts.googleapis.com/...'). The Next production build (and
the static export) strips that remote @import entirely: the bundled CSS begins
at :root with the color tokens, and there is no googleapis or gstatic reference
anywhere in out/. The four token files are inlined correctly, so the CSS custom
properties (including --font-brand: 'Lato' ... and --font-mono: 'JetBrains
Mono' ...) are present, but the webfont files are never fetched. Result: the
export renders in the fallback stacks baked into those tokens (-apple-system,
Segoe UI, and so on for text; ui-monospace for code), not in Lato or JetBrains
Mono. This is worse than a Lighthouse concern; the intended fonts do not load
at all. Left unchanged this task per the developer's standing instruction not to
touch the vendored font file yet.
Takeaway: a remote CSS @import is the one part of the vendored design system
that Next will not carry through a build. The fix belongs to a later task and
should not edit the vendored file in place: load the fonts at the app layer
instead (next/font/google for Lato and JetBrains Mono, or a preconnect plus a
<link> in the root layout head), which also addresses the render-blocking and
Lighthouse concern. Might belong in CLAUDE.md as a note on how the design system
is consumed under Next.
Status: proposed.

### 2026-07-17 Recovered JS components need a loose .d.ts, not allowJs

The recovered design-system components are plain .js with no type annotations.
Turning on allowJs so consumers could import the .js barrel backfired: TypeScript
infers prop types from the JS function parameters, and any parameter without a
default (for example Button's onClick) becomes a REQUIRED prop, so a normal
`<Button>text</Button>` failed typecheck. Fix: keep allowJs false and ship
components/design-system/index.d.ts declaring each export as
ComponentType<Record<string, unknown>> (permissive props, avoids the
no-explicit-any lint). Runtime comes from index.js, types from index.d.ts. The
real per-component prop contracts are enforced by the adherence lint rules, not
by TypeScript. If richer editor types are wanted later, hand-write proper prop
types in the .d.ts; do not turn allowJs back on.
Status: proposed.

### 2026-07-17 Recovered components reference assets not in public/ and with wrong path form

Logo and TeamCard reference image assets by relative path: Logo defaults to
assets/logo-wordmark.png, assets/mark-team-red.png, assets/mark-team-white.png;
TeamCard falls back to assets/badge-hexagon-2020.png. None of these are in
public/ yet (they exist in design/assets/, which is gitignored). Two problems
for whoever wires them: the files must be copied into public/, AND the paths are
relative (no leading slash), so under Next they resolve against the current
route URL, not the public root. They were left verbatim per the recovery
instruction (do not change behavior or defaults). To make Logo and TeamCard show
images, a consumer must pass an explicit src/image/fallback prop that points at
a real public path (for example /assets/logo-wordmark.png), or the design system
must be regenerated with public-root paths. The Button/Badge demo does not use
assets, so the build and render are unaffected.
Status: proposed.

### 2026-07-17 Prize data belongs in prose, not JSON; the migration spec contradicted itself [PROMOTED to CLAUDE.md 2026-07-18]

The migration instructions said to read the prize from that year's data (a JSON
field on the year), while CLAUDE.md's content split says per-year prose lives in
the TSX page. Both cannot hold. A prize field also cannot model the real data: the
prize is not a uniform USD-per-member value. Some years add sponsor prizes (for
example a SUGCON EU registration worth EUR 350 per member in 2019, and Hedgehog
and Razl sponsor prizes across several years), and the standard copy says
alternate arrangements are made where Amazon cards are unavailable. A
perMemberUsd field would be true for some years and false for others.
Resolution, decided by the developer: prizes are prose. Winners pages become one
thin TSX per year filled into a shared WinnersPage layout, symmetric with year
pages filling YearPage. data/winners/{year}.json is awards only, a flat list of
{ category, teamSlug, repoUrl }, nothing else. Prize and FAQ prose extract to
scratch/{year} alongside the year prose, and 2014's ranking prose lives there too
under Option B.
Takeaway: the migration prompt and the winners data model were both wrong to put
prize data in JSON, and are superseded. A human should check CLAUDE.md's design
system component section and content-split section for the same inconsistency
(anything that implies structured data where the split calls for prose).
Status: proposed, needs human check of CLAUDE.md.

### 2026-07-17 A parser keyed on an optional attribute silently drops valid records

When extracting from years of inconsistent hand-maintained markup, a parser that
requires an OPTIONAL attribute to recognise a record will drop every record that
happens to lack it, and the output looks plausible rather than broken, so the
loss is invisible. This bit the migration more than once. The judges parser
required a social link, so it returned 4 of 13 judges for 2017 and 0 of 3 for
2014 (their names were plain text or carried a company instead of a link). The
same shape of bug would have hidden a real 2023 logo behind a fallback, or a
winner whose repo link was a video instead of GitHub. Each time the count came
back plausible (a smaller, believable number), not zero, which is why it slipped.
Takeaway: never key record recognition on an optional field (social link, image,
company, repo). Key on the record's structural position (the list item, the team
card, the section), then treat the optional field as nullable enrichment. And
verify every extraction count against the raw HTML, not against the rendered page
or a prior survey. Every count in this migration was reconciled that way after
this was found. Worth a line in CLAUDE.md's data or migration guidance.
Status: proposed.

### 2026-07-17 Some dashes in migrated content are WordPress artifacts, not authored punctuation

WordPress runs wptexturize on output, which converts a hyphen surrounded by
spaces (" - ") into an en dash (" – "). So an en dash in migrated content is
often not what the author typed; it is a rendering transformation. Three team
names carried this exact shape (The A-team defenders of GOTO, The A-team
Defenders of GOTO, Team Palinka Another Shot, each with a space-flanked en dash).
Restoring the hyphen undoes the WordPress transformation rather than editing a
name. The proof is that an unedited copy of the same text exists outside
WordPress: the GitHub repo names (2019-The-A-team-defenders-of-GOTO,
2021-Team-Palinka-Another-Shot) are hyphenated and never passed through
wptexturize.
Takeaway: where an em or en dash in migrated copy has the wptexturize shape and
an unedited copy of the text exists elsewhere (a repo name, a URL slug, a commit
message), that copy is the ground truth for the punctuation. Restore it rather
than inventing a colon or comma, which would be a different error. Only treat a
dash as authored (needing a real sentence rewrite) when no unedited copy
contradicts it.
Status: proposed.

### 2026-07-17 The dash rewrite has three distinct edit streams, not two: dash rewrite, mechanical copyedit, reconstruction

Rewriting em and en dashes in migrated copy turns up defects that look similar in
the text but must be handled as three separate, separately-logged streams.

1. Dash rewrite: restructuring a sentence to remove an em or en dash.
2. Mechanical copyedit: a fix with exactly one correct target and no judgment
   (miniumal to minimal, a doubled "will be", a broken parenthesis, an impossible
   2013 date on a January 2014 event). One correct string exists.
3. Reconstruction: a defect whose repair has more than one plausible target, so
   choosing one is inferring intent, not fixing a typo (a dropped word in "the
   fact that value full creativity" could be we value, to value, they value).
   Choose only when one repair is clearly right and log it as a reconstruction;
   where there is any real ambiguity, flag it for a human instead of choosing.
   Separate from all three are genuine source contradictions in data (2014 crediting
   two different judge line-ups, Team Orange named winner at 70 points over
   Heisenberg's 77, an "at least three members" line against the max of three).
   Those are preserved verbatim under Rule 2, never reconciled or picked, because
   from outside the source you cannot tell a typo from a fact. What makes the
   streams auditable is the raw dump: every refined file keeps a verbatim
   year-page.raw.md alongside it, and the log names which stream each change belongs
   to. A change that is not in the raw file and not labelled in the log is the thing
   to avoid.
   Status: proposed.

### 2026-07-17 The archive is not uniform across years, and a sparse field is absent, not null [PROMOTED to CLAUDE.md 2026-07-18]

A fourth content correction, after the three edit streams. The migration first
treated one kind of content as if it existed in equal measure every year: I
proposed dropping the per-team module write-ups as non-core, on the assumption
they were roughly "30 a year for 13 years." Investigation against the cached raw
HTML showed the opposite. Module write-ups are abundant only 2015 to 2017 (the
2015 year page carries 22, later years carry them on stray submission pages),
winner-only for 2018 to 2019, and gone from 2022 on, where the winners pages are
link directories with no prose. The right model is: the archive is uneven, each
field is populated only where the source actually recorded it, and where the
source has nothing the field is simply absent. Two consequences for the data.
First, do not invent parity: do not synthesize descriptions for teams the source
never wrote up, and do not backfill later years to match earlier ones. Second,
the honest representation of "no value" is an absent key, not null. An earlier
pass made the fields required and backfilled null onto all 817 teams; that was
wrong twice over, it forced a value where there was none and it entrenched an
over-generalization. The fields are optional and sparse: description?: string and
videoUrl?: string, present only where real, no null, no backfill, and the UI
renders the plain card when a field is absent (the common case). This also
reversed a drop: the keep-list called the write-ups non-core and I dropped them;
the developer overrode that, because the keep-list was written before the
write-ups were understood as the most important historical content on the site. A
keep-list has no authority over content it was written in ignorance of.
Status: proposed.

### 2026-07-17 List-to-prose is a fourth edit stream, the highest-risk one, and join counts must be spot-checked, not trusted

Restoring the module write-ups added a fourth labelled edit stream to the three
already logged (dash rewrite, mechanical copyedit, reconstruction). List-to-prose
is turning a dash-delimited inline list into an Oxford-comma sentence, for example
"Like: - Unlock - Power Operations - Publish Panel - Power Information" becoming
"a few utilities like Unlock, Power Operations, Publish Panel, and Power
Information." It looks like a dash swap but it is restructuring, and it is the one
edit where a word can silently drop or reorder without the diff looking wrong.
Treat it like a reconstruction: label every instance as its own class and verify
each against the verbatim raw dump, item for item, order included. It is rare (one
instance across the whole 2015 to 2019 restore, Horizontal Indians 2015) which is
exactly why it is easy to under-check.

Second, do not trust a clean join count on sight. A stray submission page that
reports 26 of 26 or 44 of 44 joined is also the exact shape a selector mis-join
produces, where the parser silently matched the wrong element for every row. The
guard is a content spot-check: pull three joined teams and confirm the description
and the video link actually belong to that team by checking them against the raw
source lead, not just that a row exists. Both 2016 (26 of 26) and 2017 (44 of 44)
came back fully clean, and both were only trustworthy after the spot-check, not
because the count was round.
Status: proposed.

### 2026-07-17 videoUrl was reversed then restored across two turns: the stable answer is optional and sparse

A schema field whipsawed across two turns and the log should show why, so it does
not happen again. Turn one: I added description and videoUrl to Team and, arguing
the video links were mostly dead, was told to remove videoUrl. Turn two: I over-
corrected the other way, made both fields required (string | null) and backfilled
null onto all 817 teams via a conform script. Both extremes were wrong. The dead-
link premise was also wrong on inspection: the extract found 75 real videos, 44 of
them 2017 YouTube links that largely still resolve plus a GitHub-hosted mp4; the
dead ones (Screencast, goo.gl) were on the winners pages, not in this set. The
stable resolution: both fields optional (description?: string, videoUrl?: string),
present only where a real value exists, never null, never backfilled. A team that
was never written up or never had a video simply has no such key. The general
lesson repeats an earlier one: do not resolve a scoping question by generalizing a
field onto every record. Absence is a first-class, honest state; encode it as an
absent key, not a null placeholder.
Status: proposed.

### 2026-07-17 SCHEMA DECISION for the CLAUDE.md owner: Team.description and Team.videoUrl are optional, sparse, never backfilled [PROMOTED to CLAUDE.md 2026-07-18]

Flagged plainly for promotion into the project rules by a human. Two fields exist
on the Team model to carry the restored per-team module write-ups:

- description?: string what the team built, in prose
- videoUrl?: string the team's submission video

Both are optional and sparse. They appear on a team only where the source actually
recorded that content, and they are absent (no key) otherwise, never null and never
backfilled onto teams that lack them. Coverage is uneven by design: 99 descriptions
and 75 videos across the whole archive, concentrated in 2015 to 2019, none from 2022
on. URL handling inside a description: a trailing bare link or a link that repeats
videoUrl is dropped from the prose (the raw dump keeps it); a URL that is
grammatically part of a sentence is preserved, because the rendered site, unlike the
raw dump, is the only place a reader would follow it. This belongs in CLAUDE.md's
data-rules and content-split sections next to the existing team-data guidance.
Status: proposed.

### 2026-07-17 Year-page prose convention: drop official-rules boilerplate, and the flags the page build inherits

Recorded for whoever builds the year and winners pages (Prompt 3). The refined
scratch prose (scratch/{year}/year-page.md and winners-page.md) is the source for
those pages, and it follows a settled convention worth stating once.

- What the refined year prose keeps: intro, ideas/categories, entry submission
  requirements and deliverables, prizes. What it drops to data: the team roster,
  judges, computed stats (team/developer/country counts), and photo/video/submission
  links.
- The eligibility line ("Must be 21 years or older at time of entry") is a contest
  rule, and dropping it is only allowed when it is not lost. It may be dropped from
  the year page ONLY for a year that has its own official-rules content in the repo
  carrying the same term (2014 to 2017; scratch/rules/official-rules-{year}.raw.md).
  For 2018 onward there is no official-rules page, so the year page is the term's
  only home and the line stays in the prose, verbatim. Do not drop an eligibility
  term on a uniformity argument without confirming a surviving copy first. This was
  a real near-miss: the line was dropped from 2018, 2019, 2020, 2021, 2022, 2025,
  2026, and 2025/2026 had to be restored because nothing else carried it.
- A rule line is never silently grammar-fixed. The source's "Must 21 years or
  older" is missing "be"; where the line is kept it stays verbatim with the slip,
  and where it is dropped it is dropped whole, never reworded. Same discipline for
  any date, number, or name.
- Sponsor blocks (2017 and 2018, Hedgehog/Razl/Feydra) are verbatim third-party
  quotes and stay exactly as written even though they carry "leverage" and
  "seamlessly"; an edited quote is not a quote. Render them as quotes, not body
  copy.
- Two flags are preserved verbatim in the prose and await a human decision, not a
  code fix: the 2024 dual signup deadline (two printed dates, both kept), and the
  2022 "value full creativity" dropped word. Neither should be auto-resolved.
  Status: proposed.

### 2026-07-17 Content removal needs a named-backup check: the eligibility drop was the module-description failure again

The eligibility-line drop is the same failure mode as the per-team module
descriptions, and it is worth naming as a general rule because it has now bitten
twice. In both cases a uniformity argument ("most years do not have this, so drop
it" / "the keep-list calls this non-core, so drop it") deleted unique content, and
in both cases the migration still looked green: linters passed, dashes were zero,
the build was clean. Nothing mechanical catches a silent deletion of real content,
because a deletion leaves no error, only an absence.

What caught it was a per-year losslessness check against a concrete, named backup
location. The refined 2018 to 2022, 2025, 2026 year pages had dropped "Must 21
years or older at time of entry", a contest eligibility term, and for those years
there is no official-rules page in the repo, so the year page was the term's only
home. It was restored verbatim, typo and all. 2014 to 2017 kept the drop because
the term demonstrably survives in scratch/rules/official-rules-{year}.raw.md (2014
uses the unsuffixed official-rules.raw.md, which its own text dates to 2014).

The rule for any content REMOVAL, as opposed to a rewrite: before removing text,
confirm the removed text still exists elsewhere in the repo and name the file
where it lives. If you cannot name a surviving location, it is not cleanup, it is
deletion, and it must not happen in a migration whose whole job is to preserve the
record. A rewrite changes form and keeps the content; a removal must prove the
content survives somewhere else first.
Status: proposed.

### 2026-07-17 Identical source text must get identical treatment; resolve to the rule's standard, not to whichever version was seen first

Two reviewed years, 2021 and 2022, diverged on the same source sentence,
"Notwithstanding the fact that value full creativity in your submission", which
drops a word. 2021's earlier pass reconstructed it to "we value" and argued the
choice was safe; 2022's later pass kept it verbatim and flagged it. The divergence
was not in the content, which is identical, but in inconsistent reviewer approval
across turns: each version was signed off in its own turn without comparing the two.

The reconstruction rule resolves it cleanly. The dropped word has more than one
plausible target ("we value", "to value", "they value", "values"), so it is a
flag, not a choice, and reconstructing it is inventing intent. Both years were made
to read the verbatim source and carry the same flag. The general lesson: when the
same source text appears in more than one place, it must be handled the same way,
and the tiebreak is the rule's standard (here, verbatim-and-flag for an ambiguous
repair), never "whichever refinement happened to be reviewed first". A per-turn
approval does not make two adjacent years that contradict each other correct; the
inconsistency is a defect even when each half was individually approved.
Status: proposed.

### 2026-07-20 Next 16 silently treats a static-prefix bracket folder as literal, not dynamic

The year and winners URLs (/sitecore-hackathon-{year}/ and
/sitecore-hackathon-{year}-winning-teams/) differ only by suffix, both single
top-level path segments. The cleaner routing would be two separate entry-point
folders, app/sitecore-hackathon-[year]/ and
app/sitecore-hackathon-[year]-winning-teams/, so year and winners pages stay
independent. This was tried first and verified by build, not assumed.

Result: Next 16.2.10 does not support a static prefix or suffix around a dynamic
segment, and it fails silently rather than erroring. next build compiled, but
the export wrote literal directories named sitecore-hackathon-[year] (brackets
and all) with a single index.html each; generateStaticParams never expanded, and
no per-year page was produced. A silent wrong output is worse than an error
because the build looks green.

Forced fallback: a single top-level dynamic route app/[slug]/page.tsx whose
generateStaticParams merges the year slugs and the winners slugs, dispatching on
the -winning-teams suffix. dynamicParams=false so only data-derived slugs build.
This produced the correct 12 year plus 11 winners pages. The single dispatcher
was version-forced, not chosen; if a future Next version supports static-prefix
dynamic segments, the two-folder split is the preferred structure. Always verify
a routing shape by inspecting the export output, not just the build exit code.
Status: proposed.

### 2026-07-20 Static-export redirects are a host feature; a navigation CTA is a link, not a button

Two shell facts worth promoting. First, next.config output:"export" ignores
async redirects() (they need a server), so redirects are a host feature and
differ per host (Netlify _redirects, vercel.json, Cloudflare rules). Until the
host is chosen, host-agnostic meta-refresh HTML pages in public/ are the interim
mechanism: they work anywhere and return HTTP 200, not a 301, so they are
explicitly interim. The redirect target convention here: an old submission-video
URL lands on the year teams anchor, /sitecore-hackathon-{year}/#teams, which
creates a build-order contract that the year page must carry id="teams".

Second, the design system Button renders a <button> with an onClick, so a
navigation CTA cannot use it: a button that navigates is the same accessibility
defect as the design's onClick spans. The phase CTA is a next/link Link styled
with design-system tokens to match the primary button. Any future navigation
that visually wants a button follows this pattern, or the Button component grows
an href/asChild affordance upstream.
Status: proposed.

### 2026-07-20 @custom-media is not resolved by the Turbopack CSS pipeline; media-query breakpoints stay literal

Prompt 3 centralized the mobile breakpoint as --shell-mobile-max: 860px in the
flagged custom-property block, but the @media rule still used a bare 860px,
because CSS forbids var() inside a media condition. The obvious fix is the
@custom-media at-rule (@custom-media --shell-mobile (max-width: 860px); then
@media (--shell-mobile)). It does not work here.

Verified by inspecting the emitted CSS after next build: both the @custom-media
declaration and @media (--shell-mobile) were passed through verbatim into the
output chunk, unresolved. No browser implements custom media queries, so the
responsive rules would have been silently dead. The lesson from Prompt 3 applies
again: confirm a build behavior by reading the emitted artifact, not by trusting
that a draft CSS feature is supported.

Resolution: a media-query breakpoint cannot be a named token in this toolchain.
Keep one literal @media (max-width: 860px) per stylesheet, each annotated to
track the documented --shell-mobile-max value, so the number is named and
explained in one place even though the media condition must repeat the literal.
If the build later enables Lightning CSS custom-media drafts, switch to
@custom-media and delete the annotations.
Status: proposed.

### 2026-07-20 registrationFormId is documented as JotForm but the only historical embed is Wufoo

models/Year.ts labels registrationFormId a "JotForm id". The repo's only real
registration embed, scratch/html/enter-the-hackathon.html, is Wufoo: a JS embed
via www.wufoo.com/scripts/embed/form.js with userName "sitecorehackathon" and a
form hash, direct URL pattern sitecorehackathon.wufoo.com/forms/{hash}. There is
no JotForm anywhere in the repo. The Wufoo embed appears on
/enter-the-hackathon/ and /scheduling/. Every registrationFormId is null across
all 13 years, so nothing renders today and the discrepancy is latent.

Resolved by the developer: JotForm traces to a single conversational claim, not
to anything in the repo, and it was wrong to write it into the schema and the
prompts. The evidence points to Wufoo. The provider is deliberately left
undecided: it is a 2027 decision, made when the real form exists, not baked in a
year early against contradictory evidence. Do not privilege a stated memory over
the repo evidence you can see.

Actions taken: RegistrationForm is now provider-agnostic, taking a full,
ready-to-embed form URL (embedUrl) and assuming no provider. The field was
renamed registrationFormId -> registrationFormUrl (full embed URL semantics)
across the model, all 13 data files (every value null, zero migration), the
gating in YearPage, and the generator scripts/extract.mjs. Done while the values
are null because it is the cheapest it will ever be; waiting until a real value
exists in 2027, during a live event, is the expensive path. Verified by an
isolated dry run of the extractor (run against a sandbox cwd so the repo data and
refined scratch prose were untouched): the generator emits registrationFormUrl
for all 13 years, so the generator and the committed data cannot silently
diverge on the next regeneration.

FLAG for a human (this file cannot edit the rule files): CLAUDE.md describes
registration as JotForm. That wording is a conversational claim not backed by the
repo and should be corrected to reflect that the provider is undecided and the
evidence is Wufoo. The models/Year.ts comment is a code comment, not a rule file,
so it was corrected directly (provider undecided, evidence Wufoo, field is a full
registrationFormUrl).
Status: proposed.

### 2026-07-20 Year-page write-ups: surface sparse per-team prose beside the grid, not inside the cards

Descriptions and videos exist for only 99 and 75 teams across the archive,
concentrated 2015 to 2017, winner-only 2018 to 2019, absent from 2020 on. The
design's TeamCard is a fixed four-column grid cell with no room for a paragraph.
Cramming a multi-sentence write-up into a card makes the row ragged (a card with
prose towers over its bare neighbors) and the prose unreadable in a narrow
column. The chosen shape keeps the uniform grid as the roster of record (it
scales cleanly from 11 to 97 teams) and renders a separate "What they built"
list beneath it, containing only the teams that documented anything. A year with
no described teams renders no list at all. This treats absence as a real value
rather than a gap to pad, and it means the conditional per-team element lives
where the data is and nowhere else.
Status: proposed.

### 2026-07-20 Verify claims against repo evidence before acting on them

A conversational claim that registration used JotForm was written into the
schema, CLAUDE.md, and the prompts, but the only registration embed evidence in
the repo is Wufoo (/enter-the-hackathon/, /scheduling/). The developer confirmed
the JotForm reference was their error and said plainly: do not privilege a stated
memory over the evidence you can see.

The lesson: when a stated fact drives code (a provider, an API, a config key, a
number), check the repo for corroboration first. If the evidence contradicts the
claim, flag the conflict rather than complying, and prefer an evidence-anchored
or provider-neutral implementation when a detail is unverified and the decision
can be deferred. Knowledge like this belongs here in LEARNINGS, in the repo, so
it travels with the code and passes through the human-promotion gate, not in any
out-of-repo or session-level memory.
Status: proposed.

### 2026-07-20 AwardRow's rel="noreferrer" already satisfies the external-link requirement

The winners-page repo links open in a new tab through the design-system AwardRow,
which sets rel="noreferrer", not the rel="noopener noreferrer" the front-end
standard and the Prompt 6 wording name. This is not a gap and must not be
"fixed": per the HTML spec, noreferrer implies noopener and is strictly stronger,
severing window.opener AND suppressing the referrer. The security property is
already present. Adding noopener would mean editing a vendored design-system
internal to match a string, not a behavior, and the prompt wording was the
imprecise part. Leave AwardRow as shipped. Elsewhere in the app (footer, header),
app-authored external links use the full rel="noopener noreferrer" per the
standard; only the DS AwardRow uses the equivalent noreferrer.
Status: proposed.

### 2026-07-20 Redirects for a Next output:export site on Vercel: vercel.json, verified on staging

Checked current Vercel docs rather than assuming. Findings:

- vercel.json "redirects" support a real 301 via statusCode:301, and 308 via
  permanent:true. They are evaluated at build and deployed to the CDN edge.
- next.config.js redirects() are Next's framework-native path, but output:export
  drops them (a Next limitation: they need a server). So that path is
  unavailable to this project. That is why the interim redirects were
  meta-refresh HTML.
- The Vercel "Configuration Redirects" doc says, for Next.js, "you do not need
  to use vercel.json; use next.config.js instead." It does NOT say vercel.json
  redirects are ignored for Next, and for the "other"/static case it names
  vercel.json as the mechanism. So there is residual ambiguity about whether
  Vercel, detecting the project as Next.js, applies vercel.json redirects when
  the build is a static export.

Decision, not silently picked: use vercel.json with statusCode:301 for the real
301s, and VERIFY on the staging deployment (curl each redirect source, confirm a
301 with the right Location) before production cutover. If staging shows they do
not fire, the fallbacks are (a) set "framework": null in vercel.json so Vercel
treats it as a static "other" build that uses vercel.json redirects, or (b)
re-add the meta-refresh pages. The staging deploy is the empirical test; do not
treat the docs as a guarantee for this exact case.

Two more platform facts:

- Metadata routes (app/sitemap.ts, app/robots.ts) require
  export const dynamic = "force-static" under output:export, or the build fails
  with "export const dynamic ... not configured".
- www to non-www is a Vercel dashboard domain setting (add both domains, set the
  apex as primary, redirect www to it), NOT vercel.json. The redirect config and
  the domain config live in different places.
  Status: proposed.

### 2026-07-20 The real defect is an unlogged deletion: it leaves no trace and passes every gate

The 2014 ideas list lost two items (an open-source-API idea and a WCAG-compliance
idea) at the raw-to-refined step. The change log recorded only the sanctioned
duplicate removal, not these two. That silent deletion is the actual defect, not
the missing content itself: a content removal with no change-log entry is
invisible to every mechanical gate (lint, typecheck, build, dash, adherence all
pass) and reads as "complete" when it is not. It surfaced only through a full
rendered-page-against-frozen-raw provenance diff, the same method that caught the
five earlier content-loss instances.

The rule (CLAUDE.md already states the principle; this is the enforcement): every
content deletion at ANY pipeline step, raw to refined to component, must leave a
logged trace that names what was dropped and where the removed text still lives.
An unlogged deletion cannot be distinguished from an oversight and is only
detectable by re-diffing the whole rendered surface against the raw dumps. Treat
"the change log accounts for every raw-to-render difference, additions AND
deletions" as the provenance invariant, and re-run the rendered-vs-raw diff
whenever prose is refined. This was the sixth instance of the pattern.
Status: proposed.

### 2026-07-20 Upstream design-system item: TeamCard should lazy-load its image

Lighthouse performance is below 95 on the heavy archive pages (2017 = 73, LCP
~7s mobile), driven by the team-logo images: the design-system TeamCard renders
its image with no loading="lazy", so a 92-team page loads all of them eagerly,
and images.unoptimized is forced by output:export so Next does not lazy or
optimize them. The fix, loading="lazy" on the TeamCard image, is a vendored
design-system internal and was deliberately NOT applied here (do not edit
vendored internals to chase a Lighthouse number on the heaviest archive page).
Record it as an upstream item for the next design-system regeneration: add
loading="lazy" (and ideally width/height) to TeamCard's img. Until then the
LCP hit on the largest rosters is accepted.
Status: proposed.

### 2026-07-20 Staging cutover checklist (verify on the real Vercel deploy)

Two things cannot be verified against a local static server and must be checked
on the staging deploy before the production domain is pointed at Vercel. Keep
them together as the cutover gate:

1. Redirect curl gate: curl all seven vercel.json 301 sources, confirm each
   returns 301 with the right Location (the vercel.json-on-static-export
   behavior is the piece the docs left ambiguous).
2. RSC prefetch 404: served locally, Next output:export emits prefetch requests
   for the dynamic [slug] routes as __next.$d$slug.**PAGE**.txt, an unresolved
   placeholder path that 404s (a console-error / best-practices ding, navigation
   still works). This depends on how Vercel serves the export and cannot be
   reproduced locally. If the prefetch requests still 404 on the real Vercel
   deploy, add prefetch={false} to the dynamic-route Links then. Do not change
   it before staging confirms it reproduces.
   Status: proposed.

### 2026-07-20 Live site holds a second video for five teams; singular videoUrl cannot

The pre-cutover completeness audit (live site vs raw dumps) found the only
content that exists live and was never captured: five teams submitted more than
one video link, and Team.videoUrl is singular, so the first was captured and the
second dropped. 2016: Admin Mullet Reloaded (https://youtu.be/_gF0St8JGqs), The
Jarabaras (https://youtu.be/kYhIVfaqiDs), Red Staffy (https://youtu.be/j0Fi62Zw_xQ).
2017: Red Staffy (https://youtu.be/UJrzGhjfpTo), Sitecore JAM
(https://youtu.be/eL_DH9XMDn0). Each team's first video is in data; these are the
extras. Everything else (rosters, winners, descriptions, judges, sections,
sponsor blocks) is captured end to end.
Decision needed before the live site is retired, since it is the only remaining
source for these two URLs. Option A: accept the design; Team.videoUrl stays
singular and the second videos are not recovered. Option B: recover them, which
means a model change (videoUrl becomes videoUrls, or add a secondaryVideoUrl) and
a data edit for these five teams, plus a component change to render more than one
video. This is a data-model decision, not a mechanical fix, so it is not applied.
Status: proposed. Might belong in CLAUDE.md's data rules if the model changes.

### 2026-07-20 Phase A recovery: videoUrls, submissionCount, restored prose links

Three data/model changes landed together, recovering content the live site was
the only remaining source for. Candidate rule-file promotions:

- Team.videoUrl (string) became Team.videoUrls (string[]). A team may submit more
  than one video; the singular field kept only the first. Same sparse discipline:
  present only where >=1 video, absent otherwise, never null, never an empty
  array, order preserved. CLAUDE.md's data-rules section still says "videoUrl" and
  "75 videos"; update to videoUrls (plural) and note that a handful of teams carry
  two. The scripts/extract-writeups.mjs videoOf (first link only) was the root
  cause and is now videosOf (all distinct videos across anchor href AND text,
  dedupe-identical, keep-distinct, order preserved).
- New field Year.submissionCount (nullable): teams that submitted a finished entry,
  distinct from teams signed up. Non-derivable from the roster. The live site
  states it for two editions only (2017: 57, 2018: 28). Same absent-not-null
  discipline. Add to CLAUDE.md data-rules as a recognized sparse field. Rendered
  as a "Submitted" stat only where present.

Sharp edge worth a note: scripts that call `git checkout -- data/years/*.json`
internally (the video migration did, to reset before re-applying) will silently
revert OTHER uncommitted edits to those files. It reverted submissionCount twice
mid-session. When staging multiple uncommitted data changes, do not run a helper
that checkouts the same files.

### 2026-07-20 Authorized deliberate edit to the recovered TeamCard (member socials) [Phase B, pending render approval]

Finding 4 of the content audit: members were built as objects with optional
twitter/linkedin specifically so reviving the links would be a template change,
not a migration. TeamCard currently renders member names only, so shipping it
unchanged shows LESS per team than the WordPress site did, from data already
captured. The developer authorized evolving TeamCard's members prop from string[]
to accept { name, twitter?, linkedin? }, rendering name plus small icon links
where a social exists, name only where none.

This is a conscious exception to "recovered components are vendored, fixes go
upstream at regeneration." Justified: it is not a bug fix, it is a planned
capability the schema always required, and doing it now against real data beats
deferring to a regeneration with no date. Recorded so it does not later read as a
vendoring-rule violation. If a future design-system regeneration reintroduces the
string[] members prop, this change is on the list to reapply.

### 2026-07-20 SWC drops the space after </strong> when the text node has an entity; use <Lead>

Visual QA (Claude in Chrome) caught a defect invisible to every text-based check:
on six pages a bold label was glued to the next word ("Team Admin/B.Added",
"Documentation.The..."). Root cause: Next's SWC JSX compiler drops the leading
whitespace of a text node that immediately follows </strong> WHEN that text node
contains an HTML entity (&apos;). Same "Documentation. The..." text renders with a
space on 2021/2022 ("cannot", no entity) and glued on 2023-2026 ("can't" ->
&apos;). The space is present in source AND normal built markup inspection is
unreliable, so this is only catchable by looking at the rendered page.
The `{" "}` workaround does not survive: Prettier collapses an inline `{" "}` back
to a plain space, which SWC then re-drops. The two tools fight.
Fix: a structural component components/year/Lead.tsx that renders
<strong>{children}</strong>{" "} and owns its trailing space, so the consuming
prose is <Lead>Label.</Lead>Text with no bare </strong>-to-textnode boundary for
SWC to collapse and no gap for Prettier to normalize. Zero apostrophes touched
(the verbatim 2014 outlier is protected). Applied to the seven broken leads;
verified in the browser that the space renders. The pattern should be used for
every "<strong>Label.</strong> Text" lead-in going forward; the remaining plain
<strong> leads work today only because their text carries no entity, so they are
latent risk and are candidates to convert to <Lead>. Might belong in
CODING-STANDARDS-FRONTEND.md as a required pattern.
Status: proposed. Lesson: at least one rendered-page pass is mandatory before a
release; text and markup checks cannot see a compiler whitespace collapse.

### 2026-07-20 Lead is now the enforced pattern for bold lead-ins (sweep complete)

Follow-up to the SWC whitespace defect: swept ALL 33 remaining
"<strong>Label.</strong> Text" lead-ins across the year content modules to
<Lead>. There is now zero bare <strong> in the content; every lead-in owns its
trailing space through the component, so the </strong>-to-textnode boundary that
SWC collapses cannot exist. The bug is extinct, not dormant: a future edit adding
an apostrophe near a bold label can no longer reintroduce it. Verified the sweep
changed prose in zero files (tags-stripped comparison, imports excluded) and left
every &apos; untouched, then confirmed in the rendered browser on multiple pages
and both contexts (<p> and <li>): 2014, 2016, 2017, 2020, 2023, 2024, 2025, 2026.
Coding standard to promote into CODING-STANDARDS-FRONTEND.md: a bold lead-in label
followed by descriptive text uses <Lead>Label.</Lead>Text, never
<strong>Label.</strong> Text. Rationale in the prior entry (SWC drops the space
after </strong> when the following text node holds an HTML entity; Prettier
collapses the {" "} workaround; only removing the boundary fixes it). Inline
<strong> emphasis mid-sentence is unaffected and stays <strong> (there were none
in the content). A lint rule forbidding "<strong>...</strong> " lead-ins in
content modules would make the standard self-enforcing.
Status: proposed.

### 2026-07-21 On the About page, judging criteria must trace to the published rules

The About page asserted a seven-item judging framework that traced to a
paraphrase introduced in conversation at project start, not to any source. This
is the JotForm-class error (a conversational claim treated as fact) and About is
where it is most dangerous, because it is the only content surface with no raw
dump to diff against. The check that caught it: fetch the official-rules pages and
compare. Reality: 2014 rules published four scored criteria; 2015+ rules say each
panel uses its own criteria; modern requirements list what judges look for. Lesson,
worth a line in the About/provenance discipline: any judging-criteria claim on the
site must quote or clearly paraphrase the official rules or the year requirements,
and where the event never published a fixed set, say so and mark the dimensions
illustrative. Do not let a plausible framework survive because it sounds right.
Status: proposed.

### 2026-07-21 Authorized vendored edit: TeamCard logo objectFit cover to contain

Team logos were cropped in the roster: TeamCard.js sizes the logo img to
width/height 100% of a 1:1 square with objectFit: cover, so any non-square logo
lost its edges. "The Sitecore Redemption" (a tall circular badge with a wordmark
below) had "REDEMPTION" sliced off at the card bottom. The fix is objectFit
contain: the whole logo is scaled to fit inside the square and letterboxed, with
no crop. Centering was already handled by the container (display flex,
alignItems/justifyContent center) and object-position defaults to center, so the
change is one line. The fallback hexagon badge is unaffected: it renders at 62%
width with height auto, an intrinsic-ratio box where objectFit has no effect.

This is a deliberate edit to a vendored, recovered design-system file
(components/design-system/brand/TeamCard.js), taken on the authorized-edit path
rather than forked into an app-layer copy, per the standing instruction to fix
vendored source in place and log it. REAPPLICATION NOTE for the next
design-system regeneration: TeamCard's logo image must ship with
objectFit: "contain", not "cover". If the regenerated bundle reintroduces cover,
reapply this change. Verified in the browser on 2026 (mixed real logos and
fallback badges): the Redemption wordmark is fully visible, Sitecore Quest is
fully contained, and equal row heights (align-items: stretch) are preserved.
Status: proposed.

### 2026-07-21 CLAUDE.md voice example still quotes the retired judgy line

The site's framing copy used "We are going to be judgy here, we are judges after
all" as a brand-voice line. Per the developer's ruling this turn, the two framing
occurrences (the winners-page intro and the About page) were replaced with "We
read every submission closely. Our judges give their time to do it right." The
six OTHER occurrences in the year content modules (2021 to 2026) were left
verbatim, because there they are migrated third-party requirements text, not our
framing, and softening the event's own words to a tonal preference is exactly the
error this project refuses elsewhere.

Governance flag (Rule 7, not self-editing CLAUDE.md): CLAUDE.md's Voice section,
under "First person plural for organizers", still gives "We are going to be
judgy here, we are judges after all" as the worked example of organizer voice.
That example now contradicts the shipped framing copy. A human should update the
example in CLAUDE.md to the new line, or to another organizer-voice sentence that
is not the retired one.
Status: proposed.

### 2026-07-21 CLAUDE.md's stated country counts were inherited from the live site's hand-maintained summaries; the roster is the real source

CLAUDE.md's "facts that must not drift" list carries two country figures: "42
teams from over 15 countries in 2024" and "52 teams from over 13 countries in
2025". Both were absorbed from the live site's hand-maintained summary lines
("Entries from over 15 countries", "Entries from over 13 countries"), not
computed from the roster. Country counts are computed at render, never stored
(editionScale in lib/content.ts unions every team's countries array), so a fixed
number in CLAUDE.md is drift-prone by construction.

Traced every stated team/country figure against the roster data and the live
page. Findings:

- All six stated TEAM counts are correct and match the roster exactly: 2014=11,
  2015=36, 2016=48, 2019=97 (and 97 is genuinely the peak: 2021=95, 2017=92),
  2024=42, 2025=52. No team-count change.
- 2024 countries: roster computes 13 (Australia, Belarus, Brazil, Canada,
  Colombia, Denmark, Ecuador, India, Jordan, Poland, UK, USA, Ukraine). Verified
  team-by-team against the live roster; identical, nothing dropped in extraction.
  CLAUDE.md and the live summary both say "over 15". The live summary overcounts
  its own roster. Correct figure: 13.
- 2025 countries: roster computes exactly 13 (Australia, Brazil, Colombia,
  Denmark, Ecuador, India, Jordan, Poland, Sweden, UAE, UK, USA, Ukraine).
  Verified against the live roster (only United Kingdom/UK and United States/USA
  spelling-variant normalization). CLAUDE.md and the live summary say "over 13";
  "over" implies 14+, but it is exactly 13. Correct figure: 13.

Corrections to promote into CLAUDE.md's "Known scale" line (Rule 7, human
promotes; not edited here):

- 2024: "over 15 countries" becomes "13 countries".
- 2025: "over 13 countries" becomes "13 countries".

Nuance that sharpens the lesson: the live country summaries are unreliable in
BOTH directions, so the rule is not "the live always overcounts". The live 2016
line ("15 different countries") matches its roster exactly (15). The live 2019
line ("over 25 countries", listing 25) is LOWER than its roster, which computes 26. Neither 2016 nor 2019 is a CLAUDE.md claim, so neither needs a correction.

The 2019 roster-26-vs-live-25 gap was then traced in full (team-by-team against
the fresh live page) to rule out an over-capture, a country invented in the data
that the live page never assigned. It is not that. The data reproduces the live
2019 roster exactly: 97 teams both sides, zero name gaps, zero per-team country
mismatches, and the 26-country union is identical (only cosmetic differences:
the live page spells Brazil as "Brasil" and carries accented team names). The
26th country is Switzerland, carried by exactly one team, sCHackers, and the
live roster lists that team as "sCHackers - Switzerland". So the data is right.
What undercounts is the live page's own numbered SUMMARY list of 25 countries,
which omitted Switzerland even though sCHackers appears on the same page's
roster. This is the same defect class as 2024 (the live summary disagrees with
its own roster) in the opposite direction, and it confirms the direction test:
an over-capture would have been a country in the data not on the live roster; a
live undercount is a country on the live roster missing from the live summary.
2019 is the second kind. No data change.

Lesson: CLAUDE.md's "facts that must not drift" treated the live site's stated
summary numbers as ground truth, but for anything the app computes from the
roster (team and country counts), the roster data IS the source and a stated
summary is just another hand-maintained claim that can be wrong. Where a stated
summary and its own roster disagree, the roster wins. Consider whether these
computed figures belong in CLAUDE.md as fixed numbers at all, or should be stated
as "computed from the roster" so they cannot drift from the data again.
Status: proposed.

### 2026-07-21 2020 winners repo links recovered; 2014 has parity; ranked years need a #results anchor

Scrutiny of the two ranked prose-only years (2014 and 2020) against their live
winners content, prompted by the redirect landing at the page top rather than the
winners content.

- Live 2020 /sitecore-hackathon-2020-winning-teams/ is a ranked 1st/2nd/3rd list
  (XTeam, KATSU!, Already Tired), NOT per-category. That confirms the prose-only
  classification is correct: 2020 is a genuine ranked exception, not a year that
  should have a winners file. But the migrated year-page results prose had dropped
  the three per-team GitHub repo links the live page carried. Same recovery class
  as the module write-ups and the eligibility line: present on the live site,
  absent from the new one, and the live source vanishes at cutover. Restored the
  three links (github.com/Sitecore-Hackathon/2020-XTeam, /2020-KATSU,
  /2020-Already-Tired), verified all three resolve to real repos in the org first,
  as external links matching the site's existing "GitHub project" convention.
- 2014, the other ranked prose-only year, was checked the same way and has FULL
  parity. Its live winners content lived on the year page itself (no separate
  winners URL: /sitecore-hackathon-2014-winning-teams/ 404s on the live site), and
  every external link on the captured live page (Heisenberg, Team Orange, and
  Uniques github plus the Uniques marketplace link) is already carried in
  Year2014.tsx. No 2014 fix, no 2014 redirect, no 2014 anchor needed.
- Anchor refinement: the old 2020 winners URL redirected to the year-page top, not
  the winners content, because there was no fragment to target. Added id="results"
  to the 2020 Results section and pointed the vercel.json 301 at
  /sitecore-hackathon-2020/#results, with a .year-section[id] scroll-margin-top of
  --header-height so the heading clears the sticky header (same treatment the
  #teams roster anchor already had). General point for any ranked year whose old
  winners URL redirects to the year page: give the results section an id and target
  the fragment, so a visitor following the old link lands on the winners content
  rather than the page top and a scroll.
  Status: proposed.

### 2026-07-21 Two distinct "has winners" concepts exist; do not conflate them

There are now two separate winners predicates and they mean different things:

- hasWinners(year) FUNCTION in lib/content.ts: does data/winners/{year}.json
  exist. Drives the year-page winners button (YearActions), the home and about
  winners CTAs, and the winners route params. This is the "is there a winners
  PAGE" question.
- Edition.winnersHref (built by buildEditions, consumed only by SiteHeader): the
  nav dropdown's Winners destination, which is broader. It is non-null for winners
  -file years (points to the winners page) AND for ranked prose-only years (2014,
  2020, points to the year-page #results anchor). This is the "does this edition
  have winners CONTENT to link to, and where" question.

The distinction matters because a naive change ("make 2014/2020 show winners")
could flip the shared hasWinners function and accidentally add a winners button to
those year pages or break the winners-route generation. The safe boundary: the nav
uses Edition.winnersHref; everything else uses the hasWinners function. When
touching winners logic, confirm which of the two a consumer reads before changing
either. The ranked prose-only years are identified by a results section in their
content (rankedResultYears in components/year/content/index.ts), not a hardcoded
year list.
Status: proposed.

### 2026-07-21 2014 and 2015 genuinely have no country data; the empty arrays are correct

Confirmed against the live site: neither the live 2015 page nor the live 2014
(first-ever) page carries any per-team country or location data. Every team in
data/years/2014.json and 2015.json has countries: [] (empty array, key present),
and that matches the source, it is not an extraction loss. The two earliest
editions never captured countries. Do NOT "recover" country data for 2014 or 2015;
there is nothing on the live site to recover, and inventing it would violate Rule 2.
The computed country count for these years is legitimately 0, and the UI hides a
zero country stat (absent, not zero) rather than showing "0 countries". This is the
one place a zero-count is expected and correct, distinct from the country-count
overcounts found in CLAUDE.md's stated figures (see the 2024/2025 entry).
Status: proposed.

### 2026-07-21 JSON-LD decisions: 2014 no Event, FAQ single-sourced, and a found meta-description bug

Structured-data build surfaced three things worth recording.

- 2014 gets no Event schema. Its startsAt/endsAt are deliberately null (the source
  never stated a precise timestamp) and Google's Event rich result requires
  startDate. eventSchema returns null for a null startsAt rather than fabricating a
  date from the prose, which would be a second source and a Rule-2 invented fact.
  If 2014 should ever carry an Event, populate startsAt/endsAt in 2014.json from the
  migrated window prose first, as a deliberate data task.
- FAQ single-sourcing: the four participation FAQs were JSX in ParticipationFaqs.tsx.
  For FAQPage schema they were extracted to PARTICIPATION_FAQ_ITEMS (plain q/a
  strings); the accordion now renders from that array and the schema builds from it,
  so the schema text is byte-identical to the visible answer by construction. Google
  requires FAQPage schema to match visible content; the schema is also gated on the
  same visibility condition as the accordion (year pages always; winners only when
  current), not a separate flag that could drift.
- FOUND, then FIXED 2026-07-21 (metadata pass): the year-page meta description in
  app/[slug]/page.tsx generateMetadata reads "{teamCount} teams from {countryCount}
  countries", which prints "36 teams from 0 countries" for 2015. The absent-not-zero
  fix reached the visible country stat and the 2014 outlier description but not this
  generateMetadata. 2015 is the only page affected (2014 has its own teams-only
  description). The Event schema sidesteps it with a teams-only description for
  zero-country editions, but the meta description itself should get the same
  countryCount > 0 guard. Same class as the visible country stat hidden earlier.
  Status: proposed.

### 2026-07-21 Authorized vendored edit: AwardRow rebuilt as a description-list group

The winners awards rendered as div soup: AwardsList wrapped AwardRow components in a
plain div, and each AwardRow (vendored) was a flex div holding a number span and
nested divs for category and team, with the repo link a sibling. No list, no
term/value pairing, categories not headings. An answer engine could not read
"category X to team Y" from it, and axe validated no list semantics because there
were none.

Fix, semantic-list per the audit: the set is a description list (dl), each award a
group (div) with dt = category and dd = winning team plus repo. A dl, never an ol,
because per-category awards are unordered, not a ranked 1st/2nd/3rd. Split across
layers: AwardsList (app) changed its container div to dl; the item-level dt/dd live
inside AwardRow, so that was the authorized vendored edit.

The AwardRow rewrite (components/design-system/brand/AwardRow.js), for reapplication
at the next design-system regeneration:

- category div -> dt, team div -> dd, repo <a> moved inside the dd (it is that
  winner's repo), number span marked aria-hidden (display ordering only, never a
  rank; still sourced from the index prop, which stays, so the number tracks the
  data rather than DOM order).
- repo link rel fixed from "noreferrer" to "noopener noreferrer".
- inline styles removed and moved to app-layer winners-page.css (.winners-award*),
  matching the rest of the app; the hover became a CSS :hover, so AwardRow no longer
  needs useState and dropped "use client" (it is now a plain render component). The
  index/category/team/repoUrl prop interface is unchanged.
  If the regenerated bundle reintroduces the div-soup AwardRow with inline styles and
  useState hover, reapply this: dt/dd semantics, repo in dd, aria-hidden number, the
  rel fix, and the move to app-layer CSS. No fork.

Verified from the built HTML and axe (Lighthouse a11y): dl not ol, dt/dd valid
(definition-list and dlitem audits pass), number aria-hidden, repo inside dd with
rel="noopener noreferrer", no stray rel="noreferrer". Honest note: the winners a11y
score is unchanged at 96 because the div soup was never an axe ERROR, it was an
AEO/semantic deficiency, so there was no axe violation to clear. The payoff is the
valid description-list structure an answer engine can read, plus the rel fix.
Status: proposed.

### 2026-07-21 Accessibility: team-card country label contrast (vendored) + roster touch targets

Two audit accessibility fixes on the roster, same visual layer.

- Team-card country label (vendored TeamCard.js) was brand red on white at 11px =
  4.27:1, failing AA. Changed to var(--text-muted) (gray-600), the same fix already
  applied to the year-detail-label and year-judge-company caption labels. This was
  the only remaining real color-contrast defect (dark-on-light). Authorized vendored
  edit, reapply at regeneration: the country label uses --text-muted, not --brand.
- Roster social icons (LinkedIn/Twitter) were a 14px tap area, below the WCAG 2.2
  24px target-size minimum, the mobile touch-target failure. Fixed at the app layer
  (year-page.css .team-member-social): min-width/min-height var(--space-5) (24px) and
  center the icon, which stays 14px. No vendored edit needed.
- White-on-red buttons and badges (white on --brand, 4.28:1) are LEFT AS-IS by
  decision: it is the accepted brand tradeoff, and the only fix is a darker brand red,
  which is a brand change we are not making. Kept flagged.

Verified with axe (Lighthouse a11y, local build) on the 2017 roster: score 92 -> 96,
target-size now PASS. Honest read of color-contrast: it still shows FAIL because the
audit is all-or-nothing and the accepted white-on-red remains, but the failing NODES
are now ONLY white-on-red (the badge/eyebrow and the primary CTA); the red-on-white
country label is gone from the set. So the +4 to the a11y score came from the
touch-target fix, not the country label, and a11y is capped at 96 until white-on-red
changes, which by decision it will not. Status: proposed.

### 2026-07-21 Upstream: recovered vendored components use useState for hover, forcing a client boundary

A pattern in the recovered design-system components: they implement hover with
useState + onMouseEnter/onMouseLeave, which requires "use client" and ships a client
component for what is pure presentation. AwardRow and TeamCard both did this. CSS
:hover does the same job with no client boundary.

Status: PARTIALLY ADDRESSED. AwardRow was converted this session (its repo-link hover
moved to CSS :hover, inline styles moved to app-layer CSS, and it dropped "use client"
to become a plain render component; see the AwardRow vendored-edit entry). TeamCard
still exhibits it: its card-lift hover (box-shadow + translateY) is still a useState
hover, so TeamCard remains "use client". Converting TeamCard's hover to CSS :hover
would drop its client boundary too and fully address this; it was out of scope for the
accessibility pass and is left as a follow-up. Regeneration note: if the bundle is
regenerated, the hover-as-CSS treatment (and the "use client" removal) must be
reapplied to AwardRow, and can be extended to TeamCard. Status: proposed.

### 2026-07-21 "Recorded not rendered" for dead links: keep the reference, drop the live href

When an external link a team's work was published at is verifiably gone, the
reference is real content and must not be deleted (same discipline as never
dropping migrated content). The pattern established: a data flag marks the link
dead, and the component renders it as non-clickable muted text with "(no longer
available)" rather than a live <a href> into a 404. The URL stays in the data as
the record; only the clickability is removed.

Representations (all sparse, absent when not dead):

- descriptionLinks: { url, label, unavailable?: boolean }.
- Team.unavailableVideoUrls?: string[] (parallel to videoUrls, so the 73 live
  videos keep the plain string[] shape and are not migrated for two dead ones).
- Award.repoUnavailable?: boolean (keeps repoUrl as the record).

Renderers: TeamRoster (descriptionLinks + videos) and the vendored AwardRow (repo).
Do NOT set the dead URL to null, which would drop the reference entirely; that
loses the fact the work existed there.

Vendored-edit addendum (append to the AwardRow entry): AwardRow gained a
repoUnavailable prop this pass, and its prop declaration in .oxlintrc.json was
updated to include it (the adherence rule enforces the declared prop set). At
regeneration, reapply both: the repoUnavailable rendering in AwardRow AND
repoUnavailable in the AwardRow prop allow-list in .oxlintrc.json. A component
interface change must update its adherence declaration or lint errors.

Method note for dead-link audits: a curl 000 is not "dead" on its own. Three of
the flagged links were sandbox failures, not gone: brimit.com (TLS handshake fails
in curl but WebFetch loads the live site). Distinguish DNS-does-not-resolve
(ENOTFOUND, genuinely gone, e.g. sitecore.unic.com) from connection/TLS failures
(site up, tool blocked). Check DNS, try a second tool, and for GitHub repos follow
redirects (a renamed repo 301s; a deleted one 404s) and check the org before
calling an org repo gone. Early-year repos are external (personal/team accounts)
with no org fallback, which is where the only real loss was.
Status: proposed.

## 2026-07-22 Verify raw served HTML before acting on social-debugger output

The Facebook sharing debugger's constructed-properties table displayed
twitter fields under an og:temporal:twitter:* label, which read like a
sitewide tag malformation. The served HTML was correct all along; the label
was the debugger's own rendering. Third-party inspector displays (Facebook
debugger, card validators, SEO tools) reformat and relabel what they scrape.
Before changing metadata code, curl the deployed page and read the raw meta
tags; treat inspector output as a pointer, never as the observation itself.

## 2026-12-12 A future year's data file leaks into every all-years reader

Adding data/years/{year}.json before the edition runs puts that year into
everything that calls listYearNumbers: the year route, the nav, the sitemap,
the 404 edition list, and the About aggregate. Anything that turns the roster
into a sentence or a count ("0 teams built", "14 editions") then states
something false. When starting a new edition, check every listYearNumbers and
editionScale caller, not just the year page. The About filter now uses the
phase flag. Year-page surfaces use teamCount === 0.

## 2026-12-12 Server HTML diffs do not cover the header edition lists

The header dropdown and the "All editions" list reach the page through the RSC
flight payload in inline scripts, not the server-rendered HTML. A DOM diff that
drops scripts proves the page body unchanged but says nothing about nav. The
payload also renumbers its references when anything upstream changes, so a raw
text diff of it is noisy. To check nav changes, read the serialized editions
array in the payload, or test buildEditions directly.

## 2026-12-12 autocrlf rewrites committed files to CRLF and fails Prettier

core.autocrlf is true on this machine, and Prettier expects LF. Files that git
checks out (on a merge, a branch switch, or a pull) land in the working tree
as CRLF, and `npm run format:check` then fails on files nobody edited. The
commits are clean LF. `prettier --write` restores LF with no content change,
but git status keeps listing the files as modified. If this keeps happening,
add a .gitattributes with `* text=auto eol=lf`; that is a repo-wide change for
a human to decide.

## 2026-12-12 The JotForm registration form outgrows its fixed frame

RegistrationForm sizes the iframe with the year-register-frame CSS class (720px
minimum) and does not load JotForm's resize script. The 2027 signup form is
taller than that and scrolls inside the frame, a nested scroll that is clumsy
on mobile. A larger fixed height only guesses the provider's form length, which
changes whenever the form is edited. The real fix is the provider's resize
script, which is a new external dependency and needs approval.

## 2026-12-12 JotForm's embed script places its iframe next to its own tag

JotForm's standard embed (`<script src="https://form.jotform.com/jsform/<id>">`)
creates the form iframe and inserts it right after that script element, or at
the end of the body if the script sits in the head. next/script injects
scripts with document.body.appendChild, so loading this script through
next/script would put the form below the footer. RegistrationForm appends the
script to its own element in an effect, which React leaves alone because it
renders no children there, and empties the element on unmount. The script also
looks up the iframe by the form id for every setHeight message, so only one
copy of a given form can be on a page. It sizes the frame from the form's own
messages: it does not resize on a later viewport width change.

## 2026-12-12 A countdown that reads right can still be invisible

The round 4 check of the 2027 page read the countdown's text and called it
correct. The digits were white on a white page: HeroCountdown passes `dark`
to Countdown on every page, which only suits the oxblood home hero. A DOM or
text check cannot catch a colour problem. Check a component that is shared
across a dark and a light surface with a screenshot on each.

## 2026-12-12 The JotForm frame only measures itself once per width

JotForm's form posts setHeight on load and when its content changes (for
example validation messages), but not when its frame is resized. A rotation
leaves the old height in a frame with scrolling off. RegistrationForm now
rebuilds the embed on a width change, which also clears any typed input. To
size inline-styled design-system components on narrow screens, CSS zoom
works where transform does not: zoom shrinks the layout box too, so the
element stops overflowing instead of only looking smaller.

## 2026-12-12 The design-system components are typed as AnyComponent

components/design-system/index.d.ts declares Countdown, Badge, Stat, and most
others as AnyComponent, so TypeScript accepts any props on them. A missing or
wrong prop (Countdown's `dark`, which decides white or dark digits) compiles
cleanly. The declared props are only visible in the component source under
components/design-system/brand and core. Read that source before passing or
omitting a prop, and check the result in a browser, since the typecheck gate
cannot catch it.

## 2026-12-12 Removing a conditional child changes every page's payload

A `{flag ? <X /> : null}` child is serialized into the React payload on every
page that renders the component, as a literal null, even where the flag is
false and nothing shows. Removing the condition changed the payload of all 13
past-edition pages (a two-item children array became one), while their
rendered HTML stayed identical. A "past editions byte-identical" gate cannot
hold for a change to a shared component like that. The gate that can hold is
rendered markup with scripts removed, plus a tally of payload hunks to show
they are only that.
