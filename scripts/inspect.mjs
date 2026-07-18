// Structure probe. Usage: node scripts/inspect.mjs <cache-file> [sectionKeyword]
import { readFile } from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";

const file = process.argv[2];
const keyword = (process.argv[3] || "").toLowerCase();
const html = await readFile(path.join("scratch", "html", file), "utf8");
const $ = cheerio.load(html);

const content = $(".entry-content").length
  ? $(".entry-content")
  : $("main, article, body").first();

console.warn("=== HEADINGS ===");
content.find("h1,h2,h3,h4").each((_, el) => {
  const t = $(el).text().replace(/\s+/g, " ").trim();
  if (t) console.warn(`${el.tagName}: ${t.slice(0, 90)}`);
});

console.warn("\n=== IMG src basenames (count) ===");
const imgs = {};
content.find("img").each((_, el) => {
  const src = $(el).attr("src") || $(el).attr("data-src") || "";
  const base = src.split("/").pop() || src;
  imgs[base] = (imgs[base] || 0) + 1;
});
for (const [b, c] of Object.entries(imgs)
  .sort((a, z) => z[1] - a[1])
  .slice(0, 25)) {
  console.warn(`${c}x  ${b}`);
}

if (keyword) {
  console.warn(`\n=== SECTION containing "${keyword}" ===`);
  const h = content
    .find("h1,h2,h3,h4")
    .filter((_, el) => $(el).text().toLowerCase().includes(keyword))
    .first();
  if (h.length) {
    // Print the heading and following siblings until the next heading.
    let node = h;
    let out = "";
    for (let i = 0; i < 12 && node.length; i++) {
      out += $.html(node) + "\n";
      node = node.next();
      if (node.is("h1,h2,h3,h4")) break;
    }
    console.warn(out.slice(0, 2600));
  } else {
    console.warn("(heading not found)");
  }
}
