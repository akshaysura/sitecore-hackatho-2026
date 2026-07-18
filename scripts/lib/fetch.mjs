// Caching fetch. Raw HTML is written once to scratch/html and reused on later
// runs so re-parsing does not re-hit the live site.
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { BASE } from "./pages.mjs";

const HTML_DIR = path.join("scratch", "html");

function fileFor(urlPath) {
  const slug = urlPath.replace(/^\/+|\/+$/g, "").replace(/\//g, "__") || "home";
  return path.join(HTML_DIR, `${slug}.html`);
}

export async function cachedHtml(urlPath) {
  await mkdir(HTML_DIR, { recursive: true });
  const file = fileFor(urlPath);
  if (existsSync(file)) {
    return readFile(file, "utf8");
  }
  const res = await fetch(BASE + urlPath, {
    headers: { "user-agent": "sitecore-hackathon-migration" },
  });
  if (!res.ok) {
    throw new Error(`Fetch ${urlPath} failed: HTTP ${res.status}`);
  }
  const html = await res.text();
  await writeFile(file, html);
  return html;
}

export async function download(url, destPath) {
  await mkdir(path.dirname(destPath), { recursive: true });
  const res = await fetch(url, {
    headers: { "user-agent": "sitecore-hackathon-migration" },
  });
  if (!res.ok) {
    throw new Error(`Download ${url} failed: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(destPath, buf);
  return buf.length;
}
