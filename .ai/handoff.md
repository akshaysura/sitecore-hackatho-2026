Time: 2026-12-12 15:30:36 -0800
Round: 7
Branch: feature/mobile-polish-2027
Commit: 83a22cb

# Handoff, round 7: visible year-page countdown, sturdier home selector

## Goal

Make the 2027 page countdown legible (it was white on white, live in
production) and replace the fragile home countdown selector, on the same
branch as round 6 so one merge takes all of it live. A fix round on existing
components, not a CHOA fix and not new component work.

## Commits (on top of b629f25, not pushed)

- f698d35 countdown: white digits only on the dark home hero. Files:
  components/home/HeroCountdown.tsx, components/home/HomeHero.tsx.
- bff9ead home: give the hero countdown a classed wrapper for its
  narrow-screen rule. Files: components/home/HomeHero.tsx, app/home.css.
- 83a22cb docs: PROGRESS.md and LEARNINGS.md entries.

.ai/handoff.md, .ai/log.md, and .ai/next.md are uncommitted, as before.

## Decisions

1. Of the two options in next.md, I gave HeroCountdown an optional `dark`
   prop, default false. HomeHero passes `dark` and EventDetails omits it. I
   kept HeroCountdown for both because it also owns the "only while kickoff is
   ahead" check; using Countdown directly in EventDetails would have meant
   copying that logic. `dark` is a declared Countdown prop (read from
   components/design-system/brand/Countdown.js; the .d.ts types Countdown as
   AnyComponent, so TypeScript would not have caught a wrong one). Without
   `dark`, Countdown uses var(--text-strong) digits and var(--text-muted)
   unit labels.
2. The wrapper is a plain `<div className="home-hero-countdown">` around
   HeroCountdown in HomeHero, and the rule is `.home-hero-countdown > div`, so
   the zoom still lands on the same element (the Countdown root) as before. It
   also renders, empty, when HeroCountdown returns null: in the server HTML
   before hydration, and after kickoff. An empty block div has no height in
   the hero copy, which is not a flex or grid container, so it takes no space.
   I measured that it changes nothing with the countdown present; I did not
   measure the after-kickoff case.

## Verification

Same method as round 6: the browser window will not resize below 2560px, so
narrow widths load the page in a same-origin iframe of that width (a real
viewport for media queries). Not checked on a real phone.

Red, on the round-6 build: 2027 page digits rgb(255,255,255), no background
color on any ancestor, at 1280, 440, and 320px. Desktop screenshot: only
"KICKOFF IN", the two red colons, and the unit labels visible.

Green:
- 2027 page: digits rgb(26,26,26), units rgb(102,102,102). Screenshot at
  desktop reads "1993 : 34 : 15". At 440 and 320px zoom is 0.65, the box is
  205x62 at the same spot as before, no horizontal overflow, legible in the
  320px screenshot.
- Home: digits rgb(255,255,255) on the hero's rgb(75,12,10). Countdown box,
  hero height, and terminal top identical between the step-1 and step-2
  builds at 1280 (315x96, hero 716), 441 (315x96, hero 1265), 440 (205x62,
  zoom 0.65, hero 1236), and 320 (205x62, zoom 0.65, hero 1470). Desktop
  screenshot looks as before.

## No-regression gate

Built output of the final code vs the round-6 build (b629f25), mapping the
build ID and four renamed chunks (the year-page JS chunk, the HeroCountdown JS
chunk, the home CSS chunk; I paired them by content):
- 413 of 417 files identical. That includes every past-edition page, About,
  official rules, and the 2027 page HTML and payloads (the year page omits the
  prop, so its payload did not change; the colour change lives in the JS
  chunk).
- The other 4 are home: index.html, index.txt, __next.__PAGE__.txt,
  __next._full.txt. Each is identical to before once the
  `<div class="home-hero-countdown">` wrapper and the `"dark":true` prop are
  stripped. Nothing else on home changed.
- The home CSS chunk differs only in the selector:
  `.home-hero-copy>div:not([class])` became `.home-hero-countdown>div`, with
  the same zoom 0.65 at max-width 440px.

## Gates

ESLint 0, typecheck 0, Prettier full 0, build 0 with zero warnings (both
builds). No em or en dashes, no banned words in the round's added lines. The
commit hook ran clean on each commit.

## Unsure or unverified

- The wrapper's effect after kickoff (HeroCountdown returns null, an empty
  div stays) was reasoned, not seen, since kickoff is months away.
- Real devices not checked, as in round 6.
- Still carried and out of scope: rotation rebuild clears typed form input;
  "1 teams from 1 countries"; EventScheduled through the window; no-JS inline
  form.

## Deploy

Not deployed. Nothing pushed. feature/mobile-polish-2027 is at 83a22cb, local
only. The white-on-white countdown stays live in production until the human
merges this branch.
