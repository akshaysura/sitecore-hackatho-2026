Time: 2026-12-12 15:56:07 -0800
Round: 8
Branch: feature/remove-countdown
Commit: ada52d0

# Handoff, round 8: kickoff countdown removed

## Goal

Remove the live kickoff countdown from the home hero and the year page, and
the dead code it leaves. The kickoff date stays as text in the year page's
event-details panel. Branch feature/remove-countdown, cut from main at
d6675cd (the round-7 go-live; main equals origin/main and contains 83a22cb).
App-layer removal on existing components, not a CHOA fix and not new
component work.

## Commits (on top of d6675cd, not pushed)

- b61bb05 home: remove the kickoff countdown from the hero. Files:
  components/home/HomeHero.tsx, app/page.tsx, app/home.css.
- 289dbf1 year: remove the kickoff countdown from the event details. Files:
  components/year/EventDetails.tsx, components/year/YearPage.tsx,
  app/year-page.css; components/home/HeroCountdown.tsx deleted.
- 763a65e docs: drop the countdown from the new-edition runbook. File:
  docs/STARTING-A-NEW-EDITION.md.
- ada52d0 docs: PROGRESS.md and LEARNINGS.md entries.

.ai/handoff.md, .ai/log.md, and .ai/next.md are uncommitted, as before.

## What went, in full

- HomeHero: the `.home-hero-countdown` block, the HeroCountdown import, and
  the `startsAt` prop, which nothing else used. The pre branch had a fragment
  around the CTAs and the countdown; with one child left, the fragment went
  too, so the pre branch is now the same single `.home-hero-ctas` div as the
  post branch.
- app/page.tsx: the `startsAt` lookup and the `readYear` import, which only
  fed that prop.
- app/home.css: the 440px zoom rule and its comment.
- EventDetails: the countdown block, the HeroCountdown import, and the
  `showCountdown` prop. YearPage no longer passes it; `showRegistration` stays
  and still gates the registration form.
- app/year-page.css: `.year-countdown` (its margin) and the 440px zoom rule.
- HeroCountdown.tsx deleted. Before deleting, grep showed its only importers
  were HomeHero and EventDetails.
- The runbook said the year page shows "the JotForm and a countdown" and
  listed the countdown under the home pre branch and the registration bullet.
  Updated all three. Two 81-character lines in that file predate this round.
- Left in place, as next.md says: the design-system Countdown
  (components/design-system/brand/Countdown.js), now unused by the app.

## Decisions

1. EventDetails keeps its outer `<div>`. With the countdown gone, it wraps
   only `.year-details` and serves no purpose. The front-end standard would
   remove it. But every past edition renders it, and removing it would change
   their markup, against this round's gate. I kept the markup identical and
   flag it here. If you want it gone, it is a one-line change affecting all 14
   year pages' markup and no visible layout that I know of (not measured).
2. Home spacing. `.home-hero-ctas` has `margin-bottom: var(--space-7)` (48px).
   It used to separate the CTAs from the countdown. Now the CTAs end the hero
   copy, so the margin stays as trailing space. At desktop the copy column is
   centered against the terminal and the hero looks balanced (screenshot). At
   320px, where the hero stacks, there is 96px between the buttons and the
   terminal (48 margin plus the 48 grid gap). The post-phase hero already ends
   the same way, so I did not change it: trimming the margin would also change
   the post layout. Your call whether that reads as a leftover gap.

## Verification

Same method as rounds 6 and 7: the browser window would not resize, so 320px
is a same-origin iframe of that width. Not checked on a real phone.

- Home, desktop: no countdown, no "Kickoff in" anywhere on the page; badge,
  heading, sub, CTAs, terminal, stats as before. Screenshot taken.
- 2027 page, desktop: no countdown; the details panel reads "Sign-ups close
  Fri, Feb 19, 2027, 6:00 PM EST | Kickoff Fri, Mar 5, 2027, 8:00 PM EST |
  Build window 24 hours | Theme drops Fri, Mar 5, 2027, 7:00 PM EST, about an
  hour before kickoff". 64px from the panel to the registration section,
  which is the page's flex gap. Screenshot taken.
- 320px: both pages render cleanly with no horizontal overflow. Screenshot
  taken.

## No-regression gate

Built output vs main (d6675cd), mapping the build ID and the renamed chunks
(paired by content; the HeroCountdown chunk has no counterpart, it is gone):
- 356 of 417 files identical, including About, official rules, every
  winners page, the sitemap, and 404.
- 61 differ: home (5 files: the countdown, its wrapper, its props, and its
  chunk reference gone), 2027 (4 files: the countdown gone), and the 13 past
  editions (4 files each, 52).
- Past editions are not byte-identical, so the gate as written fails. I
  measured what changed: in each of the 52 files, exactly two hunks, one
  removed `[` and one removed `,null]`, and nothing else. That is the null
  child the `showCountdown ? ... : null` condition left in the serialized
  React payload on every year page, even with the flag false. Their rendered
  markup (HTML with scripts and chunk links removed) is identical for all 13
  past editions. I see no way to keep the payload byte-identical without
  keeping the dead condition. Recorded in LEARNINGS; your call on the gate.
- Rendered markup for home and 2027 differs only by the now-missing empty
  `.home-hero-countdown` and `.year-countdown` containers.
- The home CSS chunk came back to exactly the file it was before round 6
  (same content hash, 0h_bq6296z0jl.css). The year-page CSS lost only the two
  countdown rules. No countdown selector remains in any built stylesheet.

## Gates

ESLint 0, typecheck 0, Prettier full 0, build 0 with zero warnings. No em or
en dashes and no banned words in the round's added lines. The commit hook ran
clean on each commit.

## Unsure or unverified

- The no-JS and pre-hydration view now matches the hydrated view (no empty
  countdown container either way); not separately checked.
- Real devices not checked.
- Still carried and out of scope: days countdown (shelved), pluralization,
  EventScheduled, no-JS form, rotation input loss.

## Deploy

Not deployed. Nothing pushed. feature/remove-countdown is at ada52d0, local
only. The live site still shows the countdown until the human merges this
branch.
