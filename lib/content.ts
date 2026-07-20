import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { Edition } from "@/models/Edition";
import type { Phase } from "@/models/Phase";
import type { Winners } from "@/models/Winners";
import type { Year } from "@/models/Year";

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

/** Editions newest first, for the header dropdown, mobile nav, and 404 index. */
export function buildEditions(currentYear: number): Edition[] {
  const winners = new Set(listWinnerYears());
  return listYearNumbers()
    .sort((a, b) => b - a)
    .map((year) => ({
      year,
      href: yearHref(year),
      hasWinners: winners.has(year),
      winnersHref: winnersHref(year),
      isCurrent: year === currentYear,
    }));
}
