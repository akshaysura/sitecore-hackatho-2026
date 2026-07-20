import Link from "next/link";
import type { Phase } from "@/models/Phase";

type HomeCtaBandProps = {
  phase: Phase;
  currentYear: number;
  registerHref: string;
  winnersHref: string;
};

export function HomeCtaBand({
  phase,
  currentYear,
  registerHref,
  winnersHref,
}: HomeCtaBandProps) {
  const isPre = phase === "pre";
  const title = isPre ? "Ready to own it?" : "Missed this one?";
  const sub = isPre
    ? "Grab up to two other Sitecore devs, register, and we'll see you at the clock. Free, every year."
    : "The builds are open source and the next edition comes around every year. Dig into what teams shipped, then get ready to own the next one.";

  return (
    <section className="home-cta-band">
      <img
        src="/brand/mark-team-white.png"
        alt=""
        className="home-cta-band-glyph"
      />
      <div className="home-cta-band-inner">
        <div className="home-cta-band-copy">
          <h2 className="home-cta-band-title">{title}</h2>
          <p className="home-cta-band-sub">{sub}</p>
        </div>
        {isPre ? (
          <Link href={registerHref} className="home-cta home-cta-dark">
            Register your team
          </Link>
        ) : (
          <Link href={winnersHref} className="home-cta home-cta-dark">
            See the {currentYear} winners
          </Link>
        )}
      </div>
    </section>
  );
}
