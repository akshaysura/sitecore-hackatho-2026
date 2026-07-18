# Progress Log

Append-only record of work on this project. After every completed task, add a
dated entry. This lets work resume cleanly in a later session or on another
developer's machine. See docs/CONSTITUTION.md, rule 5.

## Entry format

    ### YYYY-MM-DD  Short title
    Done: what changed and why.
    Left: what is still open.
    Notes: decisions, tradeoffs, blockers, open questions.

## Log

### YYYY-MM-DD Project initialized

Done: repository set up from the Claude project base.
Left: fill in CLAUDE.md for this project; write or link the project spec.
Notes: replace this entry with the first real task.

### 2026-07-17 Scaffold the Next.js app (static export, no CMS)

Done: stood up the app skeleton. Next.js 16.2.10 with React 19.2.7, App Router,
TypeScript, manual scaffold (not create-next-app). Static export configured in
next.config.mjs (output: "export", trailingSlash: true to preserve the live
trailing-slash URLs, images.unoptimized: true). Directory layout: app/ for
routes, components/ data/ models/ lib/ public/ (empty, .gitkeep), styles/ for
the vendored design system. Copied the design system CSS verbatim into
styles/design-system/ (styles.css plus tokens/) and import it once in
app/layout.tsx. Empty home page renders a single heading. ESLint (adapted from
config/eslint.config.mjs), Prettier, husky, and lint-staged wired; CI at
.github/workflows/ci.yml runs lint, format:check, typecheck, build on push and
pull_request. Pre-commit hook runs lint-staged.
Left: recover the design system's React components from _ds_bundle.js and write
the index.js barrel (see LEARNINGS.md). Then build pages.
Notes: two forced deviations from the plan, both agreed with the developer.
(1) The base ESLint and Prettier configs carry Tailwind plugins this project
forbids; the root copies drop them. (2) oxlint was dropped entirely. The design
system's _adherence.oxlintrc.json expresses every substantive check as a
no-restricted-syntax selector, and oxlint does not implement that rule (and
does not plan to), so it could not run the config despite the file name.
ESLint enforces those rules instead: eslint.config.mjs imports the shipped
.oxlintrc.json and derives the adherence rules from it, so the design system
stays the single source of truth, with severities raised from warn to error and
scoped to app, components, lib, and models. CLAUDE.md's quality-gates section
still names oxlint and says both linters run; that is now inaccurate and is
flagged in LEARNINGS.md for a human to correct. Gates were watched fail then
pass: a .tsx file with a raw hex literal failed lint with a nonzero exit and
passed once removed; a file with an em dash failed the dash rule.
One functional finding, left unchanged this task per instruction and recorded in
LEARNINGS.md: the Next build strips the design system's remote Google Fonts
@import, so the static export inlines all 110 CSS tokens correctly but never
loads Lato or JetBrains Mono. Text falls back to the system stacks in the
tokens. Fix (load fonts at the app layer) belongs to a later task.
Pre-commit hook runs lint-staged with --no-stash. lint-staged 16's backup step
fails to capture git stash create output under this machine's git
(2.36.1.windows) and aborts every commit with "Needed a single revision" before
any linter runs. --no-stash skips the backup so the real gate runs; the
tradeoff is that unstaged changes are not stashed during the run. Verified end
to end: a staged file with a raw hex literal was blocked by the hook via eslint
and nothing was committed. Also in LEARNINGS.md.

### 2026-07-17 Load the design system webfonts at the app layer with next/font

Done: fixed the dead webfonts without touching the vendored design system CSS.
app/layout.tsx loads Lato (300, 400, 700, 900) and JetBrains Mono (400, 500, 700) with next/font/google, each exposed as a CSS variable (--font-lato,
--font-jetbrains-mono) and applied to <html>. New app/fonts.css, imported after
styles.css, redefines --font-brand, --font-body, and --font-mono to point at
those variables with the same system fallbacks the design system already
specifies. The design system defines --font-body but never applies it to an
element, so app/fonts.css also sets body { font-family: var(--font-body) } (a
small app-layer addition, agreed in advance).
Verified in the built output and in the browser, not just by the build passing.
In the bundled CSS the app override sits after the design system tokens (offsets
9372 for the design system --font-brand, 10789 and 11094 for the app override
and body rule), so it wins the cascade. Served out/ and checked computed style:
body and h1 resolve to Lato, a var(--font-mono) element resolves to JetBrains
Mono, and document.fonts.check reports both loaded. The rendered stacks carry
next/font's "Lato Fallback" and "JetBrains Mono Fallback", which proves the app
override won over the design system's literal 'Lato'. Runtime network showed
zero external requests and zero googleapis or gstatic requests; five self-hosted
woff2 files loaded from /_next/static/media. All gates green.
Left: nothing for fonts. Open question flagged for a human in LEARNINGS.md: the
design system's tokens/fonts.css remote @import is now redundant.
Notes: next/font fetches the fonts at build time and self-hosts them, so the
build machine needs network during next build.

### 2026-07-17 Promote learned rules into CLAUDE.md (quality gates, vendoring)

Done: the developer promoted several findings from LEARNINGS.md into CLAUDE.md,
and directed the exact edits. Rewrote the Quality gates section: ESLint is the
only linter and carries the front-end standard, the dash rule, and the
design-system adherence rules; adherence is derived from the shipped
.oxlintrc.json at config load and raised from warn to error, scoped to app,
components, lib, models; oxlint is not used because it does not implement
no-restricted-syntax; added Prettier as a gate; noted next build needs network
for next/font; added the principle that a gate not watched failing is not a
gate. Added a Design system bullet: styles/design-system/** is vendored and
never edited, app-layer overrides live in app/ loaded after styles.css, with
the next/font work as the worked example, and fixes belong upstream at the next
regeneration.
Left: nothing. Marked the promoted LEARNINGS.md entries accordingly, and the
fonts.css redundancy question is now resolved by the vendoring rule (keep as-is,
fix upstream).
Notes: flagged the constitution rule 7 tension first (rule files are not
self-edited by Claude; changes flow through LEARNINGS for a human to promote).
Proceeded because the developer made the promotion explicitly and supplied the
exact text. Verified CLAUDE.md carries no em or en dashes and re-confirmed the
adherence gate still bites: a raw hex literal in components/ failed lint with a
nonzero exit and passed once removed.

### 2026-07-17 Recover the design-system components from _ds_bundle.js

Done: recovered all 15 components from the vendored bundle into real source at
components/design-system/{brand,core,forms}/, 15 exports across 14 files, plus
an index.js barrel (the only public entry point) and an index.d.ts. Conversion
was format only: React.createElement to JSX, the Babel _extends helper to object
spread, ES modules with named exports, named hook imports (no React namespace).
Added "use client" to the 10 files that use hooks (AwardRow, Countdown,
TeamCard, Accordion, Button, Card, Tag, Checkbox, Input, Select); Logo, Stat,
Alert, Badge have no hooks and stay server components. Raw hex and raw px in the
internals were left as-is per instruction.
eslint.config.mjs: added a block for components/design-system/**/\*.js applying
the dash rule and the adherence prop-shape selectors with the raw-hex and raw-px
selectors dropped, JSX parsing on, type-aware linting off, and no-unused-
expressions set to allowShortCircuit so the source's `onChange && onChange(x)`
statements pass without a rewrite. Rewrote the derived no-restricted-imports
patterns from components/{brand,core,forms}/** to the real nested
components/design-system/{brand,core,forms}/**, still applied to consumers so
the barrel is the only way in. Both are app-layer adjustments; .oxlintrc.json is
untouched. tsconfig allowJs stays false; added index.d.ts typing the exports
loosely, because with allowJs the JS inference made every no-default prop (for
example Button.onClick) a required prop and broke consumers.
app/page.tsx now imports Button and Badge from the barrel as a minimal render
demo (replace when real pages are built).
Left: wire the four component assets into public/ (see report and LEARNINGS).
Notes: constitution Rule 1 forced one deviation from verbatim, reported: Tag's
JSDoc used an em dash between the words "tag" and "e.g.", rewritten to use a
comma ("tag, e.g."). Architectural
call, flagged for the developer: the recovered internals are linted only by the
dash rule and the adherence prop rules (hex/px exempted), not the full front-end
standard, so TeamCard's array-index key and the onClick-on-span patterns are
left as-is. Everything watched fail then pass: browser computed style shows the
Button rendering with --brand red (rgb(229,55,42)), pill radius, Lato, white
text, and the Badge brand-red uppercase; a raw hex in app scope fails lint; a
deep import past index.js fails lint; the barrel import is allowed. All gates
green.
