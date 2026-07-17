// Shared helpers for ai-history hooks.
// Pure Node.js, no dependencies, works on Windows / Mac / Linux.

import { appendFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join } from "path";
import { execSync } from "child_process";
import { hostname, userInfo } from "os";

// Patterns that look like secrets. Add to this list as you encounter new ones.
// Order matters loosely: more specific first.
const SECRET_PATTERNS = [
  // Anthropic
  /sk-ant-[A-Za-z0-9_\-]{20,}/g,
  // Generic OpenAI / sk- prefixed
  /sk-[A-Za-z0-9]{20,}/g,
  // GitHub tokens
  /gh[pousr]_[A-Za-z0-9]{30,}/g,
  // Bearer tokens
  /Bearer\s+[A-Za-z0-9_\-\.=]+/gi,
  // AWS access keys
  /AKIA[0-9A-Z]{16}/g,
  // Azure / generic connection strings with passwords
  /(Password|Pwd)\s*=\s*[^;"\s]+/gi,
  // JWT-ish tokens (three base64 segments separated by dots)
  /eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}/g,
  // Sitecore-ish client secrets in URLs or query strings
  /client_secret=[^&\s"']+/gi,
  // Long hex strings that look like API keys (32+ hex chars)
  /\b[a-f0-9]{40,}\b/gi,
];

const SECRET_REPLACEMENT = "[REDACTED]";

// ---- Mode handling --------------------------------------------------------

const VALID_MODES = ["minimal", "standard", "full"];
const DEFAULT_MODE = "standard";
const DEFAULT_TRUNCATE = 20000;

let _config = null;

export function loadConfig(cwd) {
  if (_config) return _config;
  const configPath = join(cwd || process.cwd(), ".claude", "ai-history.config.json");
  let parsed = {};
  try {
    if (existsSync(configPath)) {
      parsed = JSON.parse(readFileSync(configPath, "utf-8"));
    }
  } catch (e) {
    process.stderr.write(`[ai-history] config parse failed, using defaults: ${e.message}\n`);
  }
  let mode = parsed.mode || DEFAULT_MODE;
  if (!VALID_MODES.includes(mode)) {
    process.stderr.write(
      `[ai-history] unknown mode "${mode}", falling back to "${DEFAULT_MODE}"\n`
    );
    mode = DEFAULT_MODE;
  }
  _config = {
    mode,
    truncate: parsed._truncate_chars || DEFAULT_TRUNCATE,
  };
  return _config;
}

// What each mode captures.
// Keep this matrix tight: it's the source of truth for the three presets.
export function captureFlags(mode) {
  switch (mode) {
    case "minimal":
      return {
        prompt: true,
        filePaths: true,
        fileContent: false,
        responseText: false,
      };
    case "full":
      return {
        prompt: true,
        filePaths: true,
        fileContent: true,
        responseText: true,
      };
    case "standard":
    default:
      return {
        prompt: true,
        filePaths: true,
        fileContent: false,
        responseText: true,
      };
  }
}

// ---- Redaction ------------------------------------------------------------

export function redactSecrets(value) {
  if (value == null) return value;
  if (typeof value === "string") {
    let out = value;
    for (const pattern of SECRET_PATTERNS) {
      out = out.replace(pattern, SECRET_REPLACEMENT);
    }
    return out;
  }
  if (Array.isArray(value)) {
    return value.map(redactSecrets);
  }
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = redactSecrets(v);
    }
    return out;
  }
  return value;
}

// ---- Stdin / git / user ---------------------------------------------------

export async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf-8");
}

export function gitInfo(cwd) {
  const run = (cmd) => {
    try {
      return execSync(cmd, { cwd, stdio: ["ignore", "pipe", "ignore"] })
        .toString()
        .trim();
    } catch {
      return null;
    }
  };
  return {
    branch: run("git rev-parse --abbrev-ref HEAD"),
    commit: run("git rev-parse --short HEAD"),
    dirty: run("git status --porcelain") ? true : false,
  };
}

export function userHost() {
  let user = "unknown";
  try {
    user = userInfo().username || process.env.USER || process.env.USERNAME || "unknown";
  } catch {
    user = process.env.USER || process.env.USERNAME || "unknown";
  }
  return { user, host: hostname() };
}

// ---- File handling --------------------------------------------------------

export function ensureDir(path) {
  if (!existsSync(path)) mkdirSync(path, { recursive: true });
}

// Returns the path to today's session file, creating directories as needed.
// Filename: {sessionId}__{user}__{host}.jsonl
export function sessionFilePath(sessionId, cwd) {
  const date = new Date().toISOString().split("T")[0];
  const baseDir = join(cwd || process.cwd(), "ai-history", date);
  ensureDir(baseDir);
  const { user, host } = userHost();
  const safe = (s) => String(s).replace(/[^A-Za-z0-9_\-]/g, "-");
  const sid = safe(sessionId || "no-session");
  return join(baseDir, `${sid}__${safe(user)}__${safe(host)}.jsonl`);
}

export function appendEntry(sessionId, entry, cwd) {
  const cfg = loadConfig(cwd);
  const path = sessionFilePath(sessionId, cwd);
  const { user, host } = userHost();
  const enriched = {
    ts: new Date().toISOString(),
    user,
    host,
    mode: cfg.mode,
    ...entry,
  };
  // Best-effort: never break Claude Code if logging fails.
  try {
    appendFileSync(path, JSON.stringify(redactSecrets(enriched)) + "\n", "utf-8");
  } catch (e) {
    process.stderr.write(`[ai-history] log failed: ${e.message}\n`);
  }
}

// Truncate large strings so we don't bloat the log with massive file dumps.
export function truncate(value, limit) {
  if (typeof value !== "string") return value;
  const cap = limit || DEFAULT_TRUNCATE;
  if (value.length <= cap) return value;
  return value.slice(0, cap) + `\n...[truncated ${value.length - cap} chars]`;
}
