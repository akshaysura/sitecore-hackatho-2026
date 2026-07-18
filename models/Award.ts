export type Award = {
  category: string;
  /** Joins back to a team in the same year's file. Winners never duplicate
   *  team data. */
  teamSlug: string;
  repoUrl: string | null;
};
