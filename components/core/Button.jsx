import React from "react";

/**
 * Button — Río Futuro / Bueno Farms primary action control.
 * Variants map to the two-brand system: `primary` = corporate navy,
 * `farm` = Bueno Farms forest green, `lime` = accent, plus `secondary`
 * (outline) and `ghost` (text-only).
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  iconStart,
  iconEnd,
  disabled = false,
  full = false,
  type = "button",
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: { fontSize: 13, padding: "8px 14px", gap: 6, icon: 16, radius: "var(--radius-sm)" },
    md: { fontSize: 15, padding: "11px 20px", gap: 8, icon: 18, radius: "var(--radius-md)" },
    lg: { fontSize: 17, padding: "15px 28px", gap: 10, icon: 20, radius: "var(--radius-md)" },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: { background: "var(--rf-navy-700)", color: "#fff", border: "1.5px solid var(--rf-navy-700)" },
    farm: { background: "var(--bf-forest-700)", color: "#fff", border: "1.5px solid var(--bf-forest-700)" },
    lime: { background: "var(--bf-lime-500)", color: "var(--neutral-950)", border: "1.5px solid var(--bf-lime-500)" },
    secondary: { background: "transparent", color: "var(--rf-navy-700)", border: "1.5px solid var(--border-default)" },
    ghost: { background: "transparent", color: "var(--rf-navy-700)", border: "1.5px solid transparent" },
  };
  const v = variants[variant] || variants.primary;

  const base = {
    display: full ? "flex" : "inline-flex",
    width: full ? "100%" : undefined,
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: s.fontSize,
    letterSpacing: "-0.005em",
    lineHeight: 1,
    padding: s.padding,
    borderRadius: s.radius,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)",
    whiteSpace: "nowrap",
    ...v,
    ...style,
  };

  const hoverMap = {
    primary: "var(--rf-navy-800)",
    farm: "var(--bf-forest-800)",
    lime: "var(--bf-lime-400)",
  };

  function over(e) {
    if (disabled) return;
    if (hoverMap[variant]) { e.currentTarget.style.background = hoverMap[variant]; e.currentTarget.style.borderColor = hoverMap[variant]; }
    else if (variant === "secondary") { e.currentTarget.style.borderColor = "var(--rf-navy-700)"; e.currentTarget.style.background = "var(--rf-blue-50)"; }
    else if (variant === "ghost") { e.currentTarget.style.background = "var(--rf-blue-50)"; }
  }
  function out(e) {
    if (disabled) return;
    e.currentTarget.style.background = v.background;
    e.currentTarget.style.borderColor = v.border.split(" ").pop();
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={over}
      onMouseLeave={out}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "translateY(1px)"; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
      style={base}
      {...rest}
    >
      {iconStart && <i className={`iconoir-${iconStart}`} style={{ fontSize: s.icon }} />}
      {children}
      {iconEnd && <i className={`iconoir-${iconEnd}`} style={{ fontSize: s.icon }} />}
    </button>
  );
}
