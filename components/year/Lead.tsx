import type { ReactNode } from "react";

// A bold lead-in label that owns its own trailing space. Rendering the space
// from inside the component means the consuming prose has no bare </strong>
// immediately followed by a text node, which SWC silently collapses when that
// text node contains an HTML entity (it drops the space, gluing the label to
// the next word). With the boundary gone, neither SWC nor Prettier has a gap to
// fight over. Use this for every "<strong>Label.</strong> Text" lead-in.
export function Lead({ children }: { children: ReactNode }) {
  return (
    <>
      <strong>{children}</strong>{" "}
    </>
  );
}
