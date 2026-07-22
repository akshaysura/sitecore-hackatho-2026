/* eslint-disable no-console */
// Dump the structure of a source page's .entry-content: each block-ish element
// with its tag, a text snippet, any <strong> lead, and any links. Read-only.
import { readFile } from "node:fs/promises";
import * as cheerio from "cheerio";

const file = process.argv[2];
const limit = Number(process.argv[3] || 30);
const $ = cheerio.load(await readFile(file, "utf8"));
const root = $(".entry-content").length ? $(".entry-content") : $("body");
const clean = (s) => (s || "").replace(/\s+/g, " ").trim();

let n = 0;
root.children().each((_, el) => {
  if (n >= limit) return;
  const $el = $(el);
  const tag = el.tagName;
  const strong = clean($el.find("strong,b").first().text());
  const links = $el
    .find("a[href]")
    .map((_, a) => $(a).attr("href"))
    .get()
    .filter((h) => /^http/.test(h))
    .slice(0, 3);
  const txt = clean($el.text()).slice(0, 90);
  if (!txt && !links.length) return;
  n++;
  console.log(`[${tag}] strong="${strong.slice(0, 55)}" | ${txt}`);
  if (links.length) console.log(`      links: ${links.join("  ")}`);
});
console.log(
  `\n(${n} blocks shown; entry-content children: ${root.children().length})`,
);
