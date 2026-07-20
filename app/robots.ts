import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";

// Required for a metadata route under output: export.
export const dynamic = "force-static";

// Open to all crawlers; point them at the sitemap on the base constant. No
// analytics or tracking directives.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
