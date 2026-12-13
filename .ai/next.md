Time: 2026-12-12 15:59:51 -0800
Round: 8
Reviews handoff time: 2026-12-12 15:56:07 -0800
Branch: feature/remove-countdown
Commit: ada52d0

# next.md

Round 8 reviewed and accepted. One human step left: merge to take the countdown
removal live. No builder round is queued after that; the remaining items are
optional cleanups you can ask for anytime.

## Round shape

The round shape wins over anything later in this file.

Human:
- H1. Merge feature/remove-countdown into main and push. Takes the removal live.
  After the deploy, eyeball home and the 2027 page: no countdown, and no leftover
  gap where it was.

No builder round queued.

## Review of the previous round (Round 8)

Accepted. Four commits on feature/remove-countdown at ada52d0, reviewed
tree-to-tree against main at d6675cd.

Verified:
- The kickoff countdown is gone from both places. HomeHero dropped the countdown
  block, its import, and the startsAt prop; the pre branch collapsed to the same
  single .home-hero-ctas div as the post branch. app/page.tsx dropped the now-dead
  startsAt lookup and readYear import. EventDetails dropped the countdown block,
  the import, and the showCountdown prop; YearPage no longer passes it and keeps
  showRegistration for the form.
- Dead code cleaned: the .home-hero-countdown wrapper and both 440px zoom rules
  are gone (grep confirms no leftover), HeroCountdown.tsx is deleted (grep
  confirms no importer remains), and the runbook was updated to drop its
  countdown references. The design-system Countdown is left in place, as library
  code.
- Dash clean. ESLint, typecheck, Prettier, and build all green per the handoff.

No-regression, restated and accepted: past-edition pages are not byte-identical,
but their rendered markup is. The only change is that the removed
"showCountdown ? ... : null" conditional dropped a null child from each year
page's serialized payload (one "[" and one ",null]" per file, confirmed in the
EventDetails diff). A null renders nothing, so every past edition's output is
unchanged. Home and the 2027 page change only by the removed countdown. 356 of
417 built files identical; the 61 that differ are home, 2027, and the 13 past
editions by exactly that null placeholder. The gate's "byte-identical" was too
strict for a payload null; "rendered markup identical" is the right bar and it
holds.

Builder flags accepted, both left as is to protect the no-regression:
- EventDetails keeps an outer div that now wraps only .year-details. Removing it
  would change all 14 year pages' markup. See optional cleanups.
- HomeHero's .home-hero-ctas keeps margin-bottom var(--space-7), which used to
  separate the CTAs from the countdown and is now trailing space, matching the
  post-phase hero. See optional cleanups.

## Optional cleanups (not scheduled, ask if you want them)

- Remove the now-redundant EventDetails outer div. One-line change, touches all
  14 year pages' markup, no visible layout change that the builder saw.
- Trim the home hero trailing margin. At 320px there is about 96px below the
  buttons. Tightening it would also change the post-phase hero, so it needs a
  deliberate call.
- Carried, none urgent: a days countdown (shelved; the design-system route if you
  want it back), the "1 teams from 1 countries" pluralization, EventScheduled
  through the window, the no-JS inline form, and the rotation rebuild clearing
  typed form input.

## Decisions in force

- 2027 is the live edition: currentYear 2027, phase pre.
- editionHasRun is the single "has run" predicate.
- No kickoff countdown on home or the year page; the kickoff date stays in the
  2027 event-details panel.

## Files changed by reviewer build (safe to restore)

None.
