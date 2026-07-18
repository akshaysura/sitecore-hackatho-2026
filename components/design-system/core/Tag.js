"use client";
import { useState } from "react";

/** Technology / topic tag, e.g. "JSS", "XM Cloud", "PowerShell". Mono, chip-shaped. */
export function Tag({ children, active = false, onRemove, onClick, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <span
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontFamily: "var(--font-mono)",
        fontWeight: 500,
        fontSize: "12.5px",
        padding: "5px 12px",
        borderRadius: "var(--radius-sm)",
        background: active
          ? "var(--brand)"
          : hover && onClick
            ? "var(--surface-sunken)"
            : "var(--surface-subtle)",
        color: active ? "var(--white)" : "var(--text-body)",
        border: `1px solid ${active ? "var(--brand)" : "var(--border-subtle)"}`,
        cursor: onClick ? "pointer" : "default",
        lineHeight: 1.3,
        transition: "background var(--dur-fast) var(--ease-standard)",
        ...rest.style,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "inherit",
            padding: 0,
            fontSize: "14px",
            lineHeight: 1,
            opacity: 0.7,
          }}
        >
          {"×"}
        </button>
      )}
    </span>
  );
}
