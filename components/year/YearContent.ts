import type { ReactNode } from "react";

// The per-year content contract. The shared <YearPage> owns structure and order;
// each year fills these prose slots. Every slot except intro is authored with
// the <YearSection> building block so the section heading and spacing stay
// uniform across all thirteen editions. Optional slots render nothing when a
// year does not have them (CLAUDE.md: absence is a real value, not a gap).
export type YearContent = {
  /** Eyebrow badge, e.g. "March 2017" or "January 2014". */
  badge: string;
  /** Page title, e.g. "Sitecore Hackathon 2017". */
  title: string;
  /** Lead prose under the title. */
  intro: ReactNode;
  /** What to build: categories, ideas, or a chosen theme. Absent 2018/2025/2026. */
  build?: ReactNode;
  /** Entry requirements and deliverables. */
  requirements?: ReactNode;
  /** Ranked results as prose, for the two years with no winners file (2014, 2020),
   *  plus 2014's module gallery. Never award components. */
  results?: ReactNode;
  /** Prizes, sometimes with a verbatim sponsor block. */
  prizes: ReactNode;
  /** FAQs, authored with the Accordion. */
  faqs?: ReactNode;
};
