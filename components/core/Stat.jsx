import React from "react";

/**
 * Stat — headline figure block for company facts and KPIs
 * (production capacity, markets, tons). Big Lemon Sans Rounded numeral with a
 * label and optional Iconoir icon. The brand leans on these heavily.
 */
export function Stat({ value, label, sub, icon, align = "left", tone = "navy", style, ...rest }) {
  const tones = {
    navy: "var(--rf-navy-700)",
    forest: "var(--bf-forest-700)",
    lime: "var(--bf-lime-600)",
    ink: "var(--neutral-900)",
  };
  const color = tones[tone] || tones.navy;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: align === "center" ? "center" : "flex-start", textAlign: align, ...style }} {...rest}>
      {icon && <i className={`iconoir-${icon}`} style={{ fontSize: 26, color, marginBottom: 4 }} />}
      <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color }}>
        {value}
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)" }}>
        {label}
      </div>
      {sub && <div style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 400, textTransform: "none", letterSpacing: 0, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}
