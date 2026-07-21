/** A past edition as surfaced in navigation: the header dropdown, the mobile
 *  nav, and the 404 index. Derived from what exists in data/, not stored. */
export type Edition = {
  year: number;
  /** Display label for navigation: the edition's month and year, e.g.
   *  "March 2026". Derived from the event date, not stored. */
  label: string;
  href: string;
  /** The nav dropdown's Winners destination, or null when the edition has no
   *  winners content. A year with a winners file links to its winners page; the
   *  two ranked prose-only years (2014, 2020) link to the year-page #results
   *  anchor instead, since they have no separate winners page by design. */
  winnersHref: string | null;
  isCurrent: boolean;
};
