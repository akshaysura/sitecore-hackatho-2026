// Extract every raw country string across all year pages, deduped, with the
// years each appears in. This is the universe the canonical map must cover.
import { readFile } from "node:fs/promises";
import * as cheerio from "cheerio";
import { YEAR_PAGES } from "./lib/pages.mjs";

const raw = new Map(); // rawString -> Set(years)

function add(s, year) {
  const v = s.replace(/ /g, " ").replace(/\s+/g, " ").trim();
  if (!v) return;
  if (!raw.has(v)) raw.set(v, new Set());
  raw.get(v).add(year);
}

for (const [year, urlPath] of Object.entries(YEAR_PAGES)) {
  const slug = urlPath.replace(/^\/+|\/+$/g, "");
  const html = await readFile(`scratch/html/${slug}.html`, "utf8");
  const $ = cheerio.load(html);
  // older generation
  $("li.row-price").each((_, el) => add($(el).text(), year));
  // rtin generation
  $(".rtin-designation").each((_, el) => add($(el).text(), year));
}

const sorted = [...raw.entries()].sort((a, z) => a[0].localeCompare(z[0]));
console.warn(`# ${sorted.length} unique raw country strings\n`);
for (const [s, years] of sorted) {
  console.warn(`${s}\t[${[...years].sort().join(",")}]`);
}
