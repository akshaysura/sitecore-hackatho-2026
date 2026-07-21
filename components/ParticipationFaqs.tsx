import type { ReactNode } from "react";
import { Accordion, AccordionItem } from "@/components/design-system";
import { YearSection } from "@/components/year/YearSection";

// The standing participation FAQs. Present-tense and general on purpose: they
// describe the stable rules of the event (team size, teaming, the 24-hour
// window), not a live registration, so they read correctly on every edition's
// page, archived or current. Shared by every year page and by the current
// edition's winners page. A year with its own FAQ content would override this
// via content.faqs; none does today, so all editions use this set.
export const PARTICIPATION_FAQS: ReactNode = (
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
