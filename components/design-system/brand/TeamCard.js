"use client";
import { useState } from "react";

/**
 * A single team on a year's roster: square logo/photo, team name, country,
 * and up to three members. Falls back to the hexagon badge when a team has
 * no image (matches the live site's default thumbnail).
 */
export function TeamCard({
  name,
  country,
  members = [],
  image,
  fallback = "assets/badge-hexagon-2020.png",
}) {
  const [hover, setHover] = useState(false);
  const list = members.filter(Boolean);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--surface-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        textAlign: "center",
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-xs)",
        transform: hover ? "translateY(-3px)" : "none",
        transition:
          "box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-standard)",
      }}
    >
      <div
        style={{
          aspectRatio: "1 / 1",
          background: "var(--surface-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src={image || fallback}
          alt={name}
          style={{
            width: image ? "100%" : "62%",
            height: image ? "100%" : "auto",
            objectFit: "cover",
          }}
        />
      </div>
      <div style={{ padding: "16px 16px 20px" }}>
        <h3
          style={{
            fontFamily: "var(--font-brand)",
            fontWeight: 700,
            fontSize: "18px",
            color: "var(--text-strong)",
            margin: "0 0 4px",
            lineHeight: 1.2,
          }}
        >
          {name}
        </h3>
        {country && (
          <div
            style={{
              fontFamily: "var(--font-brand)",
              fontWeight: 700,
              fontSize: "11px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--brand)",
              marginBottom: "10px",
            }}
          >
            {country}
          </div>
        )}
        {list.length > 0 && (
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            {list.map((m, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "var(--text-muted)",
                }}
              >
                {m}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
