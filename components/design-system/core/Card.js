"use client";
import { useState } from "react";

/** Content container. Default is a flat white card with hairline border; `raised` lifts it. */
export function Card({
  children,
  raised = false,
  accent = false,
  padding = "var(--space-6)",
  onClick,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const interactive = !!onClick;
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--surface-card)",
        border: "1px solid var(--border-subtle)",
        borderTop: accent
          ? "4px solid var(--brand)"
          : "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding,
        boxShadow: raised ? "var(--shadow-md)" : "var(--shadow-xs)",
        transition:
          "box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-standard)",
        transform: interactive && hover ? "translateY(-3px)" : "none",
        cursor: interactive ? "pointer" : "default",
        ...(interactive && hover ? { boxShadow: "var(--shadow-lg)" } : {}),
        ...rest.style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
