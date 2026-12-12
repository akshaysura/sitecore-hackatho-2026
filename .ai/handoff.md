Time: 2026-12-12 08:20:04 -0800
Round: 3
Branch: feature/start-2027
Commit: 4689ffa

# handoff.md

## Goal

Start the 2027 Sitecore Hackathon as set in .ai/next.md (Round: 2, reviewing
handoff 2026-12-12 08:10:20 -0800): add 2027 as a valid upcoming edition
without flipping the phase. This is the first build pass; the Round counter is
the handoff sync token.

## Status: all eight steps done. All gates green. Not pushed.

## Branch and kind of work

- Branch feature/start-2027, cut from main at 4ee6d46. Seven commits, local only.
- Kind: new edition work on the static Next.js site. "CHOA fix or new component
  work" does not apply here; no design-system component was added.

## Commits

1. 506b46a do-next: treat a missing handoff as the first round
2. 13c4e68 data: add the 2027 edition with an empty roster (build red, by design)
3. 56f81d5 content: add the 2027 year page prose (build green)
4. 22ae8a3 year: handle an empty roster in the stats and team sections
5. c1adc20 seo: describe an empty-roster edition as upcoming
6. e847514 about: count only editions that have run
7. 4689ffa docs: log the 2027 edition round and two learnings

## Files changed

- .claude/commands/do-next.md (reviewer's fix, committed as step 1)
- data/years/2027.json (new)
- components/year/content/Year2027.tsx (new)
- components/year/content/index.ts
- components/year/YearStats.tsx
- components/year/TeamRoster.tsx
- lib/content.ts
- lib/jsonld.ts
- app/about/page.tsx
- PROGRESS.md, LEARNINGS.md

Not touched: data/site.json (currentYear 2026, phase post), CLAUDE.md,
CONSTITUTION.md, CODING-STANDARDS-FRONTEND.md. Untracked and not committed:
.ai/ files, ai-history/.

## Red-first evidence

- Step 2: `npm run build` exit 1. "Error occurred prerendering page
  /sitecore-hackathon-2027 ... TypeError: Cannot read properties of undefined
  (reading 'faqs')". Greened by step 3.
- Steps 4, 5, and 6 reds, all from the step 3 build (out/ copied to scratch):
  - 2027 stats rendered "0 Teams" and "24 Hours"; #teams rendered an empty
    `<div class="year-roster-grid"></div>`.
  - 2027 Event description "0 teams built Sitecore modules in one 24-hour
    window." with no eventStatus; meta description "The 2027 Sitecore
    Hackathon: 0 teams built Sitecore modules in one 24-hour window. Meet the
    teams and the judges."
  - About read 14 Editions with a 2027 row in By the numbers.
- After step 6:
  - 2027 stats: 24 Hours, 3 Per team. #teams keeps heading and id, shows
    "No teams yet. Teams show up here as they sign up."
  - Event: eventStatus https://schema.org/EventScheduled, description "Teams of
    up to three developers will have one 24-hour window to build a Sitecore
    module."
  - Meta: "The 2027 Sitecore Hackathon: Teams of up to three developers will
    have one 24-hour window to build a Sitecore module. Meet the teams and the
    judges."
  - About: 13 Editions.

The reds were shown on the built output, not committed as separate red commits
for steps 4 to 6. Each fix commit is the step's only commit, as next.md asks.

## Gates

- ESLint (`npm run lint`): exit 0.
- TypeScript (`npm run typecheck`): exit 0.
- Prettier: `prettier --check data components lib app .claude` passes.
  `npm run format:check` exits 1, flagging only .ai/handoff.md and .ai/next.md,
  the untracked workflow files. Not formatted, since next.md is the
  reviewer's file. Worth adding .ai/ to .prettierignore, or formatting them, so
  the full check is green; not done because it is outside this task.
- Build: green, zero warning lines in the log. One run of the final build
  failed on "Can't resolve '@vercel/turbopack-next/internal/font/google/font'"
  (next/font Google, 18 errors, all font). The retry, with no code change,
  passed. Treated as a transient network fault; noted in PROGRESS.
- Dash check: no U+2013 or U+2014 in any added line on the branch. ESLint's
  dash selectors also pass for the TSX.
- Banned-phrase check: there is no tool for this in the repo. Manual grep of
  added lines for delve, leverage, seamless, robust, ecosystem, transformative,
  plus weekend, twelve years, at kickoff, and ranking words: none.
- Data audit, 2027.json: keys exactly match 2026's shape and order. Four dates
  ISO 8601 with -05:00, checked against America/New_York: Friday 6 PM, Friday
  8 PM, Saturday 8 PM, Friday 7 PM EST. 24-hour span, theme one hour ahead.
  teams and judges empty, no submissionCount, links both null, form URL set.
- Copy audit, Year2027 intro: dates match the data (6 pm EST Friday, February
  19, 2027; Friday, March 5th, 2027, 8 PM EST to Saturday, March 6th, 2027, 8 PM
  EST; ideas an hour before the Hackathon starts). Future tense, second person
  ("Sign up your team"), no edition count, no weekend, no at kickoff, headings
  sentence case (Deliverables, Prizes, The teams), no emoji. Deliverables and
  prizes are the 2026 copy unchanged, including "We will showcase your company
  logo or your team photo on this website."

## No-regression evidence

Scripts and outputs live in the session scratchpad (not the repo):
C:\Users\aksha\AppData\Local\Temp\claude\s\562322821468\scratchpad\extract.mjs
and dom-diff.mjs. Three builds were saved: out-base (main plus the do-next
commit, before 2027.json), out-step3, and out-step6.

- Per-year, step 3 vs step 6: for 2014 to 2026, the .year-stats block, the
  #teams section, the Event JSON-LD, and meta description were extracted with
  cheerio. 52 files, `diff -r` reports none differing. The extracts are not
  empty (2024 roster 61 KB, 2014 roster 15 KB, 2014 Event is [] as designed).
- About: main.about-page from out-base vs out-step6, `cmp` identical (8053
  bytes, 13 Editions).
- Optional whole-site check, base vs step 6: raw files all differ even with the
  build id normalized, because the RSC flight payload renumbers its
  references. So I compared the server-rendered DOM instead. With scripts
  removed and links to /sitecore-hackathon-2027/ removed, all 33 existing HTML
  pages are identical; the 2027 link appeared in server HTML only on the 404
  pages (3 links). sitemap.xml is identical apart from the added 2027 URL. New
  page: sitecore-hackathon-2027/index.html.
- Gap in the optional check: the header dropdown and "All editions" list are in
  the RSC payload, not server HTML, so the DOM comparison does not cover them.
  I inspected one page's payload by hand (official-rules): the differences are
  the 2027 edition entries plus reference renumbering. Not mechanically proven
  for every page. LEARNINGS entry added.

## Decisions I made, for audit

1. Roster empty-state copy is "No teams yet. Teams show up here as they sign
   up.", not the suggested "Sign-ups are open. Teams show up here as they
   register." In this build 2027 is not current, so its page has no
   registration form; "Sign-ups are open" would point at nothing on the page.
   The chosen line stays true before and after the flip. Reviewer to accept
   or replace.
2. Empty-roster edition sentence: "Teams of up to three developers will have
   one 24-hour window to build a Sitecore module." Works standalone. In the
   meta it follows a colon with a capital T, a full sentence after a colon.
   The team cap and 24 hours come from CLAUDE.md.
3. The YearStats and TeamRoster empty branches are early returns with different
   markup, not class toggles, because the content differs, not just the
   styling. The stats order is 24 Hours then 3 Per team, matching next.md.
4. eventSchema puts eventStatus after endDate. Populated years get no key at
   all, so their JSON is byte-identical (proved above).
5. PROGRESS and LEARNINGS went in a seventh commit, separate from the step
   commits.

## Raised, not changed

- The 2027 meta description still ends "Meet the teams and the judges." with
  no teams or judges yet. next.md said to raise rather than rewrite the
  template (app/[slug]/page.tsx line 71). It reads oddly until the roster
  fills. One option: gate that trailing clause on teamCount > 0.
- Prettier's full check is red only because of the untracked .ai/ files (see
  Gates).

## Assumptions not verified

- That nothing else consumes "0 teams" wording: I checked every caller of
  editionScale, editionScaleSentence, and listYearNumbers (about, home,
  first-ever, layout, not-found, sitemap, [slug], jsonld). Home uses statsYear,
  which is 2026 in post, so it is unaffected. Not verified for a pre-phase
  build, which is the flip task.
- That the transient font failure was network, not a Turbopack issue made
  worse by this change. The change touched no font or layout code, and the
  retry passed.

## Deployed

Not deployed. Nothing pushed.
