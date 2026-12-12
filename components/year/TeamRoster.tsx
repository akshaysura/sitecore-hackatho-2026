import { TeamCard } from "@/components/design-system";
import type { Team } from "@/models/Team";
import { YearSection } from "./YearSection";

type TeamRosterProps = {
  teams: Team[];
};

// The hexagon badge, served absolutely so it resolves on every route.
const BADGE_FALLBACK = "/brand/badge-hexagon-2020.png";

// The roster carries id="teams": the 2016 and 2017 submission-stray redirects
// land on /sitecore-hackathon-{year}/#teams.
//
// Per-team write-ups are surfaced as a separate "What they built" list below the
// uniform card grid, not crammed into the four-column cards. The write-ups are
// sparse and concentrated (2015 to 2019; absent from 2020 on), so a multi-column
// card can never size to them without going ragged, and a paragraph is
// unreadable in a narrow card. Keeping the grid uniform lets it scale from 11
// teams (2014) to 97 (2019), and the write-up list simply does not render for a
// year whose teams carry neither a description nor a video. Nothing is invented
// where the data is absent.
//
// An empty roster (an edition before sign-ups land) keeps the heading and the
// id="teams" anchor, since the home hero and redirects target it, and shows a
// short line in place of an empty grid.
export function TeamRoster({ teams }: TeamRosterProps) {
  if (teams.length === 0) {
    return (
      <YearSection title="The teams" id="teams" className="year-roster">
        <div className="year-prose">
          <p>No teams yet. Teams show up here as they sign up.</p>
        </div>
      </YearSection>
    );
  }

  const writeups = teams.filter(
    (team) =>
      team.description ||
      team.descriptionLinks ||
      team.videoUrls ||
      team.unavailableVideoUrls,
  );

  return (
    <YearSection title="The teams" id="teams" className="year-roster">
      <div className="year-roster-grid">
        {teams.map((team) => (
          <TeamCard
            key={team.slug}
            name={team.name}
            country={team.countries.join(", ")}
            members={team.members}
            image={team.logo ?? undefined}
            fallback={BADGE_FALLBACK}
          />
        ))}
      </div>

      {writeups.length > 0 ? (
        <div className="year-writeups">
          <h3 className="year-section-title">What they built</h3>
          {writeups.map((team) => (
            <article key={team.slug} className="year-writeup">
              <h4 className="year-writeup-name">{team.name}</h4>
              {team.description ? (
                <p className="year-writeup-body">{team.description}</p>
              ) : null}
              {team.descriptionLinks ? (
                <ul className="year-writeup-links">
                  {team.descriptionLinks.map((link) =>
                    link.unavailable ? (
                      <li key={link.url}>
                        <span className="year-writeup-unavailable">
                          {link.label} (no longer available)
                        </span>
                      </li>
                    ) : (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      </li>
                    ),
                  )}
                </ul>
              ) : null}
              {team.videoUrls || team.unavailableVideoUrls ? (
                <div className="year-writeup-videos">
                  {(team.videoUrls ?? []).map((url, index) => (
                    <a
                      key={url}
                      className="year-writeup-video"
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {index === 0
                        ? "Watch the demo"
                        : "Watch the second video"}
                    </a>
                  ))}
                  {(team.unavailableVideoUrls ?? []).map((url) => (
                    <span
                      key={url}
                      className="year-writeup-video year-writeup-unavailable"
                    >
                      Watch the demo (no longer available)
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}
    </YearSection>
  );
}
