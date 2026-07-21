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
  const list = members.filter((m) => m && m.name);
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
            objectFit: "contain",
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
              // Muted-text token, not brand red: red on white at 11px is 4.27:1
              // and fails AA. Same fix as the year-detail-label and judge-company
              // caption labels.
              color: "var(--text-muted)",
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
              gap: "var(--space-1)",
            }}
          >
            {list.map((m) => (
              <li
                key={m.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "var(--space-2)",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--fs-small)",
                  color: "var(--text-muted)",
                }}
              >
                <span>{m.name}</span>
                {m.linkedin && (
                  <a
                    className="team-member-social"
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} on LinkedIn`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                    </svg>
                  </a>
                )}
                {m.twitter && (
                  <a
                    className="team-member-social"
                    href={m.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} on Twitter`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3L17.61 20.65z" />
                    </svg>
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
