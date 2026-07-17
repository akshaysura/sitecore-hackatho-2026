# ai-history

This directory captures Claude Code prompts, file edits, and (optionally) responses made against this repository. It's committed to git on purpose. PR reviewers can see what prompts produced the diff, and six months from now you can answer "what prompt generated this component?"

## Layout

```
ai-history/
  YYYY-MM-DD/
    {session-id}__{user}__{host}.jsonl
```

One file per Claude Code session. Each line is a JSON object: a prompt, a tool call (file write/edit), or a final response. Reading a file top-to-bottom replays the session in order. Every entry is stamped with the mode it was captured under, so mixed-mode history (if you ever change modes mid-project) is still self-describing.

## Modes

What gets logged is controlled by `.claude/ai-history.config.json`:

| Mode       | Prompt | File paths | File content | Response |
|------------|--------|------------|--------------|----------|
| `minimal`  | yes    | yes        | no           | no       |
| `standard` | yes    | yes        | no           | yes      |
| `full`     | yes    | yes        | yes          | yes      |

**`standard` is the default and the right choice for most repos.** The file content already lives in git, so duplicating it here just bloats the log. Captures everything you need to search "what was asked, what files got touched, what did Claude say back."

**`minimal`** is the lightest option. Use it for client repos where you want a paper trail of what was asked of the AI without storing the AI's prose responses. Smallest footprint.

**`full`** captures everything including the actual content Claude wrote. Useful if you want to see exactly what was generated even after the file is edited or deleted. Larger logs.

To change mode, edit `.claude/ai-history.config.json` and set `"mode"` to one of the three values. Takes effect on the next prompt.

## Searching

Find every session that mentions a component, function, or file name:

```bash
grep -rl "EpisodeList" ai-history/
```

Read a specific session end-to-end:

```bash
cat ai-history/2026-04-30/a4f9b2c1__akshay__akshay-win.jsonl | jq .
```

Pull just the prompts from a date:

```bash
cat ai-history/2026-04-30/*.jsonl | jq 'select(.type=="prompt") | .prompt'
```

Find every session that touched a specific file:

```bash
grep -rl '"file_path".*"src/components/EpisodeList' ai-history/
```

## What's redacted

The hook scripts run a regex pass to redact obvious secrets (API keys, bearer tokens, JWTs, AWS keys, connection-string passwords, long hex strings) before writing. The redaction is best-effort, not a guarantee. Treat this directory as you would any other source-controlled file: don't paste raw secrets into prompts, and review before pushing if you're unsure.

To extend redaction, edit the `SECRET_PATTERNS` array in `.claude/hooks/_lib.mjs`.

## Disabling

Delete or rename `.claude/settings.json`, or remove the hooks block from it. Existing history stays in git; nothing new gets written.

## Why this exists

Three goals:
1. Audit — what prompts ran against this codebase, by whom, when.
2. Memory — searchable record of what was decided and why.
3. Provenance — link a generated component back to the prompt that made it.

Decision: this engagement opted into history capture. If a future engagement chooses not to capture, this directory simply won't exist in that repo.
