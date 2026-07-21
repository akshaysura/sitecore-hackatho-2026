import Link from "next/link";
import { Badge } from "@/components/design-system";
import { yearHref } from "@/lib/content";
import type { Award } from "@/models/Award";
import type { Team } from "@/models/Team";
import { AwardsList } from "./AwardsList";
import type { WinnersContent } from "./WinnersContent";
import { PARTICIPATION_FAQS } from "@/components/ParticipationFaqs";

type WinnersPageProps = {
  year: number;
  awards: Award[];
  teams: Team[];
  content: WinnersContent;
  /** The participation FAQs answer "how do I take part", which only earns its
   *  place on the current edition. Past editions are an archive record, so their
   *  winners pages drop the FAQs rather than invite registration to a finished
   *  event. */
  showFaqs: boolean;
};

// The single place the winners-page structure is decided, symmetric with
// <YearPage>. Rendered at --container-narrow. Order: header, awards, prizes,
// FAQs, and a link back to the year page.
export function WinnersPage({
  year,
  awards,
  teams,
  content,
  showFaqs,
}: WinnersPageProps) {
  return (
    <main className="winners-page">
      <header className="winners-head">
        <div>
          <Badge tone="success">{content.badge}</Badge>
        </div>
        <h1 className="winners-title">{content.title}</h1>
        <div className="winners-intro">{content.intro}</div>
      </header>

      <AwardsList awards={awards} teams={teams} year={year} />

      {content.prizes}
      {showFaqs ? PARTICIPATION_FAQS : null}

      <Link href={yearHref(year)} className="winners-back">
        See the {year} teams
      </Link>
    </main>
  );
}
