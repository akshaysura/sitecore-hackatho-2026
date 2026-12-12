Time: 2026-12-12 14:56:09 -0800
Round: 5
Reviews handoff time: 2026-12-12 14:50:32 -0800
Branch: feature/flip-2027
Commit: ced80af

# next.md

Round 5 reviewed and accepted. Go live first (H1), then one fast-follow round
for the mobile polish you chose to defer.

## Round shape

The round shape wins over anything later in this file.

Human, go-live, first:
- H1. Merge feature/flip-2027 into main and push. This is go-live: the edition
  menu marks 2027 current, the registration form shows on the 2027 page, and the
  home page switches to its pre branch. Confirm the deploy is green and eyeball
  the live 2027 page and home. feature/flip-2027 at ced80af was reviewed and
  accepted; nothing else is pending on it.

Builder, the fast-follow round, on a new branch cut from main after H1:
1. Cut feature/mobile-polish-2027 from main (the post-go-live main). Clean tree.
2. Registration embed on a viewport width change. On a fresh load the JotForm
   frame sizes correctly at every width tested, but a width change after load (a
   phone rotation) leaves the old height and can clip the form, which now has no
   inner scroll. Re-measure on a width breakpoint: re-mount or reload the JotForm
   embed when the viewport crosses an orientation or width breakpoint so it
   re-sends its height. Keep the new-tab link as the fallback. Red first: show
   the post-rotation clip at 320px, then the fix. Own commit.
3. Countdown overflow at 320px (pre-existing, not from round 5). The countdown
   overflows a 320px viewport by about 43px on the 2027 page and the home hero.
   Fix it in app-layer CSS (under app/), never by editing styles/design-system/**
   and never by passing the Countdown an undeclared prop. It is a shared
   component rendered on home and the current pre edition, so the fix must fit
   320px without changing the desktop layout. Red first: show the 320px overflow,
   then the fix. Own commit.
4. Verify at desktop and mobile, both a fresh load and a width change after load:
   the form fills the frame with no clip after rotation, and the countdown fits
   320px. Use a real narrow viewport; the page's media queries need the real
   width, not a scaled screenshot.
5. Gates below, plus the no-regression evidence.
6. PROGRESS.md entry. LEARNINGS.md if the rotation handling had a sharp edge.
7. /handoff.

/handoff at: end of step 7, or mid-round if a gate fails or a decision not
covered here comes up.

Human approval required mid-round: none. The JotForm embed is already approved;
re-mounting it adds no new dependency.

Not in this round:
- Populating teams and judges.
- The "1 teams from 1 countries" pluralization and EventScheduled through the
  window. Both logged, neither urgent.
- No-JS inline form. The new-tab link is the accepted fallback.

## Review of the previous round (Round 5)

Accepted. Four commits on feature/flip-2027 at ced80af, reviewed tree-to-tree
against 4f1594a.

Verified:
- RegistrationForm uses JotForm's jsform script to self-size the iframe.
  jotformScriptUrl validates the host is form.jotform.com and the path is digits
  only before building the script URL, so a malformed URL cannot point the script
  elsewhere; a non-JotForm URL keeps the plain iframe. The script mounts inside
  the component (loads only on the current pre edition page, not site-wide) and is
  cleaned up on unmount. The departure from the planned next/script is sound
  (next/script appends to the body, which would misplace the form) and you
  supplied the exact embed; accepted.
- No raw px, hex, or font-family in the change; dash check clean across the
  range; the new-tab fallback link kept with rel="noopener noreferrer".
- .gitattributes is the single line "* text=auto eol=lf"; the renormalize staged
  no content change (the index was already LF), and the phantom modified entries
  are gone. ai-history/ is untracked (git rm --cached) and gitignored, files
  still on disk.
- No-regression: 416 of 417 built files identical to the pre-round build; the
  only change is the 2027 page's form markup (an iframe became an empty mount
  div). The hygiene commits changed zero built output. Past editions, home, and
  About unchanged.

Caveats accepted and deferred to the fast-follow (steps 2 and 3): the mobile
rotation clip, recoverable by reload or the new-tab link, and the pre-existing
320px countdown overflow. Noted and not blocking: no-JS visitors get the new-tab
link rather than an inline form, a return client-side visit adds a harmless
duplicate JotForm message listener, and pulling the ai-history removal on other
clones deletes those files there.

## Decisions in force

- 2027 is the live edition: currentYear 2027, phase pre.
- editionHasRun is the single "has run" predicate.
- The registration iframe uses JotForm's jsform script, loaded only on the
  registration page.
- The About aggregate (13 editions and the table) is the no-regression target;
  the pre CTA switch to "Register your team" is expected.

## Rules

- Fast-follow on feature/mobile-polish-2027, cut from main after H1.
- Red first, one commit per fix.
- No push without saying so.
- Do not edit CLAUDE.md, CONSTITUTION.md, or CODING-STANDARDS-FRONTEND.md.
- Do not edit styles/design-system/**. Import components only from the index.
- No new third-party script beyond the approved JotForm embed.
- PROGRESS.md at the end (Rule 5).

## No-regression gate

- The countdown fix touches a shared component rendered on home and the current
  pre edition. Past-edition pages show no countdown, so they must be byte
  identical. Home and the 2027 page must be unchanged at desktop width; only the
  320px layout changes.
- The embed re-mount changes only RegistrationForm, so only the 2027 page
  changes. Confirm no other page or route differs.
- Build before and after; diff the extracted blocks.

## Files changed by reviewer build (safe to restore)

None.
