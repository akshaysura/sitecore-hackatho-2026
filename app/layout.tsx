import { type ReactNode } from "react";
import type { Metadata } from "next";
import { Lato, JetBrains_Mono } from "next/font/google";
import "../styles/design-system/styles.css";
import "./fonts.css";
import "./site-shell.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { getSite } from "@/lib/site";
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
  title: "Sitecore Hackathon",
  description:
    "The Sitecore Hackathon is a free, annual, 24-hour online competition for Sitecore developers worldwide.",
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
