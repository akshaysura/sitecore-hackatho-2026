import Link from "next/link";

type SiteFooterProps = {
  currentWinnersHref: string;
};

export function SiteFooter({ currentWinnersHref }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <div className="site-footer-lockup">
            <img
              src="/brand/mark-team-white.png"
              alt=""
              className="site-footer-mark"
            />
            <span className="site-footer-wordmark">Sitecore Hackathon</span>
          </div>
          <p className="site-footer-tagline">
            A free event run by the Sitecore community. Organized by Akshay
            Sura, judged by community volunteers.
          </p>
        </div>
        <nav className="site-footer-links" aria-label="Footer">
          <a
            href="https://github.com/Sitecore-Hackathon"
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer-link"
          >
            GitHub org
          </a>
          <Link href="/about/" className="site-footer-link">
            About
          </Link>
          <Link href={currentWinnersHref} className="site-footer-link">
            Past winners
          </Link>
        </nav>
      </div>
    </footer>
  );
}
