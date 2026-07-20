import "../year-page.css";
import { contentByYear } from "@/components/year/content";
import { YearPage } from "@/components/year/YearPage";
import { hasWinners, readYear } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { getSite } from "@/lib/site";

export const metadata = pageMetadata({
  title: "First ever Sitecore Hackathon (2014)",
  description:
    "The first ever Sitecore Hackathon, held in January 2014: the 11 teams, the ranked results, and the modules they built in one 24-hour window.",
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
