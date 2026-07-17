# ai-history kit for Claude Code

Drop-in prompt/output logging for any repo where you want an audit trail of Claude Code sessions. Three capture modes so you can match the level of detail to the engagement.

## Install

From the root of the target repo:

1. Copy `.claude/settings.json`, `.claude/ai-history.config.json`, and `.claude/hooks/` into the repo's `.claude/` directory.
   - If `.claude/settings.json` already exists, merge the `hooks` block instead of overwriting.
2. Copy `ai-history/README.md` into the repo, creating the `ai-history/` directory.
3. Pick a mode in `.claude/ai-history.config.json` (default is `standard`, which is right for most cases).
4. Commit:
   ```
   git add .claude ai-history
   git commit -m "chore: enable ai-history capture"
   ```

## Modes at a glance

| Mode       | Prompt | File paths | File content | Response | Use when                                            |
|------------|--------|------------|--------------|----------|-----------------------------------------------------|
| `minimal`  | yes    | yes        | no           | no       | Client repos, lightest footprint                    |
| `standard` | yes    | yes        | no           | yes      | **Default.** Konabos internal repos, most projects  |
| `full`     | yes    | yes        | yes          | yes      | When you want the exact code Claude wrote captured  |

The `standard` default skips file content because it's already in git. Set mode in `.claude/ai-history.config.json`.

## Verify it works (before relying on it)

From the repo root:

```
node .claude/hooks/_test.mjs
```

Tests all three modes, verifies what each captures, and confirms secret redaction. Expected output ends with `All checks passed.` Cleans up after itself.

## What gets captured

In `standard` mode (the default):
- Every prompt you submit, with git branch and commit at submit time
- Every Write/Edit/MultiEdit tool call, with file path (no content)
- Claude's final text response per turn

Each entry includes `user`, `host`, `ts`, `mode`, and `session`. Cross-developer/cross-machine attribution is automatic.

## Files

```
.claude/
  settings.json                  # Wires the hooks to lifecycle events
  ai-history.config.json         # Mode + tunables. Edit this to change behaviour.
  hooks/
    _lib.mjs                     # Shared helpers: config, redaction, git, paths
    _test.mjs                    # Standalone test harness (all three modes)
    log-prompt.mjs               # UserPromptSubmit handler
    log-tool.mjs                 # PostToolUse handler (Write/Edit/MultiEdit)
    log-response.mjs             # Stop handler
ai-history/
  README.md                      # Explains the directory to future devs
```

## Per-engagement decision

This kit is opt-in per repo. Default rules of thumb:

- Konabos internal repos: install with `standard` mode by default
- Client repos: ask the client first; `minimal` mode is the lightest option to offer
- Mixed-IP partner work: explicit conversation, document the answer in the repo's main README
- Regulated industries: ask before turning on at all; if approved, `minimal` is usually the right level

Once installed, removing it later requires a git history rewrite to fully scrub. So the decision is really "from day one or never."

## Limits and caveats

- **Redaction is best-effort.** The regex list catches common secret formats. Novel formats will slip through. Don't paste raw secrets into prompts.
- **Large content is truncated** at ~20,000 characters per field (configurable via `_truncate_chars` in the config). Adjust if you need more.
- **Hook failures are silent.** If a hook script throws, it logs to stderr and exits 0. Logging must never block the agent.
- **`.claude/` and `ai-history/` should both be committed.** The `.gitignore` should not exclude them.

## Extending

The most common tweaks:

- **Switch modes** by editing `.claude/ai-history.config.json`. Takes effect on the next prompt.
- **Add secret patterns** to `SECRET_PATTERNS` in `_lib.mjs` as you encounter new formats.
- **Adjust truncation** via `_truncate_chars` in the config.
- **Log shell commands** by adding a `Bash` matcher to the `PostToolUse` block in `settings.json`. Be cautious — this can capture a lot of noise.
