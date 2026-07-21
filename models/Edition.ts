/** A past edition as surfaced in navigation: the header dropdown, the mobile
 *  nav, and the 404 index. Derived from what exists in data/, not stored. */
export type Edition = {
  year: number;
  /** Display label for navigation: the edition's month and year, e.g.
   *  "March 2026". Derived from the event date, not stored. */
  label: string;
  href: string;
  hasWinners: boolean;
  winnersHref: string;
  isCurrent: boolean;
};
