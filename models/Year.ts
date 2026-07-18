import type { Judge } from "./Judge";
import type { Team } from "./Team";
import type { YearLinks } from "./YearLinks";

export type Year = {
  year: number;
  edition: number;
  /** ISO 8601 with explicit offset, EST. Null when the source does not state it. */
  signupDeadline: string | null;
  startsAt: string | null;
  endsAt: string | null;
  themeAnnouncedAt: string | null;
  /** JotForm id for the active edition, or null. */
  registrationFormId: string | null;
  links: YearLinks;
  judges: Judge[];
  teams: Team[];
};
