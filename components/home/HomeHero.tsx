import Link from "next/link";
import { Badge } from "@/components/design-system";
import type { Phase } from "@/models/Phase";
import { HeroCountdown } from "./HeroCountdown";

type HomeHeroProps = {
  phase: Phase;
  currentYear: number;
  registerHref: string;
  teamsHref: string;
  winnersHref: string;
  startsAt: string | null;
};

export function HomeHero({
  phase,
  currentYear,
  registerHref,
  teamsHref,
  winnersHref,
  startsAt,
}: HomeHeroProps) {
  const isPre = phase === "pre";
  const badge = isPre
    ? `Registration open · March ${currentYear}`
    : `That's a wrap · March ${currentYear}`;
  const titleLead = isPre ? "Own it in" : "We owned it in";
  const sub = isPre
    ? "One theme. One window. Every time zone. Turn an idea into a working Sitecore solution. Then push it to the community and walk away owning it."
    : `That's a wrap on ${currentYear}. Teams took one theme and one 24-hour window and shipped working Sitecore modules straight to the community. Here's what they built.`;

  return (
    <section className="home-hero">
      <img
        src="/brand/mark-team-white.png"
        alt=""
        className="home-hero-glyph"
      />
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <Badge tone="brand">{badge}</Badge>
          <h1 className="home-hero-title">
            {titleLead}{" "}
            <span className="home-hero-title-accent">24 hours.</span>
          </h1>
          <p className="home-hero-sub">{sub}</p>
          {isPre ? (
            <>
              <div className="home-hero-ctas">
                <Link href={registerHref} className="home-cta home-cta-primary">
                  Register your team
                </Link>
                <Link href={teamsHref} className="home-cta home-cta-dark">
                  See who&apos;s competing
                </Link>
              </div>
              <div className="home-hero-countdown">
                <HeroCountdown startsAt={startsAt} dark />
              </div>
            </>
          ) : (
            <div className="home-hero-ctas">
              <Link href={winnersHref} className="home-cta home-cta-primary">
                See the {currentYear} winners
              </Link>
              <Link href={teamsHref} className="home-cta home-cta-dark">
                Browse the teams
              </Link>
            </div>
          )}
        </div>
        <HomeTerminal phase={phase} currentYear={currentYear} />
      </div>
    </section>
  );
}

function HomeTerminal({
  phase,
  currentYear,
}: {
  phase: Phase;
  currentYear: number;
}) {
  const isPre = phase === "pre";

  return (
    <div className="home-terminal">
      <div className="home-terminal-bar">
        <span
          className="home-terminal-dot home-terminal-dot-1"
          aria-hidden="true"
        />
        <span
          className="home-terminal-dot home-terminal-dot-2"
          aria-hidden="true"
        />
        <span
          className="home-terminal-dot home-terminal-dot-3"
          aria-hidden="true"
        />
        <span className="home-terminal-title">hackathon: zsh</span>
      </div>
      <div className="home-terminal-body">
        <div>
          <span className="home-terminal-prompt">$</span> git clone theme-
          {currentYear}.git
        </div>
        <div className="home-terminal-out">
          Theme drops about an hour before kickoff.{" "}
          <span className="home-terminal-strong">No spoilers.</span>
        </div>
        <div className="home-terminal-line">
          <span className="home-terminal-prompt">$</span> npm run build
          --window=24h
        </div>
        <div className="home-terminal-out">One window. Every time zone.</div>
        {isPre ? (
          <>
            <div className="home-terminal-line">
              <span className="home-terminal-prompt">$</span> git push
              sitecore-hackathon main
            </div>
            <div className="home-terminal-out home-terminal-success">
              &#10003; Pushed. The community can build on it now.
            </div>
            <div className="home-terminal-line">
              <span className="home-terminal-prompt">$</span>{" "}
              <span className="home-terminal-cursor" aria-hidden="true">
                &nbsp;
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="home-terminal-line">
              <span className="home-terminal-prompt">$</span> git log --oneline
              --since=hackathon
            </div>
            <div className="home-terminal-out home-terminal-success">
              &#10003; Modules shipped to the community.
            </div>
            <div className="home-terminal-line">
              <span className="home-terminal-prompt">$</span> open /winners
            </div>
          </>
        )}
      </div>
    </div>
  );
}
