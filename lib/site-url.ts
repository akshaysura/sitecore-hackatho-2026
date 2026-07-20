// The canonical site base URL, bare non-www, no trailing slash. This is the ONE
// place the origin lives, so sitemap, canonicals, Open Graph, and any absolute
// URL flip from a staging domain to production in a single change.
//
// The committed default is production. A staging deployment sets the SITE_URL
// env var to its own origin; at go-live the env var is removed and production
// falls back to this default. Read at build (metadata, sitemap, robots all run
// server-side at build for the static export).
const DEFAULT_SITE_URL = "https://sitecorehackathon.org";

export const SITE_URL = (process.env.SITE_URL ?? DEFAULT_SITE_URL).replace(
  /\/+$/,
  "",
);

/** Absolute URL for a site-root-relative path, on the base constant. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
