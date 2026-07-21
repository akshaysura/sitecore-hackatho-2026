import Link from "next/link";
import { AwardRow } from "@/components/design-system";
import { yearHref } from "@/lib/content";
import type { Award } from "@/models/Award";
import type { Team } from "@/models/Team";

type AwardsListProps = {
  awards: Award[];
  teams: Team[];
  year: number;
};

// One AwardRow per award. teamSlug joins back to the year's roster for the team
// name; the join is verified for every award, and an unresolved slug falls back
// to showing the slug rather than an empty name. index is category numbering,
// not rank (the one allowed exception to the no-index rule, per CLAUDE.md); no
// podium or overall-winner framing. A null repoUrl renders no link, handled by
// AwardRow itself.
export function AwardsList({ awards, teams, year }: AwardsListProps) {
  if (awards.length === 0) {
    return (
      <div className="winners-empty">
        <h2 className="winners-empty-title">Judging in progress</h2>
        <p className="winners-empty-body">
          The clock is still running on {year}. We name winners per category
          once the judges have done their (very judgy) thing. Check back shortly
          after March.
        </p>
        <Link href={yearHref(year)} className="winners-empty-link">
          Meet the {year} teams
        </Link>
      </div>
    );
  }

  const nameBySlug = new Map(teams.map((team) => [team.slug, team.name]));

  return (
    <dl className="winners-awards">
      {awards.map((award, index) => (
        <AwardRow
          key={award.category}
          index={index + 1}
          category={award.category}
          team={nameBySlug.get(award.teamSlug) ?? award.teamSlug}
          repoUrl={award.repoUrl}
          repoUnavailable={award.repoUnavailable}
        />
      ))}
    </dl>
  );
}
