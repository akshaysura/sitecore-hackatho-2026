import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { rankedResultYears } from "@/components/year/content";
import type { Edition } from "@/models/Edition";
import type { Phase } from "@/models/Phase";
import type { Winners } from "@/models/Winners";
import type { Year } from "@/models/Year";
import { getSite } from "@/lib/site";

// The route and nav set is derived from what exists in data/, not hardcoded.
// This runs at build time only (generateStaticParams and Server Components).
// It must never be imported by a Client Component; the header receives its
// editions as serializable props from the Server layout instead.

// 2014 is the outlier: its year page lives at /first-ever-sitecore-hackathon/,
// not /sitecore-hackathon-2014/.
const OUTLIER_YEAR = 2014;

function yearsIn(dir: string): number[] {
  const full = path.join(process.cwd(), "data", dir);
  return readdirSync(full)
    .filter((name) => name.endsWith(".json"))
    .map((name) => Number(name.replace(/\.json$/, "")))
    .filter((year) => Number.isInteger(year))
    .sort((a, b) => a - b);
}

export function listYearNumbers(): number[] {
  return yearsIn("years");
}

export function listWinnerYears(): number[] {
  return yearsIn("winners");
}

export function hasWinners(year: number): boolean {
  return listWinnerYears().includes(year);
}

export function yearHref(year: number): string {
  return year === OUTLIER_YEAR
    ? "/first-ever-sitecore-hackathon/"
    : `/sitecore-hackathon-${year}/`;
}

export function winnersHref(year: number): string {
  return `/sitecore-hackathon-${year}-winning-teams/`;
}

/** The year page teams section anchor. The two submission-stray redirects and
 *  the home hero both point here, so the year page must carry id="teams". */
export function teamsAnchor(year: number): string {
  return `${yearHref(year)}#teams`;
}

/** Full typed read of a year's data file. Build time only. */
export function readYear(year: number): Year {
  const full = path.join(process.cwd(), "data", "years", `${year}.json`);
  return JSON.parse(readFileSync(full, "utf8")) as Year;
}

/** Full typed read of a year's winners file. Build time only. Awards only, a
 *  flat list of { category, teamSlug, repoUrl }: prizes and FAQs are prose, not
 *  data, and are not stored here. */
export function readWinners(year: number): Winners {
  const full = path.join(process.cwd(), "data", "winners", `${year}.json`);
  return JSON.parse(readFileSync(full, "utf8")) as Winners;
}

/** Team and country counts for an edition, computed from the roster, never
 *  stored (CLAUDE.md data rules). Countries are the distinct set across every
 *  team's canonical countries array. */
export function editionScale(year: number): {
  teamCount: number;
  countryCount: number;
} {
  const { teams } = readYear(year);
  const countries = new Set<string>();
  for (const team of teams) {
    for (const country of team.countries) {
      countries.add(country);
    }
  }
  return { teamCount: teams.length, countryCount: countries.size };
}

/** Whether an edition has run, read from the site flag, never the roster or
 *  the clock: an earlier year, or the current year once phase is post. The
 *  single definition for counting an edition as history (About) and describing
 *  it in the past tense (editionScaleSentence, eventSchema). A live edition's
 *  roster fills while it is still upcoming, so teamCount cannot answer this. */
export function editionHasRun(year: number): boolean {
  const { currentYear, phase } = getSite();
  return year < currentYear || (year === currentYear && phase === "post");
}

/** One sentence stating an edition's scale, for meta descriptions and the Event
 *  schema (single source, so they cannot drift). Country count is absent, not
 *  zero: an edition that captured no countries (2015) reads teams-only rather
 *  than "from 0 countries", the same rule as the visible stat and the About
 *  table. 2014 does not use this; its outlier page has its own description.
 *  An edition that has not run gets a forward-looking line that states no
 *  count and claims nothing was built, even while its roster fills. It has to
 *  read both on its own (Event description) and after "The {year} Sitecore
 *  Hackathon: " (year-page meta description). */
export function editionScaleSentence(year: number): string {
  if (!editionHasRun(year)) {
    return "Teams of up to three developers will have one 24-hour window to build a Sitecore module.";
  }
  const { teamCount, countryCount } = editionScale(year);
  return countryCount > 0
    ? `${teamCount} teams from ${countryCount} countries built Sitecore modules in one 24-hour window.`
    : `${teamCount} teams built Sitecore modules in one 24-hour window.`;
}

/** The edition whose scale numbers the home page shows: the most recent
 *  completed edition. In post phase that is the current year; in pre phase the
 *  current edition has not run yet, so it is the latest year before it. */
export function statsYear(phase: Phase, currentYear: number): number {
  if (phase === "post") return currentYear;
  const prior = listYearNumbers().filter((year) => year < currentYear);
  return prior.length ? Math.max(...prior) : currentYear;
}

/** Params for the /sitecore-hackathon-{year}/ route: every year with a data
 *  file except the 2014 outlier, which has its own fixed URL. */
export function yearRouteParams(): { year: string }[] {
  return listYearNumbers()
    .filter((year) => year !== OUTLIER_YEAR)
    .map((year) => ({ year: String(year) }));
}

/** Params for the /sitecore-hackathon-{year}-winning-teams/ route: only years
 *  that have a winners data file. */
export function winnersRouteParams(): { year: string }[] {
  return listWinnerYears().map((year) => ({ year: String(year) }));
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// The navigation label is the edition's month and year, read from the stored EST
// date string rather than new Date, which would shift the month across the
// timezone boundary for late-in-the-month dates. startsAt is the source. The
// only year without one is 2014 (deliberately null); it falls back to its signup
// month, which is January, matching the content badge and the event's actual
// January 2014 date, then to the bare year if no date exists at all. The event
// moved to March in 2017; 2015 and 2016 were January and 2020 was February, so
// the month is genuinely per-year and must come from the data.
function editionLabel(year: number): string {
  const y = readYear(year);
  const iso = y.startsAt ?? y.signupDeadline;
  if (iso) {
    return `${MONTH_NAMES[Number(iso.slice(5, 7)) - 1]} ${year}`;
  }
  return String(year);
}

/** Editions newest first, for the header dropdown, mobile nav, and 404 index.
 *  The nav Winners link resolves per year: a year with a winners file links to
 *  its winners page; a ranked prose-only year (no file but a results section)
 *  links to the year-page #results anchor; a year with neither gets null and no
 *  Winners link. Only the nav uses winnersHref, so this does not affect the
 *  year-page winners button or the winners-page back-links, which read the
 *  winners-file check directly. */
export function buildEditions(currentYear: number): Edition[] {
  const winners = new Set(listWinnerYears());
  return listYearNumbers()
    .sort((a, b) => b - a)
    .map((year) => ({
      year,
      label: editionLabel(year),
      href: yearHref(year),
      winnersHref: winners.has(year)
        ? winnersHref(year)
        : rankedResultYears.has(year)
          ? `${yearHref(year)}#results`
          : null,
      isCurrent: year === currentYear,
    }));
}
