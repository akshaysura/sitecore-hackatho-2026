"use client";
import { useState } from "react";

/** Native select styled to the brand. */
export function Select({ label, hint, options = [], id, ...rest }) {
  const [focus, setFocus] = useState(false);
  const selId = id || `sel-${Math.random().toString(36).slice(2, 8)}`;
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
          htmlFor={selId}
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
      <div style={{ position: "relative" }}>
        <select
          id={selId}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            appearance: "none",
            width: "100%",
            padding: "11px 38px 11px 14px",
            fontSize: "15px",
            fontFamily: "var(--font-body)",
            color: "var(--text-strong)",
            background: "var(--white)",
            border: `1.5px solid ${focus ? "var(--brand)" : "var(--border-default)"}`,
            borderRadius: "var(--radius-md)",
            boxShadow: focus ? "var(--shadow-focus)" : "none",
            cursor: "pointer",
            outline: "none",
            transition:
              "border-color var(--dur-fast), box-shadow var(--dur-fast)",
          }}
          {...rest}
        >
          {options.map((o) => {
            const val = typeof o === "string" ? o : o.value;
            const lbl = typeof o === "string" ? o : o.label;
            return (
              <option key={val} value={val}>
                {lbl}
              </option>
            );
          })}
        </select>
        <span
          style={{
            position: "absolute",
            right: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none",
            color: "var(--text-muted)",
            fontSize: "11px",
          }}
        >
          {"▼"}
        </span>
      </div>
      {hint && (
        <span
          style={{
            fontSize: "12.5px",
            color: "var(--text-muted)",
          }}
        >
          {hint}
        </span>
      )}
    </div>
  );
}
