import { Badge } from "@/components/design-system";
import { PARTICIPATION_FAQS } from "@/components/ParticipationFaqs";
import type { Phase } from "@/models/Phase";
import type { Year } from "@/models/Year";
import { EventDetails } from "./EventDetails";
import { JudgeGrid } from "./JudgeGrid";
import { RegistrationForm } from "./RegistrationForm";
import { TeamRoster } from "./TeamRoster";
import { YearActions } from "./YearActions";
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
// drift. Order: header, event details, registration, winners/photos actions,
// what-to-build, judges, stats, roster (id="teams"), ranked results,
// requirements, prizes, FAQs. The winners and photos links are paired buttons
// under the header (YearActions), not buried below the roster.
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

      <YearActions
        year={year.year}
        hasWinners={hasWinners}
        photosUrl={year.links.photos}
      />

      {content.build}

      <JudgeGrid judges={year.judges} />

      <YearStats year={year.year} submissionCount={year.submissionCount} />

      <TeamRoster teams={year.teams} />

      {content.results}
      {content.requirements}
      {content.prizes}
      {content.faqs ?? PARTICIPATION_FAQS}
    </main>
  );
}
