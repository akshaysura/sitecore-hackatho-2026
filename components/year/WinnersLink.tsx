import Link from "next/link";
import { winnersHref } from "@/lib/content";

type WinnersLinkProps = {
  year: number;
};

// Shown only when data/winners/{year}.json exists; omitted entirely otherwise
// (2014 and 2020 have no winners file and carry ranked results as prose).
export function WinnersLink({ year }: WinnersLinkProps) {
  return (
    <Link href={winnersHref(year)} className="year-winners-link">
      See the {year} winning teams
    </Link>
  );
}
