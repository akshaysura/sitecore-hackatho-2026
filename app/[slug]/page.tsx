import "../year-page.css";
import "../winners-page.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { contentByYear } from "@/components/year/content";
import { YearPage } from "@/components/year/YearPage";
import { winnersContentByYear } from "@/components/winners/content";
import { WinnersPage } from "@/components/winners/WinnersPage";
import {
  editionScale,
  editionScaleSentence,
  hasWinners,
  readWinners,
  readYear,
  winnersHref,
  winnersRouteParams,
  yearHref,
  yearRouteParams,
} from "@/lib/content";
import {
  eventSchema,
  participationFaqSchema,
  winnersBreadcrumbSchema,
  yearBreadcrumbSchema,
} from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";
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

// Metadata derived from the year and its data, not a shared default: the year
// page description carries the computed team and country counts.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const winnersMatch = /^sitecore-hackathon-(\d{4})-winning-teams$/.exec(slug);
  if (winnersMatch) {
    const year = Number(winnersMatch[1]);
    return pageMetadata({
      title: `The ${year} winning teams`,
      description: `Winners of the ${year} Sitecore Hackathon, named per category.`,
      path: winnersHref(year),
    });
  }

  const yearMatch = /^sitecore-hackathon-(\d{4})$/.exec(slug);
  if (yearMatch) {
    const year = Number(yearMatch[1]);
    // An empty roster has no teams to meet yet, so the closing invitation is
    // dropped until the first team lands. Populated editions are unchanged.
    const invitation =
      editionScale(year).teamCount > 0 ? " Meet the teams and the judges." : "";
    return pageMetadata({
      title: `Sitecore Hackathon ${year}`,
      description: `The ${year} Sitecore Hackathon: ${editionScaleSentence(year)}${invitation}`,
      path: yearHref(year),
    });
  }

  return {};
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
    // One condition drives both the visible accordion and its FAQPage schema, so
    // the schema is present exactly where the FAQ is.
    const showFaqs = year === currentYear;
    const graph = [
      winnersBreadcrumbSchema(year),
      ...(showFaqs ? [participationFaqSchema()] : []),
    ];
    return (
      <>
        <JsonLd graph={graph} />
        <WinnersPage
          year={year}
          awards={awards}
          teams={readYear(year).teams}
          content={winnersContentByYear[year]}
          showFaqs={showFaqs}
        />
      </>
    );
  }

  const yearMatch = /^sitecore-hackathon-(\d{4})$/.exec(slug);
  if (yearMatch) {
    const year = Number(yearMatch[1]);
    const { phase, currentYear } = getSite();
    const yearData = readYear(year);
    const content = contentByYear[year];
    const event = eventSchema(yearData);
    // The participation accordion shows when the edition has no FAQ of its own
    // (YearPage renders content.faqs ?? PARTICIPATION_FAQS); gate its schema the
    // same way.
    const showParticipationFaq = content.faqs == null;
    const graph = [
      ...(event ? [event] : []),
      ...(showParticipationFaq ? [participationFaqSchema()] : []),
      yearBreadcrumbSchema(year),
    ];
    return (
      <>
        <JsonLd graph={graph} />
        <YearPage
          year={yearData}
          content={content}
          phase={phase}
          currentYear={currentYear}
          hasWinners={hasWinners(year)}
        />
      </>
    );
  }

  notFound();
}
