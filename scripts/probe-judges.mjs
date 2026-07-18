// Reconcile judges against cached raw HTML for 2014 to 2020. Prints the count
// found in the Judges section, the leaf-li names, and any ambiguity.
import { readFile } from "node:fs/promises";
import * as cheerio from "cheerio";

const YEARS = {
  2014: "first-ever-sitecore-hackathon",
  2015: "sitecore-hackathon-2015",
  2016: "sitecore-hackathon-2016",
  2017: "sitecore-hackathon-2017",
  2018: "sitecore-hackathon-2018",
  2019: "sitecore-hackathon-2019",
  2020: "sitecore-hackathon-2020",
};

function judgeSection($) {
  // Marker: an element whose own text is exactly "Judges" (any tag).
  const marker = $("*")
    .filter((_, el) => {
      const own = $(el).clone().children().remove().end().text().trim();
      return /^judges$/i.test(own);
    })
    .first();
  if (!marker.length) return null;
  // Collect following siblings until the next section title.
  const nodes = [];
  let node = marker.next();
  for (let i = 0; i < 12 && node.length; i++) {
    if (node.hasClass("stack-title") || node.hasClass("stack-pricing")) break;
    if (node.find("ul.price-list").length) break;
    nodes.push(node);
    node = node.next();
  }
  return nodes;
}

for (const [year, slug] of Object.entries(YEARS)) {
  const $ = cheerio.load(await readFile(`scratch/html/${slug}.html`, "utf8"));
  const nodes = judgeSection($);
  const names = [];
  if (nodes) {
    for (const n of nodes) {
      n.find("li").each((_, li) => {
        const $li = $(li);
        if ($li.find("li").length) return; // group header, not a leaf name
        const raw = $li
          .clone()
          .children("a, img")
          .remove()
          .end()
          .text()
          .replace(/[–—-]\s*$/, "")
          .replace(/\s+/g, " ")
          .trim();
        if (raw && raw.length < 60 && !/^(community|sitecore)\b/i.test(raw)) {
          names.push(raw);
        }
      });
    }
  }
  console.warn(
    `\n${year}: section=${nodes ? "found" : "MISSING"} leafNames=${names.length}`,
  );
  names.forEach((n) => console.warn(`   ${n}`));
}
