import { content2015 } from "@/components/year/content/Year2015";
import { WINNERS_INTRO } from "../WinnersDefaults";
import type { WinnersContent } from "../WinnersContent";

// Prizes are reused from the year's own prose so the amount stays single-sourced
// and correct per edition.
export const winners2015: WinnersContent = {
  badge: "Winners 2015",
  title: "The 2015 winning teams",
  intro: WINNERS_INTRO,
  prizes: content2015.prizes,
};
