import { content2017 } from "@/components/year/content/Year2017";
import { WINNERS_INTRO } from "../WinnersDefaults";
import type { WinnersContent } from "../WinnersContent";

// content2017.prizes carries both the prize prose and the verbatim Hedgehog
// sponsor block; both are 2017's prize story, so they are surfaced here too.
export const winners2017: WinnersContent = {
  badge: "Winners 2017",
  title: "The 2017 winning teams",
  intro: WINNERS_INTRO,
  prizes: content2017.prizes,
};
