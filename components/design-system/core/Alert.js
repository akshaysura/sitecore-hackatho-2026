const TONES = {
  info: {
    bg: "var(--surface-subtle)",
    bar: "var(--info)",
    fg: "var(--gray-800)",
  },
  brand: {
    bg: "var(--surface-brand-wash)",
    bar: "var(--brand)",
    fg: "var(--oxblood-800)",
  },
  success: {
    bg: "#EDF5ED",
    bar: "var(--success)",
    fg: "#1E4620",
  },
  warning: {
    bg: "#FDF3E3",
    bar: "var(--warning)",
    fg: "#7A4A00",
  },
  danger: {
    bg: "var(--red-050)",
    bar: "var(--danger)",
    fg: "var(--oxblood-800)",
  },
};

/** Inline notice / callout with a colored left bar. Use for rules, deadlines, tips. */
export function Alert({
  children,
  tone = "info",
  title,
  icon = null,
  ...rest
}) {
  const t = TONES[tone] || TONES.info;
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        background: t.bg,
        color: t.fg,
        borderLeft: `4px solid ${t.bar}`,
        borderRadius: "var(--radius-md)",
        padding: "14px 18px",
        fontFamily: "var(--font-body)",
        fontSize: "15px",
        lineHeight: 1.55,
        ...rest.style,
      }}
      {...rest}
    >
      {icon && (
        <span style={{ color: t.bar, flexShrink: 0, marginTop: "1px" }}>
          {icon}
        </span>
      )}
      <div>
        {title && (
          <div
            style={{
              fontWeight: 700,
              marginBottom: "3px",
              fontFamily: "var(--font-brand)",
            }}
          >
            {title}
          </div>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}
