import type { ReactNode } from "react";
import { Accordion, AccordionItem } from "@/components/design-system";
import { YearSection } from "@/components/year/YearSection";

// The four participation FAQs as data. This is the single source for both the
// rendered accordion below and the FAQPage JSON-LD (lib/jsonld). Plain strings,
// so the schema's acceptedAnswer.text is byte-identical to the visible answer.
export const PARTICIPATION_FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "How many members can be in each team?",
    a: "There can only be 3 team members maximum in a team.",
  },
  {
    q: "Can I team up with members outside my organization?",
    a: "Absolutely. You can team up with any other Sitecore developer to form a team.",
  },
  {
    q: "Do we have to work all 24 hours?",
    a: "No. You can schedule your time and delegate. Use as much or as little of the 24 hours as you need.",
  },
  {
    q: "I am a team of one. Can I still participate?",
    a: "Get in touch. We can try to pair you with others in a similar situation and help you form a team.",
  },
];

// The standing participation FAQs. Present-tense and general on purpose: they
// describe the stable rules of the event (team size, teaming, the 24-hour
// window), not a live registration, so they read correctly on every edition's
// page, archived or current. Shared by every year page and by the current
// edition's winners page. A year with its own FAQ content would override this
// via content.faqs; none does today, so all editions use this set.
export const PARTICIPATION_FAQS: ReactNode = (
  <YearSection title="FAQs">
    <Accordion>
      {PARTICIPATION_FAQ_ITEMS.map((item, index) => (
        <AccordionItem key={item.q} q={item.q} defaultOpen={index === 0}>
          {item.a}
        </AccordionItem>
      ))}
    </Accordion>
  </YearSection>
);
