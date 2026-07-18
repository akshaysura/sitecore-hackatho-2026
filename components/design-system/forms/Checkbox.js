"use client";
import { useState } from "react";

/** Checkbox with label. Checked state fills brand red. */
export function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  ...rest
}) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState(!!defaultChecked);
  const on = isControlled ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (!isControlled) setInternal(!on);
    onChange && onChange(!on);
  };
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        fontFamily: "var(--font-body)",
        fontSize: "15px",
        color: "var(--text-body)",
        userSelect: "none",
      }}
      {...rest}
    >
      <span
        onClick={toggle}
        style={{
          width: "20px",
          height: "20px",
          flexShrink: 0,
          borderRadius: "var(--radius-sm)",
          border: `2px solid ${on ? "var(--brand)" : "var(--border-strong)"}`,
          background: on ? "var(--brand)" : "var(--white)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all var(--dur-fast) var(--ease-standard)",
        }}
      >
        {on && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6.2L4.8 9L10 3"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label && <span onClick={toggle}>{label}</span>}
    </label>
  );
}
