// Find the per-team module write-ups across every source page, fuzzy-join each
// to a roster team by slug, and report the shape: where the block lives, how
// many, whether it is one per team, and how many fail to join. Reads HTML.
import { readFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import * as cheerio from "cheerio";
import { slugify } from "./lib/slug.mjs";

const compact = (s) => slugify(s).replace(/-/g, "");

function joinTeam(lead, roster) {
  const c = compact(lead);
  const cNoTeam = c.replace(/^team/, "");
  for (const t of roster) {
    const tc = compact(t.slug);
    if (c === tc || cNoTeam === tc || c === tc.replace(/^team/, ""))
      return t.slug;
  }
  return null;
}

async function leadsFrom(file) {
  if (!existsSync(file)) return [];
  const $ = cheerio.load(await readFile(file, "utf8"));
  const c = $(".entry-content").length ? $(".entry-content") : $("body");
  const leads = new Set();
  // strong/h3/h4 headings that look like a team or "team - module" lead
  c.find("strong, h3, h4").each((_, el) => {
    let t = $(el).text().replace(/\s+/g, " ").trim();
    if (!t || t.length > 70) return;
    t = t.split(/\s+[–—]\s+/)[0].trim(); // take the team side of "Team - Module"
    if (t && t.length >= 2) leads.add(t);
  });
  return [...leads];
}

const SOURCES = (y) => {
  const s = [
    [`scratch/html/sitecore-hackathon-${y}.html`, "year"],
    [`scratch/html/sitecore-hackathon-${y}-winning-teams.html`, "winners"],
  ];
  if (y === 2015)
    s.push([`scratch/html/first-ever-sitecore-hackathon.html`, "n/a"]);
  if (y === 2016)
    s.push([
      `scratch/html/sitecore-hackathon-2016-team-submissions.html`,
      "submissions",
    ]);
  if (y === 2017)
    s.push([
      `scratch/html/sitecore-hackathon-2017-submission-videos.html`,
      "submission-videos",
    ]);
  return s;
};

for (const year of [
  2015, 2016, 2017, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026,
]) {
  const roster = JSON.parse(
    readFileSync(`data/years/${year}.json`, "utf8"),
  ).teams;
  const perSource = [];
  const joinedSlugs = new Map(); // slug -> count
  const misses = [];
  for (const [file, label] of SOURCES(year)) {
    const leads = await leadsFrom(file);
    let joined = 0;
    for (const lead of leads) {
      const slug = joinTeam(lead, roster);
      if (slug) {
        joined++;
        joinedSlugs.set(slug, (joinedSlugs.get(slug) || 0) + 1);
      } else if (leads.length < 200) {
        misses.push(`${label}:${lead}`);
      }
    }
    if (leads.length)
      perSource.push(`${label}=${leads.length}(join ${joined})`);
  }
  const multi = [...joinedSlugs.entries()].filter(([, n]) => n > 1);
  console.warn(
    `\n${year}: ${roster.length} teams | sources: ${perSource.join(", ") || "none"}`,
  );
  console.warn(
    `   distinct teams with a write-up: ${joinedSlugs.size} | teams with >1: ${multi.length} | unjoined leads: ${misses.length}`,
  );
  if (misses.length && misses.length <= 25)
    misses.forEach((m) => console.warn(`      unjoined: ${m}`));
}
