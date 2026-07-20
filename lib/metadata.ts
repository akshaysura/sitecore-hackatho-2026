import type { Metadata } from "next";

// Interim OG/Twitter image: the near-square hexagon badge (1600x1758), which
// center-crops gracefully to a 1.91:1 card, unlike the wide wordmark that
// cropped to a partial-word sliver. A purpose-built 1200x630 social card stays a
// flagged post-launch TODO. Dimensions are declared so platforms crop from the
// center.
const OG_IMAGE = "/brand/badge-hexagon-2020.png";
const OG_IMAGE_WIDTH = 1600;
const OG_IMAGE_HEIGHT = 1758;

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
      images: [
        { url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
