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

## 2026-07-20 Routing skeleton and site shell

Built the routing skeleton and the site shell ported from
design/Sitecore Hackathon.dc.html. Structure only, no page content: every page
body is a stub that names its route.

Routes, 33 in the export, all confirmed against out/ after next build:

- / home, /about/, /first-ever-sitecore-hackathon/ (the 2014 outlier), and the
  four official-rules pages at their existing URLs (/official-rules/ is 2014,
  plus -2015, -2016, -2017).
- One data-driven dynamic route app/[slug]/page.tsx with generateStaticParams
  reading data/, dynamicParams=false. It emits 12 year pages
  (/sitecore-hackathon-2015/ through -2026, 2014 excluded because it is the
  outlier) and 11 winners pages (/sitecore-hackathon-{year}-winning-teams/ for
  the 11 years with a data/winners file), dispatching on the -winning-teams
  suffix. Negative checks pass: no /sitecore-hackathon-2014/, no 2014 or 2020
  winners route.
- Two interim meta-refresh redirect pages in public/ for the submission strays:
  /sitecore-hackathon-2016-team-submissions/ and
  /sitecore-hackathon-2017-submission-videos/, both to the year teams anchor
  /sitecore-hackathon-{year}/#teams, with a canonical link and a visible
  fallback link.
- app/not-found.tsx offers the current year and an inline index of every
  edition, inside the shell, not a dead end.

Shell: lib/site.ts reads phase and currentYear from data/site.json (committed
config, no env, no date math). lib/content.ts derives the route and nav set
from what exists in data/ via fs at build time. components/site/SiteHeader.tsx
(client) is the sticky header: Logo linked home, Home, About, a Hackathons
dropdown listing editions newest first with per-year Teams and Winners links,
and a phase CTA. components/site/SiteFooter.tsx (server) is the ink footer.
Every internal link is a next/link Link, the one external link carries
rel="noopener noreferrer". app/site-shell.css holds the styling, tokens only
for color, a few shell-only layout values centralized and flagged.

The design's onClick-span navigation, the dropdown external archive link, and
the footer Code of conduct link are all dropped or corrected.

Corrections to prompt assumptions, both flagged during planning and confirmed:
the five brand PNGs were not in public/brand/ (they were in design/assets/); I
copied them there so the Logo resolves off-home. The 2020 links.submissionVideos
value is a real external YouTube playlist, not a stray internal path, so it was
left untouched and gets no route.

Interim, pending a decision that is the developer's: the redirect method. A
static export has no server, so Next.js redirects() do not apply, and real
redirects are a host feature (Netlify _redirects, vercel.json, Cloudflare
rules). The two strays are host-agnostic meta-refresh pages for now, to be
replaced with a host redirect config once the host is chosen.

Contract for the year-page prompt: the teams section must carry id="teams", or
the two stray redirects to /sitecore-hackathon-{year}/#teams land on a broken
fragment.

Gates: typecheck, ESLint (0 errors; 3 pre-existing warnings in scripts/ are
untouched), Prettier, and next build all pass. The build emits no new warnings.
The raw-hex adherence rule was proved to bite: a throwaway component with
"#ff0000" errored, then was removed. Verified in out/ that the header logo
(/brand/logo-wordmark-ownit.png) and footer mark (/brand/mark-team-white.png)
both resolve to real files on the non-home /about/ route.

Left: page content for every route (later prompts), and the host redirect
decision.

## 2026-07-20 Home page

Built the home page by porting the HOME section of the design. Server Component
throughout; only the kickoff countdown is a client component. Sections in the
design's order: oxblood hero (badge, split headline with the red second half,
sub, phase CTAs, countdown on pre, terminal panel), the stats band, the "by the
community, for the community" oxblood strip, the three-step how-it-works cards,
and the full-bleed red CTA band. Decomposed into components/home/ (HomeHero with
an inline HomeTerminal, HeroCountdown, StatsBand, CommunityStrip, HowItWorks,
HomeCtaBand); app/page.tsx computes the phase-aware hrefs, the stats, and the
countdown date and passes them down.

Phase-aware throughout, both branches present. currentYear 2026, phase post, so
the post branch renders: "We owned it in 24 hours", the "See the 2026 winners"
and "Browse the teams" CTAs, the post terminal lines, and no countdown. The pre
branch (register CTA, "See who's competing", kickoff countdown, pre terminal
lines) builds and is correct for 2027.

Stats come from data, not the design's placeholders (the 97 / 25+ / 10+ numbers
are gone). The band leads with the scale story: 24 hours, 3 per team, then the
computed team and country counts. Counts are computed from the roster, never
stored: lib/content.ts editionScale reads the year file and counts teams and the
distinct set of canonical countries. The home page shows the most recent
completed edition via statsYear: currentYear in post phase, the latest prior year
in pre phase (so a mid-signup 2027 would show 2026's scale, not an empty 2027).
Verified against data: 2026 renders 33 teams, 13 countries.

The pre countdown reads startsAt from the current year's JSON through the same
typed lib the shell uses (readYear). HeroCountdown degrades to nothing, never
zeros or negatives: it renders only when startsAt exists and is still ahead, and
that "still ahead" check runs in the browser at view time, not at build, so a
static export stays correct after kickoff.

Copy corrections applied: the terminal reads "Theme drops about an hour before
kickoff" (not "at kickoff"); the stats eyebrow reads "A decade of building,
together" with no "10+ years"; every string is free of em and en dashes. The
authored em dashes in the design source were rewritten, not mangled.

Tokens added at the app layer (the vendored token layer must not be edited),
both for the terminal panel and both flagged in app/home.css:

- --terminal-bg (#140302), the warm near-black terminal surface, darker and
  warmer than --surface-ink (#1A1A1A), so no existing token matched.
- --terminal-success (#6FCF7B), a bright terminal green; --success (#2E7D32) is
  too dark to read on --terminal-bg.
  The terminal's white-alpha hairlines use color-mix over --white, so they needed
  no new token. The dramatic terminal shadow maps to --shadow-lg.

The 860px shell breakpoint: verified it cannot be a named custom property inside
a media condition. CSS forbids var() in a media query, and @custom-media is not
resolved by this build's Turbopack CSS pipeline (confirmed by inspecting the
emitted CSS: both the @custom-media declaration and @media (--shell-mobile)
passed through verbatim, which no browser honors). Kept as one annotated literal
per stylesheet, each tracking the --shell-mobile-max value documented in
site-shell.css. See LEARNINGS.

All internal links are next/link Links; the hero and CTA-band navigation buttons
are token-styled Links, not buttons, matching the shell pattern.

Gates: typecheck, ESLint (0 errors), Prettier, and next build all pass, no new
warnings. Verified in the export that the post branch renders, the countdown is
absent, the computed 33/13 stats render, the corrected terminal line is present,
and the breakpoint resolved to a real 860px media query.

## 2026-07-20 Year page template (all 13 editions)

Built the shared <YearPage> layout and the thirteen per-year content modules.
The layout in components/year/YearPage.tsx is the single place structure is
decided: header (badge, title, intro), event details, registration, what-to-
build, judges, stats, roster (id="teams"), winners link, ranked results,
requirements, prizes, FAQs. Per-year prose lives in
components/year/content/Year{YYYY}.tsx filling a small typed contract
(components/year/YearContent.ts); teams and judges come from
data/years/{year}.json. Sub-components: EventDetails, RegistrationForm (client),
JudgeGrid, TeamRoster, YearStats, WinnersLink, YearSection. Both routes render
it: app/[slug]/page.tsx (year branch) and app/first-ever-sitecore-hackathon (the
2014 outlier). One stylesheet, app/year-page.css.

Data-driven, gating verified in the export:

- Roster grid holds both ends: 11 TeamCards for 2014, 97 for 2019. Country is a
  comma-joined string, members are names; the richer JSON is untouched. Absent
  logo falls back to /brand/badge-hexagon-2020.png. The design's "Roster
  archived" external-archive empty state is gone; every year has a roster.
- id="teams" is on the roster section, fulfilling Prompt 3's redirect contract.
- Judges degrade per field (role, company, photo, linkedin all nullable; photo
  falls back to initials; the name links to LinkedIn only when present). A
  zero-judge year renders no section: confirmed present for 2015 and 2024,
  absent for 2021 to 2023, 2025, 2026.
- Stats compute team and country counts from the roster, plus 24 hours.
- Countdown and RegistrationForm are gated to currentYear and pre phase (build
  time), and further to before-deadline / non-null form id at view time. Phase
  is post and every registrationFormId is null, so both render nowhere now; the
  paths are correct for 2027. Confirmed absent on 2014.
- Winners link shows only where data/winners/{year}.json exists; absent for 2014
  and 2020.

Per-team write-ups (description and videoUrl, present only 2015 to 2019) are
surfaced as a separate "What they built" list below the uniform card grid, not
crammed into the four-column cards. Reasoning: the write-ups are sparse and
multi-sentence, a narrow card cannot size to them without going ragged, and a
dedicated list keeps the grid uniform from 11 to 97 teams while giving the prose
room to read. The list does not render for a year whose teams carry neither
field, so nothing is invented where the data is absent.

Ranked years preserved as prose, not awards: 2014 keeps the top-three with
per-judge scores (Heisenberg 77 outscoring the declared winner Team Orange at
70, Uniques 68), the source's own judge contradiction (CMS Product Team in the
judging section vs Tim Ward and Alistair Deneys in the results), the "at least
three members" line, and the module gallery, all verbatim. 2020 keeps XTeam,
KATSU!, and Already Tired ranked first, second, third, and surfaces the external
YouTube submission-videos playlist as a link.

The nine regular years (2016, 2018, 2019, 2021 to 2026) were transcribed from
the already-refined, dash-free scratch prose. The 2017 Hedgehog sponsor block
and the 2018/2019 sponsor prose are reproduced verbatim as quotes.

Two content flags carried forward verbatim from the scratch for a human to
resolve, not silently fixed:

- 2021 Deliverables: "Notwithstanding the fact that value full creativity in
  your submission" has a dropped word; reconstructing it would invent intent.
- 2024 intro: two printed signup deadlines run together ("6 pm EST February 16,
  2024 6 pm EST February 23, 2024"); signupDeadline is deliberately null in the
  JSON.

Registration provider flag: models/Year.ts calls registrationFormId a "JotForm
id", but the only historical embed in the repo (scratch/html/enter-the-
hackathon.html) is Wufoo (embed via www.wufoo.com/scripts/embed/form.js).
RegistrationForm was built as a JotForm iframe per this prompt's instruction.
Because every id is null it renders nowhere, but the provider and the field's
meaning need a decision before 2027.

Gates: typecheck, ESLint (0 errors), Prettier, and next build all pass, no new
warnings. Copy audit clean (no "at kickoff", no "10+ years", no weekend, no
emoji). Verified in the export: 2014 ranked prose, 2019 grid at 97, id="teams"
present, no dead external-archive text anywhere.

## 2026-07-20 Registration field made provider-neutral

Closed the registration provider thread. The JotForm reference traced to a
conversational claim, not the repo; the only historical embed evidence is Wufoo.
RegistrationForm was made provider-agnostic (takes a full embed URL, assumes no
host), and the field registrationFormId was renamed to registrationFormUrl with
full embeddable-URL semantics across the model, the 13 data files (all null, no
migration), the gating in YearPage, and the generator scripts/extract.mjs. An
isolated dry run of the extractor (sandbox cwd, repo untouched) confirmed it
emits registrationFormUrl for all 13 years, so the generator and committed data
cannot diverge on regeneration. The actual provider is a 2027 decision made
against a real form. CLAUDE.md and models/Year.ts JotForm wording are flagged in
LEARNINGS for a human to correct. typecheck, ESLint, Prettier, next build green.

## 2026-07-20 Winners pages (11 award years)

Built the shared <WinnersPage> layout and the 11 per-year winners modules,
symmetric with the year pages. Renders for the 11 award years only (2015 to 2019,
2021 to 2026); 2014 and 2020 have no winners file and no route, so they never
reach here. At --container-narrow. Order: header (badge, title, intro), awards,
prizes, FAQs, back-link to the year page. components/winners/: WinnersPage,
AwardsList, WinnersDefaults, WinnersContent, and content/Winners{YYYY}.tsx. The
[slug] winners branch now renders it (readWinners + readYear for the join).

Awards come from data/winners/{year}.json (flat { category, teamSlug, repoUrl },
awards only). AwardsList joins teamSlug back to the year roster for the team
name, and passes index for category numbering (not rank; the one allowed
exception to the no-index rule). No podium or overall-winner framing. A null
repoUrl renders category and team with no link, handled by AwardRow.

The winners-page prose is data plus reuse, because migration left the winners
files awards-only and the winning-team write-ups already live on the year page.
So per-year prizes are reused from each edition's own year prose (single-sourced,
correct amount per year), and the intro (per-category rule) is a shared constant.
The 11 modules carry the per-year badge, title, and the sourced prizes.

FAQs are gated to the current edition only. The participation FAQs answer "how do
I take part", which only earns its place on the live current-edition winners page;
a past edition is an archive record, so its winners page drops the FAQs rather
than invite registration to a finished event. Because they are neither per-year
nor always-shown, the FAQs live in the layout (WinnersPage renders the shared
WINNERS_FAQS when year === currentYear), not in the per-year content. Verified:
2026 shows the FAQs, 2019 and 2015 do not.

Migration-safety pass, verified on the rendered pages:

- teamSlug join resolves for every award in every winners file (data audit and
  render both clean; unresolved would fall back to showing the slug).
- No winners file is in the judging-in-progress empty state (every one has
  awards). The empty-state path is built and correct, it just renders nowhere.
- Repo-link occurrences match awards minus null repos exactly: 2015 renders 1 of
  3, 2016 and 2017 render 0 (all null, video-era), 2018 to 2026 render one per
  award. Null never produces a broken link.
- Per-year prize amounts render correctly (2019 shows $100, 2026 shows $150).

Notes for review: repo links use the design-system AwardRow, which opens in a new
tab with rel="noreferrer" (implies noopener per spec, so functionally the
requested noopener noreferrer); left as the shipped component rather than editing
a design-system internal. Reusing 2017's prizes surfaces its verbatim Hedgehog
sponsor block on the 2017 winners page too, kept as 2017's prize story and
protected third-party text.

Gates: typecheck, ESLint (0 errors), Prettier, next build all green.

## 2026-07-20 Prompt 9 Part A: provenance audit, and a restored 2014 content loss

Ran a full provenance audit: every year and winners page diffed against the
frozen raw dumps (scratch/**/*.raw.md), home/about/framing/metadata audited for
facts against the data and CLAUDE.md. UNSOURCED (invented content): none. The one
flag (the 2020 YouTube playlist URL, absent from the .raw.md prose dump) was
verified to trace to the frozen raw HTML scrape and committed data, so it is
sourced, not invented. Governance corrections: none were triggered in any year's
prose, because the raw dumps already carried the corrected "24 hours" and "an
hour before" values.

One content LOSS found and fixed (the sixth instance of the pattern, caught the
same way: rendered page diffed against the frozen raw). The 2014 "Ideas suggested
for the hackathon" list had dropped two items at the raw-to-refined step:

- "Open source API for sharing personalization info between sites without
  compromising PII"
- "A Sitecore plug-in/tool to help with WCAG 2.0 AA compliance"
  Both restored verbatim from scratch/2014/year-page.raw.md, in their raw-order
  positions, which also put "Best Developer Productivity Tool" and "Best Chat
  Module" back where the raw has them (the refinement had drifted them to the end).
  The rendered ideas list now matches the raw dump's distinct list exactly: 23
  items, raw order, no duplicate (the one sanctioned duplicate removal of "Best
  Sitecore Rocks Plugin" stands). Verified by extracting the rendered ul and
  diffing against the raw: 23 = 23, no duplicates. Gates green.

Two change-log accuracy corrections (no content reverted). First, corrected the
scope of the "and/or" to "or" normalization: it is NOT uniform across 2018-2026
as first reported. The affected years are 2018, 2019, 2020, 2021, 2022, 2024 (six);
2023, 2025, 2026 kept "and/or" verbatim (a cosmetic inconsistency, flagged, not
acted on per "do not revert"). Every affected instance is the identical prizes
line "We will showcase your company logo or your team photo", organizer showcase
copy in Prizes, not requirements text, so "or" narrows no team permission; none
needs a requirement-level flag. 2019's second "and/or" ("xConnect and/or Universal
Tracker", an idea) was preserved verbatim. Logged retroactively in each affected
year's change log (2020 had no change-log section, so one was added). Second, 2021's
change log falsely said "Mechanical copyedits: none this year"; corrected to record
the actual fact-preserving reword (must submit, must be based, Because of the
complexity, no Commerce submissions, and the and/or normalization), all verified
raw-to-module. A false "none" log is a defect in its own right because the audit's
validity depends on log accuracy.

## 2026-07-20 Prompt 9 Part B: full QA sweep

Ran every CLAUDE.md gate plus the Part B checks. Fixed (app-layer, non-contested):

- OG image: replaced the 4000x894 wordmark (crops to a partial-word sliver at
  1.91:1) with the near-square hexagon badge (1600x1758) plus declared
  dimensions, so it center-crops gracefully. Real 1200x630 card stays a
  post-launch TODO.
- Reduced motion: the app blocks were targeted, leaving the design-system
  component hover transitions (TeamCard, Button, Card, AwardRow) uncovered. Added
  a global prefers-reduced-motion catch-all in site-shell.css (loaded on every
  page), which neutralizes them without editing vendored internals.
- Favicon: no favicon existed, so every page logged a /favicon.ico 404 (the
  best-practices console-error ding). Generated app/icon.png (64) and
  public/favicon.ico (48) from the brand mark with sharp; the icon link is now
  emitted and the file resolves.

Clean with no action: adherence (ESLint 0 errors, exemption scope unchanged),
build hygiene (typecheck, Prettier, next build green; only the pre-existing 4
scripts Prettier + 3 scripts lint warnings remain), em/en dashes NONE in output,
emoji NONE, no rank/podium/overall language on any per-category winners page,
alt text on all 886 imgs, one h1 per page, all winners teamSlug joins resolve,
all 74 non-null logos resolve, computed team/country counts match the roster and
the derived metadata, 30 internal links all resolve (no 404, none links a
redirect source), all 129 external links carry target=_blank + a noreferrer rel,
2014 ideas re-verified against the raw (23=23, both restored ideas present).

Preserved-by-design, confirmed intact, NOT flagged for correction: the "weekend"
matches are team names ("No Weekend 4 us", "Weekend Warriors"), not an event
claim; the 2017/2018 sponsor blocks, 2021 dropped word, 2024 dual deadline, 2014
judge contradiction / score discrepancy / "at least three", 2023
"[insert creative approach]", 2020 "Must 21 years" all present.

Lighthouse (mobile, home / 2017 / winners-2019): SEO 100/100/100, best-practices
96 (favicon 404, now fixed), a11y 96, performance 90 / 73 / 80.

Findings NOT self-resolved (design or framework decisions for the developer):

- Contrast (a11y 96): brand red #E5372A is 4.28:1 on white, just under WCAG AA's
  4.5 for normal text (it passes AA-large 3.0). Small red text (eyebrows, TeamCard
  country lines, AwardRow categories, judge company) fails AA; large red text
  passes. This is a design-system / brand-color issue, not app-layer-fixable
  without changing the brand red. Muted gray (gray-600) is 5.74:1, passes. The
  red-100 step numbers are 1.22:1 but decorative and aria-hidden.
  RESOLVED at the app layer (developer directive: fix small red text via
  token-usage, do not touch the brand red or edit vendored internals). Changed
  the app-layer small-red-text uses: the labels .home-eyebrow, .year-detail-label,
  .year-judge-company, and .site-menu-current went from brand red to --text-muted
  (gray-600, 5.74:1); the links .year-writeup-video, .winners-back, and
  .site-menu-winners went to --link (red-600, 5.52:1), which passes AA and keeps
  the link affordance red. Verified: all seven are gone from the Lighthouse
  color-contrast failures. Flagged for UPSTREAM (DS-internal, not edited): the
  TeamCard country line and the AwardRow category label and repo link set
  --brand inside the vendored components. Retained per the directive to keep the
  brand red: the white-on-brand-red Badge and primary buttons (4.28:1), whose
  only fix is a darker brand red. a11y stays 96 because those DS/brand residuals
  keep the color-contrast audit failing; the app-layer defect is closed.
- Performance under 95: LCP-bound (unoptimized images, required by
  output:export images.unoptimized) plus no lazy-load on the design-system
  TeamCard (92 eager images on the 2017 page) plus unused framework JS and
  vendored design-system CSS. The actionable lever is TeamCard loading="lazy", a
  DS-internal change for upstream.
- RSC prefetch 404 (home): Next output:export emits prefetch requests for the
  dynamic [slug] routes as __next.$d$slug.**PAGE**.txt, an unresolved placeholder
  path that 404s. Cosmetic (navigation still works); verify on the staging deploy
  whether Vercel serves it differently, and add prefetch={false} to the
  dynamic-route Links if it persists.
- "and/or" consistency: the showcase line reads "or" in six years and "and/or" in
  three; a copy-consistency choice for the developer (recommend normalizing all
  nine to "or").

## 2026-07-20 Migration safety: Vercel static-export deploy, redirects, metadata, sitemap

Prepared cutover to Vercel (output:export, trailingSlash:true, production domain
sitecorehackathon.org, same domain WordPress is on today, so all redirects are
same-domain path-to-path).

Base URL constant: lib/site-url.ts exports SITE_URL = process.env.SITE_URL ??
"https://sitecorehackathon.org" (bare non-www, no trailing slash) plus
absoluteUrl(). One place for the origin. Committed default is production; a
staging deploy sets the SITE_URL env var and go-live removes it. Verified the
swap: building with SITE_URL set flips every sitemap loc, canonical, and the
robots sitemap ref to the staging origin in one change.

Redirects: verified the Vercel mechanism against current docs rather than
assuming (see LEARNINGS). vercel.json redirects support real 301s
(statusCode:301) and are the mechanism for a static export, since output:export
drops next.config redirects(). Authored vercel.json with seven 301s (statusCode:301):

- /sitecore-hackathon-2016-team-submissions/ -> /sitecore-hackathon-2016/#teams
- /sitecore-hackathon-2017-submission-videos/ -> /sitecore-hackathon-2017/#teams
- /sitecore-hackathon-2020-winning-teams/ -> /sitecore-hackathon-2020/ (an old
  WordPress winners URL with no new route, since 2020 is a prose-only ranked year)
- /enter-the-hackathon/ -> / (old registration page)
- /scheduling/ -> / (a defunct 2015 date-picking poll)
- /judge-nomination/ -> / (old judge nomination form)
- /mailing-list/ -> / (deliberate retirement of the old newsletter signup; no
  newsletter is carried to the new site)
  Removed the two interim public/ meta-refresh pages. HARD cutover gate: confirm on
  the staging deploy that ALL SEVEN 301s actually fire with the right Location
  (Vercel's Next-vs-static handling of vercel.json redirects is the one piece the
  docs left ambiguous) before the domain is pointed at Vercel; fallback is
  framework:null or re-adding meta-refresh. www to non-www is a Vercel dashboard
  domain setting, not vercel.json.

URL-preservation audit, final state (zero open items). Of the 40 WordPress URLs
in scratch/html:

- 29 preserved at the same path: home, the 2014 outlier, the four official-rules
  pages, the 12 year pages (2015 to 2026), and the 11 winners pages.
- 7 redirected (the seven 301s above).
- 4 deliberate WordPress-cruft drops that 404 by design: /sample-page/,
  /hello-world/, /author/akshaysuragmail-com/, /category/uncategorized/.
  Nothing else 404s. Verified: the sitemap stays at exactly 30 canonical routes
  after adding the redirects (sources never enter the sitemap), and none of the
  seven redirect sources collides with a generated route. (/about/ is a net-new
  page with no old URL.)

Metadata: metadataBase set to SITE_URL in the root layout, with a title template,
default OG and Twitter card. lib/metadata.ts pageMetadata() gives every content
page a title, description, a bare non-www absolute canonical, Open Graph, and
Twitter card. Year and winners pages derive theirs from data via generateMetadata
(the year description carries the computed team and country counts, e.g. 2019: 97
teams from 26 countries). Home, about, the 2014 outlier, and the four rules pages
each get specific metadata. OG image is the brand wordmark for now: it loads and
is not broken, but at 4000x894 it is not the 1.91:1 (1200x630) card ratio and
will letterbox. A purpose-built social card is a flagged design TODO.

sitemap.xml and robots.txt: app/sitemap.ts and app/robots.ts (both
force-static, required under output:export), absolute on the base constant. The
sitemap lists the 30 canonical routes only, no redirect sources, no dropped
cruft, no 404. Verified the export emits both and that no our-domain www appears.

Registration embed is moot: all 13 registrationFormUrl are null, RegistrationForm
renders nowhere, so no embed is in the static export and there is no CSP concern
now. No analytics tag added, per instruction.

Gates: typecheck, ESLint (0 errors), Prettier, next build all green.

### 2026-07-20 Close Part B: contrast small-text fix and and/or normalization

Done: folded the two remaining Part B items into one pass.
(1) Contrast (app-layer only, already applied earlier this session): moved seven
small red-text uses off brand red onto neutral tokens. .home-eyebrow,
.year-detail-label, .year-judge-company and .site-menu-current now use
var(--text-muted) (gray-600, 5.74:1); .year-writeup-video, .winners-back and
.site-menu-winners now use var(--link) with var(--link-hover) on hover
(red-600, 5.52:1). Visual hierarchy unchanged, just not sub-AA red. The
remaining small red uses are DS-internal (TeamCard country line, AwardRow
category line) and are flagged upstream, not edited. Large brand red (headlines,
display, badges) passes AA-large and stays.
(2) and/or normalization: the prizes showcase line "company logo and/or your
team photo" now reads "company logo or your team photo" in the three years that
still had "and/or" (2023, 2025, 2026). All years carrying that showcase line now
read "or" uniformly. Same organizer showcase promise in Prizes, not a
requirement or rule; no fact moved. The only remaining "and/or" in the site is
the 2019 ideas bullet "Best use of xConnect and/or Universal Tracker", a
verbatim category idea, preserved by design. Logged retroactively per year in
scratch/{2023,2025,2026}/year-page.md.
Left: nothing for Part B. Two items deferred by the developer, recorded in
LEARNINGS.md: TeamCard lazy-load is an upstream design-system change (2017 92-team
page LCP), not applied because loading="lazy" is vendored-internal and
images.unoptimized is forced by output: export; the RSC prefetch 404 is deferred
to the staging cutover checklist, add prefetch={false} to dynamic-route Links
only if it reproduces on the real Vercel deploy.
Notes: gates green. typecheck clean, ESLint 0 errors (3 pre-existing
scripts/*.mjs unused-directive warnings), Prettier clean, next build clean. The
year-page prizes prose is reused by the matching Winners{year} pages, so the
winners pages inherit the "or" wording without a separate edit.

### 2026-07-20 Pre-cutover completeness audit: live site vs raw dumps

Done: last-chance capture-completeness audit before the WordPress site is
retired. Every prior provenance check compared generated pages to the raw
dumps; none compared the raw dumps to the live site, so a gap in the original
scrape would have passed every downstream audit clean. Fetched all live pages
fresh with curl (not the cached scratch/html, which shares provenance with the
raw dumps): 13 year pages, 11 winners pages, 4 rules pages, and the 2 separate
submission pages (2016-team-submissions, 2017-submission-videos). All HTTP 200.
Compared deterministically (structured HTML extraction, not model summary, so
long rosters are not truncated).
Results, all clean:

- Team rosters: all 13 years match live exactly, count AND names, including the
  four high-risk long-roster pages (2017/92, 2019/97, 2021/95, 2023/91). The
  early-scrape miscount fear did not materialize. Live 2019 shows 99 row-title
  cells = 97 teams + 2 empty layout cells; 2023's 91st team uses an h5 heading
  (one-off) so a naive h3 scan missed it. Both reconciled.
- Winners: all 11 years, every award category, team, and repo URL on the live
  page is in data/winners. 2018 has one extra live github link that is a .mp4
  documentation video inside the winners prose, not a missing award.
- Descriptions 2015-2017: every live team with description prose has its
  description in data (2015 inline on the year page, 2016/2017 on the separate
  submission pages). 2016 "Vision" and 2017 "Decoders" are video-only entries
  (team + one video, no prose), so no description was dropped.
- Videos 2016/2017: every team's primary video is captured. 2015 has no videos
  live (matches data). One finding below.
- Judges: every data judge name appears live; the five zero-judge years (2021,
  2022, 2023, 2025, 2026) have no judges section on the live page, so data=0 is
  correct, not a drop. 2024's five judges match.
- Sections: intro, ideas, requirements, deliverables, prizes, FAQs, and sponsor
  blocks all captured. The NTT DATA intro sponsor mention (2014/2015) and the
  Hedgehog prize-sponsor message (2017/2018/2019) are present in both content
  and raw. A "Rules" token flagged on 2023-2026 was the browser speculationrules
  prefetch script, not a content section.
  One finding, "content that exists live and was never captured": five teams
  submitted a SECOND video link that the singular Team.videoUrl field does not
  hold. Their first video is captured; the second is live-only. 2016: Admin Mullet
  Reloaded (_gF0St8JGqs), The Jarabaras (kYhIVfaqiDs), Red Staffy (j0Fi62Zw_xQ).
  2017: Red Staffy (UJrzGhjfpTo), Sitecore JAM (eL_DH9XMDn0). This is bounded by
  the data model (videoUrl is singular per CLAUDE.md), not a scrape gap. Recorded
  in LEARNINGS for a human decision before cutover: recover the second videos
  (needs a model change to support multiple videos per team) or accept the design.
  Left: the human decision on the five second-videos. Nothing else; capture is
  otherwise complete end to end, live through raw through generated.
  Notes: source-page map for the richest lost-content risk, 2015-2017
  descriptions/videos: 2015 descriptions are inline on the year page (no separate
  2015 submissions page exists; all 2015 submission-URL variants 404 live).
  2016/2017 descriptions and videos live on /sitecore-hackathon-2016-team-
  submissions/ and /sitecore-hackathon-2017-submission-videos/, the two URLs the
  new site 301-redirects to the year teams anchor. Fresh live copies saved under
  scratch/live-audit/ for this audit.

### 2026-07-20 Phase A: recover second-videos, dropped prose links, entries-submitted

Done: executed the cutover-blocking half of the content-recovery pass, all three
items verified char-for-char against the fresh live pages (the stop-cutover gate).
(1) Videos: Team.videoUrl -> Team.videoUrls (string[]); extract-writeups.mjs now
captures every distinct video per team (href and link text), fixing the
first-link-only root cause. Migrated data/years/2016-2019 in place, preserving
every reviewed description byte-for-byte (0 changed) and key order; only the video
field changed. Five teams recovered a second video: 2016 Admin Mullet Reloaded,
The Jarabaras, Red Staffy; 2017 Red Staffy, Sitecore JAM. TeamRoster renders one
video as "Watch the demo", multiple as "Watch the demo" plus "Watch the second
video". Built output confirms 3 seconds in 2016, 2 in 2017, every other video team
unchanged at one.
(2) Prose links: restored 13 of 15 in-prose hyperlinks the structured pass
dropped, across 9 year pages (2016-2023 plus 2014's github kept), each wrapped on
its existing anchor text with the sentence reading identically (verified: visible
text unchanged, only links added; rendered output has no artifacts). The
dev.sitecore.net platform download (7 years), the Hedgehog/TDS sponsor link (3
years), Brimit, SUGCON, and the 2021 Docker Starter Kit. Every restored URL and
anchor matches live char-for-char. The plan's "twelve" was low; the verified
total is fifteen. Two were NOT restored because refinement removed the anchor text
itself, not just the link (2014 Sitecore Marketplace, 2016 Habitat wiki clause):
restoring them re-adds dropped words, which fails the non-destructive rule. Both
captured in scratch/finding1-prose-links.md, held for a decision.
(3) submissionCount: new nullable Year field, populated for 2017 (57) and 2018
(28), the only editions the live site states it. Renders as a "Submitted" stat
between Teams and Countries where present, absent elsewhere. Verified in the build.
Also: the winners-page re-scan surfaced 5 more dropped links inside the 2015 winner
write-ups (Marketplace, Unic and Sequence blog posts) that live in plain-string
Team.description and cannot be restored as markup without an architecture change,
plus a dead 2017 goo.gl winner-announcement shortlink. All captured in
scratch/finding1-prose-links.md. The two goo.gl links (2017 signup, 2017 winner
announcement) are dead (Google discontinued goo.gl in 2025); recorded, not rendered.
Left: developer decision on the deferred links (2014 Marketplace, 2016 Habitat
wiki, the five 2015 winner-writeup links). Phase B (render photos, evolve TeamCard
for member socials) pending the TeamCard design review.
Notes: gates green (typecheck, ESLint 0 errors, Prettier, next build). Data
migration preserved descriptions and key order; a helper that git-checkouts the
data files reverted submissionCount twice mid-run (see LEARNINGS).

### 2026-07-20 Phase A tail + Phase B: deferred restores, member socials, photos

Done: closed out the recovery. Phase A tail (all char-for-char vs live):
2014 Sitecore Marketplace link restored on the Uniques write-up; 2016 Habitat
clause restored from live (it was absent from the raw dump, a scrape-era loss),
wiki link on "Sitecore Habitat", the dead old-site zip deliberately not restored.
New Team.descriptionLinks field ({url,label}[], sparse) carries the five 2015
winner-writeup links: Uniques (2), Bazinga (3), rendered after the description.
A sixth dropped link surfaced, Uniques' PackMan YouTube video, recovered into
Uniques.videoUrls.
Phase B: TeamCard evolved (authorized upstream edit) so members is now
{name,twitter?,linkedin?}[]; renders name plus small LinkedIn/Twitter icon links
where a social exists, name only where none. Tokenized (var(--fs-small), --space
tokens; SVG geometry stays unitless), icons keyboard-reachable with app-layer
focus-visible, external links secured, aria-labels carry member name and platform.
index.d.ts gives TeamCard an explicit typed signature. Verified in the build:
2017 "Jon U" renders both icon links with correct hrefs and aria-labels; 2021
members with no socials render name only. Finding 2: a "Photos from the {year}
Hackathon" external link renders for the eight years with links.photos (2019-2026),
placed after the year stats.
Left: nothing outstanding for the recovery. Gates green (typecheck, ESLint 0
errors, Prettier, next build).
Notes: descriptionLinks kept the fix proportionate; description stays a plain
string, no rich-HTML or markdown surface for five records.

### 2026-07-20 TeamCard pre-render checks: one-social + malformed social scan

Done: the two checks before carrying TeamCard across all 817 teams.
(1) One-social members render exactly one icon: verified in the build, Martin D
(2016, Twitter only) shows one Twitter icon, Nicole D (2017, LinkedIn only) shows
one LinkedIn icon. The two conditionals are independent, the middle case the Jon U
sample skipped is correct.
(2) Malformed social scan across all 2057 member records (1778 non-null social
values): NO 404-class values (no bare handles, empty strings, whitespace, or
relative paths), so href={m.twitter} is safe from the relative-link bug. Found 40
values using http:// instead of https:// (all twitter.com/linkedin.com, absolute so
they worked, but the flagged scheme). Normalized all 40 to https in the data,
scheme only, paths preserved byte-for-byte (the paths already came from live; both
domains enforce https). Re-scan clean: every non-null social is now a well-formed
absolute https URL. Verified the change touched only the scheme (0 descriptions
changed, videoUrls/submissionCount/descriptionLinks all intact).
Left: nothing. TeamCard is cleared to render across all teams. Phase A and Phase B
are closed. Gates green (typecheck, ESLint 0 errors, Prettier, next build).

### 2026-07-20 Visual QA pass (Chrome) + SWC whitespace fix

Done: first actual rendered-page QA of the new site (Claude in Chrome), desktop
1280 and mobile 320. Home (hero, tokenized terminal, stats), header dropdown
(click/Escape, all editions, 2020/2014 Teams-only), mobile hamburger (opens,
holds nav, Escape closes), 2017 (92-team grid, member social icons with one-social
and name-only degradation, Submitted stat, two-video writeups), 2019 (97-team grid
holds, photos link), 2014 (ranked prose, score discrepancy), winners AwardRows +
numbering, FAQ accordion expand/collapse, focus rings on Tab. All render and behave
correctly.
One defect found and fixed: a bold label glued to the next word on six pages
("Team Admin/B.Added" 2014, "Customer Demo Site.Showcase" 2016, "Documentation.The"
2023-2026). SWC drops the space after </strong> when the following text node holds
an &apos; entity; Prettier collapses the {" "} workaround. Fixed structurally with a
new components/year/Lead.tsx label component that owns its trailing space, so there
is no </strong>-to-textnode boundary. Zero apostrophes changed (the verbatim 2014
outlier untouched). Verified in the browser that all seven now render the space.
Left: optional follow-up, convert the remaining plain <strong> lead-ins to <Lead>
so a future apostrophe edit cannot reintroduce the bug (they are fine today). Gates
green (typecheck, ESLint 0 errors, Prettier, next build).

### 2026-07-20 Sweep: all bold lead-ins converted to <Lead>

Done: converted all 33 remaining <strong>Label.</strong> lead-ins across the year
content modules to <Lead>, extending the fix for the SWC post-</strong> whitespace
collapse from the 7 broken instances to every lead-in. Zero <strong> lead-ins
remain in content. The sweep was mechanical (wrapper swap only): verified prose
byte-identical in every file (tags-stripped, imports excluded) and every &apos;
preserved, then verified in the rendered browser on 2014, 2016, 2017, 2020, and
2023-2026 that each lead label renders its space, in both <p> and <li> contexts.
The bug class is now structurally impossible in content: no lead-in has a bare
</strong>-to-textnode boundary for SWC to collapse or Prettier to fight.
Left: nothing. <Lead> is the go-forward pattern (LEARNINGS proposes it as a coding
standard, ideally lint-enforced). Gates green (typecheck, ESLint 0 errors,
Prettier, next build).

### 2026-07-20 About page: built from the design, checked against stated facts

Done: ported the ABOUT structure from the design (intro, community-not-corporate
Alert, "The brief" four Stats, "How we judge" dimensions, organizer block, phase-
aware CTA) into app/about/page.tsx + app/about.css, replacing the stub. This is
the one net-new content surface with no live source and no raw dump, so every
factual claim traces to CLAUDE.md, the data, or a developer-provided answer; any
claim tracing to neither was cut, not shipped. Decisions taken with the developer:
judges grid omitted (data is names-only, current edition has no panel) and the
"volunteer community judges" sentence kept; judging described as dimensions the
panel weighs, not a false canonical numbered set; fourth brief stat is 817 total
teams (sum of every roster, computed); organizer block states only that Akshay
Sura created and organizes it, no invented title/company/year/photo, with an
initials monogram flagged as where a real photo goes. The design's two reintroduced
errors were corrected: theme "at kickoff" -> "about an hour before the clock
starts"; the organizer bio's "one focused weekend" was not ported at all (the bio
is the minimal verified version; 24 hours is stated in the intro and brief).
Verified in the rendered browser at desktop; the 320px capture would not reflow in
the tool this session, but the responsive CSS mirrors the patterns verified at
320px on the home page. Gates green (typecheck, ESLint 0 errors, Prettier, next
build, no dashes, no banned vocabulary).
Left: developer to add, if wanted, a verified organizer photo and any verified bio
detail; the judges grid stays omitted unless a named set with real fields is
provided.

### 2026-07-21 About judging section re-sourced to the official rules

Done: the seven judging "dimensions" on About traced to a conversational
paraphrase from the project's start, not to anything published, a JotForm-class
error on the one page with no raw dump to catch it. Checked them against the four
official-rules pages (fetched live and cached) and the year requirements. Finding:
the event never published a single fixed set. 2014's official rules scored entries
on exactly four criteria (Quality of Code, Creativity, Performance, Ease of Install
and Configuration, with points). From 2015 the rules state each judging panel uses
its own criteria. The modern year requirements list what judges look for:
cleanliness of code, clear documentation, adherence to Sitecore best practices
(Helix). Re-sourced the section to those published words: dropped "usefulness"
(published nowhere) and "presentation" (a required deliverable, the video, not a
stated judging criterion); kept the six that trace (code quality, creativity,
performance, ease of installation, documentation, Sitecore best practices);
rewrote the intro to state the real history (four scored criteria in the first
year, own-criteria per panel from 2015) and to frame the dimensions as
illustrative, not a fixed checklist. Verified rendered. Gates green.

### 2026-07-21 Visual QA pass: header, roster cards, year-page FAQs, judging voice

Four fixes from a visual QA pass, each planned and gated before writing.

A. SiteHeader (app layer).

- A1: removed hover-to-open from the Hackathons dropdown. Deleted the
  onMouseEnter/onMouseLeave on the .site-menu div; kept click, Enter, Space,
  Escape, outside-click, and blur-out. Escape still returns focus to the trigger.
  Verified in the browser: hover only tints the trigger, the menu opens on click
  and keyboard, Escape closes it.
- A2: dropdown labels are now the edition's month and year, derived from the event
  date, not "Sitecore Hackathon {year}". Added a label field to models/Edition.ts
  and editionLabel() in lib/content.ts, reading the month from the stored EST date
  STRING (iso.slice) to avoid a new Date() timezone month-shift. 2014's startsAt is
  null, so it falls back to signupDeadline and reads "January 2014" (the badge's
  real value), not bare "2014". Verified the full 13-edition list: Jan 2014/2015/
  2016, March from 2017 on, February 2020. Only 2014 uses the fallback.
- A3: fixed nav-link vs CTA-pill vertical alignment. Removed a transparent
  border-bottom and its padding-bottom from .site-nav-link (dead space that lifted
  the text links above the pill's center). Tokens only. Verified centered.

B. Roster cards (data-driven layer + one vendored edit).

- B1: equal card heights per row from align-items: stretch on .year-roster-grid
  alone. No TeamCard change needed. Verified a mixed row (2-line title, 1/2/3
  members) shares one bottom edge.
- B2: logo crop fixed. Vendored components/design-system/brand/TeamCard.js changed
  objectFit cover to contain so logos letterbox instead of crop. Authorized
  vendored edit, logged in LEARNINGS with a reapplication note for the next
  design-system regeneration. Verified "The Sitecore Redemption" wordmark is no
  longer sliced off; fallback hexagon badges unaffected; row heights preserved.

C. Year-page FAQs and Deliverables/Prizes formatting.

- C1: the four participation FAQs now render on every year page. Extracted them
  from WinnersDefaults into components/ParticipationFaqs.tsx (PARTICIPATION_FAQS),
  shared by year pages (content.faqs ?? PARTICIPATION_FAQS) and the current
  edition's winners page. Present tense and general on purpose. Verified from the
  static export: all 13 year pages carry them, current winners still shows them,
  past winners still omits them (showFaqs gate unchanged).
- C2: assessed 2018 and 2019 (the only years with zero Lead lead-ins). Restructured
  ZERO years. The bold lead-in pattern reflects the 2021 to 2026 source, which
  presented deliverables as labeled items ("Code.", "Documentation.", "Sitecore
  setup."). 2018 and 2019's source presented requirements as flat descriptive
  bullets with no such labels (confirmed against the raw dumps and the rendered
  page). Adding lead-ins there would fabricate structure the source never had and
  break the byte-identical constraint. They already match prod.

D. Judging voice line. Replaced "We are going to be judgy here, we are judges
after all" in the TWO framing occurrences (winners-page intro, About) with "We
read every submission closely. Our judges give their time to do it right." The six
occurrences in the 2021 to 2026 year content modules were left verbatim: there the
line is migrated third-party requirements text, not our framing. Flagged in
LEARNINGS that CLAUDE.md's Voice example still quotes the retired line (Rule 7,
human promotes).

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no em or en dashes in changed
files, no banned vocabulary, copy audit clean.

### 2026-07-21 Winners and Photos promoted to paired buttons under the year header

The winners link was buried at the bottom of the year page under the full roster,
and the photos link rendered as plain red text that read like body copy. Both are
now real buttons in a paired group placed directly under the header cluster
(badge, title, intro, dates, and the conditional registration form) and above the
what-to-build/judges/stats/roster stack, so they sit above the fold.

New component components/year/YearActions.tsx renders the group. Both buttons are
conditional and derived from data, no hardcoded year lists: winners shows when
data/winners/{year}.json exists (the hasWinners prop already passed to YearPage),
photos shows when links.photos is present. Four cases, all clean: both (2019,
2021 to 2026) side by side, winners only (2015 to 2018), photos only (2020), and
neither (2014, the component early-returns null so there is no empty container).

Styling mirrors the design system's Button primary and secondary variants via
tokens (token-styled Next Link and external anchor, not the DS Button, which is a
button element and wrong for navigation). Winners is the filled primary; photos is
the outlined secondary with an inline camera SVG (currentColor, aria-hidden). One
refinement after review: when photos is the ONLY button (2020), it is promoted to
the filled primary, because the outline style only earns its place beside a filled
button and a lone action reads stronger filled. Verified in the browser across all
four cases.

Removed the old bottom winners link and the plain-text photos link; deleted the
now-unused components/year/WinnersLink.tsx (no remaining references). CSS: added
.year-actions and .year-action(-primary/-secondary/-icon) to app/year-page.css,
removed the superseded .year-winners-link and .year-photos-link blocks, and
updated the shared focus-visible selector group.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no em or en dashes, no banned
vocabulary.

### 2026-07-21 Recovered 2020 winners repo links; verified 2014 parity; added #results anchor

The live 2020 winners page (a ranked 1st/2nd/3rd list, confirming the prose-only
classification) linked each ranked team to its GitHub repo, and the migrated
year-page results prose had dropped those three links. Restored them in
Year2020.tsx as external links (target _blank, rel noopener noreferrer) matching
the site's "GitHub project" convention: XTeam, KATSU!, and Already Tired to
github.com/Sitecore-Hackathon/2020-XTeam, /2020-KATSU, and /2020-Already-Tired.
Verified all three resolve to real repos before writing.

Checked 2014 (the other ranked prose-only year) the same way: full parity, no fix.
Its winners content is on the year page (no separate live winners URL; the
/sitecore-hackathon-2014-winning-teams/ path 404s on the live site), and every
external link from the captured live page is already in Year2014.tsx.

Anchor: added id="results" to the 2020 Results section and repointed the
vercel.json 301 from /sitecore-hackathon-2020/ to /sitecore-hackathon-2020/#results,
with a .year-section[id] scroll-margin-top of --header-height so the heading clears
the sticky header (same as the #teams anchor). Verified in the browser: a fresh
load of the #results URL lands on the Results section with the heading clear of the
header, and the three repo links render. 2014 needs no anchor (no winners-URL
redirect targets it).

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no em or en dashes, no banned
vocabulary. The vercel.json redirect is a host-level 301 not exercised by the local
static serve; verified the destination string and the anchor behavior directly.

### 2026-07-21 Nav dropdown gains Winners links for the two ranked prose-only years

The Hackathons dropdown showed a Winners link only for years with a winners file,
so 2014 and 2020 (ranked prose-only, no winners page by design) had none. Now a
year gets a nav Winners link if it has a winners file OR ranked results on its
year page, derived from data, not a hardcoded 2014/2020 list.

Derivation: components/year/content/index.ts exports rankedResultYears, the set of
years whose content module defines a results section (Boolean(content.results)).
Only 2014 and 2020 do, and they are exactly the two without winners files.
buildEditions resolves each edition's nav winnersHref: winners page for file years,
${yearHref(year)}#results for ranked-results years, null for neither. SiteHeader
shows the Winners link when winnersHref is non-null. Edition.hasWinners was removed
(the boolean collapsed into the nullable href) and winnersHref is now string | null.

Anchors: 2020 already had id="results"; added id="results" to 2014's ranked
"Results" YearSection. Both get the --header-height scroll offset from the existing
.year-section[id] rule, so the Winners links land on the results heading clear of
the sticky header. Verified the rendered dropdown hrefs: 2020 -> /sitecore-hackathon-2020/#results,
2014 -> /first-ever-sitecore-hackathon/#results, the other eleven -> their
-winning-teams pages unchanged; all thirteen rows now show Teams and Winners.

Isolation: the change touched only the nav path (buildEditions, Edition, SiteHeader).
The hasWinners(year) FUNCTION that drives the year-page winners button (YearActions)
and the home/about winners CTA is untouched, so YearActions on 2014 (no group) and
2020 (photos-only button) and the winners-page back-links are unchanged.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes, no banned vocabulary.

### 2026-07-21 Country stat hidden when zero (absent, not zero), confirmed against live

Two year pages showed "0 Countries": 2014 (first-ever) and 2015. Investigated
before hiding. Both years' data has every team with an empty countries array
(key present, array empty), so the computed count is genuinely 0, not a display
bug. Checked both against the live pages: neither the live 2015 page nor the live
2014 page carries any per-team country or location data. So the zeros are correct,
not an extraction gap, nothing to recover. The two earliest editions simply never
captured countries (consistent with 2014's several deliberately-null fields).

Fix: the country stat now hides when the count is zero, general (countryCount > 0),
not hardcoded to 2014/2015, so it is correct if it ever applies to another edition.
Applied in both places the stat renders: YearStats (year pages) and the home
StatsBand (app/page.tsx, for the scale edition). Team count still shows; only the
country stat is omitted when zero. Verified in the browser: 2015 shows 36 Teams and
24 Hours with no Countries stat; 2016 still shows 48 Teams, 15 Countries, 24 Hours;
2026 unchanged. Same sparse/absent discipline as the rest of the archive: absent,
not zero.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes, no banned vocabulary.

### 2026-07-21 About page: "By the numbers" edition table, fully computed

Added a "By the numbers" section to the About page, between "How we judge" and
"Who runs it". Nothing hand-typed: every figure traces to the year data at build
time. listYearNumbers() drives the edition set, editionScale(year).teamCount (the
same source YearStats uses, teams.length) gives each count, and yearHref(year)
links each year (the 2014 outlier resolves to /first-ever-sitecore-hackathon/).
The lead line's edition count is listYearNumbers().length, so the count and the
table both self-update if a future year is added; framed to match "more than a
decade" ("More than a decade in, 13 editions have run.").

Table is Year | Teams, one row per edition, oldest first so it reads as the
event's history and growth arc. Year is a linked row header; the count renders in
the mono face like the other computed figures. Styling is new .about-numbers-table
classes in about.css, tokens only (brand-red header rule, hairline row borders,
--link year links, hover and focus-visible states), responsive via max-width.

Verified in the browser and confirmed the counts match the year pages: 2014=11,
2015=36, 2019=97 (the peak), 2024=42, and the full column (2016=48, 2017=92,
2018=74, 2020=82, 2021=95, 2022=64, 2023=91, 2025=52, 2026=33). Totals are
consistent with the existing brief stats (13 editions, 817 teams).

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes, sentence case
heading, no emoji.

### 2026-07-21 About brief stats wired to the computed source; hand-typed-number sweep

The brief's two derivable stat cells no longer hold string literals. Editions is
String(listYearNumbers().length) and Teams is the sum of editionScale(year).teamCount
across all years, both read from the same computed source as the "By the numbers"
table, so the whole About page has one source of truth for edition count and total
teams and they cannot disagree. Deleted the old comment that called 817 "computed"
when it was a literal, the dangerous kind of false that tells a reader not to check
a hand-typed number. The remaining two brief literals (24 hours, 3 per team) are
event constants, the same for every edition and not derivable from a roster, so
they stay. Proven, not coincidental: no 13/817 literal remains in the source, and
the build still renders 13 and 817 from the computed path. Verified in the browser.

Sweep of the rest of the site for hardcoded numbers that should be computed:

- Real finding, NOT fixed pending review: app/first-ever-sitecore-hackathon/page.tsx
  hardcodes "the 11 teams" in its metadata description. Derivable as
  editionScale(2014).teamCount. Every other year page computes this via
  generateMetadata in app/[slug]/page.tsx; the 2014 outlier has a static metadata
  export with the count typed by hand.
- Minor, comment-only: four files carry "thirteen editions"/"all thirteen" in code
  comments (ParticipationFaqs, YearContent, YearPage, YearSection). Not rendered;
  would go stale if a 14th year were added, but no user-facing wrong number.
- Confirmed already computed (no action): year-page metadata team/country counts
  (generateMetadata), the home StatsBand team/country counts, and YearStats.
- Legitimate constants (correctly literal): 24 hours and max 3 per team (event
  rules, CLAUDE.md), and "Must be 21 years or older" in verbatim year prose.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

### 2026-07-21 Last hand-typed count computed; property held: zero hand-typed counts on the site

Wired the 2014 outlier's metadata count to editionScale(2014).teamCount, the same
computed source every other edition uses. Kept it teams-only: 2014 captured no
countries, so there is no country clause, no "from 0 countries", no empty fragment.
Verified the built description reads "the first ever Sitecore Hackathon, held in
January 2014: the 11 teams, the ranked results, and the modules they built in one
24-hour window", the 11 computed, reads naturally.

Also changed the four "thirteen editions" / "all thirteen" code comments
(ParticipationFaqs, YearContent, YearPage, YearSection) to "all editions" /
"every edition", one word each, no restructure, so a comment does not assert a
number that goes stale when 2027 exists. Comments are not rendered, so this is
hygiene, not a data fix.

Property confirmed for deploy: no rendered hand-typed derivable count remains on
the site. Every team, country, and edition count derives from the year data at
build time. The only rendered numeric literals left are the two event constants,
24 hours and max 3 per team, which are the same for every edition and not
derivable from a roster, plus "Must be 21 years or older" in verbatim year prose
(a contest rule, provenance-checked, not a count). Design-system Stat.js carries
"97 teams"/"25+ countries" in a JSDoc example only, not rendered.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

### 2026-07-21 Structured data (JSON-LD) across the site

Added build-time JSON-LD (static export, ships in the prerendered HTML via a
<script type="application/ld+json"> rendered by components/JsonLd.tsx; builders in
lib/jsonld.ts, all URLs through absoluteUrl). Everything derives from the year data
and site.json; nothing hand-typed but the schema scaffolding.

- Organization + WebSite: site-wide in app/layout.tsx. Organization carries name,
  url, logo, description, founder Person (Akshay Sura, sameAs = his LinkedIn from
  site.json, nothing synthesized), sameAs = GitHub org. WebSite declares the site
  name (so engines render "Sitecore Hackathon", not the domain), publisher -> Org,
  no SearchAction (no site search).
- Event per edition (year pages): name, startDate/endDate from startsAt/endsAt,
  OnlineEventAttendanceMode, VirtualLocation (year page url, an approximation of a
  venue that was GitHub + the window), organizer -> Org, data-derived description.
  The description is correct for a zero-country edition: 2015 reads "36 teams built
  ..." not "from 0 countries" (absent, not zero), even though the year meta
  description still has that 0-country bug (separate, see LEARNINGS).
- 2014 gets NO Event: startsAt is deliberately null and Google requires startDate,
  so eventSchema returns null rather than fabricating a date. 2014 still gets
  Organization, WebSite, FAQPage, Breadcrumb.
- FAQPage: from the shared PARTICIPATION_FAQ_ITEMS array (extracted so the accordion
  and the schema are one source). Gated on the exact same condition as the visible
  accordion: every year page (content.faqs == null), and the winners page only when
  showFaqs (year === currentYear). Verified: 2024 past-winners has no FAQPage, 2026
  current-winners does.
- BreadcrumbList only where a real parent-child path exists: year (Home > year) and
  winners (Home > year > Winners). Home, About, rules pages carry none.

Verified from the built HTML: every script @context ok and JSON-parses; 2017 has
Org+WebSite+Event+FAQPage+Breadcrumb; 2014 has no Event; 2024 winners has no
FAQPage, 2026 winners does; and every FAQPage Q and A is found verbatim in the
visible accordion HTML (byte-identical, the point of the single-source array).
Rich Results Test validation is a manual post-deploy check (needs the live URL).

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

### 2026-07-21 Structured-data sign-off confirmations + post-cutover checklist

Confirmed against the built HTML: the Event's organizer is an @id-only reference
({"@id":".../#organization"}) to the one full Organization object on the page (from
the layout), so there is exactly one Organization per page and no conflicting
duplicate. The winners pages carry no Event by decision (Event is built only in the
year branch), and their Breadcrumb position-2 parent points at the year page, which
holds the Event, so it is reachable via hierarchy. Created
docs/POST-CUTOVER-CHECKLIST.md with the Google Rich Results Test as the final,
live-URL-only validation (build-time JSON.parse proves valid JSON, not Google
acceptance), plus the og:image / canonical / sitemap resolution checks that only
apply once production points at this build. The 2014-no-Event and FAQ-single-source
decisions are logged in LEARNINGS.

### 2026-07-21 Metadata pass: home title, year-description zero-country guard, About trim

One metadata layer pass.

- Home title/og:title were the generic "Sitecore Hackathon" (the SEO miss). Now
  "Sitecore Hackathon: a free, annual 24-hour online competition" (62 chars),
  stating what it is in search results. og:title follows via pageMetadata.
- Year meta descriptions carried the zero-country bug: 2015 read "36 teams from 0
  countries". Extracted editionScaleSentence(year) in lib/content.ts with the
  absent-not-zero guard (teams-only when countryCount is 0) and used it in both the
  [slug] year description and the Event schema, so meta and schema are one source.
  2015 now reads "The 2015 Sitecore Hackathon: 36 teams built Sitecore modules in
  one 24-hour window. Meet the teams and the judges." No "0 countries", no dangling
  "from countries". Non-zero years (2017 = "92 teams from 25 countries") unchanged.
- 2014 outlier description was already teams-only ("the 11 teams") and correct; no
  change. The premise that 2014 said "0 countries" was slightly off; only 2015 did.
- About description trimmed 205 -> 159 chars (was over the ~160 snippet limit),
  keeping the facts: free, annual, 24-hour, Akshay Sura, community-judged,
  independent of Sitecore.
- Enumerated the rest: winners descriptions ("Winners of the {year}..., named per
  category") are year-derived and fine; the four rules pages have unique
  year-specific descriptions; no page has a missing description.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

### 2026-07-21 Winners awards are now a description list (dl), not div soup

Winners awards render as a semantic description list per the audit: dl for the set,
dt = category, dd = winning team plus repo. A dl, never an ol, because per-category
awards are unordered, not a ranked 1st/2nd/3rd. App layer: AwardsList container div
-> dl. Vendored (authorized edit, logged in LEARNINGS for regeneration
reapplication): AwardRow rebuilt to dt/dd, repo moved inside the dd with rel fixed
to "noopener noreferrer", the category number aria-hidden (display ordering only,
still sourced from the index prop), inline styles moved to app-layer
winners-page.css and the hover to CSS so AwardRow dropped "use client".

Verified on the built 2024 winners page: dl (not ol), 2 dt + 2 dd, number
aria-hidden, repo inside dd with rel="noopener noreferrer", no stray
rel="noreferrer". Axe via Lighthouse a11y (local build): definition-list and dlitem
pass, link-name passes; only remaining failure is color-contrast (the known brand
tradeoff, a separate audit item). Score 96, unchanged, because the old div soup was
an AEO/semantic gap, not an axe error, so there was no violation to clear; the win
is the machine-readable category-to-team structure and the rel fix.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

### 2026-07-21 Accessibility pass: country-label contrast + roster touch targets

- Team-card country label (vendored TeamCard.js): brand red on white at 11px (4.27:1,
  fails AA) changed to var(--text-muted), matching the year-detail-label/judge-company
  fix. Authorized vendored edit, logged for regeneration.
- Roster social icons: tap area grown to the WCAG 2.2 24px minimum
  (year-page.css .team-member-social, min-width/height var(--space-5), icon stays
  14px, centered). App-layer, no vendored edit.
- White-on-red buttons/badges (4.28:1): left as-is by decision, the accepted brand
  tradeoff, kept flagged. The only fix would be a darker brand red (a brand change).

Verified with axe (Lighthouse a11y, local build) on 2017: score 92 -> 96, target-size
PASS. color-contrast still shows FAIL (all-or-nothing audit) but the failing nodes are
now ONLY white-on-red (badge + primary CTA); the red-on-white country label is gone.
The +4 came from the touch-target fix; a11y is capped at 96 by the accepted
white-on-red. Also logged an upstream item: recovered components use JS-hover forcing
a client boundary; AwardRow addressed it (dropped "use client"), TeamCard still
exhibits it.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

### 2026-07-21 Dead external links: 1 recovered, 6 recorded-not-rendered, audit tail closed

Classified every flagged dead/non-200 external link (org vs external location,
each rechecked at least twice), then handled per case. No reference deleted.

- MOVED (1): the 2021 "Starter Kit" link pointed at Boilerplate/blob/main/
  STARTERKIT_INSTRUCTIONS.md (renamed; repo alive on main). Repointed to the repo
  root github.com/Sitecore-Hackathon/Boilerplate (verified 200, description "show
  how to structure the Hackathon submissions", the starter kit the prose names).
- GONE (6), recorded not rendered: Team Admin/B's 2015 winner repo (Velir, gone,
  no org fallback since 2015 predates per-team org repos), the Unic 2015 blog and
  two Sequence/Team-Bazinga 2015 blogs (hosts dead/unreachable), and the 2016
  SwissExperienceFactory + 2017 SapeAztec Screencast videos (404). Each keeps its
  reference and label but renders as non-clickable muted text with "(no longer
  available)", no live href into a dead page. The 2017 live sibling video
  (r8K4AJei3, Sitecore Lovers) stays a link.
- FALSE POSITIVE: brimit.com (curl 000 was a sandbox TLS failure; WebFetch loads
  the live site). goo.gl photo albums all live. No action.

Implementation, data-driven: descriptionLinks gained an optional unavailable flag,
Team gained unavailableVideoUrls, Award gained repoUnavailable; TeamRoster and
AwardRow render the unavailable state as muted non-clickable text. AwardRow was a
further authorized vendored edit (added the repoUnavailable prop), and its prop
declaration in .oxlintrc.json was updated to match (logged for reapplication).
Data marked in 2015/2016/2017 year files and winners/2015.

Verified in the built HTML: all 7 changed links. Boilerplate is a live <a> to a
200 target; the six gone links are non-clickable spans with zero remaining dead
hrefs; live neighbors (marketplace links, the r8K4AJei3 video) untouched. Data
audit: JSON valid, every winners teamSlug still resolves.

Gates: typecheck clean, ESLint 0 errors (3 pre-existing script warnings), Prettier
clean, build exports 35 routes with no new warnings, no dashes.

## 2026-07-22 Header aligned to the content container

Done: the header logo and nav sat flush against the viewport edges while the
footer and page content were constrained to the centered container. Added a
site-header-inner wrapper in components/site/SiteHeader.tsx and moved the
flex row (align, space-between) from .site-header onto it in
app/site-shell.css, with max-width var(--container-max), margin 0 auto, and
width 100%, mirroring .site-footer-inner. The bar itself stays full-bleed
(sticky, border, translucent background, --shell-gutter padding). Verified in
the browser: header logo left edge, footer inner left edge, and nav right
edge against footer inner right edge match to the pixel at desktop width; the
collapsed header (below 860px) shows the hamburger, the mobile panel opens
anchored correctly, and there is no horizontal overflow. Also formatted three
tracked probe scripts (probe-inline-urls, probe-shape, probe-writeups) whose
committed versions failed prettier --check; formatting only, no logic change.

Left: push to main for the Vercel production deploy.

Notes: at exactly 320px the header contents measure about 327px (logo 214.76
plus hamburger 32 plus two 40px gutters), a roughly 7px overflow. That math is
unchanged by this fix (none of those sizes were touched), so it is
pre-existing, not a regression. Candidate follow-up: shrink --shell-gutter or
the logo below a narrow breakpoint. Gates: ESLint 0 errors (3 pre-existing
script warnings), typecheck clean, Prettier clean, build exports 35 routes.

## 2026-07-22 Post-cutover production verification (report only, no changes)

Done: verified the production domain end to end. All seven vercel.json
redirects return 301 with correct Location on sitecorehackathon.org. Rich
Results Test: all three sample pages crawl clean with zero errors; Breadcrumbs
valid everywhere; 2014 emits no Event by design; the winners-page FAQPage
matches its visible accordion. Schema.org validator: 2024 page 0 errors, 0
warnings across BreadcrumbList, WebSite, Event, FAQPage. Metadata: per-page
titles, descriptions, canonicals, og:url all correct absolute apex URLs;
og:image resolves 200. Sitemap has exactly 30 apex URLs with no redirect
sources; robots.txt allows all and points at the sitemap. Crawl of all 30
pages found 108 unique internal paths, every one 200 or clean 301; the six
recorded dead references render as non-clickable spans; anchor targets exist.
Fonts are self-hosted at runtime with zero googleapis requests. Lighthouse:
home 97/96/100/100, 2017 page 90/96/100/100, winners 95/96/100/100
(perf/a11y/bp/seo).

Left: two decisions. (1) www to apex redirects with 307, not 301; likely the
Vercel domain-redirect setting. (2) Rich Results Test does not list the Event
markup even though it validates clean; community threads show the same for
past-dated events and Google does not document the behavior. Both reported,
neither changed.

Notes: a11y 96 is the accepted white-on-red contrast cap. Perf 90 on the 2017
page is the known unoptimized-image cost. Function-invocation count is only
visible in the Vercel dashboard; headers (server Vercel, x-vercel-cache HIT,
etag) are consistent with static CDN delivery.

## 2026-07-22 Twitter metadata phantom finding closed, no action

Done: investigated a reported sitewide og:temporal:twitter:* malformation
before editing. The deployed HTML is correct on all page types: top-level
twitter:card, twitter:title, twitter:description, and twitter:image tags,
with the absolute /brand/ image URL matching og:image, generated sitewide by
pageMetadata() in lib/metadata.ts. Zero og:temporal occurrences across all 30
crawled production pages. The observation was the Facebook debugger's own
constructed-properties display artifact, not the served markup. Closed as
verified correct, nothing changed, nothing deployed.

Left: nothing from this item.

Notes: the raw-source check before editing is what caught it. See LEARNINGS.

## 2026-12-12 2027 edition added as an upcoming edition (no phase flip)

Done: on branch feature/start-2027, six commits, not pushed. data/years/2027.json
(edition 14, EST dates, JotForm URL, empty teams and judges). Year2027.tsx prose
(intro, deliverables, prizes; no build, results, or faqs) registered in the
content index. Empty-roster handling: YearStats shows 24 Hours and 3 Per team,
TeamRoster keeps the #teams heading with a "No teams yet" line.
editionScaleSentence returns a forward-looking line at zero teams, which fixes
both the Event description and the year-page meta description, and eventSchema
adds eventStatus EventScheduled at zero teams. About counts only editions that
have run (year < currentYear, or currentYear in post), so it stays at 13.
data/site.json untouched: currentYear 2026, phase post.

Gates: ESLint, typecheck, and build green with no warnings; Prettier green on
all code (only the untracked .ai/ handoff files are flagged). No dashes or
banned words in the added lines. No-regression: stats, roster, Event JSON-LD,
and meta description for 2014 to 2026 are identical between the step 3 and
step 6 builds (52 extracts), and About's <main> is identical to a build from
before 2027 existed. Rendered server HTML of every existing page is identical
apart from the 2027 list item on the 404 pages.

Left: reviewer audit of the empty-state copy and the empty-roster sentence. The
2027 meta description ends "Meet the teams and the judges." with neither yet,
raised rather than changed. The phase flip, registration form, and home pre
branch are the later phase-flip task.

Notes: the roster empty-state copy differs from the suggested "Sign-ups are
open" because 2027 is not current in this build and its page has no sign-up
form. One build failed once on a next/font Google resolution error and passed
on retry with no change.

## 2026-12-12 Phase flip: 2027 live in pre

Done: on branch feature/flip-2027 from main at 6b980f3 (H1 merge, pushed by
the human). data/site.json flipped to currentYear 2027, phase pre. New
editionHasRun helper in lib/content.ts (year before currentYear, or
currentYear in post) now drives editionScaleSentence, eventSchema, and the
About filter, so a pre edition reads as upcoming even after its first team
registers (red shown with a throwaway local team, then removed). The year-page
meta description drops "Meet the teams and the judges." while a roster is
empty. .ai/ added to .prettierignore. docs/STARTING-A-NEW-EDITION.md added
from the reviewer draft, with drift fixed (videoUrls, meta gate, iframe note).

Verified in a browser against the built output: the 2027 page shows the JotForm
form, a countdown to Friday, March 5, 2027, 8 PM EST, 24 Hours and 3 Per team,
and the "No teams yet" line. Home shows the pre branch with 2026 stats (33
teams, 13 countries).

Gates: ESLint, typecheck, Prettier (full check), and build green with no
warnings. Past editions 2014 to 2026: stats, roster, Event JSON-LD, and meta
description identical before and after (52 extracts). About still reads 13
editions with an identical table, but its <main> is not identical: the
existing pre-phase CTA switches to "Register your team". Raised in the
handoff, since the gate asked for identical.

Left: registration iframe height (the form scrolls inside a 720px frame; the
resize script needs approval). Reviewer to rule on the About CTA gate.
Not pushed.

Notes: the 81 to 82 character lines in the runbook come from the draft; docs/
is outside Prettier.

## 2026-12-12 Registration form auto-sizing, and two git hygiene fixes

Done: on feature/flip-2027, continuing the go-live work. RegistrationForm now
embeds a JotForm form URL with JotForm's standard embed script
(form.jotform.com/jsform/<id>, the snippet the human supplied). That script
builds the iframe and resizes it on the form's setHeight messages, so the inner
scrollbar is gone. It is mounted inside the component, so it loads only where
RegistrationForm renders: the current edition's page in pre. A non-JotForm URL
keeps the plain iframe. Hygiene, each its own commit: .gitattributes with
`* text=auto eol=lf` (git add --renormalize changed no stored file, since every
text blob was already LF), and ai-history/ untracked with git rm --cached and
added to .gitignore (the files stay on disk).

Verified in a browser against the built output. Desktop (1200px frame): the
frame sizes to 1642px, the whole form through Submit shows with no inner
scrollbar, and the frame grew to 1670 then 1698 as validation messages
appeared and shrank back to 1642 when they cleared. Nothing was submitted.
Mobile (390px and 320px frames, fresh loads): sized to 1583px and 1940px, whole
form visible. The JotForm script and iframe appear on the 2027 page only; home,
About, official rules, 2014, 2025, and 2026 load nothing from JotForm.

Gates: ESLint, typecheck, Prettier (full), and build green with no warnings.
No dashes or banned words in the round diff. Built output against the
pre-round build, with the build ID and the one changed chunk name mapped:
416 of 417 files identical; the 2027 page differs only in the form markup (the
iframe becomes an empty mount point). The build after the hygiene commits
matches the build after the form change exactly.

Left: the frame does not resize when the viewport width changes after load
(rotating a phone). At 320px after a live shrink from 390px, the bottom of the
form was cut off inside a no-scroll frame until reload. Without JavaScript the
page no longer shows the form inline, only the "open in a new tab" link. Both
raised in the handoff. Not pushed.

Notes: the countdown overflows a 320px viewport by about 43px on the 2027 page
(the home hero does the same). That existed before this round; not changed.

## 2026-12-12 Mobile polish after go-live: form rotation and countdown width

Done: on feature/mobile-polish-2027, cut from main at 6994b6f after the
go-live merge. Two fixes, each its own commit. RegistrationForm rebuilds the
JotForm embed when its mount element's width settles at a new value (a
ResizeObserver with a 400ms settle), so the form measures itself again after
a phone rotation. Height-only changes leave it alone. The design-system
Countdown is scaled with zoom 0.65 at 440px and below by two app-layer rules
(app/home.css, app/year-page.css), with no design-system edit and no new prop.

Red first, against the post-go-live build, in 320 to 844px same-origin frames
(real viewports for the media queries; the browser window would not resize).
Form: loaded at 390px (1595px tall), then narrowed to 320px, the height stayed
1595px and Team member 3 and Submit were cut off. Countdown: 315px wide,
overflowing the 2027 page by 43px at 320px and clipped by the home hero.
After: the form re-sized to 1960px at 320, 1402px at 844, and back to 1960 at
320, one frame each time, Submit visible; a height-only change kept the same
frame. The countdown fits at 320, 360, 390, and 440px on both pages, and is
unchanged at 441, 860, and 1280px. Desktop form: 1652px, one frame.

Gates: ESLint, typecheck, Prettier (full), and build green with no warnings.
No dashes or banned words in the round diff. Built output against the
post-go-live build, with the build ID and the three changed chunk names
mapped: all 417 files identical. The two CSS chunks differ only by the two new
media rules; the one JS chunk carries the RegistrationForm change.

Left: found while checking, not fixed, already live: the 2027 page countdown
digits are white on the white page at every width (HeroCountdown always
passes dark). Raised in the handoff. A rebuild clears anything typed into the
form. Not pushed.

## 2026-12-12 Visible year-page countdown and a sturdier home countdown rule

Done: on feature/mobile-polish-2027, two commits. HeroCountdown takes a `dark`
prop (default off) and passes it to Countdown; HomeHero passes it, EventDetails
does not, so the 2027 page gets Countdown's light-background digits and the
home hero keeps white ones. HomeHero wraps the countdown in
.home-hero-countdown, and the 440px zoom rule in app/home.css targets that
class instead of the "only unclassed div" selector.

Red first: on the round-6 build the 2027 countdown digits computed to
rgb(255,255,255) with no background behind them at 1280, 440, and 320px; the
screenshot showed only "Kickoff in", the colons, and the unit labels. After:
digits rgb(26,26,26), unit labels rgb(102,102,102), legible by eye at desktop
and 320px, zoom 0.65 at 440 and 320 with no overflow. Home: white digits on
the oxblood hero; countdown box, hero height, and terminal position identical
to before at 1280, 441, 440, and 320px. Checked in same-origin frames of those
widths, as in round 6.

Gates: ESLint, typecheck, Prettier (full), and build green with no warnings.
No dashes or banned words in the round diff. Built output against the
round-6 build, with the build ID and four renamed chunks mapped: 413 of 417
files identical, including every past edition, About, and the 2027 page HTML.
The other four are the home page's HTML and payloads, identical once the new
wrapper div and the `dark` prop are taken out. The home CSS chunk differs only
in the rule's selector.

Left: nothing from this round. Not pushed.

## 2026-12-12 Kickoff countdown removed from home and the year page

Done: on feature/remove-countdown, cut from main at d6675cd (the round-7
go-live). Three commits. Home: the countdown block leaves HomeHero, with its
startsAt prop, the home page's readYear lookup that only fed it, the fragment
that wrapped the CTAs and countdown, and the 440px zoom rule in app/home.css.
Year page: EventDetails drops the countdown and its showCountdown prop,
YearPage stops passing it, app/year-page.css loses .year-countdown and its
zoom rule, and HeroCountdown.tsx is deleted (no other importer). The
new-edition runbook no longer mentions a countdown. The design-system
Countdown stays in the library, unused.

Verified in a browser against the built output, desktop and 320px: home and
the 2027 page show no countdown and no horizontal overflow; the 2027 details
panel still reads "Kickoff: Fri, Mar 5, 2027, 8:00 PM EST", with the usual
page gap before the registration form.

Gates: ESLint, typecheck, Prettier (full), and build green with no warnings.
No dashes or banned words in the round diff. Built output against main, with
the build ID and renamed chunks mapped: 356 of 417 files identical, including
About, official rules, and every winners page. The 61 that differ: home (5
files, the countdown and its wrapper gone), 2027 (4, the countdown gone), and
the 13 past editions (4 files each). Past-edition rendered markup is
identical; their only change is in the embedded React payload, where the
details wrapper had two children (the panel and the null left by the
countdown condition) and now has one. The home CSS chunk is back to the exact
file it was before the round-6 zoom rule.

Left: on home, the CTAs keep their 48px bottom margin, so on mobile there is
96px between the buttons and the terminal; raised in the handoff. EventDetails
keeps its outer div, now a plain wrapper, so past-edition markup stays
identical. Not pushed.
