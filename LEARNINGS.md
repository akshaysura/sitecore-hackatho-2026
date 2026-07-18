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

### 2026-07-17 oxlint cannot run the design system's adherence config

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

### 2026-07-17 Design system shipped no importable components, only a bundle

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

### 2026-07-17 Next drops the design system's Google Fonts @import; webfonts do not load (RESOLVED)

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
