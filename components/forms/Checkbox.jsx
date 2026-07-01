import React from "react";

/**
 * Checkbox — square check control with label. Forest-green when
 * checked, matching the Bueno Farms product register.
 */
export function Checkbox({ label, checked = false, onChange, disabled = false, id, style, ...rest }) {
  const fieldId = id || (label ? `cb-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <label
      htmlFor={fieldId}
      style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, fontFamily: "var(--font-sans)", fontSize: 15, color: "var(--text-body)", ...style }}
    >
      <span
        style={{
          width: 20, height: 20, flex: "none",
          borderRadius: "var(--radius-xs)",
          border: `1.5px solid ${checked ? "var(--bf-forest-700)" : "var(--border-strong)"}`,
          background: checked ? "var(--bf-forest-700)" : "#fff",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          transition: "background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)",
        }}
      >
        {checked && <i className="iconoir-check" style={{ fontSize: 15, color: "#fff", strokeWidth: 2 }} />}
      </span>
      <input id={fieldId} type="checkbox" checked={checked} onChange={onChange} disabled={disabled} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      {label}
    </label>
  );
}
