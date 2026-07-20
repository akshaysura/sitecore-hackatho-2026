// Migration extractor. Reads cached WordPress HTML and produces the local
// content: data/site.json, data/years/{year}.json, data/winners/{year}.json,
// data/countries.json, downloaded team logos, and per-year prose in scratch/.
// It reports every gap and never guesses at anything ambiguous.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";
import { cachedHtml, download } from "./lib/fetch.mjs";
import {
  YEAR_PAGES,
  WINNERS_PAGES,
  SUBMISSION_PAGES,
  BASE,
} from "./lib/pages.mjs";
import { normalizeCountries, canonicalList } from "./lib/countries.mjs";
import { slugify, uniqueSlug } from "./lib/slug.mjs";

const FALLBACK_THUMB = "Hackathon-2020-Thumb.png";
// Two editions ranked their winners and are recorded as prose, not awards:
// 2014 (overall ranked top three with per-judge scores) and 2020 (winners
// ranked first, second, third). 2014 has no winners page at all; 2020 has a
// page but its ranking stays prose. No winners JSON for either. Every other
// edition names winners per category with no rank.
const PROSE_ONLY_WINNERS = new Set([2020]);
// A raw "country" cell confirmed to be a joke, not a country. The team is left
// with countries: [] and this is not reported as an unresolved gap.
const ACCEPTED_NON_COUNTRY = new Set(["aka Ted, Tony & David"]);
// Canonical names to include in data/countries.json even when no current team
// uses them. North Macedonia is the post-2019 name for future editions.
const REQUIRED_COUNTRIES = ["North Macedonia"];
const gaps = [];
const usedCountries = new Set();
const note = (year, kind, msg) => gaps.push({ year, kind, msg });

const clean = (s) => (s || "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const stripLeadDash = (s) => clean(s).replace(/^[–—-]\s*/, "");

function contentRoot($) {
  return $(".entry-content").length
    ? $(".entry-content").first()
    : $("article, main, body").first();
}

function classifySocial(href) {
  if (/linkedin\.com/i.test(href)) return "linkedin";
  if (/twitter\.com|x\.com/i.test(href)) return "twitter";
  return null;
}

function parseMembers($, liList, year, teamName) {
  const members = [];
  liList.each((_, li) => {
    const $li = $(li);
    const name = stripLeadDash($li.text());
    if (!name) return; // blank &nbsp; slot: do not pad
    const member = { name, twitter: null, linkedin: null };
    $li.find("a[href]").each((__, a) => {
      const href = $(a).attr("href");
      const kind = classifySocial(href);
      if (kind === "linkedin") member.linkedin = href;
      if (kind === "twitter") member.twitter = href;
    });
    members.push(member);
  });
  if (members.length === 0) note(year, "team-no-members", teamName);
  if (members.length > 3)
    note(year, "team-over-three-members", `${teamName} (${members.length})`);
  return members;
}

function parseTeams($, year) {
  const teams = [];
  const taken = new Set();
  const rtin = $(".rtin-item");
  if (rtin.length) {
    rtin.each((_, item) => {
      const $item = $(item);
      const name = clean($item.find(".rtin-title").first().text());
      if (!name) return;
      const rawCountry = clean($item.find(".rtin-designation").first().text());
      const { countries, unresolved } = normalizeCountries(rawCountry, {
        year,
        team: name,
      });
      unresolved.forEach((u) => {
        if (ACCEPTED_NON_COUNTRY.has(u.rawCell)) return;
        note(
          year,
          "country-unresolved",
          `${u.team}: "${u.token}" (from "${u.rawCell}")`,
        );
      });
      countries.forEach((c) => usedCountries.add(c));
      const slug = uniqueSlug(name, taken);
      const src = $item.find(".team-thumb img").first().attr("src") || "";
      teams.push({
        slug,
        name,
        countries,
        members: parseMembers(
          $,
          $item.find("ul.rtin-social-icon li"),
          year,
          name,
        ),
        _rawLogo: src,
      });
    });
    return teams;
  }
  // older generation: ul.price-list
  $("ul.price-list").each((_, ul) => {
    const $ul = $(ul);
    const name = clean($ul.find("li.row-title").first().text());
    if (!name) return;
    const rawCountry = clean($ul.find("li.row-price").first().text());
    const { countries, unresolved } = normalizeCountries(rawCountry, {
      year,
      team: name,
    });
    unresolved.forEach((u) => {
      if (ACCEPTED_NON_COUNTRY.has(u.rawCell)) return;
      note(
        year,
        "country-unresolved",
        `${u.team}: "${u.token}" (from "${u.rawCell}")`,
      );
    });
    countries.forEach((c) => usedCountries.add(c));
    const slug = uniqueSlug(name, taken);
    const memberLis = $ul.find("li").filter((__, li) => {
      const cls = $(li).attr("class") || "";
      return !/row-title|row-price/.test(cls);
    });
    teams.push({
      slug,
      name,
      countries,
      members: parseMembers($, memberLis, year, name),
      _rawLogo: "",
    });
  });
  return teams;
}

// Build a judge from a leaf <li>. Handles a trailing "- Company" (2014) and a
// trailing "(Company)" (2017), and a linkedin icon link. Name only is fine;
// role, company, photo, linkedin are all nullable.
function judgeFromLi($, li) {
  const $li = $(li);
  const linkedin = $li.find("a[href*=linkedin]").first().attr("href") || null;
  // Full text works for both structures: older-gen anchors wrap only social
  // icons (no text), newer-gen anchors wrap the name itself.
  let name = clean($li.text())
    .replace(/[–—-]\s*$/, "")
    .trim();
  let company = null;
  const dash = name.split(/\s+[–—]\s+/);
  if (dash.length === 2) {
    name = dash[0].trim();
    company = dash[1].trim() || null;
  }
  const paren = name.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (paren) {
    name = paren[1].trim();
    company = company || paren[2].trim();
  }
  return { name, linkedin, role: null, company, photo: null };
}

// Judges live in a section marked by a heading/title whose text is "Judges"
// (or "Community Judges"). Collect every leaf <li> in that section until the
// next section or the team roster. This captures socially-linked community
// judges and plain-text Sitecore judges alike.
function parseJudges($) {
  const marker = $("*")
    .filter((_, el) => {
      const own = $(el).clone().children().remove().end().text().trim();
      return /^(community |sitecore )?judges$/i.test(own);
    })
    .first();
  if (!marker.length) return [];
  const judges = [];
  let node = marker.next();
  for (let i = 0; i < 12 && node.length; i++) {
    if (node.hasClass("stack-title")) break;
    if (node.find("ul.price-list, .rtin-item").length) break;
    if (node.is("ul.price-list, .rtin-item")) break;
    node.find("li").each((_, li) => {
      const $li = $(li);
      if ($li.find("li").length) return; // group header, not a leaf name
      if ($li.closest("ul.price-list, ul.rtin-social-icon").length) return;
      const own = clean($li.text());
      if (
        !own ||
        own.length > 60 ||
        /tbd/i.test(own) ||
        /^(community|sitecore)( judges)?$/i.test(own)
      ) {
        return;
      }
      judges.push(judgeFromLi($, li));
    });
    node = node.next();
  }
  return judges;
}

function firstLink($, re) {
  let found = null;
  $("a[href]").each((_, a) => {
    if (found) return;
    const t = clean($(a).text());
    const href = $(a).attr("href") || "";
    if (re.test(t) && href) found = href;
  });
  return found;
}

const MONTHS = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function iso(y, monIdx, day, hour) {
  const p = (n) => String(n).padStart(2, "0");
  return `${y}-${p(monIdx + 1)}-${p(day)}T${p(hour)}:00:00-05:00`;
}

// Day-of-month of the nth Sunday of a month (0-indexed month).
function nthSunday(y, monIdx, n) {
  let count = 0;
  for (let day = 1; day <= 31; day++) {
    const dt = new Date(Date.UTC(y, monIdx, day));
    if (dt.getUTCMonth() !== monIdx) break;
    if (dt.getUTCDay() === 0 && ++count === n) return day;
  }
  return null;
}

// US eastern offset for a date: EDT (-04:00) between the 2nd Sunday of March
// and the 1st Sunday of November, else EST (-05:00). Computed per date rather
// than assumed, so a late edition would be caught.
function easternOffset(y, monIdx, day) {
  const dstStart = Date.UTC(y, 2, nthSunday(y, 2, 2));
  const dstEnd = Date.UTC(y, 10, nthSunday(y, 10, 1));
  const t = Date.UTC(y, monIdx, day);
  return t >= dstStart && t < dstEnd ? "-04:00" : "-05:00";
}

function isoAt(y, monIdx, day, hour, min, off) {
  const p = (n) => String(n).padStart(2, "0");
  return `${y}-${p(monIdx + 1)}-${p(day)}T${p(hour)}:${p(min)}:00${off}`;
}

// Shift a wall-clock time by a fixed number of milliseconds.
function shiftWall(y, monIdx, day, hour, min, deltaMs) {
  const d = new Date(Date.UTC(y, monIdx, day, hour, min) + deltaMs);
  return {
    y: d.getUTCFullYear(),
    monIdx: d.getUTCMonth(),
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    min: d.getUTCMinutes(),
  };
}

// Conservative date parsing. Only emits a value when a single unambiguous
// phrase is found; otherwise null, and the ambiguity is reported.
function parseDates($, year) {
  const text = clean(contentRoot($).text());
  const dates = {
    signupDeadline: null,
    startsAt: null,
    endsAt: null,
    themeAnnouncedAt: null,
  };

  // signup deadline: "...signed up by 6 pm EST February 20, 2026..."
  const signup = [
    ...text.matchAll(
      /signed up by\s+(\d{1,2})\s*(am|pm)\s*EST\s+([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/gi,
    ),
  ];
  // Count every distinct date in the signup sentence: 2024 prints two deadlines
  // back to back, and only the first carries the "signed up by" prefix.
  const signupSentence = (text.match(/signed up by[^.]*\./i) || [""])[0];
  const sentenceDates = [
    ...new Set(
      [...signupSentence.matchAll(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/g)].map(
        (m) => `${m[1]} ${m[2]} ${m[3]}`.toLowerCase(),
      ),
    ),
  ];
  if (sentenceDates.length > 1) {
    note(
      year,
      "date-ambiguous",
      `multiple signup deadlines in source: ${sentenceDates.join(" / ")}; signupDeadline left null`,
    );
  } else if (signup.length === 1) {
    const m = signup[0];
    const mon = MONTHS[m[3].toLowerCase()];
    let h = Number(m[1]) % 12;
    if (/pm/i.test(m[2])) h += 12;
    if (mon != null) dates.signupDeadline = iso(year, mon, Number(m[4]), h);
  }

  // Event times: prefer the stated END time and derive start = end - 24h. If a
  // year states only a START time, use that (its own stated time, not a
  // neighbour's). If it states neither, halt rather than assume 8 PM.
  const endM = text.match(
    /end of the [Hh]ackathon on\s+(?:\w+,?\s+)?([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4}),?\s+(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*E[SD]T/i,
  );
  const startM = text.match(
    /starts?\s+on\s+(?:\w+,?\s+)?([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4}),?\s+at\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*E[SD]T/i,
  );
  const parse = (m) => {
    const mon = MONTHS[m[1].toLowerCase()];
    if (mon == null) return null;
    let h = Number(m[4]) % 12;
    if (/pm/i.test(m[6])) h += 12;
    return {
      y: Number(m[3]),
      monIdx: mon,
      day: Number(m[2]),
      hour: h,
      min: m[5] ? Number(m[5]) : 0,
    };
  };

  let starts = null;
  if (endM) {
    const e = parse(endM);
    if (e) {
      dates.endsAt = isoAt(
        e.y,
        e.monIdx,
        e.day,
        e.hour,
        e.min,
        easternOffset(e.y, e.monIdx, e.day),
      );
      starts = shiftWall(e.y, e.monIdx, e.day, e.hour, e.min, -24 * 3600e3);
    }
  } else if (startM) {
    const s = parse(startM);
    if (s) {
      starts = s;
      note(
        year,
        "date-start-stated",
        "source states a start time, not an end time; used the stated start and set endsAt = start + 24h",
      );
    }
  } else {
    note(
      year,
      "date-halt",
      "source states neither an end nor a start time; event times left null (do not infer)",
    );
  }

  if (starts) {
    const soff = easternOffset(starts.y, starts.monIdx, starts.day);
    dates.startsAt = isoAt(
      starts.y,
      starts.monIdx,
      starts.day,
      starts.hour,
      starts.min,
      soff,
    );
    if (!dates.endsAt) {
      const e = shiftWall(
        starts.y,
        starts.monIdx,
        starts.day,
        starts.hour,
        starts.min,
        24 * 3600e3,
      );
      dates.endsAt = isoAt(
        e.y,
        e.monIdx,
        e.day,
        e.hour,
        e.min,
        easternOffset(e.y, e.monIdx, e.day),
      );
    }
    const th = shiftWall(
      starts.y,
      starts.monIdx,
      starts.day,
      starts.hour,
      starts.min,
      -3600e3,
    );
    dates.themeAnnouncedAt = isoAt(
      th.y,
      th.monIdx,
      th.day,
      th.hour,
      th.min,
      soff,
    );
    if (soff !== "-05:00") {
      note(
        year,
        "date-offset",
        `computed eastern offset ${soff} (past DST switch), not -05:00`,
      );
    }
  }
  return dates;
}

const compact = (s) => slugify(s).replace(/-/g, "");

// Resolve a winner-line fragment to a roster team slug, tolerating a "Team "
// prefix and hyphenation differences ("Go Horse" vs roster "GoHorse").
function resolveRosterSlug(text, roster) {
  const c = compact(text);
  const cNoTeam = c.replace(/^team/, "");
  for (const t of roster) {
    const tc = compact(t.slug);
    if (c === tc || cNoTeam === tc) return t.slug;
  }
  return null;
}

function parseWinners($, year, roster) {
  const awards = [];
  const strongs = [];
  contentRoot($)
    .find("strong")
    .each((_, el) => {
      const t = clean($(el).text());
      if (t && t.length < 160 && /(\bin\b|–|—)/i.test(t)) strongs.push(t);
    });
  const ghLinks = [];
  contentRoot($)
    .find("a[href*=github]")
    .each((_, el) => {
      const h = $(el).attr("href");
      if (h && !/\/blob\/|\.mp4|documentation/i.test(h)) ghLinks.push(h);
    });
  const repoFor = (teamSlug) => {
    const tc = compact(teamSlug);
    return (
      ghLinks.find((h) => {
        const repo = (h.split("/").pop() || "").replace(
          new RegExp(`^${year}-`, "i"),
          "",
        );
        return (
          compact(repo) === tc || compact(repo).replace(/^team/, "") === tc
        );
      }) || null
    );
  };

  const seen = new Set();
  for (const line of strongs) {
    if (seen.has(line)) continue;
    seen.add(line);

    // 2020 ranked labels: halt (see PROGRESS.md / correction 1).
    if (/\b(1st|2nd|3rd|first|second|third)\s+prize/i.test(line)) {
      note(year, "winners-ranked", `ranked label in source: "${line}"`);
      continue;
    }

    let parts;
    if (/\s+[–—]\s+/.test(line)) {
      parts = line.split(/\s+[–—]\s+/).map((s) => s.trim());
    } else if (/\sin\s/i.test(line)) {
      const i = line.search(/\sin\s/i);
      parts = [line.slice(0, i).trim(), line.slice(i + 4).trim()];
    } else {
      note(year, "winners-unparsed", `could not split: "${line}"`);
      continue;
    }

    // The team is whichever fragment matches the roster; the rest is category.
    let teamSlug = null;
    let teamPart = null;
    for (const p of parts) {
      const r = resolveRosterSlug(p, roster);
      if (r) {
        teamSlug = r;
        teamPart = p;
        break;
      }
    }
    if (!teamSlug) {
      note(year, "winners-join-miss", `no roster match in "${line}"`);
      continue;
    }
    const category = parts
      .filter((p) => p !== teamPart)
      .join(" – ")
      .trim();
    awards.push({ category, teamSlug, repoUrl: repoFor(teamSlug) });
  }
  // Safety net: a winning team almost always has a repo. Any repo with no
  // matching award means a winner line was missed.
  const awardCompacts = new Set(awards.map((a) => compact(a.teamSlug)));
  for (const h of ghLinks) {
    const repo = (h.split("/").pop() || "").replace(
      new RegExp(`^${year}-`, "i"),
      "",
    );
    const rc = compact(repo).replace(/^team/, "");
    if (![...awardCompacts].some((c) => c.replace(/^team/, "") === rc)) {
      note(
        year,
        "winners-repo-no-award",
        `github "${repo}" has no parsed award`,
      );
    }
  }
  return awards;
}

async function dumpProse($, dir, filename) {
  await mkdir(dir, { recursive: true });
  const text = contentRoot($)
    .find("h1,h2,h3,h4,p,li,blockquote")
    .map((_, el) => {
      const tag = el.tagName;
      const t = clean($(el).text());
      if (!t) return null;
      return /^h[1-4]$/.test(tag) ? `\n## ${t}` : t;
    })
    .get()
    .join("\n");
  await writeFile(path.join(dir, filename), text.trim() + "\n");
}

async function main() {
  await mkdir("data/years", { recursive: true });
  await mkdir("data/winners", { recursive: true });

  // ---- per year ----
  for (const [yearStr, urlPath] of Object.entries(YEAR_PAGES)) {
    const year = Number(yearStr);
    const edition = year - 2013;
    const $ = cheerio.load(await cachedHtml(urlPath));
    const teams = parseTeams($, year);

    // logos: rtin years only, non-fallback thumbnails
    for (const t of teams) {
      const src = t._rawLogo;
      delete t._rawLogo;
      t.logo = null;
      if (!src) continue;
      const baseName = src.split("/").pop().split("?")[0];
      if (baseName === FALLBACK_THUMB) continue;
      const ext = (baseName.split(".").pop() || "png").toLowerCase();
      const dest = path.join(
        "public",
        "teams",
        String(year),
        `${t.slug}.${ext}`,
      );
      try {
        await download(src.startsWith("http") ? src : BASE + src, dest);
        t.logo = `/teams/${year}/${t.slug}.${ext}`;
      } catch (err) {
        note(year, "logo-download-failed", `${t.name}: ${err.message}`);
      }
    }

    const links = {
      photos: firstLink($, /photo|picture|album/i),
      submissionVideos: SUBMISSION_PAGES[year]
        ? SUBMISSION_PAGES[year]
        : firstLink($, /playlist|submission video/i),
    };

    const yearData = {
      year,
      edition,
      ...parseDates($, year),
      registrationFormUrl: null,
      links,
      judges: parseJudges($),
      teams,
    };
    // Socially-linked judges are extracted. A few editions also list judges
    // with no social link (2014 has none linked; 2017 and 2018 list extra
    // Sitecore judges as plain text). Those are preserved in the full page prose
    // at scratch/{year}/year-page.md; flag them for reconciliation.
    if (year >= 2014 && year <= 2020 && yearData.judges.length === 0) {
      note(
        year,
        "judges-missing",
        "no socially-linked judges captured; source lists judges as plain text, see scratch/" +
          year +
          "/year-page.md",
      );
    }
    await writeFile(
      `data/years/${year}.json`,
      JSON.stringify(yearData, null, 2) + "\n",
    );
    await dumpProse($, path.join("scratch", String(year)), "year-page.md");
  }

  // ---- winners ----
  for (const [yearStr, urlPath] of Object.entries(WINNERS_PAGES)) {
    const year = Number(yearStr);
    const $ = cheerio.load(await cachedHtml(urlPath));
    // Ranked editions keep their winners as prose; no winners JSON.
    if (PROSE_ONLY_WINNERS.has(year)) {
      await dumpProse($, path.join("scratch", String(year)), "winners-page.md");
      continue;
    }
    const roster = JSON.parse(
      await import("node:fs").then((fs) =>
        fs.readFileSync(`data/years/${year}.json`, "utf8"),
      ),
    );
    const awards = parseWinners($, year, roster.teams);
    if (awards.length === 0) {
      note(year, "winners-empty", "no awards parsed (see other winners notes)");
    } else {
      await writeFile(
        `data/winners/${year}.json`,
        JSON.stringify({ year, awards }, null, 2) + "\n",
      );
    }
    await dumpProse($, path.join("scratch", String(year)), "winners-page.md");
  }

  // ---- site.json ----
  const home = cheerio.load(await cachedHtml("/"));
  const social = [];
  home("a[href]").each((_, a) => {
    const href = home(a).attr("href") || "";
    const add = (platform) => {
      if (!social.some((s) => s.platform === platform))
        social.push({ platform, href });
    };
    if (/twitter\.com|x\.com/i.test(href)) add("twitter");
    else if (/github\.com/i.test(href)) add("github");
    else if (/linkedin\.com/i.test(href)) add("linkedin");
    else if (/youtube\.com/i.test(href)) add("youtube");
  });
  // The GitHub org is where submissions live but it is not linked on the
  // homepage. Add it explicitly (developer decision).
  if (!social.some((s) => s.platform === "github")) {
    social.push({
      platform: "github",
      href: "https://github.com/Sitecore-Hackathon",
    });
  }
  const nav = [{ label: "Home", href: "/" }];
  for (const y of Object.keys(YEAR_PAGES)
    .map(Number)
    .sort((a, z) => z - a)) {
    nav.push({ label: String(y), href: YEAR_PAGES[y] });
  }
  const site = { currentYear: 2026, phase: "post", nav, social };
  await writeFile("data/site.json", JSON.stringify(site, null, 2) + "\n");

  // ---- countries.json ----
  await writeFile(
    "data/countries.json",
    JSON.stringify(
      canonicalList(new Set([...usedCountries, ...REQUIRED_COUNTRIES])),
      null,
      2,
    ) + "\n",
  );

  // ---- gaps report ----
  const byKind = {};
  for (const g of gaps) (byKind[g.kind] ||= []).push(g);
  let report = `# Migration extraction report\n\nGenerated by scripts/extract.mjs.\n`;
  report += `\nCountries in canonical list: ${usedCountries.size}\n`;
  for (const kind of Object.keys(byKind).sort()) {
    report += `\n## ${kind} (${byKind[kind].length})\n`;
    for (const g of byKind[kind]) report += `- ${g.year}: ${g.msg}\n`;
  }
  await mkdir("scratch", { recursive: true });
  await writeFile("scratch/REPORT.md", report);
  console.warn(report);
}

await main();
