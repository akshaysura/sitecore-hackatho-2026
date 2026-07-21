import "../about.css";
import Link from "next/link";
import { Alert, Badge, Stat } from "@/components/design-system";
import { hasWinners, winnersHref, yearHref } from "@/lib/content";
import { getSite } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The Sitecore Hackathon is a free, annual, 24-hour online competition, created and organized by Akshay Sura and judged by volunteer community members. It is independent and not run by Sitecore, the company.",
  path: "/about/",
});

// The brief: four stats, every value traced. 24 hours and max 3 per team are
// CLAUDE.md facts; 13 editions (2014 to 2026) is CLAUDE.md; 817 is the sum of
// every roster in data/years, computed, not stored.
const briefStats = [
  { value: "24", label: "Hours", sub: "one shared window" },
  { value: "3", label: "Per team", sub: "developers, max" },
  { value: "13", label: "Editions", sub: "since 2014" },
  { value: "817", label: "Teams", sub: "across every edition" },
];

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
            The Sitecore Hackathon is independent and community-run. It is not
            organized or owned by Sitecore, the company. We build on their
            platform and appreciate the support. The community sets the brief,
            the community judges, and the community owns the results.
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
