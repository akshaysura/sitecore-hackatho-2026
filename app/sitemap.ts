import type { MetadataRoute } from "next";
import {
  listWinnerYears,
  listYearNumbers,
  winnersHref,
  yearHref,
} from "@/lib/content";
import { absoluteUrl } from "@/lib/site-url";

// Required for a metadata route under output: export.
export const dynamic = "force-static";

// Canonical routes only, absolute on the base constant. Deliberately excludes the
// redirect sources (the submission strays, the 2020 winners URL), the dropped
// WordPress cruft, and the 404. yearHref maps 2014 to /first-ever-sitecore-
// hackathon/ and the rest to /sitecore-hackathon-{year}/.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/official-rules/",
    "/official-rules-2015/",
    "/official-rules-2016/",
    "/official-rules-2017/",
    ...listYearNumbers().map(yearHref),
    ...listWinnerYears().map(winnersHref),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
