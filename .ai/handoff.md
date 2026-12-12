Time: 2026-12-12 14:50:32 -0800
Round: 5
Branch: feature/flip-2027
Commit: ced80af

# Handoff, round 5: registration auto-sizing and git hygiene

## Goal

Finish go-live on feature/flip-2027: make the 2027 registration form size
itself (no inner scrollbar), add .gitattributes, and untrack ai-history/. This
is go-live work on the existing branch, not a CHOA fix and not new component
work: one existing component (RegistrationForm) changed.

## Commits (on top of 4f1594a, not pushed)

- 6244c08 registration: embed the JotForm form with JotForm's script so it
  sizes itself. File: components/year/RegistrationForm.tsx.
- f53ac12 git: store text files with LF line endings. File: .gitattributes.
- e55feb4 git: stop tracking ai-history/ and ignore it. Files: .gitignore, and
  9 ai-history/ paths removed from the index (still on disk).
- ced80af docs: PROGRESS.md and LEARNINGS.md entries.

Uncommitted, left for the human as before: .ai/handoff.md, .ai/log.md,
.ai/next.md.

## Decisions, and where I departed from next.md

1. JotForm's JS embed instead of the iframe embed handler plus next/script.
   next.md asked for JotForm's iframe embed-handler snippet, taken from
   JotForm's own embed code, loaded preferably with next/script. JotForm's help
   pages do not publish that snippet (it sits behind the form builder login).
   I asked; the human pasted the standard embed instead:
   `<script type="text/javascript" src="https://form.jotform.com/jsform/263447089876172"></script>`.
   I fetched what that URL serves and read it before using it. It builds the
   iframe itself (id = form id, scrolling=no, initial height 539) and resizes
   it on the form's `setHeight:<px>:<formId>` postMessages, checking that the
   sender is a JotForm origin.
2. Not next/script. The jsform script inserts its iframe right after its own
   script tag. next/script appends scripts to document.body (confirmed in
   node_modules/next/dist/client/script.js line 131), which would put the form
   below the footer. So JotFormEmbed appends the script element to its own
   empty div in a useEffect and empties that div on unmount (replaceChildren).
   React renders no children into the div, so it leaves the injected nodes
   alone. Recorded in LEARNINGS.
3. Provider fallback kept. jotformScriptUrl() returns the jsform URL only for
   https://form.jotform.com/<digits>. Any other URL keeps the old plain
   iframe with the year-register-frame class. No edition reaches that path
   today; I kept it because the component's contract was provider-agnostic.
   If you want it JotForm-only, the fallback branch can go.
4. The jsform URL is derived from registrationFormUrl, so there is no data
   or model change. 2027.json is untouched.
5. year-page.css is untouched. The JotForm iframe sets its own inline styles
   (border none, width 100%), so the old hairline border and rounded frame no
   longer apply to it; the form shows on JotForm's own lavender backdrop.
   A visual change, judge it in a browser.

## Verification (local build served on 127.0.0.1:8765, Chrome; server stopped, tab closed)

- Desktop, 1200px frame: the iframe sized itself from 539 to 1642px. Whole
  form through Submit and the JotForm footer showed, with no inner scrollbar,
  followed by the "Open the registration form in a new tab" link.
- Grows and shrinks: I focused the empty required fields and tabbed away. The
  frame grew to 1670, then 1698px as validation messages appeared. After I
  filled in a placeholder email and team name, it shrank back to 1642. I did
  not press Submit; nothing was sent.
- Mobile: the browser window would not resize below its maximized width, so I
  loaded the page inside a same-origin iframe of fixed width (a real 390 and
  320px viewport for the page's media queries). Fresh loads: 390px sized to
  1583px, 320px sized to 1940px, whole form visible including Submit. Not
  checked on a real device or with touch.
- Loads only on the registration page: the JotForm script and iframe, and
  any jotform network resource, appear on /sitecore-hackathon-2027/ only.
  Home, /about/, /official-rules/, 2014 (first-ever), 2025, and 2026 load
  nothing from JotForm. The component's JS chunk is shared by the year pages
  as before (125 files referenced the old chunk and the new one alike); the
  JotForm URL is only requested when RegistrationForm renders with a URL.

## No-regression gate

- Built output vs the pre-round build (4f1594a), mapping the build ID and the
  one changed chunk filename: 416 of 417 files identical. The only differing
  file is sitecore-hackathon-2027/index.html, and the only change is in the
  form: `<iframe ... class="year-register-frame" loading="lazy">` became an
  empty `<div></div>` mount point.
- The build after the two hygiene commits is identical to the build after the
  form commit (0 of 417 differ, same chunk names).
- Past editions, home, and About are unchanged.

## Hygiene detail

- .gitattributes is the single line `* text=auto eol=lf`. Before adding it,
  `git ls-files --eol` showed every text blob already LF in the index (207 lf,
  157 binary, 7 empty). `git add --renormalize .` then staged no file content
  change. It did pick up the real uncommitted edits to .ai/* and the session
  log, which I unstaged before committing. The commit holds only
  .gitattributes. The phantom "M" entries on TeamRoster, YearStats,
  Year2027, index.ts, and 2027.json are gone from git status.
- ai-history/: `git rm -r --cached` on 9 paths, including
  ai-history/README.md (the whole directory is ignored now, the README with
  it). Files are still on disk here.

## Gates

ESLint 0, typecheck 0, Prettier full check 0, build 0 with zero warnings. No
em or en dashes and no banned words in the round's added lines (checked with
a node scan of `git diff 4f1594a..HEAD`). The commit hook (eslint --fix,
prettier --write) ran clean on each commit.

## Not verified, and things I'm unsure about

- Viewport width change after load does not resize the frame. Live-resizing
  the 390px test frame to 1000 and to 320px left the height at 1583. At 320
  the bottom of the form (Team member 3, Submit) was cut off inside a
  no-scroll frame until reload. Rotating a phone is the real-world case. The
  form remains reachable through the new-tab link. Possible fixes, not done:
  reload the embed on a width breakpoint, or accept it. Your call.
- No-JavaScript visitors no longer see the form inline. The old iframe was
  in the server HTML; now the server HTML has an empty div, and only the
  new-tab link works without JS.
- The JotForm script is fetched each time the 2027 page mounts. On a return
  visit via client-side navigation it runs again and adds another global
  message listener; the old listener targets the same element id, so it is
  harmless. Checked by reading the script, not by clicking around.
- Merge side effect: when the human merges and other clones pull, git removes
  the 9 ai-history files from those working trees, since they become
  untracked by a commit. This machine keeps them. If another machine relies on
  them, back them up before pulling.
- Pre-existing, not changed: the countdown overflows a 320px viewport by
  about 43px on the 2027 page, and the home hero does too.
- Carried from earlier rounds and still out of scope: "1 teams from 1
  countries" pluralization, EventScheduled through the window.

## Deploy

Not deployed. Nothing pushed. feature/flip-2027 is at ced80af, local only.
The go-live merge to main and push is the human's, after review.
