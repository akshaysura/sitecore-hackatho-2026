/**
 * A winning entry on a year's winners page: the award category, the team name,
 * and an optional link to the GitHub repo. One group of a description list: the
 * category is the term (dt), the winning team and its repo are the value (dd).
 * The category number is display ordering only, aria-hidden so it is never read
 * as a rank. Styling lives in the app layer (winners-page.css .winners-award*).
 */
export function AwardRow({ category, team, repoUrl, index }) {
  return (
    <div className="winners-award">
      <dt className="winners-award-category">
        {index != null && (
          <span className="winners-award-num" aria-hidden="true">
            {String(index).padStart(2, "0")}
          </span>
        )}
        {category}
      </dt>
      <dd className="winners-award-team">
        {team}
        {repoUrl && (
          <a
            className="winners-award-repo"
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {"</> GitHub Repo"}
          </a>
        )}
      </dd>
    </div>
  );
}
