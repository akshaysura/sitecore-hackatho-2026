# The round loop

How a single round runs once a task is in progress. Written for Akshay. Assumes the task is already started (see `STARTING-A-TASK.md`).

## The cycle

A round is one pass through: builder works, builder hands off, reviewer reviews, reviewer writes the next plan, builder runs it. Repeat until the task closes.

```
/do-next  ->  builder works  ->  /handoff  ->  review  ->  next.md  ->  /do-next
```

No step is skipped. No shortcut around the files. The builder never talks to the reviewer directly; the reviewer never runs code.

## Who does what

- **Builder** (Claude Code in the terminal): reads `.ai/next.md`, does the work, commits each fix on its own line, writes `.ai/handoff.md` at the end, appends to `.ai/log.md`. Stops. Does not continue past `/handoff`.
- **Reviewer** (Claude Chat in the desktop app, folder connected): reads `.ai/handoff.md`, verifies the work in git, writes the next `.ai/next.md`. Does not run code, does not build, does not deploy.
- **Human (me)**: triggers each step. Answers questions when either side hands off asking. Runs the things only I can run (scripts, sign-ins, reserialize, pushes the first time).

## The round in detail

### 1. `/do-next` in the builder

I run `/do-next` in the Claude Code session. The command reads `.ai/next.md` as-is and starts round N's work.

Rules:
- `/do-next` runs the file verbatim. I do not append instructions to the paste. If I need to add something, it goes in `.ai/next.md` first, then I run the command.
- The builder honors the round shape at the top of the file. If anything later contradicts it, the round shape wins.
- The builder does not skip steps. If a step can't run (missing input, failed precondition, a decision needed), it hands off instead.

### 2. The builder works

Builder runs steps in order. Each fix: red first (a failing test or demonstrated broken behavior), then the fix, then green, one commit per fix. Stops before anything that needs my approval.

Mid-round, the builder hands off and stops if:
- A gate check fails (a proof script, a build, a warning count).
- A human decision is needed (not covered by `.ai/next.md`, or `.ai/next.md` contradicts itself).
- Something needs me to run (a script, sign-in, reserialize).
- A destructive or non-reversible action is about to happen.

The builder does not ask a question in chat and continue. It writes the question into `.ai/handoff.md` and stops.

### 3. `/handoff` in the builder

When the round's work is done (or the builder stops mid-round for one of the reasons above), it runs `/handoff`. This:
- Writes `.ai/handoff.md` with the round's headers (Time, Round, Branch, Commit).
- Records what was done, what wasn't, what was verified, what wasn't, what I need to do next, what the builder is unsure about.
- Appends a line to `.ai/log.md`: timestamp, "handoff," round number, branch, commit.

The handoff is the builder's whole report. The reviewer reads this; it does not read the chat.

If the builder produced a substantive report to me in chat without a `/handoff`, that's a bug. The rule is: substantive reports are handoffs. If it has enough to say that it's worth saying, it goes in `.ai/handoff.md`.

### 4. I read the handoff

Short pass to catch anything obvious (the branch is right, the commits look right, no surprises). If something is clearly wrong, I say so before routing to the reviewer. Usually it goes straight to the reviewer.

### 5. Reviewer reviews

I paste the handoff (and the current `.ai/next.md`, and `.ai/log.md`) to the reviewer chat. The reviewer:
- Confirms the gate: did the staleness check pass? Is the handoff for the round I'm in, against the right branch, at the right commit?
- Verifies claims in git. Reads diffs for each commit. Checks the dash rule, the no-css-change gate if applicable, warning counts, specific claims the handoff makes.
- Scores decisions the builder made. Accepts, rejects, or asks for more evidence.
- Answers questions the handoff asked.
- Writes the next `.ai/next.md`.

If the reviewer can't verify something because the shell or git is unavailable, it says so explicitly, and the next round's round shape carries a step to verify when the tool is back.

### 6. Reviewer writes `.ai/next.md`

Clean file. Required sections:
- **Round shape** at the top. What I do by hand before the round starts (H1, H2, ...). What the builder does, numbered. Where `/handoff` happens (end of round, and the mid-round conditions). Where human approval is required. What's not in this round.
- **Review of the previous round** (what was verified, what was accepted, what was corrected).
- **Decisions in force** (standing decisions carrying forward).
- **Any task-specific running lists** (our-understanding list, gates, conditions).
- **Rules** (branch, pushes, what not to commit).
- **Files changed by reviewer build (safe to restore)** (usually none; non-empty means the reviewer built or deployed something for a diagnostic).

### 7. Human gate between rounds

Before I run `/do-next` again:
- If `.ai/next.md` has H-steps, I do them in order. If any fails or doesn't produce the expected output, I don't run `/do-next`; I tell the reviewer the H-step failed.
- If `.ai/next.md` has a human approval required mid-round, I'm available at that step.
- If I'm going to be away, I say so before kicking off the round.

### 8. `/do-next` runs round N+1

Back to step 1. Loop continues until the task closes.

## Rules that hold every round

**On the handoff:**
- Every `.ai/handoff.md` has the four-line header (Time, Round, Branch, Commit).
- The handoff is honest about what was and wasn't verified. "Did not check" is not a failure; silently skipping a check is. The gate is honesty, not perfection.
- The handoff lists any decisions the builder made that weren't spelled out in `.ai/next.md`. The reviewer accepts or overrides them.

**On the review:**
- The reviewer never silently accepts a claim from the handoff. It verifies in git (or flags that it couldn't).
- The reviewer doesn't rewrite its own role file to loosen rules. Rule changes go through the builder as a commit.
- The reviewer's answers to builder questions go in the next `.ai/next.md`, not back through me in chat for the builder to hear secondhand.

**On `.ai/next.md`:**
- Round shape at the top wins over anything later.
- Append-only within a round; the reviewer doesn't retroactively edit a round's plan after the builder has started.
- If something needs to change mid-round, the builder hands off and asks; the reviewer writes a new `.ai/next.md`.

**On commits:**
- Red first for every fix, one commit per fix.
- No em or en dashes added (pre-commit hook enforces).
- Never commit `.claude/settings.local.json`.

**On me:**
- I don't append instructions to `/do-next`.
- I don't paste reviewer answers to the builder through chat.
- I don't approve anything the builder is about to do the first time without reading what it is.
- I stop when I'm tired. Fatigued judgment in the middle of the loop is worse than a round delayed.

## Mid-round handoffs

Not every round goes end-to-end. When the builder hands off mid-round, the shape is:
- Builder writes `.ai/handoff.md` with what it did, what it stopped before, and the specific question or condition that stopped it.
- I route to the reviewer as usual.
- The reviewer writes the next `.ai/next.md`. This might be "resume where you stopped, here's the answer to the question," or "the condition changed, here's a new plan."
- `/do-next` runs the new plan.

The round counter advances every handoff, not every end-of-task. A mid-round handoff is still a handoff; it increments the round.

## When something goes wrong

- **The builder forgot a step.** Reviewer catches it in the next review, round shape for the next round covers it. Don't rewind; move forward.
- **The reviewer missed something.** I catch it (or a fresh checker catches it), flag it to the reviewer, it goes into the next round.
- **A commit is wrong.** Red first still applies to the fix. The reviewer plans a corrective commit in the next round; the builder does it.
- **An H-step fails.** I don't run `/do-next`. I tell the reviewer what happened. The reviewer writes a new round that handles the failed state.
- **The builder hit a limit (context, time, tooling).** It hands off with what it has. The reviewer plans a smaller next round.

## Short version

- `/do-next` -> work -> `/handoff` -> I read -> reviewer verifies in git and writes next -> H-steps if any -> `/do-next`.
- No shortcuts. Files are the channel, not chat.
- Honesty beats perfection in the handoff.
- Round shape at the top of `.ai/next.md` wins.
- Mid-round stops are normal; they're not a failure.
