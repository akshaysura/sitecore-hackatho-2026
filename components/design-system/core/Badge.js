/**
 * Small status/label chip. Solid red by default; also outline and neutral tones.
 */
export function Badge({
  children,
  tone = "brand",
  variant = "solid",
  size = "md",
  ...rest
}) {
  const tones = {
    brand: {
      solid: ["var(--brand)", "var(--white)"],
      soft: ["var(--surface-brand-wash)", "var(--brand-active)"],
      outline: ["transparent", "var(--brand)"],
    },
    dark: {
      solid: ["var(--surface-ink)", "var(--white)"],
      soft: ["var(--gray-100)", "var(--gray-900)"],
      outline: ["transparent", "var(--gray-900)"],
    },
    neutral: {
      solid: ["var(--gray-600)", "var(--white)"],
      soft: ["var(--gray-100)", "var(--gray-700)"],
      outline: ["transparent", "var(--gray-600)"],
    },
    success: {
      solid: ["var(--success)", "var(--white)"],
      soft: ["#E6F0E6", "var(--success)"],
      outline: ["transparent", "var(--success)"],
    },
  };
  const set =
    (tones[tone] || tones.brand)[variant] || (tones[tone] || tones.brand).solid;
  const [bg, fg] = set;
  const pad = size === "sm" ? "2px 8px" : "4px 11px";
  const fs = size === "sm" ? "11px" : "12px";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        background: bg,
        color: fg,
        border:
          variant === "outline"
            ? "1.5px solid currentColor"
            : "1.5px solid transparent",
        padding: pad,
        fontFamily: "var(--font-brand)",
        fontWeight: 700,
        fontSize: fs,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        borderRadius: "var(--radius-pill)",
        lineHeight: 1.2,
        whiteSpace: "nowrap",
        ...rest.style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
