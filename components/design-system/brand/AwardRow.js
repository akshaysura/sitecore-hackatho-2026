"use client";
import { useState } from "react";

/**
 * A winning entry on a year's winners page: the award category, the team name,
 * and an optional link to the GitHub repo. Mirrors the live winners layout.
 */
export function AwardRow({ category, team, repoUrl, index }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "20px 24px",
        background: "var(--surface-card)",
        border: "1px solid var(--border-subtle)",
        borderLeft: "4px solid var(--brand)",
        borderRadius: "var(--radius-md)",
      }}
    >
      {index != null && (
        <span
          style={{
            fontFamily: "var(--font-brand)",
            fontWeight: 900,
            fontSize: "26px",
            color: "var(--brand)",
            minWidth: "34px",
          }}
        >
          {String(index).padStart(2, "0")}
        </span>
      )}
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-brand)",
            fontWeight: 700,
            fontSize: "12px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--brand)",
            marginBottom: "3px",
          }}
        >
          {category}
        </div>
        <div
          style={{
            fontFamily: "var(--font-brand)",
            fontWeight: 700,
            fontSize: "20px",
            color: "var(--text-strong)",
          }}
        >
          {team}
        </div>
      </div>
      {repoUrl && (
        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            fontWeight: 500,
            color: hover ? "var(--brand-hover)" : "var(--brand)",
            textDecoration: "none",
            border: `1.5px solid ${hover ? "var(--brand-hover)" : "var(--border-default)"}`,
            borderRadius: "var(--radius-pill)",
            padding: "7px 16px",
            whiteSpace: "nowrap",
            transition: "color var(--dur-fast), border-color var(--dur-fast)",
          }}
        >
          {"</> GitHub Repo"}
        </a>
      )}
    </div>
  );
}
