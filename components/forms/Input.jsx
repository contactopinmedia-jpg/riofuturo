import React from "react";

/**
 * Input — labelled text field with optional Iconoir leading icon,
 * helper text, and error state. Lime focus ring matches the brand.
 */
export function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon,
  helper,
  error,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || (label ? `in-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const borderColor = error ? "var(--danger)" : focus ? "var(--rf-navy-700)" : "var(--border-default)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && (
        <label htmlFor={fieldId} style={{ fontSize: 13, fontWeight: 600, color: "var(--text-strong)" }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        {icon && (
          <i className={`iconoir-${icon}`} style={{ position: "absolute", left: 13, fontSize: 18, color: focus ? "var(--rf-navy-700)" : "var(--text-subtle)", pointerEvents: "none" }} />
        )}
        <input
          id={fieldId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: "100%",
            fontFamily: "var(--font-sans)",
            fontSize: 15,
            color: "var(--text-strong)",
            padding: icon ? "11px 14px 11px 40px" : "11px 14px",
            borderRadius: "var(--radius-md)",
            border: `1.5px solid ${borderColor}`,
            background: disabled ? "var(--neutral-100)" : "#fff",
            outline: "none",
            boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
            transition: "border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)",
            boxSizing: "border-box",
          }}
          {...rest}
        />
      </div>
      {(helper || error) && (
        <span style={{ fontSize: 12, color: error ? "var(--danger)" : "var(--text-muted)" }}>
          {error || helper}
        </span>
      )}
    </div>
  );
}
