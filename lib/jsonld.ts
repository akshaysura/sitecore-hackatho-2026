import { PARTICIPATION_FAQ_ITEMS } from "@/components/ParticipationFaqs";
import {
  editionHasRun,
  editionScaleSentence,
  winnersHref,
  yearHref,
} from "@/lib/content";
import { getSite } from "@/lib/site";
import { absoluteUrl } from "@/lib/site-url";
import type { Year } from "@/models/Year";

// Structured data built at build time from the same data the pages render. All
// URLs go through absoluteUrl so they carry the production base. @id values let
// the per-page Event/Breadcrumb reference the site-wide Organization by id.

const ORG_ID = absoluteUrl("/#organization");
const WEBSITE_ID = absoluteUrl("/#website");
const OG_IMAGE = absoluteUrl("/brand/badge-hexagon-2020.png");

const ORG_DESCRIPTION =
  "A free, annual, 24-hour online competition for Sitecore developers worldwide, created and organized by Akshay Sura and judged by volunteer community members. It is independent and not run by Sitecore, the company.";

function socialHref(platform: string): string | undefined {
  return getSite().social.find((s) => s.platform === platform)?.href;
}

/** Site-wide Organization. Founder is a Person with only what the data supports:
 *  name and, when present, the LinkedIn from site.json. Nothing synthesized (no
 *  title, company, or dates), same discipline as the About organizer block. */
export function organizationSchema(): object {
  const linkedin = socialHref("linkedin");
  const github = socialHref("github");
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Sitecore Hackathon",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/logo-wordmark-ownit.png"),
    description: ORG_DESCRIPTION,
    founder: {
      "@type": "Person",
      name: "Akshay Sura",
      ...(linkedin ? { sameAs: linkedin } : {}),
    },
    ...(github ? { sameAs: [github] } : {}),
  };
}

/** Site-wide WebSite: declares the site name so an engine renders "Sitecore
 *  Hackathon" rather than the domain. No SearchAction, there is no site search. */
export function webSiteSchema(): object {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Sitecore Hackathon",
    url: absoluteUrl("/"),
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

/** Event for one edition, or null when the data has no start date. 2014 is null
 *  by design: startsAt is deliberately null and Google requires startDate, so no
 *  Event is emitted rather than fabricating a date. VirtualLocation.url points at
 *  the year page as a stand-in; the event ran on GitHub and in-window, so this is
 *  an approximation, not a literal venue. An edition that has not run yet
 *  (editionHasRun) is marked EventScheduled, even while its roster fills;
 *  completed editions carry no eventStatus, unchanged. */
export function eventSchema(year: Year): object | null {
  if (!year.startsAt) return null;
  const url = absoluteUrl(yearHref(year.year));
  const isUpcoming = !editionHasRun(year.year);
  return {
    "@type": "Event",
    name: `Sitecore Hackathon ${year.year}`,
    startDate: year.startsAt,
    ...(year.endsAt ? { endDate: year.endsAt } : {}),
    ...(isUpcoming ? { eventStatus: "https://schema.org/EventScheduled" } : {}),
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url },
    organizer: { "@id": ORG_ID },
    url,
    description: editionScaleSentence(year.year),
    image: OG_IMAGE,
    inLanguage: "en",
    isAccessibleForFree: true,
  };
}

/** FAQPage from the shared participation FAQ array, so the schema's questions and
 *  answers are the same source as the visible accordion. Only rendered where that
 *  accordion is visible (every year page; the current edition's winners page). */
export function participationFaqSchema(): object {
  return {
    "@type": "FAQPage",
    mainEntity: PARTICIPATION_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** BreadcrumbList only where a real parent-child path exists: the year page under
 *  Home, and the winners page under its year. Home, About, and rules pages are
 *  top-level and carry no breadcrumb. */
export function yearBreadcrumbSchema(year: number): object {
  return breadcrumb([
    { name: "Home", url: "/" },
    { name: `Sitecore Hackathon ${year}`, url: yearHref(year) },
  ]);
}

export function winnersBreadcrumbSchema(year: number): object {
  return breadcrumb([
    { name: "Home", url: "/" },
    { name: `Sitecore Hackathon ${year}`, url: yearHref(year) },
    { name: "Winners", url: winnersHref(year) },
  ]);
}

function breadcrumb(items: { name: string; url: string }[]): object {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}
