Time: 2026-12-12 15:39:57 -0800
Round: 7
Reviews handoff time: 2026-12-12 15:30:36 -0800
Branch: feature/mobile-polish-2027
Commit: 83a22cb

# next.md

Round 7 reviewed and accepted. Go live now (H1). Days on the counter is a
design-system update you own (H2), then a builder round to vendor and wire it.

## Round shape

The round shape wins over anything later in this file.

Human:
- H1. Merge feature/mobile-polish-2027 into main and push. Go-live for the whole
  mobile-polish branch: the visible year-page countdown, the registration
  rotation rebuild, and the narrow-screen scaling. Confirm the deploy is green
  and that the 2027 countdown digits now show.
- H2. Add days to the Countdown in the design system (Claude Design), since it is
  a vendored, generated component and the rules keep in-repo edits out of it.
  Guidance so the integration is clean:
  - The pre-event "kickoff in" countdown spans months; it should lead with days,
    for example DAYS : HRS : MIN : SEC.
  - The in-event countdown is the signature 24-hour one and should stay
    HRS : MIN : SEC. So make days opt-in (a prop such as showDays) or automatic
    only when days are greater than zero. Your design call; the builder uses
    whatever the export exposes.
  - Keep the existing behavior: the dark prop, the compact prop, the tokens, and
    the label. Produce the regenerated export: the Countdown component file and
    any changed tokens or manifest.

Builder, the integration round, blocked on H2 (do not run /do-next until the new
Countdown export exists), on a new branch cut from main after H1:
1. Vendor the regenerated export verbatim: copy the new Countdown component into
   components/design-system/** and any changed tokens into styles/design-system/**,
   exactly as exported, no hand edits. Note what changed.
2. Wire the kickoff countdown to show days. HeroCountdown (used by the home hero
   and, through EventDetails, the year page) passes whatever the new Countdown
   needs to show days for the pre-event countdown. Do not change the in-event
   24-hour countdown's units.
3. Verify in a browser at desktop and mobile: the 2027 kickoff countdown reads
   days plus hours (not 1993 hours), still legible on the light page, still
   scaled below 440px; the home hero countdown shows days and stays dark; the
   digits fit the narrow widths.
4. Gates below, plus no-regression on every page that is not a countdown.
5. PROGRESS.md entry. LEARNINGS.md if vendoring or the days API had a sharp edge.
6. /handoff.

/handoff at: end of step 6, or mid-round if a gate fails or a decision not
covered here comes up.

Human approval required mid-round: none beyond H2 delivering the export.

Not in this round:
- Populating teams and judges.
- "1 teams from 1 countries", EventScheduled through the window, the no-JS inline
  form, and the rotation rebuild clearing typed input. All logged, none urgent.

## Review of the previous round (Round 7)

Accepted. Three commits on feature/mobile-polish-2027 at 83a22cb, reviewed
tree-to-tree against b629f25.

Verified:
- HeroCountdown gained an optional dark prop (default false). Home passes dark,
  EventDetails omits it, so the year-page countdown uses var(--text-strong)
  digits and var(--text-muted) units. Confirmed: the year-page digits compute to
  rgb(26,26,26) on white, legible; the home hero stays white on the oxblood hero.
  dark is a declared Countdown prop.
- The home scaling selector is now .home-hero-countdown > div via a classed
  wrapper, replacing the fragile :not([class]) selector, same zoom behavior.
- No-regression: 413 of 417 built files identical; the 4 that differ are home,
  identical once the wrapper div and dark:true are stripped; the home CSS chunk
  differs only in the selector. Past editions, About, and the 2027 page HTML and
  payloads are unchanged.
- Dash clean.

Accepted with the builder's note: the wrapper div renders empty after kickoff
(HeroCountdown returns null); in the non-flex hero copy an empty block takes no
space, reasoned not measured. Low risk.

## Decisions in force

- 2027 is the live edition: currentYear 2027, phase pre.
- editionHasRun is the single "has run" predicate.
- The year-page countdown is legible (no dark prop); the home hero countdown is
  dark.
- Days on the countdown is a design-system change, made upstream in Claude Design
  and vendored in, never edited in-repo. The in-event 24-hour countdown keeps
  hrs, min, sec.

## Rules

- The integration round is a new branch cut from main after H1.
- styles/design-system/** and components/design-system/** are vendored. Copy the
  regenerated export verbatim; no hand edits. App changes live in app/ and the
  non-design-system components.
- Import components only from the design system index; pass only declared props.
- Red first where it applies; one commit per logical change (vendor, then wire).
- No push without saying so.
- Do not edit CLAUDE.md, CONSTITUTION.md, or CODING-STANDARDS-FRONTEND.md.
- PROGRESS.md at the end (Rule 5).

## No-regression gate

- Vendoring the new Countdown changes the component everywhere it renders. The
  intended changes are the kickoff countdowns on home and the 2027 page. Every
  other page must be unchanged: past editions show no countdown and must be
  byte-identical; About and official rules unchanged.
- The in-event 24-hour countdown's units must not change.
- Build before and after; diff the extracted blocks.

## Files changed by reviewer build (safe to restore)

None.
