import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The Sitecore Hackathon is a free, community-run, 24-hour online competition, created and organized by Akshay Sura and judged by volunteer community members. It is independent and not run by Sitecore, the company.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <main className="page-stub">
      <h1>About</h1>
    </main>
  );
}
