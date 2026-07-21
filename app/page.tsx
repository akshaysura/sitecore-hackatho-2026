import "./home.css";
import { CommunityStrip } from "@/components/home/CommunityStrip";
import { HomeCtaBand } from "@/components/home/HomeCtaBand";
import { HomeHero } from "@/components/home/HomeHero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StatsBand } from "@/components/home/StatsBand";
import {
  editionScale,
  hasWinners,
  readYear,
  statsYear,
  teamsAnchor,
  winnersHref,
  yearHref,
} from "@/lib/content";
import { getSite } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Sitecore Hackathon: a free, annual 24-hour online competition",
  description:
    "The Sitecore Hackathon is a free, annual, 24-hour online competition for Sitecore developers worldwide. Sign up a team while an edition is open, or explore every edition since 2014.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const { phase, currentYear } = getSite();

  // Scale numbers show the most recent completed edition (currentYear in post
  // phase). Team and country counts are computed from that roster, never stored.
  const scaleYear = statsYear(phase, currentYear);
  const { teamCount, countryCount } = editionScale(scaleYear);

  const registerHref = yearHref(currentYear);
  const teamsHref = teamsAnchor(currentYear);
  const currentWinnersHref = hasWinners(currentYear)
    ? winnersHref(currentYear)
    : yearHref(currentYear);
  const startsAt = readYear(currentYear).startsAt;

  // Lead with the scale story: the window, the team-size cap, then the computed
  // roster and country counts. The country stat is absent, not zero: if the scale
  // edition never captured per-team countries (the earliest editions did not), it
  // is omitted rather than shown as "0".
  const stats = [
    { value: "24", label: "Hours", sub: "one shared window" },
    { value: "3", label: "Per team", sub: "developers, max" },
    { value: String(teamCount), label: "Teams", sub: `${scaleYear} edition` },
    ...(countryCount > 0
      ? [
          {
            value: String(countryCount),
            label: "Countries",
            sub: "represented",
          },
        ]
      : []),
  ];

  return (
    <main>
      <HomeHero
        phase={phase}
        currentYear={currentYear}
        registerHref={registerHref}
        teamsHref={teamsHref}
        winnersHref={currentWinnersHref}
        startsAt={startsAt}
      />
      <StatsBand stats={stats} />
      <CommunityStrip aboutHref="/about/" />
      <HowItWorks />
      <HomeCtaBand
        phase={phase}
        currentYear={currentYear}
        registerHref={registerHref}
        winnersHref={currentWinnersHref}
      />
    </main>
  );
}
