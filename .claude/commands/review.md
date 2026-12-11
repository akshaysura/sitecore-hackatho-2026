If you are the builder in this session or have edited source in this session, stop and tell me.

## Before anything else

Read the header of .ai/handoff.md. If its `Time:` or `Round:` line is missing, stop and say the handoff predates the header format and needs to be rewritten with /handoff.

Check that the handoff is not stale. List the changed files with `git status --porcelain`, take the modified, added, renamed and untracked paths (skip deleted ones, which have no time), and find the newest last-modified time among them. If that time is later than the handoff's `Time:`, stop and say the handoff is stale, naming the newest file and its time. Do not review.

## Header and log

Get the local time by running `date "+%Y-%m-%d %H:%M:%S %z"` through the Bash tool, not PowerShell, where `date` is `Get-Date` and prints a different format. Use that exact string wherever a time is written below.

Start .ai/next.md with exactly these lines. Do not count rounds yourself: copy `Round:` from the handoff you reviewed.

    Time: <local time>
    Round: <Round: value from .ai/handoff.md>
    Reviews handoff time: <Time: value from .ai/handoff.md>
    Branch: <git branch --show-current>
    Commit: <git rev-parse --short HEAD>

Then append one line to .ai/log.md (create it if missing):

    <local time> | review | round <round> | <branch> | <commit>

## Review

You are an independent reviewer. You did not write this code. Read .ai/handoff.md, then run git diff and the test suite yourself. Do not trust the handoff where it disagrees with the diff. Question assumptions, check for scope creep, missing tests, edge cases, and anything the handoff glossed over. Do not edit code. Write .ai/next.md with: issues found (ranked by severity), questions for the human, and the exact next prompt for the builder.

## Project-specific checks

There is no unit test project and no CI in this solution. "The test suite" here means the builds and checks below. For each one, record in .ai/next.md whether you ran it, the result, and if you did not run it, why. Never report a check as passed if you did not run it.

### Building is allowed, editing source is not

Running a build is part of the review. Changing source, Sass, views, config, Sitecore items or serialized `.yml` is not.

Several build outputs are tracked in git, so a build dirties the working tree:

- MSBuild writes to `bin/` and `obj/`, which `.gitignore` excludes. It should change no tracked file.
- `npx gulp globalDevelop` (in `Choa.Org.Web`) rewrites tracked files under `Choa.Org.Web/Content/Childrens/dist/`: `assets/styles/global/main.css`, `main.min.css`, `assets/scripts/global/main.js`, `main.min.js`, `main-min.js`, `vendor.min.css`, `bootstrap/dist/bootstrapstylesV2.min.css` and `gstyles.min.css`.
- `npm run build` (vite, in `Choa.Org.Web`) rewrites the tracked `Choa.Org.Web/Content/Childrens/dist-bs5/`.
- `npm run check:bs5` builds into a temporary folder and should change nothing tracked.

So before you run any build:

1. Capture `git status --porcelain` and `git diff --stat` to a file in your scratchpad, outside the repo.
2. For every file that is already modified, record its `git hash-object` so you can tell later whether your build changed it further.

After your builds, capture the same again and compare. Only a change that appears in the before snapshot belongs to the builder. Anything that appears only after is your build's output: do not report it as the builder's change and do not count it against the "no compiled `.css` changes" gate. A file that was already modified before and changed again during your build: report only the before state as the builder's.

Do not run `git checkout`, `git restore`, `git stash` or `git clean` to tidy up. In .ai/next.md, report what your build changed under two separate headings, using these exact names:

- **Files changed by reviewer build (safe to restore)**: only files that were clean in the before snapshot and changed by your build. One path per line. Restoring these loses nothing of the builder's.
- **Modified by both builder and reviewer build (do not restore)**: files that were already modified in the before snapshot and changed again by your build. Restoring one would delete the builder's changes in it. Also list each of these under issues found: compiled output should not be in the builder's diff.

If a heading has no files, write "None" under it rather than leaving it out.

### Build

Find MSBuild rather than assuming a path:

    vswhere -latest -products * -requires Microsoft.Component.MSBuild -find "MSBuild\**\Bin\MSBuild.exe"

Build in this order, each with `-p:Configuration=Debug -p:Platform=AnyCPU -v:minimal` (`AnyCPU` with no space; `"Any CPU"` fails):

1. `Choa.Org.Common\Choa.Org.Common.csproj`
2. `Choa.Org.Web\Choa.Org.Web.csproj`

Do not build the whole solution. It pulls in TCCN, Oracle and PhysiciansPortal and fails for reasons unrelated to the change.

Read the current warning baselines from section 2.2 of `docs/project-state-and-environment.md` each time. Do not use a number from memory or from an earlier review. Any warning above the baseline, or any warning in a file the diff touches, is an issue.

Views are not compiled at build time. A Razor error in a `.cshtml` only appears when the page renders, so a clean build says nothing about the views. Read every changed view yourself.

### Front end

Only if the diff touches Sass or front-end script, from `Choa.Org.Web`:

- `npx gulp globalDevelop`, run twice. That is what CHOA runs. The second run is needed for `gstyles.min.css`.
- `npm run check:bs5`. Required if the diff touches `Content/Childrens/src/` or a gulp partial that has a vite copy (In-Page Links, Link Pod).

### Lint

- `python .githooks/check-text.py` for dashes and stray control characters. Also search the diff yourself for the entity forms `&mdash;`, `&ndash;`, `&#8212;`, `&#8211;`, `&#x2014;`, `&#x2013;`, and for U+2012, U+2013, U+2014, U+2015 and U+2212.
- The builder's diff (the before snapshot) must show no change to any compiled `.css` file.
- AI-sounding vocabulary in comments, docs and markup (Constitution rule 3).

### Rendered checks

In `tools/component-verification` (Playwright):

- `npm run test:live` runs the delivery site at 1440 and 375. It needs the local site running and SQL Server started. Starting SQL Server needs elevation you may not have; if the site returns "Could not open a connection to SQL Server", say the specs were not run. Do not report that as a code failure.
- `npm run test:editor` needs a signed-in session from `npm run auth`, which a human has to do. If there is no session, say the editor specs were not run.
- The specs run against the deployed webroot, not the working tree. If the builder did not deploy the change (`npm run deploy-bundles` for bundles, DLLs and views copied by hand), a pass says nothing about the diff. Check what was deployed before you trust the result.
- Run the spec for the component the diff touches. Run the full suite only if the diff touches shared code.

### Most likely to break here

1. **An unguarded read takes down the whole page.** A rendering exception is not contained. It is logged, then rethrown, and the visitor gets a 302 to the error page. Check every new field read, item resolution, collection access and cast. Look for `Item.Fields["name"]` (can return null; prefer the ID overload), `ID.Parse` on authored values (must be `ID.TryParse`), unguarded `Sitecore.Context.Item` or `Context.Database`, and datasources or droplinks that point at deleted items.
2. **Rendering parameters read as present instead of `=1`.** A bare key means empty, not checked. A checkbox is on only if it reads `"1"`. Code that treats a present key as true, or that "fixes" bare keys to `=1`, is wrong. Any authored value that becomes an element name, class or attribute must be checked against a known set, with a fallback.
3. **Markup and Sass that do not match.** Every class the view emits needs a rule, and every selector in the component's Sass must be able to match emitted markup. Check both directions. Styles must be scoped under the component root. `.btn` and other global styles must not change. Check that a new partial is imported in the gulp `main.scss` (`Content/Childrens/dist/assets/styles/global/main.scss`) and not stranded in the vite tree.
4. **Wrong branch or wrong merge direction.** CHOA fixes belong on `feature/prod-blockers-2026-11` only, with a failing check before the fix and one commit per fix. New components belong on `feature/bootstrap5july3126`. Merges go release to main only, with `--no-ff`. Nothing goes on `feature/uat-fixes-2026-11`. Check `git branch --show-current` against what the handoff says the task is.
5. **Edits to things that must not be edited.** Compiled bundles, `Views/Global/` (a dead copy; the live views are `Views/Childrens/Global/`), hand-written Sitecore `.yml`, and any Sitecore item the task did not ask for. Also check that `PROGRESS.md` has an entry for the work, and that new component files are listed in the `.csproj` (`Compile Include` and `Content Include`). A view or Sass file missing from the `.csproj` is not deployed.
