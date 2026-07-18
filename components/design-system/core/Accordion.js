"use client";
import { useState } from "react";

/** Single collapsible FAQ item. Use inside an Accordion. */
export function AccordionItem({ q, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: "1px solid var(--border-subtle)" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          padding: "18px 4px",
          fontFamily: "var(--font-brand)",
          fontWeight: 700,
          fontSize: "17px",
          color: "var(--text-strong)",
        }}
      >
        <span>{q}</span>
        <span
          style={{
            color: "var(--brand)",
            fontSize: "22px",
            lineHeight: 1,
            flexShrink: 0,
            transform: open ? "rotate(45deg)" : "none",
            transition: "transform var(--dur-base) var(--ease-standard)",
          }}
        >
          {"+"}
        </span>
      </button>
      {open && (
        <div
          style={{
            padding: "0 4px 20px",
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            lineHeight: 1.6,
            color: "var(--text-muted)",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/** FAQ container. Wrap AccordionItem children. */
export function Accordion({ children }) {
  return (
    <div style={{ borderTop: "1px solid var(--border-subtle)" }}>
      {children}
    </div>
  );
}
