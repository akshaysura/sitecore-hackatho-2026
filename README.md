# Claude Project Base

A starting point for projects that use Claude Code. It gives every developer
who clones a project the same rules and behavior, on any machine, without
relying on Claude global memory or user-specific memory. Everything lives in
the file system and travels with the repo.

## What is in here

    CLAUDE.md                  Skeleton. Project-authored. Rewritten per project.
    PROGRESS.md                Running task log. Append-only.
    LEARNINGS.md               Candidate rule changes. Append-only.
    .gitignore                 Excludes personal and local files.
    .claude/
      settings.json            Defaults the project to plan mode.
    docs/
      CONSTITUTION.md          Universal hard rules. The real base. Copied as-is.
      CODING-STANDARDS.md      Backend and general code standards.
      CODING-STANDARDS-FRONTEND.md   React, Next.js, Tailwind standards.
      LIBRARY-DOCS.md          Per-project list of libraries and live docs URLs.
    config/
      eslint.config.mjs        ESLint config enforcing the checkable standards.
      .prettierrc.json         Prettier config.
      LINT-SETUP.md            How to install the lint setup and wire the gate.

## How the files relate

CONSTITUTION.md is the base. It holds the rules that are true in every
project: no em dashes, no invented facts, plan before coding, document every
task, and so on. It is copied unchanged into each project.

CLAUDE.md is NOT the base. It is written fresh for each project and describes
that one project: what it is, who its output is for, its specific rules and
quality gates. It imports the constitution with a line reading
`@docs/CONSTITUTION.md` instead of restating those rules. The version here is
a skeleton with the wiring in place and the project parts left blank.

CODING-STANDARDS.md is copied and then adjusted to the project's stack.

PROGRESS.md and LEARNINGS.md are per-project logs. Claude appends to them.
Claude never edits the three rule files. Candidate rule changes go to
LEARNINGS.md, and a human decides what graduates into the rule files.

## Starting a new project

1. Copy the contents of this base into the new repository.
2. Rewrite CLAUDE.md for the project. Fill in the bracketed sections, write
   the project rules and quality gates, delete the skeleton notes.
3. Keep the coding standards file or files that match the stack.
   docs/CODING-STANDARDS.md is backend and general code.
   docs/CODING-STANDARDS-FRONTEND.md is React, Next.js, Tailwind. A
   backend-only project deletes the front-end file, a front-end-only project
   deletes the generic one, a full-stack project keeps both. Update CLAUDE.md's
   required-reading imports to match.
4. Edit docs/LIBRARY-DOCS.md to list only the libraries this project uses.
   Confirm each docs URL returns a real, useful page before adding it.
5. For a front-end project, install the lint setup. See config/LINT-SETUP.md.
   This makes the checkable standards a real gate, not just a document.
6. Leave docs/CONSTITUTION.md alone. It is shared and unchanged.
7. Reset PROGRESS.md and LEARNINGS.md to a clean first entry.
8. Commit everything, including .claude/settings.json. Do not commit
   .claude/settings.local.json.

## Important to understand

CLAUDE.md and CONSTITUTION.md are guidance, strong guidance, not hard
enforcement. For any rule that genuinely cannot be broken, back it with
tooling: linters, formatters, pre-commit hooks, CI. A dash check in the
linter, for example. The markdown sets intent. The tooling makes it hold.

Each project gets its own copy of these files. If the constitution is
improved later, existing projects do not update automatically. They are
snapshots. When a fix matters, copy the updated docs/CONSTITUTION.md into the
affected repos. This is deliberate. The constitution should change rarely.

Plan mode is set in .claude/settings.json with `defaultMode: "plan"` inside
the `permissions` object. On Windows, some Claude Code versions have not
applied this at session start. If a developer is not in plan mode, they cycle
to it with Shift+Tab. Confirm the behavior against the installed version.

## Library documentation, why a file and not an MCP

docs/LIBRARY-DOCS.md lists each library the project uses and a URL for its
current documentation. Claude fetches the URL on demand before writing code
against a listed library, so API signatures come from current docs, not
memory. This is deliberately a committed file, not an MCP server: it travels
with the repo, needs no per-developer setup, and costs nothing on sessions
that do not touch a listed library. A project only lists what it uses, so
"use it if relevant, ignore it if not" needs no conditional logic. The list
being accurate is the whole mechanism.
