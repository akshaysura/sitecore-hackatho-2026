Time: 2026-12-12 08:32:31 -0800
Round: 3
Reviews handoff time: 2026-12-12 08:20:04 -0800
Branch: feature/start-2027
Commit: 4689ffa

# next.md

Round 3 reviewed and accepted. This file scopes the next build: the phase flip
that takes 2027 live.

## Round shape

The round shape wins over anything later in this file.

Human before the round:

- H1. Commit the CLAUDE.md edition-count edit (H2, already made and verified) on
  feature/start-2027, then merge feature/start-2027 into main and push. The site
  auto-deploys from main, so this makes 2027 live as an upcoming edition: it
  appears in the dropdown and at /sitecore-hackathon-2027/, while the home page
  and About stay on 2026 until the flip lands. The edition-count bump rides along
  in the same merge. Confirm the deploy is green before the builder starts. If
  you would rather the builder run the commit and merge, tell it so; it has a
  real terminal and your approval to push is on record here. Note:
  .claude/commands/review.md also shows as modified in the tree; decide whether
  it belongs in this merge before you run it.
- H2. Done. CLAUDE.md's "facts that must not drift" now records 2027 as the
  fourteenth edition, upcoming until it runs, with About reading thirteen until
  2027 wraps. The reviewer verified it against the proposed text, dash-clean, and
  accurate in both the pre and post states. It only needs committing, folded into
  H1.

Builder, in order, on a new branch cut from the updated main:

1. Cut branch feature/flip-2027 from main after H1 merged. Confirm a clean tree.
2. data/site.json: currentYear 2026 to 2027, phase post to pre. Own commit.
   This is the pivot. After it, the 2027 page shows registration and a countdown
   and the home page switches to its pre branch. No other file in this step.
3. Keep the current edition reading as upcoming even as its roster fills. Today
   the upcoming treatment is gated on teamCount === 0, which breaks the moment a
   team registers in pre: editionScaleSentence would say "N teams built" (past
   tense) for an event still in the future. Move editionScaleSentence and
   eventSchema onto the same "has run" flag About uses. Add one shared helper in
   lib/content.ts, editionHasRun(year): year < currentYear, or (year ===
   currentYear and phase === "post"). Use it in editionScaleSentence (the
   upcoming line when not run), in eventSchema (eventStatus EventScheduled when
   not run), and refactor About's inline filter to call it too, so there is one
   definition. Own commit, red first: add a throwaway 2027 team locally, show the
   sentence and schema say "built" with no eventStatus while 2027 is the pre
   current edition, then fix and drop the throwaway team.
4. Gate the meta description's trailing clause. app/[slug]/page.tsx composes
   "The {year} Sitecore Hackathon: {editionScaleSentence} Meet the teams and the
   judges." Drop "Meet the teams and the judges." when editionScale(year)
   .teamCount === 0, so an empty edition does not promise people who are not
   there yet. Own commit, red first. When teamCount > 0 the clause stays, so no
   populated edition changes.
5. Registration form. With 2027 current and pre, YearPage renders
   RegistrationForm from registrationFormUrl (already in 2027.json) with the
   signup deadline. Verify it renders, is visible, and has a sensible height. The
   component sizes the iframe with the year-register-frame CSS class and does not
   load JotForm's resize script, so a wrong height is the likely problem. Fix
   height with the existing CSS if needed. Adding JotForm's resize script is a
   new external dependency: raise it before adding, do not add it quietly. No
   commit if nothing needs changing; say so in the handoff.
6. Verify, do not assume, the live surfaces render correctly together:
   - The 2027 page in pre: registration form, a countdown to the Friday, March
     5th, 2027, 8 PM EST start, the empty-roster stats (24 Hours, 3 Per team),
     and the "No teams yet" roster line, all coherent on one page.
   - The home pre branch: hero badge "Registration open" for March 2027, the
     countdown, the register call to action, and the pre terminal lines.
     statsYear in pre resolves to 2026, so the home stats read 2026; confirm that
     is what shows.
7. Optional cleanup: add .ai/ to .prettierignore so npm run format:check is green
   instead of flagging the untracked workflow files. Convenience, not required;
   own commit if done.
8. Create docs/STARTING-A-NEW-EDITION.md from the reviewer draft at
   .ai/draft-starting-a-new-edition.md (a runbook so a future edition does not
   repeat this work). It describes the end state, including the editionHasRun
   helper from step 3, so first confirm every file, function, and fact it cites
   matches the tree after steps 2 to 6, and fix any drift. Run the dash and voice
   checks on it. Own commit.
9. Run every gate below and produce the no-regression evidence.
10. /handoff.

/handoff at: end of step 10, or mid-round if a gate fails or a decision not
covered here comes up.

Human approval required mid-round: before adding any JotForm resize script
(step 5), and before any change to an existing URL (there should be none).

Not in this round:

- Populating teams and judges. Ongoing JSON appends during the live window, no
  page edit, outside this round.
- Any change to past-edition pages or data. 2014 to 2026 are frozen.

## Review of the previous round (Round 3)

Accepted. Seven commits on feature/start-2027 at 4689ffa, reviewed against the
diff, not the handoff.

Verified:

- do-next.md step 1 commit matches the reviewer's first-round fix exactly.
- 2027.json: the planned shape and order, four EST dates (days and the DST
  boundary checked), edition 14, empty teams and judges, no submissionCount,
  links null, JotForm URL set.
- Year2027.tsx: dates match the data, future tense, second person, "an hour
  before the Hackathon starts" not "at kickoff", 24 hours, no edition count in
  prose, sentence-case headings, external link with rel="noopener noreferrer",
  no build or results or faqs. Deliverables and prizes are the 2026 copy.
- YearStats, TeamRoster, editionScaleSentence, eventSchema: every empty-state
  branch gated strictly at teamCount === 0; TeamRoster keeps id="teams".
- About filter is exactly year < currentYear or (year === currentYear and phase
  === "post"); editions, count, and total derive from the one filtered list.
- Mechanical, re-run by the reviewer on the diff: zero em, en, or minus dashes
  and no dash entities in any added line; no raw hex, px, or font-family; no
  design-system brand, core, or forms imports; no banned vocabulary.
- No-regression holds by construction: no populated edition (2014 to 2026) has a
  zero roster, so no teamCount === 0 branch touches it, and the About filter in
  post with currentYear 2026 resolves to exactly 2014 to 2026. The builder's
  cheerio evidence (52 extracts identical step 3 vs step 6, About main byte
  identical to a pre-2027 build) corroborates; those artifacts are in the
  builder's scratchpad, so the invariant was confirmed from source.

Builder decisions, all accepted: the "No teams yet" roster copy (correctly
avoids "Sign-ups are open" since no form shows in post), the empty-roster
sentence, early-return branches over class toggles, eventStatus after endDate
with no key on populated years, and docs in a seventh commit.

Carried into this round, not a fault of the build: the empty-state gate must
move from teamCount to the flag before the roster fills in pre (step 3), and the
meta trailing clause gets gated (step 4).

## Decisions in force

- The flip is real this round: currentYear 2027, phase pre. Phase lives only in
  data/site.json. Never read it from an env var or compute it from dates.
- "Has run" is the single predicate for whether an edition counts as history and
  whether it is described in the past tense: year < currentYear, or (year ===
  currentYear and phase === "post"). One helper, editionHasRun, used by About,
  editionScaleSentence, and eventSchema.
- Empty-roster page state (YearStats, TeamRoster) stays gated on teamCount ===
  0, not the flag: a live edition shows its teams as they register, and the
  empty state is only for a truly empty roster.
- Meta trailing clause "Meet the teams and the judges." is gated on teamCount
  greater than 0.
- Registration and countdown show only when the edition is current and pre
  (YearPage showRegistration). After the flip that is 2027.
- Prize, dates, edition 14: unchanged from Round 3, already in the data and the
  2027 page.

## CLAUDE.md promotion (H2, done)

Done by the human. CLAUDE.md's "facts that must not drift" now reads:

"2014 to 2027 spans fourteen editions. 2014 to 2026 are the thirteen completed
editions; 2027 is the fourteenth, upcoming until it runs. The About page counts
only editions that have run, so it reads thirteen until 2027 wraps."

Verified against the proposed text, dash-clean, and accurate in both pre and
post. It is an uncommitted edit on feature/start-2027; commit it with the H1
merge. A LEARNINGS entry already records the all-years-reader leak; this is the
rule-file half.

## Open findings (non-blocking)

- During pre the Event schema is EventScheduled, with no mechanism to move to
  in-progress or completed when the window opens and closes. Acceptable for now;
  revisit if it matters after the event.
- The "built" past-tense wording only becomes visible once a team registers in
  pre; step 3 fixes it before that can happen.

## Rules

- Branch feature/flip-2027, cut from main after H1.
- Red first, one commit per fix. Steps 2, 3, 4, and 8 are separate commits; steps 5
  and 7 commit only if they change a file.
- Do not push without saying so. The H1 merge is the only sanctioned push, and
  the flip branch waits for a fresh review before it lands.
- Do not edit CLAUDE.md, CONSTITUTION.md, or CODING-STANDARDS-FRONTEND.md. The
  edition-count change is H2.
- Do not edit styles/design-system/**. Import components only from the design
  system index.
- Never commit .claude/settings.local.json or the ai-history/ directories.
- PROGRESS.md entry at the end (Rule 5). LEARNINGS.md if a real learning
  surfaces (the registration iframe height behavior is a likely one).

## No-regression gate

The flip changes home and the 2027 page on purpose; past editions must not move.

- Past editions (2014 to 2026): build before step 2 and after the last code
  step, and show the year page stats, roster, Event JSON-LD, and meta
  description for each are identical. These do not depend on phase. 2014 is stats
  and roster only (null Event, own URL, no editionScaleSentence).
- About: after the flip currentYear is 2027, so the filter keeps 2014 to 2026 and
  still excludes 2027 (current and pre). About must stay at 13 editions, with
  main identical to before the flip.
- Home: expected to change (post branch to pre branch). Not a regression; verify
  by eye against the pre design, not by diff.
- The step 3 helper change must leave every populated year's sentence and Event
  JSON byte-identical (they have run, so the "built" sentence and no eventStatus
  are unchanged). Prove it in the per-year extract above.

## Files changed by reviewer build (safe to restore)

None. The reviewer did not build or deploy anything.
