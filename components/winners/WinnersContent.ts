import type { ReactNode } from "react";

// The per-year winners-page content contract, symmetric with YearContent. The
// shared <WinnersPage> owns structure; each year fills these prose slots. Awards
// are not here: they are data, read from data/winners/{year}.json. Prizes are
// per-year prose (amounts vary by edition), never a constant.
export type WinnersContent = {
  /** Eyebrow badge, e.g. "Winners 2019". */
  badge: string;
  /** Page title, e.g. "The 2019 winning teams". */
  title: string;
  /** Lead prose under the title. */
  intro: ReactNode;
  /** Prizes prose. Amounts vary by year, so this is sourced per edition, never a
   *  shared constant. */
  prizes: ReactNode;
};
