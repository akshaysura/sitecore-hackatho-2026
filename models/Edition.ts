/** A past edition as surfaced in navigation: the header dropdown, the mobile
 *  nav, and the 404 index. Derived from what exists in data/, not stored. */
export type Edition = {
  year: number;
  href: string;
  hasWinners: boolean;
  winnersHref: string;
  isCurrent: boolean;
};
