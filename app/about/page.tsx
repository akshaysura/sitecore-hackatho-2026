import "../about.css";
import Link from "next/link";
import { Alert, Badge, Stat } from "@/components/design-system";
import {
  editionScale,
  hasWinners,
  listYearNumbers,
  winnersHref,
  yearHref,
} from "@/lib/content";
import { getSite } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The Sitecore Hackathon is a free, annual, 24-hour online competition created and organized by Akshay Sura and judged by the community. Independent of Sitecore.",
  path: "/about/",
});

// How we judge: illustrative dimensions traced to the event's own published
// words, never asserted as a fixed framework. The official rules set out a
// formal scored set (four criteria) only in 2014: code quality, creativity,
// performance, and ease of install and configuration. From 2015 the rules state
// each judging panel uses its own criteria, so there is no fixed cross-edition
// set. Documentation and Sitecore best practices (Helix) come from the modern
// year-page requirements, the "what the judges look for" list. Sources:
// scratch/rules/official-rules*.raw.md and the year requirements. "Usefulness"
// and "presentation" were removed: they traced to a conversational paraphrase,
// not to anything the event published.
const judgingDimensions = [
  {
    name: "Code quality",
    note: "Clean, well-structured code that follows standard conventions.",
  },
  {
    name: "Creativity",
    note: "A genuinely unique solution, not just a competent one.",
  },
  { name: "Performance", note: "Does the module work, and work swiftly?" },
  {
    name: "Ease of installation",
    note: "Clear instructions, and easy to install and configure.",
  },
  {
    name: "Documentation",
    note: "Clear enough that anyone can install the module and use it.",
  },
  {
    name: "Sitecore best practices",
    note: "Built the Sitecore way, following Helix.",
  },
];

export default function AboutPage() {
  const { phase, currentYear } = getSite();

  // Every edition with its team count, computed from the same roster data the
  // year pages use (editionScale(year).teamCount is teams.length). Oldest first,
  // so the table reads as the event's history. listYearNumbers drives the count,
  // so the lead line and the table both self-update if a year is ever added.
  // Only editions that have run are counted. That is read from the site flag,
  // not the roster: an earlier year, or the current year once phase is post. An
  // upcoming or live edition stays out while its roster fills, and comes in when
  // it wraps.
  const editions = listYearNumbers()
    .filter(
      (year) =>
        year < currentYear || (year === currentYear && phase === "post"),
    )
    .map((year) => ({
      year,
      href: yearHref(year),
      teams: editionScale(year).teamCount,
    }));
  const editionCount = editions.length;
  const totalTeams = editions.reduce((sum, edition) => sum + edition.teams, 0);

  // The brief's four stats. 24 hours and max 3 per team are event constants
  // (CLAUDE.md), the same for every edition and not derivable from a roster.
  // Editions and total teams ARE derived: the edition count and team total read
  // from the same computed source as the "By the numbers" table below, so the
  // whole page has one source of truth for both and they cannot disagree.
  const briefStats = [
    { value: "24", label: "Hours", sub: "one shared window" },
    { value: "3", label: "Per team", sub: "developers, max" },
    { value: String(editionCount), label: "Editions", sub: "since 2014" },
    {
      value: String(totalTeams),
      label: "Teams",
      sub: "across every edition",
    },
  ];

  const isPre = phase === "pre";
  const ctaHref = isPre
    ? yearHref(currentYear)
    : hasWinners(currentYear)
      ? winnersHref(currentYear)
      : yearHref(currentYear);
  const ctaLabel = isPre
    ? "Register your team"
    : `See the ${currentYear} winners`;

  return (
    <main className="about-page">
      <header className="about-head">
        <div>
          <Badge tone="brand">About the hackathon</Badge>
        </div>
        <h1 className="about-title">
          Run by the community. For the community.
        </h1>
        <p className="about-intro">
          The Sitecore Hackathon is a free, annual, 24-hour online competition.
          The Sitecore developer community imagines it, organizes it, judges it,
          and wins it. Every year, teams from around the world take that
          year&apos;s theme and turn it into a working Sitecore module they hand
          straight back to the community.
        </p>
        <div className="about-alert">
          <Alert tone="brand" title="A community event, not a corporate one">
            The Sitecore Hackathon is independent and community-run. We build on
            the Sitecore platform and appreciate the support. The community sets
            the brief, the community judges, and the community owns the results.
          </Alert>
        </div>
      </header>

      <section className="about-section">
        <h2 className="about-h2">The brief</h2>
        <p className="about-section-intro">
          The rules are the same every year, and we write them to be
          unambiguous, because the judges genuinely need you to follow them. The
          theme itself drops about an hour before the clock starts, so every
          team gets it at the same moment.
        </p>
        <div className="about-brief-stats">
          {briefStats.map((stat) => (
            <div key={stat.label} className="about-stat-cell">
              <Stat value={stat.value} label={stat.label} sub={stat.sub} />
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2 className="about-h2">How we judge</h2>
        <p className="about-section-intro">
          We read every submission closely. Our judges give their time to do it
          right. How the scoring works has shifted across editions: the first
          year&apos;s rules set out four scored criteria, and from 2015 the
          rules let each panel weigh entries against its own. These are the
          kinds of things that have counted over the years, not a fixed
          checklist:
        </p>
        <div className="about-judging">
          {judgingDimensions.map((dimension) => (
            <div key={dimension.name} className="about-judging-card">
              <span className="about-judging-name">{dimension.name}</span>
              <span className="about-judging-note">{dimension.note}</span>
            </div>
          ))}
        </div>
        <p className="about-judges-note">
          Every submission is scored by a panel of volunteer community judges.
          They are Sitecore developers who give their time so every team gets a
          fair, thorough read.
        </p>
      </section>

      <section className="about-section">
        <h2 className="about-h2">By the numbers</h2>
        <p className="about-section-intro">
          More than a decade in, {editionCount} editions have run. Every one is
          here, with the number of teams that took part.
        </p>
        <table className="about-numbers-table">
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Teams</th>
            </tr>
          </thead>
          <tbody>
            {editions.map((edition) => (
              <tr key={edition.year}>
                <th scope="row">
                  <Link href={edition.href}>{edition.year}</Link>
                </th>
                <td>{edition.teams}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="about-section">
        <h2 className="about-h2">Who runs it</h2>
        <div className="about-organizer">
          <div className="about-organizer-avatar" aria-hidden="true">
            AS
          </div>
          <div className="about-organizer-body">
            <span className="about-organizer-name">Akshay Sura</span>
            <span className="about-organizer-role">Creator and organizer</span>
            <p className="about-organizer-bio">
              Akshay Sura created the Sitecore Hackathon and organizes it every
              year.
            </p>
          </div>
        </div>
      </section>

      <section className="about-cta-band">
        <div>
          <h2 className="about-cta-title">Want in?</h2>
          <p className="about-cta-sub">
            Build with a team, or raise your hand to judge. Either way it&apos;s
            the community&apos;s event. Come own a piece of it.
          </p>
        </div>
        <div className="about-cta-actions">
          <Link href={ctaHref} className="about-cta about-cta-primary">
            {ctaLabel}
          </Link>
          <a
            href="https://github.com/Sitecore-Hackathon"
            target="_blank"
            rel="noopener noreferrer"
            className="about-cta about-cta-ghost"
          >
            Visit the GitHub Repos
          </a>
        </div>
      </section>
    </main>
  );
}
