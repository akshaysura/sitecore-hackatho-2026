/* eslint-disable no-console */
// For 2015-2019 write-ups, reconstruct each <p> with anchors shown in position,
// then flag URLs that sit INSIDE a sentence (prose text follows them) versus
// trailing/standalone links and label anchors. Read-only. Guides the narrower
// URL-cleaning rule.
import { readFile } from "node:fs/promises";
import * as cheerio from "cheerio";

const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
const LABELS =
  /^(github\s*repo|module\s*video|video|repo|blog(\s*post)?|demo|marketplace|watch(\s*video)?|link|source(\s*code)?)$/i;

const CFG = {
  2015: { file: "sitecore-hackathon-2015.html", sel: "dash" },
  2016: { file: "sitecore-hackathon-2016-team-submissions.html", sel: "dash" },
  2017: { file: "sitecore-hackathon-2017-submission-videos.html", sel: "any" },
  2018: { file: "sitecore-hackathon-2018-winning-teams.html", sel: "in" },
  2019: { file: "sitecore-hackathon-2019-winning-teams.html", sel: "in" },
};

for (const [year, cfg] of Object.entries(CFG)) {
  const $ = cheerio.load(await readFile(`scratch/html/${cfg.file}`, "utf8"));
  const root = $(".entry-content").length ? $(".entry-content") : $("body");
  const flagged = [];
  root.find("p").each((_, el) => {
    const $p = $(el);
    const strong = clean($p.find("strong,b").first().text());
    if (!strong) return;
    if (cfg.sel === "in" && !/\sin\s/i.test(strong)) return;
    // build token stream in document order
    const toks = [];
    $p.contents().each((__, node) => {
      if (node.type === "text")
        toks.push({ t: "text", v: clean($(node).text()) });
      else if (node.tagName === "a")
        toks.push({
          t: "link",
          v: clean($(node).text()),
          href: $(node).attr("href") || "",
        });
      else toks.push({ t: "text", v: clean($(node).text()) });
    });
    // find the trailing run of links/label-text/punctuation
    let cut = toks.length;
    for (let i = toks.length - 1; i >= 0; i--) {
      const k = toks[i];
      if (k.t === "link") {
        cut = i;
        continue;
      }
      const txt = (k.v || "").replace(/[|•·\-–—,.\s]+/g, " ").trim();
      if (!txt || txt.split(" ").every((w) => LABELS.test(w))) {
        cut = i;
        continue;
      }
      break;
    }
    // inline links = link tokens before the trailing run
    const inline = toks
      .slice(0, cut)
      .filter((k) => k.t === "link" && /^https?:/i.test(k.href));
    // plain-text URLs before the trailing run
    const bodyText = toks
      .slice(0, cut)
      .filter((k) => k.t === "text")
      .map((k) => k.v)
      .join(" ");
    const textUrls = bodyText.match(/https?:\/\/\S+/g) || [];
    if (inline.length || textUrls.length) {
      flagged.push({
        team: strong.slice(0, 40),
        inline: inline.map((k) => `[${k.v}](${k.href})`),
        textUrls,
      });
    }
  });
  console.log(
    `\n===== ${year}: ${flagged.length} write-ups with an INLINE url =====`,
  );
  flagged.forEach((f) => {
    console.log(`  ${f.team}`);
    f.inline.forEach((i) => console.log(`     anchor: ${i}`));
    f.textUrls.forEach((u) => console.log(`     text-url: ${u}`));
  });
}
