import React from "react";

/**
 * Switch — on/off toggle. Lime track when on, for product/marketing
 * preference toggles.
 */
export function Switch({ checked = false, onChange, label, disabled = false, id, style, ...rest }) {
  const fieldId = id || (label ? `sw-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <label htmlFor={fieldId} style={{ display: "inline-flex", alignItems: "center", gap: 12, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, fontFamily: "var(--font-sans)", fontSize: 15, color: "var(--text-body)", ...style }}>
      <span
        onClick={(e) => { if (!disabled && onChange) { e.preventDefault(); onChange({ target: { checked: !checked } }); } }}
        style={{
          width: 44, height: 26, flex: "none", borderRadius: "var(--radius-pill)",
          background: checked ? "var(--bf-lime-500)" : "var(--neutral-300)",
          position: "relative", transition: "background var(--dur-base) var(--ease-standard)",
        }}
      >
        <span style={{ position: "absolute", top: 3, left: checked ? 21 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "var(--shadow-sm)", transition: "left var(--dur-base) var(--ease-out)" }} />
      </span>
      <input id={fieldId} type="checkbox" checked={checked} onChange={onChange} disabled={disabled} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      {label}
    </label>
  );
}
