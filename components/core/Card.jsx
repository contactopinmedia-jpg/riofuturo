import React from "react";

/**
 * Card — elevated content surface. Optional media (image) header,
 * eyebrow, title, body, and footer slot. `tone` tints the surface;
 * `interactive` adds hover lift for clickable cards.
 */
export function Card({
  children,
  media,
  mediaHeight = 180,
  eyebrow,
  title,
  tone = "default",
  interactive = false,
  padding = 24,
  footer,
  style,
  ...rest
}) {
  const tones = {
    default: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)" },
    soft: { background: "var(--rf-blue-50)", border: "1px solid var(--rf-blue-100)" },
    farm: { background: "var(--bf-forest-50)", border: "1px solid var(--bf-forest-100)" },
    inverse: { background: "var(--rf-navy-900)", border: "1px solid var(--rf-navy-800)" },
  };
  const t = tones[tone] || tones.default;
  const onDark = tone === "inverse";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
        cursor: interactive ? "pointer" : "default",
        ...t,
        ...style,
      }}
      onMouseEnter={(e) => { if (interactive) { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; } }}
      onMouseLeave={(e) => { if (interactive) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; } }}
      {...rest}
    >
      {media && (
        <div style={{ height: mediaHeight, overflow: "hidden", flex: "none" }}>
          {typeof media === "string"
            ? <img src={media} alt={title || ""} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            : media}
        </div>
      )}
      <div style={{ padding, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        {eyebrow && (
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: onDark ? "var(--bf-lime-400)" : "var(--brand-primary)" }}>
            {eyebrow}
          </span>
        )}
        {title && (
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.015em", color: onDark ? "#fff" : "var(--text-strong)" }}>
            {title}
          </h3>
        )}
        {children && (
          <div style={{ fontSize: 15, lineHeight: 1.6, color: onDark ? "var(--rf-blue-200)" : "var(--text-body)" }}>
            {children}
          </div>
        )}
        {footer && <div style={{ marginTop: "auto", paddingTop: 8 }}>{footer}</div>}
      </div>
    </div>
  );
}
