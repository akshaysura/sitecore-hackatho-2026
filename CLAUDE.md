# CLAUDE.md

Guardrails for Claude Code in this repository. Read this before any work.

## What this project is

The redesign of sitecorehackathon.org, moving the site off WordPress to a
static Next.js build with no CMS. It is the public home of the Sitecore
Hackathon: a free, annual, 24-hour online competition for Sitecore developers
worldwide, created and organized by Akshay Sura and judged by volunteer
community members. It is not organized or owned by Sitecore, the company. It
is independent and community-run.

The site carries every edition from 2014 to now. Its two jobs are to sign up
teams while an edition is active, and to be the permanent public record of
what every team built.

## Required reading  (KEEP)

These documents are binding. Follow them on every task.

- @docs/CONSTITUTION.md   Universal hard rules. Never overridden.
- @docs/CODING-STANDARDS-FRONTEND.md   React and Next.js standards.

This project has no backend and no .NET code, so docs/CODING-STANDARDS.md is
not part of this repository.

If anything in this file conflicts with CONSTITUTION.md, CONSTITUTION.md wins.

## Plan before coding  (KEEP)

No code is written or edited until a plan is presented and the developer
approves it. This project defaults to plan mode, see `.claude/settings.json`.
If a request says to skip planning, present a short plan anyway and ask for
one-line approval first.

## Library documentation  (KEEP)

docs/LIBRARY-DOCS.md lists the libraries this project uses and a URL for the
current documentation of each.

- Before writing non-trivial code against a library that has a row in that
  file, fetch its docs URL and use the current documentation. Do not rely on
  memory for API signatures of a listed library.
- If a library has no row, it is not tracked. Use normal knowledge for it.
- If a fetch fails, do not stall. Fall back to your own knowledge, and say
  plainly in the response that the live docs could not be fetched.
- Do not commit fetched documentation into the repo.

## Project rules

### Facts that must not drift

Constitution Rule 2 bans invented facts. In this project that rule has teeth,
because the site is a historical record and the numbers are the story.

- The event runs for 24 hours. Never a weekend, never two days.
- More than a decade. Never "twelve years". 2014 to 2027 spans fourteen editions. 2014 to 2026 are the thirteen completed editions; 2027 is the fourteenth, upcoming until it runs. The About page counts only editions that have run, so it reads thirteen until 2027 wraps.
- The theme drops shortly before the clock starts, roughly an hour ahead.
  Never "at kickoff", never "revealed at kickoff".
- Teams are a maximum of three people.
- Winners are named per category. Two editions are exceptions and the data
  records them as prose, not as awards: 2014 published an overall ranked top
  three with per-judge scores, and 2020 ranked its three winners first,
  second, and third. Every edition from 2015 to 2026 except 2020 names winners
  per category with no rank and no overall winner, and that is the rule going
  forward. Never map a rank onto a category. In 2020 the three website types
  (Meetup, Marketplace, Hackathon) were build options teams chose from, not
  award categories; published accounts conflate the two.
- Known scale: 11 teams in 2014, 36 in 2015, 48 in 2016, moved to a March
  schedule from 2017, peak of 97 teams in 2019, 42 teams from 13 countries in
  2024, 52 teams from 13 countries in 2025. Country counts are computed from
  the roster data, not copied from the live site's summary lines, which are
  hand-maintained and unreliable in both directions.

If a number is not in this file or in the JSON data, do not state it. Say the
data does not cover it.

### The archive is uneven, and uniformity is the enemy

Thirteen editions were maintained by hand over a decade and they are not
uniform. Every content loss during migration came from one move: a locally
sound reason to make uneven years look uniform. Thin years were not thin. 2020
was not per-category. The module write-ups were not droppable. videoUrl was
not universal. The eligibility line was not boilerplate everywhere. Five times,
same shape. Null and absence are real values, not gaps to fill. Before removing
any content, as opposed to rewriting it, name the file where the removed text
still lives. A deletion leaves no error and passes every mechanical gate, so
the check has to be deliberate. Sparse is accurate. Tidy is how content dies.

### Voice

Peer to peer, warm, and a little cheeky. Developers talking to developers.
Confident and encouraging, never corporate.

- Second person for participants. "You receive that year's theme."
- First person plural for organizers. "We read every submission closely. Our judges give their time to do it right."
- Sentence case for headings and body. Uppercase only for short labels and
  eyebrows.
- Procedural copy (entry requirements, deliverables) is imperative, numbered,
  and scannable. Judges genuinely need teams to follow it.
- No emoji, anywhere, in copy or UI.

### Dashes and the brand voice

Constitution Rule 1 bans em dashes and en dashes. It applies here with no
exception, including site copy.

This matters more in this repository than in most, because the source
material is full of them. The live WordPress site, the design output, and the
design system readme all use em dashes heavily. The design system readme even
lists them as a brand trait. That readme is wrong for this repository. Rule 1
wins.

Removing a dash is a rewrite, not a deletion. "Eligible teams will have 24
hours, starting Friday at 8 PM EST" is a comma splice. Rewrite the sentence
properly: use a period, restructure it, or use parentheses. Never leave a
mangled sentence behind to satisfy the check.

Verbatim third-party text (for example the sponsor message on the 2017 page)
cannot be silently rewritten, because an edited quote is not a quote. Flag
each one and ask.

### Design system

The design system is the styling layer. It ships token CSS and a fixed set of
React components.

- Import components only from the design system's `index.js`. Never reach into
  `components/design-system/brand/**`, `components/design-system/core/**`, or
  `components/design-system/forms/**`.
- No raw hex colors. No raw px values. No `font-family` declarations. Use
  tokens via `var()`. The only fonts are Lato and JetBrains Mono.
- Components accept only their declared props. Passing an undeclared prop is a
  bug, not a shortcut.
- `styles.css` is the single global entry point.
- `styles/design-system/**` is vendored, copied verbatim from a generated
  export. Never edit it. App-layer overrides live in `app/`, loaded after the
  design system's `styles.css`. Font loading is the worked example:
  `tokens/fonts.css` uses a remote `@import` that Next strips from the build,
  so `app/layout.tsx` loads the families with next/font and `app/fonts.css`
  redefines the `--font-*` tokens over the top. The vendored file stays wrong
  and untouched. Fixes belong upstream at the next design-system regeneration.
- Do not add Tailwind, CSS-in-JS, CVA, shadcn, or Radix. The design system's
  own rules forbid a second styling system, and the front-end standard's
  Tailwind and CVA sections do not apply to this repository. See the next
  section.
- Available components, verified against the recovered source rather than the
  manifest: Button, Badge, Tag, Card, Alert, Accordion, AccordionItem, Input,
  Select, Checkbox, Logo, Countdown, Stat, TeamCard, AwardRow. Fifteen exports
  from fourteen files. Select takes an options array; there is no SelectOption
  component despite the manifest and the adherence config both naming one, and
  there is no TeamMember. Compose from this list first. If a layout appears to
  need a new primitive, raise it rather than adding one quietly.

### What applies from the front-end standard

docs/CODING-STANDARDS-FRONTEND.md was written for a Tailwind, CVA, and shadcn
stack. This project uses none of those. Apply it as follows.

Applies in full: no index-based styling, semantic HTML over div wrappers, no
dead code, Server Components by default, gap-based spacing, honest component
APIs, stable keys from id fields, explicit React type imports, functional
state updates, `rel="noopener noreferrer"` on external links, Next.js `Link`
for internal navigation, props typed with `type` rather than `interface`,
PascalCase component filenames, domain types in `models/` one per file,
focus-visible states, keyboard navigation, and `prefers-reduced-motion`
support.

Does not apply: the canonical Tailwind utilities table, all CVA discipline,
the single Typography component (the design system provides type tokens
instead), the Section and Container layout primitives (the design system
provides `--container-max` and `--container-narrow`), and all Radix and
shadcn guidance.

One clarification. The standard bans index-based styling. `AwardRow` declares
an `index` prop and the design passes it. That is display numbering for
categories, not layout driven by array position. It stays. Do not "fix" it.

### Content split

This is the architecture. Do not blur it.

- Per-year prose lives in that year's TSX page: the intro, the ideas or
  categories, entry submission requirements, deliverables, prizes, and FAQs.
  This copy is written once a year and then barely touched.
- Per-year data that arrives incrementally lives in `data/years/{year}.json`:
  teams and judges. Team submissions land one at a time over several weeks.
- Adding a team during a live event must be a JSON append with no page edit.
- Never move team data into a page. Never move prose into JSON.
- Year pages are thin. They hold content and composition. A shared
  `<YearPage>` layout owns every layout decision, so thirteen pages cannot
  drift apart.

### Data rules

- Team and country counts are never stored. They are computed from the roster.
  The live site hardcodes "33 Teams" above a list of 33 teams. That agreement
  is temporary.
- `slug` is required on every team, stable, lowercase and hyphenated. It is
  the anchor target, the image filename, and the join key from the winners
  file.
- `countries` is an array of canonical names validated against
  `data/countries.json`. Never add a new spelling silently. Stop and ask.
- A team has one to three members, never padded with blanks.
- `logo: null` means no artwork, and the component falls back to the hexagon
  badge. Never write the WordPress fallback image path into the data.
- Dates are ISO 8601 with explicit offsets. The event runs on EST for a global
  audience.
- Team.description and Team.videoUrl are optional, sparse, and never
  backfilled. Present only where the source recorded them: 99 descriptions and
  75 videos across the archive, concentrated in 2015 to 2017, winner-only from
  2018, absent for 2021 to 2026. A team with no write-up has no description
  key; a team with no video has no videoUrl key. Absent, never null. Do not
  manufacture uniformity the source never had. When cleaning description prose,
  strip a URL only when it is a standalone trailing token or duplicates
  videoUrl; preserve any URL that is grammatically part of a sentence.

### Phase

`phase` and `currentYear` live in `data/site.json`. They are committed config,
flipped with a one-line diff and a push. Do not read phase from an
environment variable and do not compute it from dates. A static export cannot
flip itself when a clock runs out, and the repository is the source of truth
for what production shows. Phase is site level. There is only ever one active
edition.

### URLs

Preserve the existing URL structure exactly. A decade of blog posts, tweets,
and conference talks link to these paths. Anything that has to change gets a
permanent redirect. Flag proposed changes, do not make them.

## Documentation and progress  (KEEP)

After completing a task, append a dated entry to PROGRESS.md: what changed,
why, what is left, open questions or blockers. A task is not done until it is
logged.

## Capturing learnings  (KEEP)

When a task surfaces a real learning, a missed convention, a repeated
correction, a sharp edge in the codebase, append a dated entry to
LEARNINGS.md. Genuine learnings only, not every prompt. Do not edit
CLAUDE.md, CONSTITUTION.md, or CODING-STANDARDS-FRONTEND.md directly. A human
promotes entries from LEARNINGS.md into the rule files.

## Quality gates  (KEEP, filled in)

A task is not done until these pass.

- ESLint passes, using the root eslint.config.mjs. It carries three things:
  the front-end standard, the dash rule, and the design-system adherence
  rules.
- Adherence rules are derived at config load time from the design system's
  shipped .oxlintrc.json, not transcribed. That file remains the source of
  truth for what adherence means, so a design-system update flows through
  instead of silently diverging. Its rules ship as "warn" and are raised to
  "error" on import. Scope is app, components, lib, and models.
- Despite its filename, .oxlintrc.json is an ESLint-dialect config. oxlint
  does not implement no-restricted-syntax, which is how every substantive
  check in that file is written, so oxlint cannot enforce it and is not used
  in this project. ESLint is the only linter.
- Prettier passes.
- Dash check: no em or en dashes, including in site copy. Where a dash was
  removed, the sentence must read correctly. A mangled sentence is a failure
  even though the check passes.
- Banned-phrase check: no AI-sounding vocabulary.
- TypeScript typecheck passes.
- Build with no new warnings. next build needs network access, since
  next/font fetches the webfonts at build time to self-host them.
- Copy audit: no "weekend", no "twelve years", no "at kickoff", no overall
  winner or ranking language, no emoji, sentence case headings.
- Data audit: every slug unique, every country canonical, no team with zero or
  more than three members, every non-null logo path resolves to a real file,
  every teamSlug in a winners file resolves to a real team.

A gate that has not been watched failing is not a gate. When you add or change
one, prove it bites: write the violation, see a nonzero exit, remove it, see
green.

If any gate fails, the task is not done, and the failure is reported plainly.
