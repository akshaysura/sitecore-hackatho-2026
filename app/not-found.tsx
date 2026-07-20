import Link from "next/link";
import { buildEditions, yearHref } from "@/lib/content";
import { getCurrentYear } from "@/lib/site";

export default function NotFound() {
  const currentYear = getCurrentYear();
  const editions = buildEditions(currentYear);

  return (
    <main className="page-stub">
      <h1>Page not found</h1>
      <p>
        That page moved or never existed. Head to the current edition, or pick a
        year from the archive.
      </p>
      <p>
        <Link href={yearHref(currentYear)}>
          Go to Sitecore Hackathon {currentYear}
        </Link>
      </p>
      <nav aria-label="All editions">
        <ul>
          {editions.map((edition) => (
            <li key={edition.year}>
              <Link href={edition.href}>Sitecore Hackathon {edition.year}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
