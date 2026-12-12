import { Stat } from "@/components/design-system";
import { editionScale } from "@/lib/content";

type YearStatsProps = {
  year: number;
  /** Teams that submitted a finished entry, where the source stated it. */
  submissionCount?: number;
};

// Team and country counts are computed from the roster, never stored. Submitted
// is the exception: a non-derivable figure the source stated for two editions,
// so it renders only where present. The country stat is absent, not zero: the
// earliest editions (2014, 2015) never captured per-team countries, and the live
// pages have none either, so a zero count hides rather than showing "0". Plus the
// one constant every edition shares: 24 hours.
//
// An edition with an empty roster has not had sign-ups yet. "0 Teams" would read
// as a fact about the event, so it shows the two event constants instead (24
// hours, max three per team, CLAUDE.md). This branch triggers only at zero teams;
// every populated edition renders exactly as before.
export function YearStats({ year, submissionCount }: YearStatsProps) {
  const { teamCount, countryCount } = editionScale(year);

  if (teamCount === 0) {
    return (
      <div className="year-stats">
        <Stat value="24" label="Hours" />
        <Stat value="3" label="Per team" />
      </div>
    );
  }

  return (
    <div className="year-stats">
      <Stat value={String(teamCount)} label="Teams" />
      {submissionCount !== undefined ? (
        <Stat value={String(submissionCount)} label="Submitted" />
      ) : null}
      {countryCount > 0 ? (
        <Stat value={String(countryCount)} label="Countries" />
      ) : null}
      <Stat value="24" label="Hours" />
    </div>
  );
}
