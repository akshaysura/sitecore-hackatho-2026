import type { Award } from "./Award";

export type Winners = {
  year: number;
  /** A flat list. No rank. No overall winner. */
  awards: Award[];
};
