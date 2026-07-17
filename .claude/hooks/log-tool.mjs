#!/usr/bin/env node
// Logs Write/Edit/MultiEdit tool calls.
// File paths captured in all modes. File content captured only in 'full' mode.

import { readStdin, appendEntry, truncate, loadConfig, captureFlags } from "./_lib.mjs";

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

  if (!flags.filePaths) {
    process.exit(0);
  }

  const session = input.session_id || input.sessionId || "no-session";
  const toolName = input.tool_name || "unknown";
  const toolInput = input.tool_input || {};

  const filePath =
    toolInput.file_path ||
    toolInput.path ||
    toolInput.filePath ||
    null;

  const entry = {
    type: "tool",
    session,
    tool: toolName,
    file_path: filePath,
  };

  // In 'full' mode, also capture what was actually written or changed.
  // In 'minimal' and 'standard', the file content lives in git and we don't duplicate it.
  if (flags.fileContent) {
    entry.content = truncate(toolInput.content || toolInput.new_content || "", cfg.truncate);
    entry.old_string = truncate(toolInput.old_string || "", cfg.truncate);
    entry.new_string = truncate(toolInput.new_string || "", cfg.truncate);
    entry.edits = toolInput.edits ? truncate(JSON.stringify(toolInput.edits), cfg.truncate) : null;
  }

  appendEntry(session, entry, cwd);

  process.exit(0);
})().catch(() => process.exit(0));
