#!/usr/bin/env node
// Logs Claude's final response when it stops.
// Captured only in 'standard' and 'full' modes; suppressed in 'minimal'.

import { readStdin, appendEntry, truncate, loadConfig, captureFlags } from "./_lib.mjs";
import { readFileSync, existsSync } from "fs";

function lastAssistantMessage(transcriptPath) {
  if (!transcriptPath || !existsSync(transcriptPath)) return null;
  try {
    const lines = readFileSync(transcriptPath, "utf-8")
      .split("\n")
      .filter(Boolean);

    // Walk from the end, find the most recent assistant message with text content.
    for (let i = lines.length - 1; i >= 0; i--) {
      let entry;
      try {
        entry = JSON.parse(lines[i]);
      } catch {
        continue;
      }

      if (entry.type !== "assistant") continue;
      const content = entry.message?.content;
      if (!Array.isArray(content)) continue;

      const textBlocks = content
        .filter((c) => c.type === "text" && typeof c.text === "string")
        .map((c) => c.text);

      if (textBlocks.length) return textBlocks.join("\n");
    }
  } catch {
    return null;
  }
  return null;
}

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

  if (!flags.responseText) {
    // 'minimal' mode skips response logging entirely.
    process.exit(0);
  }

  const session = input.session_id || input.sessionId || "no-session";
  const transcriptPath = input.transcript_path || input.transcriptPath;
  const response = lastAssistantMessage(transcriptPath);

  appendEntry(
    session,
    {
      type: "response",
      session,
      response: truncate(response || "[no text response captured]", cfg.truncate),
    },
    cwd
  );

  process.exit(0);
})().catch(() => process.exit(0));
