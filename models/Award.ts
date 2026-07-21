export type Award = {
  category: string;
  /** Joins back to a team in the same year's file. Winners never duplicate
   *  team data. */
  teamSlug: string;
  repoUrl: string | null;
  /** True when repoUrl is verifiably gone (repo deleted, no org fallback because
   *  the early years were hosted on personal/team accounts). The URL is kept as a
   *  record that the winning entry was published there, but rendered as
   *  non-clickable text rather than a live link into a 404. */
  repoUnavailable?: boolean;
};
