# CLAUDE.md

Guardrails for Claude Code in this repository. Read this before any work.

> SKELETON. This file is project-authored. Copied from the base as a starting
> shape, then rewritten for the specific project. Replace the bracketed parts
> and the placeholder sections. Do not leave it generic. The sections marked
> KEEP are the wiring that every project needs. Delete this quote block when
> the file is filled in.

## What this project is

[One short paragraph. What this project does and who it is for. If there is a
fuller spec, name the file here and say it is the source of truth. Example:
"The full build spec is `spec.md`. That spec is the source of truth. This file
is the short list of rules that must hold at all times."]

## Required reading  (KEEP)

These documents are binding. Follow them on every task.

- @docs/CONSTITUTION.md   Universal hard rules. Never overridden.
- @docs/CODING-STANDARDS.md   Backend and general code standards.

For a front-end project, also import the front-end standard, and remove the
generic one above if the project has no backend code:

- @docs/CODING-STANDARDS-FRONTEND.md   React, Next.js, Tailwind standards.

Keep the standards file or files that match this project's stack. A
backend-only project keeps CODING-STANDARDS.md. A front-end-only project
keeps CODING-STANDARDS-FRONTEND.md. A full-stack project keeps both.

If anything in this file conflicts with CONSTITUTION.md, CONSTITUTION.md wins.

## Plan before coding  (KEEP)

No code is written or edited until a plan is presented and the developer
approves it. This project defaults to plan mode, see `.claude/settings.json`.
If a request says to skip planning, present a short plan anyway and ask for
one-line approval first.

## Library documentation  (KEEP)

docs/LIBRARY-DOCS.md lists the libraries this project uses and a URL for the
current documentation of each.

- Before writing non-trivial code against a library that has a row in that
  file, fetch its docs URL and use the current documentation. Do not rely on
  memory for API signatures of a listed library.
- If a library has no row, it is not tracked. Use normal knowledge for it.
- If a fetch fails, do not stall. Fall back to your own knowledge, and say
  plainly in the response that the live docs could not be fetched.
- Do not commit fetched documentation into the repo. It is fetched on demand.

This satisfies the constitution's rule against invented API facts: for a
listed library, the current docs are the source of truth, not memory.

## Project rules

[The heart of the file. The rules specific to this project. Examples of the
kind of thing that goes here, delete and replace with the real ones:
- who the output is for, and what voice or audience that implies
- the structure every unit of work or output must carry
- what this project must never claim, estimate, or invent, scoped to this domain
- reproducibility or determinism requirements
- coverage, labeling, or honesty rules specific to the deliverable
- which parts are code and which parts are Claude judgement]

## Documentation and progress  (KEEP)

After completing a task, append a dated entry to PROGRESS.md: what changed,
why, what is left, open questions or blockers. A task is not done until it is
logged.

## Capturing learnings  (KEEP)

When a task surfaces a real learning, a missed convention, a repeated
correction, a sharp edge in the codebase, append a dated entry to
LEARNINGS.md. Genuine learnings only, not every prompt. Do not edit
CLAUDE.md, CONSTITUTION.md, or CODING-STANDARDS.md directly. A human promotes
entries from LEARNINGS.md into the rule files.

## Quality gates  (KEEP, fill in)

A task is not done until these pass. List the project's checks here and wire
each to tooling, not just to this file.

- Linter and formatter pass. For front-end projects the ESLint config in
  config/eslint.config.mjs enforces much of the front-end standard and the
  dash rule. See config/LINT-SETUP.md to install it and wire the pre-commit
  hook and CI.
- Dash check: no em or en dashes. Enforced by the ESLint config above on
  front-end projects. Add an equivalent check for non-front-end repos.
- Banned-phrase check: no AI-sounding vocabulary.
- Build with no new warnings.
- Tests pass.
- [Add project-specific gates: evidence checks, link checks, output validation,
  coverage labels, whatever this project needs.]

If any gate fails, the task is not done, and the failure is reported plainly.
