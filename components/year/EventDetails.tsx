import { HeroCountdown } from "@/components/home/HeroCountdown";
import { formatEst } from "@/lib/dates";
import type { Year } from "@/models/Year";

type EventDetailsProps = {
  year: Year;
  showCountdown: boolean;
};

type Detail = {
  label: string;
  value: string;
  note?: string;
};

// Signup deadline, the 24-hour window, and when the theme drops. Dated items
// come from the year JSON and are skipped when the source did not record them
// (2014 has only a signup deadline), so the panel never shows an empty slot.
export function EventDetails({ year, showCountdown }: EventDetailsProps) {
  const signup = formatEst(year.signupDeadline);
  const kickoff = formatEst(year.startsAt);
  const theme = formatEst(year.themeAnnouncedAt);

  const details: Detail[] = [];
  if (signup) details.push({ label: "Sign-ups close", value: signup });
  if (kickoff) details.push({ label: "Kickoff", value: kickoff });
  details.push({ label: "Build window", value: "24 hours" });
  if (theme) {
    details.push({
      label: "Theme drops",
      value: theme,
      note: "about an hour before kickoff",
    });
  }

  return (
    <div>
      <div className="year-details">
        {details.map((detail) => (
          <div key={detail.label} className="year-detail">
            <span className="year-detail-label">{detail.label}</span>
            <span className="year-detail-value">{detail.value}</span>
            {detail.note ? (
              <span className="year-detail-note">{detail.note}</span>
            ) : null}
          </div>
        ))}
      </div>
      {showCountdown ? (
        <div className="year-countdown">
          <HeroCountdown startsAt={year.startsAt} />
        </div>
      ) : null}
    </div>
  );
}
