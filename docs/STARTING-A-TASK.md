# Starting a task

How to kick off a new task in a project using the builder/reviewer loop. Written for Akshay. Applies to a fresh task in an existing project (same repo, new branch) and, with the bootstrap addendum at the end, to a brand-new project.

## The loop

- **Reviewer** runs in Claude Chat (desktop app, folder connected to the repo). Stays above the diff. Writes `.ai/next.md`. Does not run code.
- **Builder** runs in Claude Code in the terminal. Executes the plan from `.ai/next.md`. Writes `.ai/handoff.md` at the end of each round.
- **Human (me)** routes between them, approves, decides, and runs the things only I can run.

The two sides communicate through files in `.ai/`. They do not copy-paste between each other. Only I move between them.

## Starting a new task in an existing project

Do these in order.

### 1. Make sure the previous task is closed

- Previous `.ai/next.md` ends with the task complete, nothing pending.
- Previous branch merged or shelved.
- Any delivery handoff done (package built, docs updated, SHA256 recorded if applicable).
- `LEARNINGS.md` reviewed; anything project-general promoted to the base template.

Do not start a new task while another has loose ends.

### 2. Open the task in the reviewer chat

One short prompt. Something like:

> Starting a new task on <project>: <story ID>, <one-line description>. Branch name: `feature/<story-id>-<slug>`, cut from main (or wherever). Here's the input: <paste story, link, bug report, or whatever defines the task>.

Then scope it with the reviewer in chat:
- What's the task actually about?
- What's in scope, what's out?
- Where does the branch cut from?
- What are the gates (what must be true for the task to be done)?
- What's the first round's work?
- What proof looks like for the specific claims the task makes.

This is a conversation. Settle it before any code moves.

### 3. Reviewer writes the first `.ai/next.md`

Clean file, no content carried over from the previous task. Must include:
- Round shape at the top (what human steps precede the round, what the builder does, where /handoff happens, where human approval is required).
- Decisions in force for this task.
- Any standing rules specific to the task (release-line constraints, do-not-touch files, etc.).
- The round 1 plan.

### 4. Reset `.ai/` files for the task

- `.ai/next.md`: reviewer wrote it in step 3.
- `.ai/handoff.md`: clear or delete; the builder will create the next one at the end of round 1.
- `.ai/log.md`: keep running. The log is project-scoped and appends across tasks; mark the task boundary with a blank line or a comment line so it's visible later.

### 5. Start the builder

- Fresh Claude Code session.
- The builder reads `CLAUDE.md` on startup, which imports the constitution.
- Cut the branch (either by hand or as step 1 of round 1, whichever the `.ai/next.md` says).
- Run `/do-next`.

From here it's the normal loop: builder works, writes `.ai/handoff.md`, stops. Reviewer reads the handoff, writes the next `.ai/next.md`. Builder runs `/do-next` again.

## Operating rules during the task

- One Claude Code session per day (sometimes multiple). Restart if context gets heavy.
- Reviewer chat stays open across the task; don't open a second one unless the first is lost or stale.
- Every fix is red first, its own commit.
- No slash-command instructions appended mid-paste. `/do-next` runs the `.ai/next.md` as-is.
- Reviewer answers to builder questions go in `.ai/next.md` after the builder's `/handoff`, not through the chat.
- Any new script or tool that only the human can run: builder writes it, tests its logic against stand-ins, hands off at the end of the round for me to run between rounds.
- Any destructive action: builder hands off, asks, waits.
- The builder never pushes without approval the first time.
- Never commit `.claude/settings.local.json`.
- Every `.ai/next.md` has a "Round shape" section at the top; if later sections contradict it, the round shape wins.

## When the task finishes

- Round-final `.ai/next.md` ends saying the task is complete.
- Delivery note written (if applicable).
- Package built, on hold or sent as appropriate (if applicable).
- Branch merged with `--no-ff` into main, or shelved.
- Pushed to Konabos GitHub.
- `PROGRESS.md` entry for the final state.
- `LEARNINGS.md` reviewed; general lessons flagged for base promotion.
- Reviewer chat stays open; the builder session can close.

Do the base promotion step within a few days, while the lessons are fresh. Don't let them sit in the project's `LEARNINGS.md` indefinitely.

## Bootstrap addendum: starting a brand-new project

The steps above assume the base files are already in the repo. For a project that doesn't have them yet:

1. Copy from the base template: `CLAUDE.md`, `docs/CONSTITUTION.md`, `docs/CODING-STANDARDS.md` or `docs/CODING-STANDARDS-FRONTEND.md`, `docs/REVIEWER-ROLE.md`, `docs/STARTING-A-TASK.md`, `docs/ROUND-LOOP.md`, the command files under `.claude/commands/`, the lint config, `.ai/.gitkeep`, `.gitignore` entries for `.claude/settings.local.json` and `CLAUDE.local.md`.
2. Adapt `REVIEWER-ROLE.md` to the project. The "Allowed" and "Not allowed" sections stay the same. The project-specific guardrails section needs rewriting for what this project cares about. The reviewer role file is where project-specific judgment lives.
3. One commit, message "Add Claude project base."
4. Open a new reviewer chat in the desktop app. Connect the project folder. Tell it: "You are the reviewer for <project>. Read `docs/REVIEWER-ROLE.md`, `CLAUDE.md`, `docs/CONSTITUTION.md`, and the coding standards file. Confirm you can read the folder." Give it a paragraph of project context.
5. Start the first Claude Code session on the repo. Confirm it reads `CLAUDE.md`.
6. Pick a small first task, not the biggest thing on the backlog. First task on a new project should prove the loop works, not stress-test it.
7. From here, follow "Starting a new task in an existing project" above, from step 2.

Optional on a new project: a planted-bug test in round zero. Plant a known flaw in the builder's first plan, confirm the reviewer catches it. Thirty minutes of calibration insurance before real work starts.

## Short version

1. Previous task closed.
2. Reviewer chat: open the task with a one-line prompt plus input.
3. Scope with the reviewer in chat.
4. Reviewer writes `.ai/next.md`.
5. Fresh Claude Code session. `/do-next`.
