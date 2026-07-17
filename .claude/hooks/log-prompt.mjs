#!/usr/bin/env node
// Logs every user prompt as it's submitted, before Claude sees it.
// Captured in all modes (minimal/standard/full).

import { readStdin, appendEntry, gitInfo, truncate, loadConfig, captureFlags } from "./_lib.mjs";

(async () => {
  const raw = await readStdin();
  let input = {};
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0);
  }

  const cwd = input.cwd || process.cwd();
  const cfg = loadConfig(cwd);
  const flags = captureFlags(cfg.mode);

  if (!flags.prompt) {
    // Reserved for future modes that suppress prompts.
    process.exit(0);
  }

  const session = input.session_id || input.sessionId || "no-session";
  const prompt = input.prompt || input.user_prompt || "";

  appendEntry(
    session,
    {
      type: "prompt",
      session,
      prompt: truncate(prompt, cfg.truncate),
      git: gitInfo(cwd),
      cwd,
    },
    cwd
  );

  process.exit(0);
})().catch(() => process.exit(0));
