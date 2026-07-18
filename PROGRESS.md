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

### 2026-07-17 Migrate WordPress content to local data (stages one and two)

Done: surveyed the live WordPress site (13 editions 2014 to 2026, per-year and
winners pages, rules and submission strays, WordPress cruft) and extracted it to
local content. models/ holds 11 domain types, one per file, no prize field
(prizes are prose per CLAUDE.md). scripts/extract.mjs (cheerio, dev-only) parses
cached raw HTML from scratch/html/ and produces data/site.json, data/countries.json
(54 canonical), data/years/2014..2026.json (13), data/winners/*.json (11), and
downloads 74 team logos to public/teams/. Full page prose is dumped to
scratch/{year}/ for Prompt 5. Audit is clean: 817 teams, exact per-year counts,
zero slug collisions, every team one to three members, all logos resolve, every
winner teamSlug joins its roster, every country canonical.
Left: stage three, the dash rewrite of all migrated copy (not started, on the
developer's instruction). Open items awaiting the developer: 2014 event date and
time (source states none, halted to null); 2024 signupDeadline (source prints two
deadlines, left null); confirm 2025 and 2026 used their own stated start time
since neither states an end time; 2014, 2017, 2018 list additional judges as
plain text (captured in scratch, not in JSON).
Notes: two editions are prose-only because they ranked winners, 2014 (overall
ranked top three with per-judge scores and a published score-vs-winner
discrepancy, preserved verbatim) and 2020 (first, second, third), so neither has
a winners JSON. Country canonical form is the short form (USA, UK, UAE); Macedonia
and North Macedonia are both canonical because the country renamed in February
2019 (note in scripts/lib/countries.mjs, since JSON cannot hold a comment).
Dates derive from each year's own stated time, end time preferred with start =
end minus 24h, and the eastern offset is computed per date (all resolved to
-05:00). Nothing committed.

### 2026-07-17 Reconcile judges against raw HTML; cache remaining live pages

Done: rebuilt judge extraction to bound to the Judges section and take every
leaf list item, so plain-text Sitecore judges and 2014's "Name, Company" entries
are captured, not just socially-linked ones. Counts now match the cached raw
HTML exactly: 2014 3, 2015 15, 2016 11, 2017 13, 2018 13, 2019 9, 2020 8, 2024 5;
2021, 2022, 2023, 2025, 2026 have no Judges section (0). Company is captured
where stated (2014 Sitecore and NTT Data; 2017 Microsoft twice). No name was
ambiguous; all sit inside the Judges markup. Before cutover, cached the raw HTML
of every remaining live page into scratch/html: the four official-rules pages
(needed for the rules TSX), the four utility pages, the two WordPress defaults,
and the author and category archives.
Left: still stopped before stage three. Open, needs the developer: download the
embedded prose images that are WordPress-media hosted and vanish at cutover
(confirmed event photos on the 2015 winners page; sponsor logos on 2017, 2018,
2019), or leave them. Team logos (74) are already downloaded; 2023 is
intentionally empty because every 2023 team used the fallback thumbnail.
Notes: 2014 "CMS Product Team" is a group, not a person, but the page lists it as
a judge, so it is kept as a judge with company Sitecore.

## 2026-07-17 Stage three, per-team write-up restore: 2015 done, held for review

Added two nullable fields to models/Team.ts: description (what the team built, in
prose) and videoUrl (submission video link, null where none). Both are populated
only where the source recorded them; null is a real value.

2015 restore (scripts/extract-writeups-2015.mjs). The 2015 year page carries 22
module write-ups, each a "Team - Module description" paragraph in .entry-content.
The team name was split off the lead and matched to the roster by slug; the
module name and description became Team.description, dash-rewritten as prose.
Result: 21 of 22 joined and populated, 0 dashes left in any description, videoUrl
null across the roster (no 2015 write-up carried a submission video; the links on
that page are Marketplace and repo references, not videos).

Three descriptions carried internal em/en dashes and were rewritten as prose:
xGreepers ("production grade solution, not to mention"), Dream Corps Reloaded
("Rich Text Comments, similar to sticky notes"), Horizontal Indians (the trailing
"Like: - Unlock - Power Operations - Publish Panel - Power Information" list
reworded to "a few utilities like Unlock, Power Operations, Publish Panel, and
Power Information").

One miss, not guessed: the write-up lead "Assert.IsNotNullOrEmpty" did not join
because the roster records that team under the full joke name
"Assert.IsNotNullOrEmpty(teamName, \"Team name cant be null\")" (slug
assertisnotnullorempty-teamname-team-name-cant-be-null). Proposed match is that
team; held for the developer's one-line confirm before populating.

Left: stopped for review before the other years. After sign-off, roll 2016 (stray
2016-team-submissions page, list the non-joins), 2017 (stray 2017-submission-videos
page, description plus videoUrl, spot-check the 44 joins), and winner-only
descriptions for 2018 to 2019 and 2021 to 2026. Notes and raw dumps stay verbatim.

## 2026-07-17 Stage three, per-team write-up restore: 2016 to 2026 rolled

Ran the general extractor (scripts/extract-writeups.mjs, config-driven per year)
across the rest of the archive. One reproducible script now owns 2015 to 2026:
the manual dash rewrites and the Assert join alias are declared in the config and
applied on every run, so the raw dump stays the ground truth and reruns are
deterministic. The old 2015-only script was removed.

Source shapes, all confirmed against the cached HTML:

- 2015, 2016 year/submission pages: "Team - Module" strong lead, description text,
  and (2016) a video link.
- 2017 submission-videos page: "Team" strong lead, "Module Description" text, a
  video link per entry.
- 2018, 2019 winners pages: "Team in Category" strong lead, real write-up prose,
  a video link (2018 Santa's Little Helper links a GitHub-hosted .mp4, now
  captured).
- 2022 to 2026 winners pages: link-only. "Category - Team" plus a GitHub Repo
  link, no prose. Nothing to restore; description stays null. This is the archive
  being uneven, not a miss.

Results (description / videoUrl populated):

- 2015: 22 of 22, 0 videos.
- 2016: 25 descriptions, 22 videos (26 write-ups, one video-only entry, Vision).
- 2017: 43 descriptions, 44 videos (44 write-ups, one video-only entry, Decoders).
- 2018: 4 winners, 4 videos. 2019: 5 winners, 5 videos.
- 2022 to 2026: 0. No prose on those pages.

Cleaning applied to descriptions: URLs stripped from prose (a pasted URL is not
prose; the video is kept in videoUrl, other links stay in the raw dump only);
anchor label text ("Module Video", "GitHub Repo") removed by dropping all anchors
before reading the text; a video-only write-up yields description null, never an
empty string.

Edit streams logged (four now, list-to-prose added): dash-rewrite on
the-belgian-pavement (2016), the-eventqueue and sitecore-pink-panthers (2017),
santas-little-helper (2018), xGreepers and Dream Corps Reloaded (2015);
list-to-prose on Horizontal Indians (2015), the single list rewrite in the whole
restore, verified item for item against the raw.

Verification: 2016 (26/26) and 2017 (44/44) spot-checked, three teams each,
description and video link matched to the raw source lead before trusting the
count. Full sweep: no em/en dashes, no URLs, no empty strings, no leftover label
words in any description; all slugs unique; all videoUrls well-formed; member
counts unchanged. Typecheck passes.

Schema conformance: models/Team.ts requires description and videoUrl on every
Team, so the untouched years were conformed with null values
(scripts/conform-writeup-fields.mjs): 2014 (11), 2020 (82), 2021 (95). Null is the
honest value for a team the source never wrote up. Every team in every year now
carries both fields.

Held for the developer (pattern breaks to surface): 2020 winners DO carry ranked
prose ("Nth Prize Winner - Team" plus a write-up and video for XTeam, KATSU!,
Already Tired), and 2014 has a full module list on a differently-named page. Both
were left null because the range excluded them and 2014/2020 are the ranked-prose
exception years, where winners are recorded as prose rather than as Team
descriptions. 2021 winners are mostly link-only, with one entry (Team Palinka)
that may carry prose. Flag raised for a decision; not extracted.

## 2026-07-17 Correction: description/videoUrl are optional and sparse, and the URL cleaning was narrowed

Two fixes to the previous entry. The content stands (99 descriptions, 75 videos,
the 2015 Assert join at 22/22, the spot-checked 2016/2017 joins, the single
list-to-prose rewrite); only the schema shape and the URL cleaning changed. No
re-join, no re-extraction of the roster mapping.

Schema shape. models/Team.ts now types description?: string and videoUrl?: string,
both optional. The previous required (string | null) shape plus a null backfill on
all 817 teams was an over-generalization. The fields are now present only where a
real value exists and absent otherwise, never null. The conform script and its
backfill were deleted; the null keys it wrote onto 2014 (22), 2020 (164), and 2021
(190) were stripped. Every sparse year (2014, 2020, 2021, and 2022 to 2026) now
carries neither key on its teams.

URL cleaning. The blanket "strip every URL" rule was lossy: a write-up that
references a repo or demo inline ("... available at URL", "... here: URL") lost the
target and left a dangling lead-in in the rendered description, even though the raw
dump kept it. The rule is now narrow: a trailing URL is dropped only when it stands
alone after a completed sentence or repeats the captured video; a URL grammatically
attached to a sentence, or sitting mid-prose, is kept. Only two descriptions across
the whole archive carry an inline URL, both 2015, both preserved:

- Balloons+ (Box Integration Module): a Gartner report link mid-paragraph,
  "... File Synchronization and Sharing http://content.box.com/gartner-mq Companies
  rely on Box ...". Before (last turn) the URL was stripped, breaking the two
  sentences into one run-on. After: kept in place.
- Macon Mafia (Full Contact API): a docs link closing the sentence, "Find out more
  about FullContact here: https://www.fullcontact.com/developer/docs/". Before: the
  URL was stripped, leaving "... here:" dangling. After: kept.

Verified: 99 descriptions, 75 videos unchanged; no nulls, no empty strings, no
dashes in any description; only the two inline URLs remain in prose; typecheck
passes with the optional fields. LEARNINGS carries the reversed-then-restored
correction and a plain schema-decision note for the CLAUDE.md owner.

## 2026-07-17 Stage three complete: narrative prose dash-rewrite for the remaining nine years

Refined the year-page and winners-page prose for 2016, 2017, 2018, 2019, 2022,
2023, 2024, 2025, 2026 (one worker per year), closing the dash-rewrite that had
been done only for 2014, 2015, 2020, 2021. Raw dumps untouched (byte-identical,
they still carry their dashes); the refined .md files diverge with a four-stream
change log each. All 13 years are now prose-clean on both surfaces: 0 em/en
dashes across all 26 refined files, verified. No roster or judge name leaked into
any refined prose (checked sampled member and judge names from the JSON against
each file). Refined files are far shorter than raw because the roster, judges,
stats, and links are dropped to data/years/{year}.json.

Only the two established dash classes appeared everywhere (wptexturize/data en
dashes in ranges and the dropped judge lists; authored-voice em dashes in the
intro window bracket and the Deliverables voice). No third class surfaced. The
one list-to-prose per year was rare: 2019 (six category ideas) and 2022 (three
ideas), each verified item-for-item against the raw.

One consistency fix during verification. The 2017 worker grammar-fixed a rule
line, "Must 21 years or older" to "Must be 21 years or older", which violates the
never-fix-a-rule discipline. Both reference years (2015, 2020) and six of the nine
workers drop that eligibility line as official-rules boilerplate. I standardized:
dropped the "Must (be) 21 years or older" line (and 2017's "Registration deadline
TBD" placeholder) from the three that carried it in prose (2017, 2025, 2026), so
no refined year page carries it. It stays verbatim in the raw dumps and the
Official Rules. The "Additional terms, conditions" fine print that most workers
kept verbatim was left as-is (legitimate, not a rule change).

Flags carried into the prose, preserved verbatim, for the developer:

- 2024 dual signup deadline: two printed dates ("6 pm EST February 16, 2024" and
  "6 pm EST February 23, 2024") both kept, flagged, not reconciled. signupDeadline
  stays null in the JSON. Developer's to resolve.
- 2022 "Notwithstanding the fact that value full creativity in your submission":
  the source drops a word (plausibly "we value"). Preserved verbatim and flagged
  as a reconstruction; a human picks the word. Only 2022 has this garble; 2023 to
  2026 read "we value full creativity" intact (verified raw vs refined).
- 2017 Hedgehog sponsor block: verbatim third-party quote, already dash-free, kept
  exactly (carries "leverage"/"seamlessly" that the project would normally avoid,
  but an edited quote is not a quote). 2018 has the same treatment for its sponsor
  block.

## 2026-07-17 Correction: eligibility-line loss check and the reversed grammar fix

Two rulings applied to the prose refinement.

1. The 2017 worker's "Must 21" to "Must be 21" grammar fix is reversed. Editing a
   decade-old contest eligibility term in a punctuation pass is exactly what the
   never-fix-a-rule line forbids, correct grammar notwithstanding. The edited
   string no longer sits in any refined file: the line was dropped from 2017's
   prose, and 2017's change log now quotes the verbatim source "Must 21". Verified
   no "Must be 21" appears in any year whose source reads "Must 21" (2016 to 2019,
   2022).

2. Loss check on the dropped eligibility line, per year, against a surviving copy.
   The drop turned out to affect seven years this task, not the three first noted:
   the workers dropped it from 2016, 2018, 2019, 2022, and I dropped it from 2017,
   2025, 2026. Official-rules content exists in the repo only for 2014 to 2017. So:
   - Lossless (term survives in that year's official rules), keep dropped: 2016
     (official-rules-2016), 2017 (official-rules-2017).
   - Lossy (no official-rules page; the year page was the only home). Restored the
     verbatim eligibility line to prose: 2025 and 2026 (the two named years I
     dropped). Both now read "Must be 21 years or older at the time of entry."
   - Already carried it, untouched: 2023, 2024.
   - Flagged for the developer, not edited: 2018, 2019, 2022 (dropped by the
     workers this task) and 2020, 2021 (dropped in the earlier reviewed work) all
     lack an official-rules backup and so have the same loss, but they are outside
     the three named years, and 2020/2021 are already-reviewed files. Awaiting a
     one-line decision to restore them or leave them.

All 26 refined files remain dash-free after these edits (verified). LEARNINGS
updated: an eligibility term is dropped only when a surviving copy is confirmed.

## 2026-07-17 Eligibility line restored to all five lossy years; content layer closed

Restored the verbatim eligibility line to 2018, 2019, 2020, 2021, 2022. Verified
each against its raw dump first: all five sources read "Must 21 years or older at
time of entry." (the "Must 21" typo, no "be", no "the"), so that exact string was
restored, typo and all. Note: 2020 and 2021 were expected to use the "Must be"
form, but their raws read "Must 21" like the others, so the source form was used
per the verbatim rule, not the expected one.

Fixed two change-log contradictions the restore exposed: 2019 claimed the line was
dropped and lived "in the Official Rules" (there is no 2019 rules page), and 2022's
FLAG said the line was left out. Both now record the line as kept verbatim because
the year page is its only home.

Confirmed 2014 is lossless: its eligibility term survives in
scratch/rules/official-rules.raw.md, whose own text dates it to 2014 (contest
starts January 24th 2014, sponsor NTT DATA). Final losslessness table, every year
reads present-verbatim or dropped-with-named-backup, no year page-only losses:

- 2014 dropped, backed up in official-rules.raw.md (the 2014 rules)
- 2015 to 2017 dropped, backed up in official-rules-{year}.raw.md
- 2018 to 2026 present verbatim on the year page (no rules page exists for them)

All 26 refined files remain dash-free. LEARNINGS carries the general rule: a
content removal, unlike a rewrite, requires naming the file where the removed text
still lives before removing it; the eligibility drop was the module-description
failure a second time.
