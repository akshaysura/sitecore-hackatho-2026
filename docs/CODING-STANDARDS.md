# Coding Standards

How code in this repository must be written. This file is copied from the
base and adjusted per project. If a project uses a different stack, edit the
relevant sections. Code that does not meet these standards is not complete.

The constitution still applies on top of everything here. See
docs/CONSTITUTION.md.

## General

- Match the style of the surrounding code. Consistency within a file beats
  personal preference.
- Small, focused changes. One concern per commit.
- No dead code, no commented-out blocks left behind, no unused imports.
- No secrets, keys, or connection strings in source. Use configuration and
  environment variables.
- Handle errors explicitly. Do not swallow exceptions silently.
- Public behavior changes come with tests.

## Naming

- Names say what a thing is or does. No abbreviations that a new reader would
  have to guess.
- No filler in names: avoid Manager, Helper, Util, Data, Info unless the name
  is genuinely accurate.

## Comments

- Comment why, not what. The code already says what.
- No em dashes or en dashes in comments. See the constitution.
- Remove a comment when the code it describes changes. A stale comment is
  worse than none.

## .NET and C#

- Target the .NET version already pinned in the project file. Do not bump it
  without raising it first.
- Follow standard C# conventions: PascalCase for types, methods, and
  properties; camelCase for locals and parameters; an I prefix on interfaces.
- Prefer async/await for I/O. Do not block on async code with .Result or
  .Wait().
- Use dependency injection. Do not new up services that should be injected.
- Dispose what implements IDisposable, with using where it fits.
- Keep methods short enough to read without scrolling. Extract when they grow.
- Nullable reference types stay enabled. Do not suppress warnings to silence
  them; fix the cause.

## Sitecore specifics

- Do not hardcode item IDs or paths in code. Use configuration, settings
  items, or generated constants.
- Respect the separation between content, templates, and code. Schema changes
  are tracked and serialized, not made by hand in production.
- Be explicit about database context: master versus web. Do not assume.
- Long-running or scheduled work belongs in the right place (agents, jobs),
  not in a request thread.
- Test with a realistic content tree, not only an empty one.

## Front-end work (React, Next.js, Tailwind)

This file covers backend and general code. Front-end component work has its
own detailed standard in docs/CODING-STANDARDS-FRONTEND.md. A front-end
project imports that file from its CLAUDE.md instead of this one. Do not
restate React rules here; the front-end file is the source of truth for them.

If a project is backend-only and uses no React, ignore the front-end file.

## Formatting

- Formatting is enforced by the project formatter, not by hand. Run it before
  committing.
- Do not mix a formatting-only change into a behavior change. Separate commits.

## Tests

- A bug fix comes with a test that fails before the fix and passes after.
- Tests are deterministic. No reliance on time, ordering, or network unless
  that is the thing under test.
- Test names describe the scenario and the expected result.

## Before a change is considered done

- It builds with no new warnings.
- The formatter and linter pass, including the dash and banned-phrase checks.
- Tests pass.
- PROGRESS.md has an entry. See the constitution.
