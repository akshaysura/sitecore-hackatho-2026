"use client";
import { useState } from "react";

const SIZES = {
  sm: {
    padding: "8px 16px",
    fontSize: "13px",
    gap: "6px",
  },
  md: {
    padding: "11px 22px",
    fontSize: "15px",
    gap: "8px",
  },
  lg: {
    padding: "15px 30px",
    fontSize: "17px",
    gap: "10px",
  },
};
const VARIANTS = {
  primary: {
    background: "var(--brand)",
    color: "var(--text-on-brand)",
    border: "2px solid var(--brand)",
  },
  secondary: {
    background: "transparent",
    color: "var(--brand)",
    border: "2px solid var(--brand)",
  },
  ghost: {
    background: "transparent",
    color: "var(--text-strong)",
    border: "2px solid transparent",
  },
  dark: {
    background: "var(--surface-ink)",
    color: "var(--text-inverse)",
    border: "2px solid var(--surface-ink)",
  },
};

/** Primary call-to-action button. Red fill is the default brand CTA. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  onClick,
  type = "button",
  ...rest
}) {
  const sz = SIZES[size] || SIZES.md;
  const vr = VARIANTS[variant] || VARIANTS.primary;
  const [hover, setHover] = useState(false);
  let bg = vr.background,
    color = vr.color,
    border = vr.border;
  if (hover && !disabled) {
    if (variant === "primary") {
      bg = "var(--brand-hover)";
      border = "2px solid var(--brand-hover)";
    } else if (variant === "secondary") {
      bg = "var(--surface-brand-wash)";
    } else if (variant === "ghost") {
      bg = "var(--surface-sunken)";
    } else if (variant === "dark") {
      bg = "var(--gray-800)";
      border = "2px solid var(--gray-800)";
    }
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: fullWidth ? "flex" : "inline-flex",
        width: fullWidth ? "100%" : "auto",
        alignItems: "center",
        justifyContent: "center",
        gap: sz.gap,
        padding: sz.padding,
        fontFamily: "var(--font-brand)",
        fontWeight: 700,
        fontSize: sz.fontSize,
        lineHeight: 1,
        letterSpacing: "0.01em",
        borderRadius: "var(--radius-pill)",
        background: bg,
        color,
        border,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition:
          "background var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
        transform: hover && !disabled ? "translateY(-1px)" : "none",
        whiteSpace: "nowrap",
        ...rest.style,
      }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
