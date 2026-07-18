import type { NavItem } from "./NavItem";
import type { Phase } from "./Phase";
import type { SocialLink } from "./SocialLink";

export type Site = {
  currentYear: number;
  phase: Phase;
  nav: NavItem[];
  social: SocialLink[];
};
