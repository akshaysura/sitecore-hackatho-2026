import type { TeamMember } from "./TeamMember";

export type Team = {
  /** Stable, lowercase, hyphenated. The anchor target, the image filename, and
   *  the join key from the winners file. */
  slug: string;
  name: string;
  /** Canonical country names validated against data/countries.json. */
  countries: string[];
  /** Path under public/, or null when the team has no artwork (the component
   *  falls back to the hexagon badge). Never the WordPress fallback image. */
  logo: string | null;
  members: TeamMember[];
  /** What the team built, in prose. Optional and sparse: present only where the
   *  source actually wrote it up (2015 to 2017 broadly, winners only 2018 to
   *  2019, none 2022 onward). A team the source never described has no
   *  description key at all. Never backfilled. */
  description?: string;
  /** Links that appeared inside a team's write-up on the source page but cannot
   *  live in the plain-string description (published-module and blog-post links
   *  on the 2015 winners). Each has a url and its verbatim anchor label. Present
   *  only where the write-up carried them, absent otherwise, never null, never
   *  an empty array. unavailable marks a link whose target is verifiably gone
   *  (host dead or removed): the reference is kept and recorded, but rendered as
   *  non-clickable text so no one clicks into a dead page. */
  descriptionLinks?: { url: string; label: string; unavailable?: boolean }[];
  /** The team's submission video links, present only where at least one real
   *  video exists. A few teams submitted more than one; order is preserved as it
   *  appeared on the source page. Absent otherwise, never null, never an empty
   *  array, never backfilled. */
  videoUrls?: string[];
  /** Submission videos whose host is verifiably gone (dead Screencast links).
   *  The URL is kept as a record that the team submitted a video there, but it
   *  is rendered as non-clickable text, not a live link into a dead page.
   *  Sparse, same as videoUrls. */
  unavailableVideoUrls?: string[];
};
