import "../year-page.css";
import { contentByYear } from "@/components/year/content";
import { YearPage } from "@/components/year/YearPage";
import { hasWinners, readYear } from "@/lib/content";
import { getSite } from "@/lib/site";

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
