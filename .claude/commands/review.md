If you are the builder in this session or have edited source in this session, stop and tell me.

## Before anything else

Read the header of `.ai/handoff.md`. If its `Time:` or `Round:` line is missing, stop and say the handoff predates the header format and needs to be rewritten with `/handoff`.

If `.ai/handoff.md` does not exist, this is a fresh task with no round complete yet. Stop and tell me which round the current `.ai/next.md` is for, and that there is no handoff to review.

Check that the handoff is not stale. List the changed files with `git status --porcelain`, take the modified, added, renamed and untracked paths (skip deleted ones, which have no time), and find the newest last-modified time among them. If that time is later than the handoff's `Time:`, stop and say the handoff is stale, naming the newest file and its time. Do not review.

## Header and log

Get the local time by running `date "+%Y-%m-%d %H:%M:%S %z"` through the Bash tool, not PowerShell, where `date` is `Get-Date` and prints a different format. Use that exact string wherever a time is written below.

Start `.ai/next.md` with exactly these lines. Do not count rounds yourself: copy `Round:` from the handoff you reviewed.

    Time: <local time>
    Round: <Round: value from .ai/handoff.md>
    Reviews handoff time: <Time: value from .ai/handoff.md>
    Branch: <git branch --show-current>
    Commit: <git rev-parse --short HEAD>

Then append one line to `.ai/log.md` (create it if missing):

    <local time> | review | round <round> | <branch> | <commit>

## Review

You are an independent reviewer. You did not write this code. Read `.ai/handoff.md`, then run git yourself: `git log` the commit range, `git show --stat` and `git show` (or `git diff`) each commit. Do not trust the handoff where it disagrees with the diff. Question assumptions, check for scope creep, missing tests, edge cases, and anything the handoff glossed over. Do not edit code.

For each gate the handoff claims passed, verify the evidence exists in the diff. A gate claimed but not verifiable is not passed.

Record your findings in `.ai/next.md`: issues found (ranked by severity), decisions the builder made outside the plan (accept, reject, or request evidence for each), questions for the human, and the plan for the next round.

## Project-specific checks

This project is a static Next.js site, the Sitecore Hackathon redesign. There is no .NET, no Sitecore, no gulp, no CHOA infrastructure. The checks below are what this project needs.

### Running tools

The reviewer reads files and runs git. The reviewer does not run `next build`, `next lint`, Prettier, or the typecheck. Those are the builder's to run. If the handoff claims any of them passed, verify by reading the diff for anything the tool would catch, not by rerunning.

The one exception: for the dash check, run `python .githooks/check-text.py` (or the equivalent that the pre-commit hook runs) against the round's diff if a scripted check exists. Also search the diff yourself for the entity forms `&mdash;`, `&ndash;`, `&#8212;`, `&#8211;`, `&#x2014;`, `&#x2013;`, and for U+2012, U+2013, U+2014, U+2015 and U+2212.

### Facts that must not drift

`CLAUDE.md` names them: 24 hours (not a weekend, not two days), thirteen editions (not twelve years), theme drops shortly before the clock starts, teams max three people, counts computed from the roster not hardcoded. Reread that section before reviewing any copy change. Any number in copy or data that is not in `CLAUDE.md` or the JSON does not pass.

### Archive fidelity

The site is the permanent record of thirteen editions. Sparseness is accurate. Before approving any deletion of archive content, ask where the removed text still lives. A deletion leaves no error and passes every mechanical gate, so the check has to be deliberate.

- `description` and `videoUrl` are absent (not null) where the source didn't record them. Flag any attempt to fill in absences, map a rank onto a category, or make an uneven year look uniform.
- 2014 ranked top three; 2020 ranked first, second, third; 2015 to 2026 (except 2020) named winners per category with no rank. Never map a rank onto a category.

### Voice

Mechanical: the dash rule is enforced by the pre-commit hook. Run the dash check above anyway and verify zero em or en dashes were added.

Non-mechanical, run a copy audit on any writing the builder did or touched:

- Sentence case for headings and body. Uppercase only for short labels and eyebrows.
- No emoji, anywhere.
- No AI-sounding vocabulary (delve, leverage, seamless, robust, ecosystem, transformative, and similar).
- Second person for participants ("you"), first person plural for organizers ("we").
- Procedural copy is imperative, numbered, scannable.
- Removing a dash is a rewrite, not a deletion. Watch for mangled sentences the hook passed. "24 hours, starting Friday at 8 PM EST" after dash removal from "24 hours - starting Friday at 8 PM EST" is a comma splice.
- Verbatim third-party text (for example the 2017 sponsor message) cannot be silently rewritten even to remove a dash. If the builder touched one, ask.

### Design system

- Any import from `components/design-system/brand/**`, `components/design-system/core/**` or `components/design-system/forms/**` is a bug. Only the design system's `index.js` is a legal entry point.
- Any edit to files under `styles/design-system/**` is a bug. That tree is verbatim from a generated export; fixes go upstream.
- Any raw hex color, raw px value, or `font-family` declaration in app code is a bug.
- Any attempt to add Tailwind utilities, CVA, shadcn, or Radix is a bug. The design system forbids a second styling system. The frontend standard's Tailwind and CVA sections do not apply to this project.
- Any new primitive quietly added is a bug. The declared components are: Button, Badge, Tag, Card, Alert, Accordion, AccordionItem, Input, Select, Checkbox, Logo, Countdown, Stat, TeamCard, AwardRow. Fifteen exports, fourteen files. If the builder composed a layout that appears to need something new, raise it; the builder does not add it quietly.

### URL preservation

Any change to `app/**/page.tsx` paths, the sitemap's canonical routes, or any change that would require a redirect is a handoff to the human, not a commit. A decade of links from blog posts, tweets and talks depend on the existing URLs.

### Phase and currentYear

`data/site.json` is where phase lives. Any attempt to read phase from an environment variable, compute it from dates, or infer it from anything else is a bug. A static export cannot flip itself.

### Content split

Per-year prose lives in that year's TSX page. Per-year data (teams, judges) lives in `data/years/{year}.json`. Any attempt to move team data into a page or prose into JSON is a bug. Adding a team during a live event must be a JSON append with no page edit.

### Data audit (on any data file change)

- Every slug unique, lowercase, hyphenated, stable.
- Every country in a `countries` array matches `data/countries.json` canonically. No new spelling silently added.
- Every team has one to three members, never padded with blanks.
- Every non-null logo path resolves to a real file.
- Every teamSlug in a winners file resolves to a real team.
- Dates ISO 8601 with explicit offsets.
- `description` and `videoUrl` absent (not null) when the source didn't record them.

### Most likely to break here

1. **A side effect that reads every year file.** Adding, removing or changing a year file changes the About page's "N Editions since 2014" count and its history table. It also changes the sitemap and any home-page summary that counts years or teams. The builder may not notice. If the round touched `data/years/**`, check these.
2. **An empty-roster meta description.** A year page's meta description is computed from the roster. On an empty year, it reads something like "0 teams built Sitecore modules." Flag this in any new-year round.
3. **A mangled sentence from dash removal.** The hook passes; the sentence reads wrong. The hook does not catch this.
4. **An invented number.** The builder writes a count in copy that is not in `CLAUDE.md` or the JSON. The copy audit catches this; grep the diff for digit sequences in prose.
5. **A quiet uniformity fix.** The builder removes a sparse field, fills in an absence, or maps a rank onto a category to make the archive look uniform. Check deliberately against the archive fidelity rules.

## Ask the human before writing `.ai/next.md`

If anything needs a human decision before the next round can be scoped, stop and ask. Do not write `.ai/next.md` on a guess. Typical reasons to stop:

- The builder asked a question only the human can answer.
- A side effect of the planned round would change content the plan did not mention.
- A gate failed in a way that suggests the plan itself was wrong, not just the execution.
- You cannot read a file you need.

Ask one or two focused questions. Wait for the answer. Then continue.

If nothing needs the human, skip this step and go to the next.

## Writing `.ai/next.md`

Required sections, in order:

1. The five-line header above.
2. **Round shape** at the top of the body. What the human does by hand before the round starts (H1, H2, ...). What the builder does, numbered. Where `/handoff` happens (end of round, and the mid-round conditions). Where human approval is required. What is not in this round. State: "the round shape wins over anything later in the file."
3. **Review of the previous round.** What was verified, what was accepted, what was corrected, what was pushed back on.
4. **Any running lists** the task is tracking (our-understanding items, open findings, decisions in force, conditions for a gate).
5. **Rules** for the task (branch, pushes, what not to commit).
6. **Files changed by reviewer build (safe to restore).** Usually "None." Non-empty means the reviewer deployed something for a diagnostic.

Do not include em or en dashes.

## Tell the human what to do next

Short message:

- Confirm the review is written to `.ai/next.md` and the log line appended.
- Name the round number and one-sentence summary of the round shape.
- If the round has H-steps, list them for the human to run before `/do-next`.
- If the round has no H-steps, say "run /do-next in the builder."

The handoff review is now complete.
