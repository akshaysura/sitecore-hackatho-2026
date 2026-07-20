import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Official rules",
  description: "The official rules for the first Sitecore Hackathon.",
  path: "/official-rules/",
});

export default function OfficialRulesPage() {
  return (
    <main className="page-stub">
      <h1>Official rules</h1>
    </main>
  );
}
