import "../year-page.css";
import "../winners-page.css";
import { notFound } from "next/navigation";
import { contentByYear } from "@/components/year/content";
import { YearPage } from "@/components/year/YearPage";
import { winnersContentByYear } from "@/components/winners/content";
import { WinnersPage } from "@/components/winners/WinnersPage";
import {
  hasWinners,
  readWinners,
  readYear,
  winnersRouteParams,
  yearRouteParams,
} from "@/lib/content";
import { getSite } from "@/lib/site";

export const dynamicParams = false;

// Years and winners share one top-level dynamic segment. Next 16.2.10 treats a
// static-prefix bracket folder (app/sitecore-hackathon-[year]) as a literal
// directory, not a dynamic segment, so separate entry-point folders silently
// fail to expand. See LEARNINGS. The slug carries the whole path segment and the
// page dispatches on the -winning-teams suffix.
export function generateStaticParams() {
  return [
    ...yearRouteParams().map(({ year }) => ({
      slug: `sitecore-hackathon-${year}`,
    })),
    ...winnersRouteParams().map(({ year }) => ({
      slug: `sitecore-hackathon-${year}-winning-teams`,
    })),
  ];
}

export default async function HackathonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const winnersMatch = /^sitecore-hackathon-(\d{4})-winning-teams$/.exec(slug);
  if (winnersMatch) {
    const year = Number(winnersMatch[1]);
    const { currentYear } = getSite();
    const { awards } = readWinners(year);
    return (
      <WinnersPage
        year={year}
        awards={awards}
        teams={readYear(year).teams}
        content={winnersContentByYear[year]}
        showFaqs={year === currentYear}
      />
    );
  }

  const yearMatch = /^sitecore-hackathon-(\d{4})$/.exec(slug);
  if (yearMatch) {
    const year = Number(yearMatch[1]);
    const { phase, currentYear } = getSite();
    return (
      <YearPage
        year={readYear(year)}
        content={contentByYear[year]}
        phase={phase}
        currentYear={currentYear}
        hasWinners={hasWinners(year)}
      />
    );
  }

  notFound();
}
