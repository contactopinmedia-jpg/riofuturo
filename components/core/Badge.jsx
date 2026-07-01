import React from "react";

/**
 * Badge — compact status / category label.
 * `tone` covers semantic states; `berry` renders a fruit-category
 * chip using the berry accent palette. `solid` fills, otherwise soft.
 */
export function Badge({ children, tone = "neutral", solid = false, berry, iconStart, style, ...rest }) {
  const tones = {
    neutral: { soft: ["var(--neutral-100)", "var(--neutral-700)"], solid: ["var(--neutral-700)", "#fff"] },
    navy: { soft: ["var(--rf-blue-50)", "var(--rf-navy-700)"], solid: ["var(--rf-navy-700)", "#fff"] },
    forest: { soft: ["var(--bf-forest-50)", "var(--bf-forest-700)"], solid: ["var(--bf-forest-700)", "#fff"] },
    lime: { soft: ["var(--bf-lime-100)", "var(--bf-lime-700)"], solid: ["var(--bf-lime-500)", "var(--neutral-950)"] },
    success: { soft: ["var(--success-bg)", "var(--bf-forest-700)"], solid: ["var(--success)", "#fff"] },
    warning: { soft: ["var(--warning-bg)", "#7a4a06"], solid: ["var(--warning)", "#fff"] },
    danger: { soft: ["var(--danger-bg)", "#7a241b"], solid: ["var(--danger)", "#fff"] },
  };

  const berryColors = {
    strawberry: "var(--berry-strawberry)",
    raspberry: "var(--berry-raspberry)",
    blueberry: "var(--berry-blueberry)",
    blackberry: "var(--berry-blackberry)",
    cherry: "var(--berry-cherry)",
  };

  let bg, fg, dot;
  if (berry) {
    dot = berryColors[berry] || "var(--neutral-400)";
    bg = "var(--neutral-100)";
    fg = "var(--neutral-800)";
  } else {
    const t = tones[tone] || tones.neutral;
    [bg, fg] = solid ? t.solid : t.soft;
  }

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-sans)",
        fontWeight: 600,
        fontSize: 12,
        letterSpacing: "0.01em",
        lineHeight: 1,
        padding: "5px 10px",
        borderRadius: "var(--radius-pill)",
        background: bg,
        color: fg,
        whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {berry && <span style={{ width: 7, height: 7, borderRadius: "50%", background: dot, flex: "none" }} />}
      {iconStart && <i className={`iconoir-${iconStart}`} style={{ fontSize: 14 }} />}
      {children}
    </span>
  );
}
