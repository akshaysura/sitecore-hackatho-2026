// Wholesale archive of every embedded content image before DNS cutover. Pulls
// all <img> in the content of the migrated pages (year, winners, submissions,
// rules) to public/media/{bucket}/, minus the fallback hexagon and social
// icons. Being over-inclusive is the point: a kept image costs a few hundred
// KB, a missed one is gone once WordPress is switched off.
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import {
  BASE,
  YEAR_PAGES,
  WINNERS_PAGES,
  SUBMISSION_PAGES,
} from "./lib/pages.mjs";

const SKIP =
  /Hackathon-2020-Thumb\.png|twitter\.png|linkedin\.png|gravatar|wp-includes|\/emoji\/|s\.w\.org|^data:/i;

// Every content page mapped to a per-year (or named) bucket.
const pages = [];
for (const [y, u] of Object.entries(YEAR_PAGES)) pages.push([u, y]);
for (const [y, u] of Object.entries(WINNERS_PAGES)) pages.push([u, y]);
for (const [y, u] of Object.entries(SUBMISSION_PAGES)) pages.push([u, y]);
pages.push(["/official-rules-2015/", "2015"]);
pages.push(["/official-rules-2016/", "2016"]);
pages.push(["/official-rules-2017/", "2017"]);
pages.push(["/official-rules/", "rules"]);

function cacheFile(urlPath) {
  const slug = urlPath.replace(/^\/+|\/+$/g, "").replace(/\//g, "__") || "home";
  return path.join("scratch", "html", `${slug}.html`);
}

const pulled = {};
const failed = [];
const seen = new Set();

for (const [urlPath, bucket] of pages) {
  const file = cacheFile(urlPath);
  if (!existsSync(file)) {
    console.error(`no cache for ${urlPath}`);
    continue;
  }
  const $ = cheerio.load(await readFile(file, "utf8"));
  const srcs = new Set();
  $(".entry-content img").each((_, el) => {
    const raw = $(el).attr("src") || $(el).attr("data-src") || "";
    if (!raw || SKIP.test(raw)) return;
    let abs;
    try {
      abs = new URL(raw, BASE).href;
    } catch {
      return;
    }
    srcs.add(abs);
  });
  for (const url of srcs) {
    const base = url.split("/").pop().split("?")[0];
    const key = `${bucket}/${base}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const dest = path.join("public", "media", bucket, base);
    if (existsSync(dest)) {
      (pulled[bucket] ||= []).push(base + " (cached)");
      continue;
    }
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "sitecore-hackathon-migration" },
      });
      if (!res.ok) {
        failed.push(`${url} -> HTTP ${res.status}`);
        continue;
      }
      await mkdir(path.dirname(dest), { recursive: true });
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      (pulled[bucket] ||= []).push(base);
    } catch (err) {
      failed.push(`${url} -> ${err.message}`);
    }
  }
}

console.warn("=== pulled per bucket ===");
let total = 0;
for (const b of Object.keys(pulled).sort()) {
  console.warn(`${b}: ${pulled[b].length}`);
  total += pulled[b].length;
}
console.warn(`total: ${total}`);
console.warn(`\n=== failed / 404 on live site (${failed.length}) ===`);
failed.forEach((f) => console.warn("  " + f));
