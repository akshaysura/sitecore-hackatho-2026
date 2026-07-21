import { type ReactNode } from "react";
import type { Metadata } from "next";
import { Lato, JetBrains_Mono } from "next/font/google";
import "../styles/design-system/styles.css";
import "./fonts.css";
import "./site-shell.css";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { organizationSchema, webSiteSchema } from "@/lib/jsonld";
import { getSite } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";
import {
  buildEditions,
  hasWinners,
  winnersHref,
  yearHref,
} from "@/lib/content";

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lato",
});

const jetBrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sitecore Hackathon",
    template: "%s | Sitecore Hackathon",
  },
  description:
    "The Sitecore Hackathon is a free, annual, 24-hour online competition for Sitecore developers worldwide.",
  openGraph: {
    type: "website",
    siteName: "Sitecore Hackathon",
    images: [
      { url: "/brand/badge-hexagon-2020.png", width: 1600, height: 1758 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/badge-hexagon-2020.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const site = getSite();
  const editions = buildEditions(site.currentYear);
  const currentWinnersHref = hasWinners(site.currentYear)
    ? winnersHref(site.currentYear)
    : yearHref(site.currentYear);
  const ctaHref =
    site.phase === "post" ? currentWinnersHref : yearHref(site.currentYear);

  return (
    <html lang="en" className={`${lato.variable} ${jetBrainsMono.variable}`}>
      <body>
        <JsonLd graph={[organizationSchema(), webSiteSchema()]} />
        <SiteHeader
          phase={site.phase}
          currentYear={site.currentYear}
          currentCtaHref={ctaHref}
          editions={editions}
        />
        {children}
        <SiteFooter currentWinnersHref={currentWinnersHref} />
      </body>
    </html>
  );
}
