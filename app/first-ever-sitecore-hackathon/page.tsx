import "../year-page.css";
import { contentByYear } from "@/components/year/content";
import { YearPage } from "@/components/year/YearPage";
import { editionScale, hasWinners, readYear } from "@/lib/content";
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

  return (
    <YearPage
      year={readYear(2014)}
      content={contentByYear[2014]}
      phase={phase}
      currentYear={currentYear}
      hasWinners={hasWinners(2014)}
    />
  );
}
