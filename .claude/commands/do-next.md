If you are the reviewer in this session, stop and tell me.

Read .ai/next.md and .ai/handoff.md.

Before anything else, check that the review is current. If .ai/handoff.md does not exist, this is the first round of the task: require that .ai/next.md has a `Round:` line, skip the staleness cross-check, and continue. Otherwise, if .ai/next.md has no `Round:` or `Reviews handoff time:` line, or .ai/handoff.md has no `Round:` or `Time:` line, stop and say which header is missing. If next.md's `Round:` does not equal handoff.md's `Round:`, or next.md's `Reviews handoff time:` does not equal handoff.md's `Time:`, stop and say the review is stale, showing both values.

Then find the heading "Files changed by reviewer build (safe to restore)". If the heading is missing entirely, stop and tell me the reviewer did not follow the report format. If it says "None", continue to the next prompt section.

Otherwise, cross-check it against the list of changed files in .ai/handoff.md. If any file appears in both, do not restore anything: show me the files that overlap and stop.

If there is no overlap, show me the safe-to-restore list exactly as written and wait for me to confirm. After I confirm, run `git restore` on exactly those files and nothing else.

Then carry out the next prompt section. If anything in it is unclear or seems wrong, stop and say so instead of guessing.
