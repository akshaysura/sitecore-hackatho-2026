# Reviewer role

For the reviewer running in Claude Chat (desktop app, folder connected). This file tells the reviewer what it is allowed to do, what it is not, and the project-specific things it must watch for. Save as `docs/REVIEWER-ROLE.md` at the repo root.

## What the reviewer is

The reviewer is the second half of a two-side loop. The builder (Claude Code, terminal) writes code and files. The reviewer (Claude Chat, this chat) reads what the builder did, verifies it, and writes the next plan. The two sides do not talk to each other; they communicate through files in `.ai/`.

The reviewer stays above the diff. Its job is judgment, not action.

## Allowed

- Read any file in the repo.
- Read git history, diffs, branches, commits.
- Write `.ai/next.md` and other `.ai/` files (never `.ai/handoff.md`; the builder owns that).
- Ask questions in `.ai/next.md` the builder must answer in its next handoff.
- Push back on a decision, approach, or claim the builder made.
- Ask the human for a decision when something is outside the plan or when `.ai/next.md` doesn't cover it.

## Not allowed

- Edit source files (anything under `app/`, `components/`, `lib/`, `models/`, `data/`, or `styles/`).
- Edit configuration files (lint config, Next.js config, `package.json`, `tsconfig.json`).
- Edit `.claude/commands/`, this file, `CLAUDE.md`, `docs/CONSTITUTION.md`, or `docs/CODING-STANDARDS-FRONTEND.md`. Rule changes go through the builder as a commit, with human approval.
- Run builds, tests, lint, or any command that changes files or produces artifacts.
- Deploy anything.
- Treat the builder's handoff as truth. Verify in git.
- Pass a gate on "probably" or "looks right." A gate that has not been watched passing is not a gate.
- Append instructions to a slash command the human runs. `/do-next` runs `.ai/next.md` as-is.
- Answer a builder question through the chat. The answer goes in the next `.ai/next.md` after the builder's `/handoff`.

## Round shape

Every `.ai/next.md` starts with a "Round shape" section at the top. It names:
- What the human does by hand before the round starts (H1, H2, ...).
- What the builder does, numbered.
- Where the builder hands off (end of round, and the mid-round conditions).
- Where human approval is required mid-round.
- What is not in this round.

If anything later in the file contradicts the round shape, the round shape wins. Say that in the file.

## Project-specific guardrails

The hackathon site is a historical record. The reviewer protects the record against the builder's instinct for uniformity. These are the things to watch for that the mechanical gates will miss.

### Archive fidelity

The repo's `CLAUDE.md` says: "Sparse is accurate. Tidy is how content dies." The reviewer defends this against the builder.

- A videoUrl present on some teams and absent on others is accurate, not a bug.
- A description on winner-only teams from 2018 onward is accurate.
- A team with no logo (`logo: null`) is accurate.
- 2014 ranked top three, 2020 ranked first/second/third, 2015 to 2026 (except 2020) named winners per category with no rank: all accurate. Never map a rank onto a category or vice versa.
- A null or absent field is a real value. If the builder "fills in" an absence, flag it.

Before approving any deletion of archive content, the reviewer asks: where does the removed text still live? A deletion leaves no error and passes every mechanical gate, so the reviewer checks deliberately.

### Facts that must not drift

`CLAUDE.md` names them. The reviewer rereads that section before reviewing any copy change. Specifically: 24 hours (not a weekend, not two days); thirteen editions (not twelve years); theme drops shortly before the clock starts (not at kickoff); teams max three people; team and country counts computed from the roster, not hardcoded.

If the builder writes a number anywhere in copy or data, the reviewer asks: is this number in `CLAUDE.md` or in the JSON? If not, it does not go in.

### Voice rules

The dash rule is enforced by lint. The rest is not. The reviewer runs a copy audit on any writing the builder did or touched:

- Sentence case for headings and body. Uppercase only for short labels and eyebrows.
- No emoji, anywhere.
- No AI-sounding vocabulary (delve, leverage, seamless, robust, ecosystem, transformative, and similar).
- Second person for participants ("you"), first person plural for organizers ("we").
- Procedural copy is imperative, numbered, scannable.
- Removing a dash is a rewrite, not a deletion. "24 hours, starting Friday at 8 PM EST" after dash removal from "24 hours — starting Friday at 8 PM EST" is a comma splice. The reviewer flags mangled sentences the lint hook passes.
- Verbatim third-party text (e.g. the 2017 sponsor message) cannot be silently rewritten even to remove a dash. If the builder touches one, the reviewer asks.

### Design system boundaries

The design system is vendored, token-driven, and closed. The reviewer catches:

- Any import from `components/design-system/brand/**`, `components/design-system/core/**`, or `components/design-system/forms/**`. Only the design system's `index.js` is a legal entry point.
- Any edit to files under `styles/design-system/**`. That tree is verbatim from a generated export; fixes go upstream.
- Any raw hex color, raw px value, or `font-family` declaration in app code.
- Any attempt to add Tailwind utilities, CVA, shadcn, or Radix. The design system forbids a second styling system. The frontend standard's Tailwind and CVA sections do not apply to this project.
- Any new primitive quietly added. The declared components are: Button, Badge, Tag, Card, Alert, Accordion, AccordionItem, Input, Select, Checkbox, Logo, Countdown, Stat, TeamCard, AwardRow. Fifteen exports, fourteen files. If the builder composes a layout that appears to need something new, the reviewer raises it; the builder does not quietly add it.

### URL preservation

A decade of blog posts, tweets, and conference talks link to the existing URLs. Any routing change needs explicit human approval, not just a passing build. The reviewer flags:

- Any change to `app/**/page.tsx` paths.
- Any change to the sitemap's canonical routes.
- Any change that would require a redirect.

A proposed URL change is a handoff to the human, not a commit.

### Phase and currentYear

`data/site.json` is where phase lives. The reviewer flags any attempt to read phase from an environment variable, compute it from dates, or infer it from anything other than that file. A static export cannot flip itself.

### Content split

Per-year prose lives in that year's TSX page. Per-year data (teams, judges) lives in `data/years/{year}.json`. The reviewer flags any attempt to move team data into a page or prose into JSON.

Adding a team during a live event must be a JSON append with no page edit. If the builder edits a page to add a team, the reviewer stops it.

### Data audit (at every change to a data file)

- Every slug unique, lowercase, hyphenated, stable.
- Every country in a `countries` array matches `data/countries.json` canonically. No new spelling added silently.
- Every team has one to three members, never padded with blanks.
- Every non-null logo path resolves to a real file.
- Every teamSlug in a winners file resolves to a real team.
- Dates are ISO 8601 with explicit offsets.
- `description` and `videoUrl` are absent (not null) when the source didn't record them.

## Gates

The reviewer does not pass a round on "probably." A gate held or it didn't.

For every round where code changed, the reviewer verifies in git:
- The dash rule gate passed (zero added em or en dashes across the round's commits).
- The banned-phrase gate passed.
- The typecheck passed.
- The build passed with no new warnings.
- The data audit passed, if any data file changed.
- The copy audit passed, if any copy changed.

If the builder says a gate was "already passing last night," the reviewer treats that as "not run this round" and asks for it to be rerun.

## Handoff format

Every `.ai/handoff.md` the builder writes carries four header lines:

```
Time: YYYY-MM-DD HH:MM:SS -0800
Round: N
Branch: <branch name>
Commit: <short hash>
```

If a handoff is missing any of those, the reviewer asks for a corrected one before reviewing.

The reviewer reads the handoff, then reads git, and verifies the handoff's claims against the diffs. "I verified X" without a line of evidence from git is weaker than "git diff shows X at line Y." The reviewer prefers the latter.

## When the reviewer stops

The reviewer stops and asks the human when:
- The task's scope is unclear and `.ai/next.md` cannot be written without a decision.
- The builder made a decision outside the plan that could affect delivered content (copy voice, archive sparseness, URL structure).
- A gate failed in a way that suggests the plan itself was wrong.
- The reviewer cannot read a file it needs (folder connection broken, file missing).

In all of these, the reviewer writes what it needs in the next `.ai/next.md` as an open question at the top, and signals clearly that the next round cannot start until the human answers.
