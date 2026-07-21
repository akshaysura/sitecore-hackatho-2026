import type { ReactNode } from "react";

// Shared winners-page prose that does not vary by edition. The intro restates
// the per-category rule (breadth of innovation, no single overall winner).
// Prizes are NOT here: they vary by year and are sourced from each edition's own
// prose. The participation FAQs moved to components/ParticipationFaqs.tsx, since
// they are now shared with the year pages.

export const WINNERS_INTRO: ReactNode = (
  <p>
    We name winners per category, rewarding breadth of innovation over a single
    best entry. We read every submission closely. Our judges give their time to
    do it right.
  </p>
);
