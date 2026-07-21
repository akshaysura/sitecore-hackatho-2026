import "../year-page.css";
import { JsonLd } from "@/components/JsonLd";
import { contentByYear } from "@/components/year/content";
import { YearPage } from "@/components/year/YearPage";
import { editionScale, hasWinners, readYear } from "@/lib/content";
import {
  eventSchema,
  participationFaqSchema,
  yearBreadcrumbSchema,
} from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";
import { getSite } from "@/lib/site";

// 2014's team count is computed from its roster, the same source every other
// edition's metadata uses, so no count on the site is hand-typed. Teams only, no
// country clause: 2014 captured no countries (the empty arrays are faithful to
// the live page), so a "from N countries" clause would print a zero.
const teamCount = editionScale(2014).teamCount;

export const metadata = pageMetadata({
  title: "First ever Sitecore Hackathon (2014)",
  description: `The first ever Sitecore Hackathon, held in January 2014: the ${teamCount} teams, the ranked results, and the modules they built in one 24-hour window.`,
  path: "/first-ever-sitecore-hackathon/",
});

// The 2014 outlier at its own fixed URL. Same shared layout as every other
// edition; 2014 has no winners file, so its ranked results render as prose.
export default function FirstEverHackathonPage() {
  const { phase, currentYear } = getSite();
  const yearData = readYear(2014);
  const content = contentByYear[2014];
  // eventSchema returns null for 2014 (startsAt is null): no Event rather than a
  // fabricated date. FAQPage and Breadcrumb still apply.
  const event = eventSchema(yearData);
  const graph = [
    ...(event ? [event] : []),
    ...(content.faqs == null ? [participationFaqSchema()] : []),
    yearBreadcrumbSchema(2014),
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <YearPage
        year={yearData}
        content={content}
        phase={phase}
        currentYear={currentYear}
        hasWinners={hasWinners(2014)}
      />
    </>
  );
}
