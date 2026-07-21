import { Badge } from "@/components/design-system";
import { PARTICIPATION_FAQS } from "@/components/ParticipationFaqs";
import type { Phase } from "@/models/Phase";
import type { Year } from "@/models/Year";
import { EventDetails } from "./EventDetails";
import { JudgeGrid } from "./JudgeGrid";
import { RegistrationForm } from "./RegistrationForm";
import { TeamRoster } from "./TeamRoster";
import { WinnersLink } from "./WinnersLink";
import type { YearContent } from "./YearContent";
import { YearStats } from "./YearStats";

type YearPageProps = {
  year: Year;
  content: YearContent;
  phase: Phase;
  currentYear: number;
  hasWinners: boolean;
};

// The single place structure is decided. Thirteen editions fill the content
// slots; the order and every data-driven section live here so the pages cannot
// drift. Order matches the template spec: header, event details, registration,
// what-to-build, judges, stats, roster (id="teams"), winners link, ranked
// results, requirements, prizes, FAQs.
export function YearPage({
  year,
  content,
  phase,
  currentYear,
  hasWinners,
}: YearPageProps) {
  const isCurrentEdition = year.year === currentYear;
  const isPre = phase === "pre";
  const showRegistration = isCurrentEdition && isPre;

  return (
    <main className="year-page">
      <header className="year-head">
        <div>
          <Badge tone="brand">{content.badge}</Badge>
        </div>
        <h1 className="year-title">{content.title}</h1>
        <div className="year-intro">{content.intro}</div>
      </header>

      <EventDetails year={year} showCountdown={showRegistration} />

      {showRegistration ? (
        // registrationFormUrl is null for every edition today. Once a real form
        // exists it is a full, provider-neutral embed URL (see LEARNINGS).
        <RegistrationForm
          embedUrl={year.registrationFormUrl}
          deadline={year.signupDeadline}
        />
      ) : null}

      {content.build}

      <JudgeGrid judges={year.judges} />

      <YearStats year={year.year} submissionCount={year.submissionCount} />

      {year.links.photos ? (
        <a
          className="year-photos-link"
          href={year.links.photos}
          target="_blank"
          rel="noopener noreferrer"
        >
          Photos from the {year.year} Hackathon
        </a>
      ) : null}

      <TeamRoster teams={year.teams} />

      {hasWinners ? <WinnersLink year={year.year} /> : null}

      {content.results}
      {content.requirements}
      {content.prizes}
      {content.faqs ?? PARTICIPATION_FAQS}
    </main>
  );
}
