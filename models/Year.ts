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
  /** Teams that submitted a finished entry by the end of the event, distinct
   *  from teams that signed up. Non-derivable from the roster; present only
   *  where the source states it (2017 and 2018). Absent otherwise, never null. */
  submissionCount?: number;
  /** Full embeddable registration form URL for the active edition, or null.
   *  Provider undecided: repo evidence points to Wufoo, and the host is a 2027
   *  decision made when a real form exists, not asserted by this field. */
  registrationFormUrl: string | null;
  links: YearLinks;
  judges: Judge[];
  teams: Team[];
};
