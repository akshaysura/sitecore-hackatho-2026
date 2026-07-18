import { type ReactNode } from "react";
import type { Metadata } from "next";
import { Lato, JetBrains_Mono } from "next/font/google";
import "../styles/design-system/styles.css";
import "./fonts.css";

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
  return (
    <html lang="en" className={`${lato.variable} ${jetBrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
