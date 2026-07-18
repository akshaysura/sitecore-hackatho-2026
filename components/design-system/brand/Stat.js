/** Big red number + label. Use for scale stats: "97 teams", "25+ countries". */
export function Stat({ value, label, sub, align = "left", dark = false }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        textAlign: align,
        alignItems: align === "center" ? "center" : "flex-start",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-brand)",
          fontWeight: 900,
          fontSize: "3.25rem",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: "var(--brand)",
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: "var(--font-brand)",
          fontWeight: 700,
          fontSize: "15px",
          color: dark ? "var(--white)" : "var(--text-strong)",
        }}
      >
        {label}
      </span>
      {sub && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            color: dark ? "var(--gray-300)" : "var(--text-muted)",
          }}
        >
          {sub}
        </span>
      )}
    </div>
  );
}
