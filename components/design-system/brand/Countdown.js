"use client";
import { useEffect, useMemo, useState } from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

/**
 * The signature 24-hour countdown. Ticks down to `deadline` (Date or ISO string).
 * Falls back to a static HH:MM:SS if no deadline is provided.
 */
export function Countdown({
  deadline,
  label = "Time remaining",
  compact = false,
  dark = false,
}) {
  const target = useMemo(
    () => (deadline ? new Date(deadline).getTime() : null),
    [deadline],
  );
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  let h = 24,
    m = 0,
    s = 0;
  if (target) {
    const diff = Math.max(0, target - now);
    h = Math.floor(diff / 3.6e6);
    m = Math.floor((diff % 3.6e6) / 6e4);
    s = Math.floor((diff % 6e4) / 1000);
  }
  const fg = dark ? "var(--white)" : "var(--text-strong)";
  const cell = (val, unit) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minWidth: compact ? "44px" : "68px",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontWeight: 700,
          fontSize: compact ? "24px" : "40px",
          lineHeight: 1,
          color: fg,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {pad(val)}
      </span>
      <span
        style={{
          fontSize: compact ? "9px" : "11px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: dark ? "var(--red-400)" : "var(--text-muted)",
          marginTop: "6px",
          fontWeight: 700,
        }}
      >
        {unit}
      </span>
    </div>
  );
  const sep = (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontWeight: 700,
        fontSize: compact ? "22px" : "36px",
        color: "var(--brand)",
        paddingBottom: compact ? "14px" : "22px",
      }}
    >
      {":"}
    </span>
  );
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: compact ? "4px" : "10px",
      }}
    >
      {label && !compact && (
        <span
          style={{
            fontFamily: "var(--font-brand)",
            fontWeight: 700,
            fontSize: "13px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--brand)",
          }}
        >
          {label}
        </span>
      )}
      <div
        style={{
          display: "inline-flex",
          alignItems: "flex-start",
          gap: compact ? "6px" : "10px",
        }}
      >
        {cell(h, "hrs")}
        {sep}
        {cell(m, "min")}
        {sep}
        {cell(s, "sec")}
      </div>
    </div>
  );
}
