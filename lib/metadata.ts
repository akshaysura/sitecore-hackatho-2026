import type { Metadata } from "next";

// A single OG/Twitter image for now, the brand wordmark. A purpose-built
// 1200x630 social card is a design asset to add later; flagged in PROGRESS.
const OG_IMAGE = "/brand/logo-wordmark-ownit.png";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Site-root-relative path, e.g. "/about/". Resolved to a bare non-www
   *  absolute canonical against metadataBase in the root layout. */
  path: string;
  /** Home passes its own title verbatim so the "%s | Sitecore Hackathon"
   *  template does not double it. */
  absoluteTitle?: boolean;
};

// Per-page metadata: title, description, a canonical, and matching Open Graph and
// Twitter card. metadataBase (set once in the root layout) turns the relative
// path into a bare non-www absolute URL.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Sitecore Hackathon",
      title,
      description,
      url: path,
      images: [{ url: OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
