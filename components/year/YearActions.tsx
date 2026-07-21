import Link from "next/link";
import { winnersHref } from "@/lib/content";

type YearActionsProps = {
  year: number;
  hasWinners: boolean;
  photosUrl: string | null;
};

// Winners and photos buttons, paired under the year header and above the roster.
// Both are conditional and derived from data: winners when a winners file exists
// (hasWinners), photos when the edition recorded a gallery link. Renders nothing
// when neither exists (2014), so there is never an empty group. Winners is the
// primary destination when both show. When photos is the only button (2020), it
// is promoted to primary: the outline style only earns its place beside a filled
// button, so a lone action always takes the filled treatment.
export function YearActions({ year, hasWinners, photosUrl }: YearActionsProps) {
  if (!hasWinners && !photosUrl) return null;

  const photosVariant = hasWinners
    ? "year-action-secondary"
    : "year-action-primary";

  return (
    <div className="year-actions">
      {hasWinners ? (
        <Link
          href={winnersHref(year)}
          className="year-action year-action-primary"
        >
          See the {year} winning teams
        </Link>
      ) : null}
      {photosUrl ? (
        <a
          href={photosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`year-action ${photosVariant}`}
        >
          <svg
            className="year-action-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
          Photos from the {year} Hackathon
        </a>
      ) : null}
    </div>
  );
}
