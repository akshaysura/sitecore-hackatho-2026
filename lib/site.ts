import type { Phase } from "@/models/Phase";
import type { Site } from "@/models/Site";
import siteData from "@/data/site.json";

// data/site.json is committed config. Phase and currentYear are flipped by a
// one-line diff and a push, never read from an env var and never computed from
// dates. A static export cannot flip itself when a clock runs out, so the
// repository is the source of truth for what production shows.
const site = siteData as Site;

export function getSite(): Site {
  return site;
}

export function getPhase(): Phase {
  return site.phase;
}

export function getCurrentYear(): number {
  return site.currentYear;
}
