import Link from "next/link";

type CommunityStripProps = {
  aboutHref: string;
};

export function CommunityStrip({ aboutHref }: CommunityStripProps) {
  return (
    <section className="home-community">
      <div className="home-community-inner">
        <img
          src="/brand/mark-team-white.png"
          alt=""
          className="home-community-mark"
        />
        <p className="home-community-text">
          <span className="home-community-lead">
            By the community, for the community.
          </span>{" "}
          The Sitecore Hackathon is organized, judged, and built by Sitecore
          developers around the world. Not by Sitecore, the company.{" "}
          <Link href={aboutHref} className="home-community-link">
            Read the brief &#8594;
          </Link>
        </p>
      </div>
    </section>
  );
}
