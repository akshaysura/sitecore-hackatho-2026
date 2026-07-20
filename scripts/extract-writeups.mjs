/* eslint-disable no-console */
// Restore per-team module write-ups into data/years/{year}.json as Team.description
// (and Team.videoUrl where a submission video exists), joined by slug. Config-driven
// per year because the source shape differs:
//   dash-lead   strong = "Team - Module", text = description   (2015 year page, 2016 submissions)
//   team-only   strong = "Team", text = "Module Description"   (2017 submission videos)
//   in-category strong = "Team in Category", text = description (winners pages, 2018+)
// The team name is split off the lead and matched to the roster; it is never folded
// into the description. Manual prose rewrites (dashes) are declared per year and
// applied after the join, each labelled with its edit class, so the run is
// reproducible and the raw dump stays the ground truth. Reads cached HTML.
import { readFile, writeFile } from "node:fs/promises";
import * as cheerio from "cheerio";
import { slugify } from "./lib/slug.mjs";

const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Narrow URL cleaning. A trailing URL is dropped only when it stands alone after
// a completed sentence (a dangling bare link) or when it repeats the captured
// video. A URL that is grammatically attached ("... available at URL", "... here:
// URL") or that sits mid-prose with text after it is kept: stripping it would
// leave a dangling lead-in and the site, unlike the raw dump, would lose the
// reference. Returns the cleaned text and any URLs it deliberately preserved.
function cleanDescription(text, videoUrls) {
  const vids = Array.isArray(videoUrls)
    ? videoUrls
    : videoUrls
      ? [videoUrls]
      : [];
  let s = clean(text);
  const kept = [];
  let prev;
  do {
    prev = s;
    // a bare URL at the very end, right after a sentence terminator or at the start
    s = s.replace(/([.!?])\s*https?:\/\/\S+\s*$/i, "$1").trim();
    s = s.replace(/^\s*https?:\/\/\S+\s*$/i, "").trim();
    // a trailing URL identical to a captured video is redundant, drop it (with optional parens)
    for (const v of vids)
      s = s
        .replace(new RegExp("\\(?" + escapeRe(v) + "\\)?\\s*$", "i"), "")
        .trim();
  } while (s !== prev);
  const remaining = s.match(/https?:\/\/\S+/g);
  if (remaining) kept.push(...remaining);
  return {
    text: s
      .replace(/\s+/g, " ")
      .replace(/\s+([.,;:!?])/g, "$1")
      .trim(),
    kept,
  };
}
const compact = (s) => slugify(s).replace(/-/g, "");
const isVideo = (h) =>
  /youtube\.com|youtu\.be|vimeo\.com|screencast\.com/i.test(h) ||
  /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(h);

// Edit classes for the log: dash-rewrite, mechanical, reconstruction, list-to-prose.
const YEARS = {
  2015: {
    file: "sitecore-hackathon-2015.html",
    mode: "dash-lead",
    // non-team paragraphs on the page that carry a <strong> lead: the three
    // category names and the video-playlist link. They join to nothing; listed
    // here only to keep the miss report to real team misses.
    ignore: [
      "winning teams",
      "Best Sitecore Integration Module",
      "Best Business User Experience Module",
      "Best Development Experience Module",
    ],
    aliases: {
      assertisnotnullorempty:
        "assertisnotnullorempty-teamname-team-name-cant-be-null",
    },
    rewrites: [
      {
        slug: "xgreepers",
        from: "production grade solution – not to mention",
        to: "production grade solution, not to mention",
        cls: "dash-rewrite",
      },
      {
        slug: "dream-corps-reloaded",
        from: "Rich Text Comments – similar to sticky notes in word review.",
        to: "Rich Text Comments, similar to sticky notes in word review.",
        cls: "dash-rewrite",
      },
      {
        slug: "horizontal-indians",
        from: "By providing few utilities, Like: – Unlock – Power Operations – Publish Panel – Power Information",
        to: "By providing a few utilities like Unlock, Power Operations, Publish Panel, and Power Information.",
        cls: "list-to-prose",
      },
    ],
  },
  2016: {
    file: "sitecore-hackathon-2016-team-submissions.html",
    mode: "dash-lead",
    aliases: {},
    rewrites: [
      {
        slug: "the-belgian-pavement",
        from: "Sitecore Hackathon 2016 – Specialized for Habitat, how to use it",
        to: "Sitecore Hackathon 2016 (specialized for Habitat), how to use it",
        cls: "dash-rewrite",
      },
    ],
  },
  2017: {
    file: "sitecore-hackathon-2017-submission-videos.html",
    mode: "team-only",
    aliases: {},
    rewrites: [
      {
        slug: "the-eventqueue",
        from: "Gigya Comment Connector – Many clients",
        to: "Gigya Comment Connector. Many clients",
        cls: "dash-rewrite",
      },
      {
        slug: "sitecore-pink-panthers",
        from: "Extended General Link – to Add attribute for analytics tracker This extended general link",
        to: "Extended General Link, to Add attribute for analytics tracker. This extended general link",
        cls: "dash-rewrite",
      },
    ],
  },
  2018: {
    file: "sitecore-hackathon-2018-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [
      {
        slug: "santas-little-helper",
        from: "Location Map – Point of Interest Module This module allows",
        to: "Location Map, Point of Interest Module. This module allows",
        cls: "dash-rewrite",
      },
    ],
  },
  2019: {
    file: "sitecore-hackathon-2019-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [],
  },
  2022: {
    file: "sitecore-hackathon-2022-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [],
  },
  2023: {
    file: "sitecore-hackathon-2023-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [],
  },
  2024: {
    file: "sitecore-hackathon-2024-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [],
  },
  2025: {
    file: "sitecore-hackathon-2025-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [],
  },
  2026: {
    file: "sitecore-hackathon-2026-winning-teams.html",
    mode: "in-category",
    aliases: {},
    rewrites: [],
  },
};

const year = Number(process.argv[2]);
const cfg = YEARS[year];
if (!cfg) throw new Error(`no config for ${year}`);

const data = JSON.parse(await readFile(`data/years/${year}.json`, "utf8"));
const roster = data.teams;

function teamOf(strong) {
  if (cfg.mode === "dash-lead") return strong.split(/\s+[–—]\s+/)[0].trim();
  if (cfg.mode === "in-category") return strong.split(/\s+in\s+/i)[0].trim();
  return strong.trim(); // team-only
}
function moduleOf(strong) {
  if (cfg.mode === "dash-lead") {
    const parts = strong.split(/\s+[–—]\s+/);
    return parts.length > 1 ? parts.slice(1).join(" – ").trim() : "";
  }
  return "";
}

function joinSlug(lead) {
  const c = compact(lead);
  if (cfg.aliases[c]) return { slug: cfg.aliases[c] };
  const cNoTeam = c.replace(/^team/, "");
  for (const t of roster) {
    const tc = compact(t.slug);
    if (c === tc || cNoTeam === tc || c === tc.replace(/^team/, ""))
      return { slug: t.slug };
  }
  let best = null;
  for (const t of roster) {
    const tc = compact(t.slug);
    if (tc.startsWith(c.slice(0, 5)) || c.startsWith(tc.slice(0, 5))) best = t;
  }
  return {
    slug: null,
    proposed: best ? `${best.name} (${best.slug})` : "(no near match)",
  };
}

// A team may submit more than one video. Collect every distinct video URL in
// document order, reading each anchor's href AND its visible text: a few
// 2016/2017 submissions link one video but display a different one as the link
// text (a decade-old paste mismatch, e.g. Admin Mullet Reloaded). Dedupe by
// normalized video identity so an anchor whose href and text are the same video
// counts once, while two genuinely different videos are both kept. Order is
// preserved and never sorted; this is the root-cause fix for the first-link-only
// capture that dropped every team's second video.
function videoId(u) {
  const y = u.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/))([\w-]{6,})/i,
  );
  if (y) return "yt:" + y[1];
  const s = u.match(/screencast\.com\/[^\s"'<>]+/i);
  if (s) return "sc:" + s[0].toLowerCase();
  const v = u.match(/vimeo\.com\/(\d+)/i);
  if (v) return "vi:" + v[1];
  return u.replace(/\/+$/, "").toLowerCase();
}
function videosOf($p) {
  const urls = [];
  const seen = new Set();
  const add = (u) => {
    if (!u || !isVideo(u)) return;
    const id = videoId(u);
    if (seen.has(id)) return;
    seen.add(id);
    urls.push(u);
  };
  $p.find("a[href]").each((_, a) => {
    add($(a).attr("href"));
    const m = clean($(a).text()).match(/https?:\/\/[^\s"'<>]+/);
    if (m) add(m[0]);
  });
  return urls;
}

const $ = cheerio.load(await readFile(`scratch/html/${cfg.file}`, "utf8"));
const root = $(".entry-content").length ? $(".entry-content") : $("body");
const writeups = [];
root.find("p").each((_, el) => {
  const $p = $(el);
  const strong = clean($p.find("strong,b").first().text());
  if (!strong) return;
  if ((cfg.ignore || []).some((s) => strong === s || strong.startsWith(s)))
    return;
  if (cfg.mode === "in-category" && !/\sin\s/i.test(strong)) return;
  const videoUrls = videosOf($p);
  // Read the description with all anchors removed. On the winners pages the
  // links carry visible label text ("Module Video", "GitHub Repo") and on the
  // 2017 page the link text is the raw URL; either would otherwise pollute the
  // prose. The video is already captured above.
  const $clone = $p.clone();
  $clone.find("a").remove();
  const full = clean($clone.text());
  const rest = full.startsWith(strong)
    ? full.slice(strong.length).trim()
    : full.replace(strong, "").trim();
  if (!rest && !videoUrls.length) return;
  const moduleName = moduleOf(strong);
  const cleaned = cleanDescription(
    (moduleName ? moduleName + ". " : "") + rest,
    videoUrls,
  );
  writeups.push({
    teamLead: teamOf(strong),
    description: cleaned.text,
    videoUrls,
    keptUrls: cleaned.kept,
  });
});

// description and videoUrl are optional and sparse. Clear any prior value (an
// old null backfill included) so the fields are present only where this run sets
// a real value. A team the source never wrote up keeps neither key.
for (const t of roster) {
  delete t.description;
  delete t.videoUrl;
  delete t.videoUrls;
}

const misses = [];
const inlineUrlReport = [];
let matched = 0;
const joined = [];
for (const w of writeups) {
  const j = joinSlug(w.teamLead);
  if (!j.slug) {
    misses.push({ writeup: w.teamLead, proposed: j.proposed });
    continue;
  }
  const t = roster.find((x) => x.slug === j.slug);
  if (!t) {
    misses.push({
      writeup: w.teamLead,
      proposed: `alias -> ${j.slug} (not in roster!)`,
    });
    continue;
  }
  // present only where real: a video-only write-up sets videoUrl and no
  // description key; a prose-only write-up sets description and no videoUrl.
  if (w.description) t.description = w.description;
  if (w.videoUrls && w.videoUrls.length) t.videoUrls = w.videoUrls;
  if (w.keptUrls && w.keptUrls.length)
    inlineUrlReport.push({ slug: t.slug, urls: w.keptUrls });
  matched++;
  joined.push(t.slug);
}

// apply declared prose rewrites, each validated against the current text
const rewriteLog = [];
for (const r of cfg.rewrites) {
  const t = roster.find((x) => x.slug === r.slug);
  if (!t || !t.description || !t.description.includes(r.from)) {
    rewriteLog.push(`STALE rewrite (from-text not found): ${r.slug}`);
    continue;
  }
  t.description = t.description.replace(r.from, r.to);
  rewriteLog.push(`${r.cls}: ${r.slug}`);
}

await writeFile(
  `data/years/${year}.json`,
  JSON.stringify(data, null, 2) + "\n",
);

const withDesc = roster.filter((t) => t.description);
const withVid = roster.filter((t) => t.videoUrls);
const totalVideos = roster.reduce(
  (n, t) => n + (t.videoUrls ? t.videoUrls.length : 0),
  0,
);
const dashed = withDesc.filter((t) => /[–—]/.test(t.description));
console.warn(`\n===== ${year} (${cfg.mode}) =====`);
console.warn(
  `write-ups: ${writeups.length} | matched: ${matched} | misses: ${misses.length}`,
);
console.warn(
  `roster with description: ${withDesc.length}/${roster.length} | with videoUrls: ${withVid.length} | total videos: ${totalVideos}`,
);
if (rewriteLog.length)
  console.warn(`rewrites applied: ${rewriteLog.join(" | ")}`);
if (misses.length) {
  console.warn(`--- MISSES (write-up -> proposed roster match) ---`);
  misses.forEach((m) => console.warn(`  "${m.writeup}"  ->  ${m.proposed}`));
}
if (dashed.length) {
  console.warn(
    `--- descriptions STILL containing em/en dashes (need a declared rewrite) ---`,
  );
  dashed.forEach((t) =>
    console.warn(
      `  ${t.slug}: ...${t.description.match(/.{0,30}[–—].{0,30}/)[0]}...`,
    ),
  );
}
if (inlineUrlReport.length) {
  console.warn(
    `--- descriptions with a URL preserved inside the prose (kept, not stripped) ---`,
  );
  inlineUrlReport.forEach((r) =>
    console.warn(`  ${r.slug}: ${r.urls.join(" , ")}`),
  );
}
