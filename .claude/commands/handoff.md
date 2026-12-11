If you are the reviewer in this session, stop and tell me.

## Header and log

Get the local time by running `date "+%Y-%m-%d %H:%M:%S %z"` through the Bash tool, not PowerShell, where `date` is `Get-Date` and prints a different format. Use that exact string wherever a time is written below.

Before you overwrite .ai/handoff.md, read its `Round:` line. The new round is 1 if the file does not exist, otherwise that value plus 1. If the file exists but has no `Round:` line, use 1.

Start .ai/handoff.md with exactly these lines:

    Time: <local time>
    Round: <round>
    Branch: <git branch --show-current>
    Commit: <git rev-parse --short HEAD>

Then append one line to .ai/log.md (create it if missing):

    <local time> | handoff | round <round> | <branch> | <commit>

## Content

Write .ai/handoff.md covering: the goal, the current branch and whether this is a CHOA fix or new component work, what you changed (files), decisions you made and why, assumptions you did not verify, anything you are unsure about, test results, and what was deployed to the webroot and how, or "not deployed". Be honest about gaps. Do not summarize away problems.
