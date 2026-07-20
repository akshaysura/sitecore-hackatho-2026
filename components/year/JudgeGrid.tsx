import type { Judge } from "@/models/Judge";
import { YearSection } from "./YearSection";

type JudgeGridProps = {
  judges: Judge[];
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

// Community judges from the year JSON. role, company, photo, and linkedin are
// all nullable and degrade independently: a judge with only a name still renders
// cleanly, a photo falls back to initials, and the name links to LinkedIn only
// when present. A year with no judges (2021 to 2023, 2025, 2026) renders no
// section at all, not an empty one.
export function JudgeGrid({ judges }: JudgeGridProps) {
  if (judges.length === 0) return null;

  return (
    <YearSection title="Community judges">
      <div className="year-judges-grid">
        {judges.map((judge) => (
          <div key={judge.name} className="year-judge">
            {judge.photo ? (
              <img
                className="year-judge-photo"
                src={judge.photo}
                alt={judge.name}
              />
            ) : (
              <span className="year-judge-initials" aria-hidden="true">
                {initials(judge.name)}
              </span>
            )}
            <span className="year-judge-name">
              {judge.linkedin ? (
                <a
                  href={judge.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {judge.name}
                </a>
              ) : (
                judge.name
              )}
            </span>
            {judge.role ? (
              <span className="year-judge-role">{judge.role}</span>
            ) : null}
            {judge.company ? (
              <span className="year-judge-company">{judge.company}</span>
            ) : null}
          </div>
        ))}
      </div>
    </YearSection>
  );
}
