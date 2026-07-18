"use client";
import { useState } from "react";

/** Text input with label. Focus ring is brand red. */
export function Input({ label, hint, error, id, prefix, ...rest }) {
  const [focus, setFocus] = useState(false);
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        fontFamily: "var(--font-body)",
      }}
    >
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: "13px",
            fontWeight: 700,
            color: "var(--text-strong)",
            fontFamily: "var(--font-brand)",
          }}
        >
          {label}
        </label>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "var(--white)",
          border: `1.5px solid ${error ? "var(--danger)" : focus ? "var(--brand)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-md)",
          boxShadow: focus ? "var(--shadow-focus)" : "none",
          transition:
            "border-color var(--dur-fast), box-shadow var(--dur-fast)",
          overflow: "hidden",
        }}
      >
        {prefix && (
          <span
            style={{
              paddingLeft: "12px",
              color: "var(--text-muted)",
              fontSize: "15px",
            }}
          >
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            padding: "11px 14px",
            fontSize: "15px",
            fontFamily: "var(--font-body)",
            color: "var(--text-strong)",
            width: "100%",
          }}
          {...rest}
        />
      </div>
      {(hint || error) && (
        <span
          style={{
            fontSize: "12.5px",
            color: error ? "var(--danger)" : "var(--text-muted)",
          }}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}
