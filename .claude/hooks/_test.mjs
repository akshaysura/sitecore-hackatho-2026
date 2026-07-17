#!/usr/bin/env node
// Standalone test: runs all three hooks across all three modes and verifies
// that each mode captures exactly what it's supposed to.
// Run from the repo root: node .claude/hooks/_test.mjs

import { spawnSync } from "child_process";
import { readFileSync, writeFileSync, rmSync, existsSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, "..", "..");
const historyDir = join(repoRoot, "ai-history");
const configPath = join(repoRoot, ".claude", "ai-history.config.json");

const originalConfig = readFileSync(configPath, "utf-8");

function setMode(mode) {
  writeFileSync(configPath, JSON.stringify({ mode }, null, 2));
}

function restoreConfig() {
  writeFileSync(configPath, originalConfig);
}

function runHook(scriptName, input) {
  const result = spawnSync("node", [join(__dirname, scriptName)], {
    input: JSON.stringify(input),
    encoding: "utf-8",
    cwd: repoRoot,
  });
  if (result.status !== 0) {
    console.error(`  FAIL: ${scriptName} exited ${result.status}`);
    console.error(`  stderr: ${result.stderr}`);
    return false;
  }
  return true;
}

function findLatestSessionFile(sessionId) {
  if (!existsSync(historyDir)) return null;
  const dates = readdirSync(historyDir).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  for (const date of dates.sort().reverse()) {
    const dir = join(historyDir, date);
    const files = readdirSync(dir).filter((f) => f.startsWith(sessionId));
    if (files.length) return join(dir, files[0]);
  }
  return null;
}

function readEntries(file) {
  if (!file) return [];
  return readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

const fakePromptInput = (sessionId) => ({
  session_id: sessionId,
  prompt: "Build me an EpisodeList component. My API key is sk-ant-api03-FAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKE-test123 and should be redacted.",
  cwd: repoRoot,
});

const fakeToolInput = (sessionId) => ({
  session_id: sessionId,
  tool_name: "Write",
  tool_input: {
    file_path: "src/components/EpisodeList.tsx",
    content: "export function EpisodeList() { return <div>episodes</div>; }",
  },
  tool_response: { success: true },
  cwd: repoRoot,
});

const fakeStopInput = (sessionId) => ({
  session_id: sessionId,
  transcript_path: "/nonexistent/path.jsonl",
  cwd: repoRoot,
});

let allPassed = true;

function check(label, condition) {
  const status = condition ? "PASS" : "FAIL";
  console.log(`    ${status}: ${label}`);
  if (!condition) allPassed = false;
}

function testMode(mode, expectations) {
  console.log(`\n--- Mode: ${mode} ---`);
  setMode(mode);
  const sessionId = `test-${mode}-${Date.now()}`;

  runHook("log-prompt.mjs", fakePromptInput(sessionId));
  runHook("log-tool.mjs", fakeToolInput(sessionId));
  runHook("log-response.mjs", fakeStopInput(sessionId));

  const file = findLatestSessionFile(sessionId);
  if (!file) {
    console.error(`  FAIL: no log file written for session ${sessionId}`);
    allPassed = false;
    return;
  }

  const entries = readEntries(file);
  const types = entries.map((e) => e.type);
  console.log(`  Wrote ${entries.length} entries: ${types.join(", ")}`);

  // Expectations
  check(`captures prompt`, types.includes("prompt") === expectations.prompt);
  check(`captures tool entry`, types.includes("tool") === expectations.tool);
  check(`captures response`, types.includes("response") === expectations.response);

  if (expectations.tool) {
    const toolEntry = entries.find((e) => e.type === "tool");
    check(`tool entry has file_path`, !!toolEntry.file_path);
    if (expectations.fileContent) {
      check(`tool entry has content (full mode)`, !!toolEntry.content);
    } else {
      check(`tool entry omits content (${mode} mode)`, !toolEntry.content);
    }
  }

  // Redaction always applies
  const fullLog = readFileSync(file, "utf-8");
  check(`secret redacted`, !fullLog.includes("sk-ant-api03-FAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKE"));
  check(`mode field stamped on entries`, entries.every((e) => e.mode === mode));

  rmSync(file);
}

console.log("Testing ai-history hooks across all three modes...");

try {
  testMode("minimal", {
    prompt: true,
    tool: true,
    response: false,
    fileContent: false,
  });

  testMode("standard", {
    prompt: true,
    tool: true,
    response: true,
    fileContent: false,
  });

  testMode("full", {
    prompt: true,
    tool: true,
    response: true,
    fileContent: true,
  });
} finally {
  restoreConfig();
}

console.log("\n" + (allPassed ? "All checks passed." : "Some checks FAILED."));
process.exit(allPassed ? 0 : 1);
