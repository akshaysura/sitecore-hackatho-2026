// The migration source map: every live URL that carries edition data, keyed by
// year. Year 2014 is the first-ever edition, outside the numbered series.
export const YEAR_PAGES = {
  2014: "/first-ever-sitecore-hackathon/",
  2015: "/sitecore-hackathon-2015/",
  2016: "/sitecore-hackathon-2016/",
  2017: "/sitecore-hackathon-2017/",
  2018: "/sitecore-hackathon-2018/",
  2019: "/sitecore-hackathon-2019/",
  2020: "/sitecore-hackathon-2020/",
  2021: "/sitecore-hackathon-2021/",
  2022: "/sitecore-hackathon-2022/",
  2023: "/sitecore-hackathon-2023/",
  2024: "/sitecore-hackathon-2024/",
  2025: "/sitecore-hackathon-2025/",
  2026: "/sitecore-hackathon-2026/",
};

// Winners pages exist for 2015 to 2026. 2014 has no winners page; its ranking
// is prose on the year page (see PROGRESS.md, Option B).
export const WINNERS_PAGES = {
  2015: "/sitecore-hackathon-2015-winning-teams/",
  2016: "/sitecore-hackathon-2016-winning-teams/",
  2017: "/sitecore-hackathon-2017-winning-teams/",
  2018: "/sitecore-hackathon-2018-winning-teams/",
  2019: "/sitecore-hackathon-2019-winning-teams/",
  2020: "/sitecore-hackathon-2020-winning-teams/",
  2021: "/sitecore-hackathon-2021-winning-teams/",
  2022: "/sitecore-hackathon-2022-winning-teams/",
  2023: "/sitecore-hackathon-2023-winning-teams/",
  2024: "/sitecore-hackathon-2024-winning-teams/",
  2025: "/sitecore-hackathon-2025-winning-teams/",
  2026: "/sitecore-hackathon-2026-winning-teams/",
};

// Strays that map to a year file's links.submissionVideos.
export const SUBMISSION_PAGES = {
  2016: "/sitecore-hackathon-2016-team-submissions/",
  2017: "/sitecore-hackathon-2017-submission-videos/",
};

export const BASE = "https://sitecorehackathon.org";
