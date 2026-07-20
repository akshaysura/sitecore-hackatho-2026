import type { ReactNode } from "react";
import { Accordion, AccordionItem } from "@/components/design-system";
import { YearSection } from "@/components/year/YearSection";

// Shared winners-page prose that does not vary by edition. The intro restates
// the per-category rule (breadth of innovation, no single overall winner), and
// the FAQs are the standing participation questions. Prizes are NOT here: they
// vary by year and are sourced from each edition's own prose.

export const WINNERS_INTRO: ReactNode = (
  <p>
    We name winners per category, rewarding breadth of innovation over a single
    best entry. We are going to be judgy here. We are judges, after all.
  </p>
);

export const WINNERS_FAQS: ReactNode = (
  <YearSection title="FAQs">
    <Accordion>
      <AccordionItem q="How many members can be in each team?" defaultOpen>
        There can only be 3 team members maximum in a team.
      </AccordionItem>
      <AccordionItem q="Can I team up with members outside my organization?">
        Absolutely. You can team up with any other Sitecore developer to form a
        team.
      </AccordionItem>
      <AccordionItem q="Do we have to work all 24 hours?">
        No. You can schedule your time and delegate. Use as much or as little of
        the 24 hours as you need.
      </AccordionItem>
      <AccordionItem q="I am a team of one. Can I still participate?">
        Get in touch. We can try to pair you with others in a similar situation
        and help you form a team.
      </AccordionItem>
    </Accordion>
  </YearSection>
);
