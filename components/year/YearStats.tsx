import { Stat } from "@/components/design-system";
import { editionScale } from "@/lib/content";

type YearStatsProps = {
  year: number;
};

// Team and country counts are computed from the roster, never stored. Plus the
// one constant every edition shares: 24 hours.
export function YearStats({ year }: YearStatsProps) {
  const { teamCount, countryCount } = editionScale(year);

  return (
    <div className="year-stats">
      <Stat value={String(teamCount)} label="Teams" />
      <Stat value={String(countryCount)} label="Countries" />
      <Stat value="24" label="Hours" />
    </div>
  );
}
