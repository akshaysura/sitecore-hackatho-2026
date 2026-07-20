import { Stat } from "@/components/design-system";
import { editionScale } from "@/lib/content";

type YearStatsProps = {
  year: number;
  /** Teams that submitted a finished entry, where the source stated it. */
  submissionCount?: number;
};

// Team and country counts are computed from the roster, never stored. Submitted
// is the exception: a non-derivable figure the source stated for two editions,
// so it renders only where present. Plus the one constant every edition shares:
// 24 hours.
export function YearStats({ year, submissionCount }: YearStatsProps) {
  const { teamCount, countryCount } = editionScale(year);

  return (
    <div className="year-stats">
      <Stat value={String(teamCount)} label="Teams" />
      {submissionCount !== undefined ? (
        <Stat value={String(submissionCount)} label="Submitted" />
      ) : null}
      <Stat value={String(countryCount)} label="Countries" />
      <Stat value="24" label="Hours" />
    </div>
  );
}
