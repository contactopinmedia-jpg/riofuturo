/* @ds-bundle: {"format":3,"namespace":"ROFuturoDesignSystem_4f8778","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"3a32f7603b5e","components/core/Button.jsx":"597dde23d1f8","components/core/Card.jsx":"da66b3984bcb","components/core/Stat.jsx":"2b1bcade2d96","components/forms/Checkbox.jsx":"0f841b612a4b","components/forms/Input.jsx":"94b7d11e37f5","components/forms/Switch.jsx":"6ec21b30e387","ui_kits/website/BerriesScreen.jsx":"c07b3fb351f3","ui_kits/website/ContactScreen.jsx":"b45f388a7b7d","ui_kits/website/Footer.jsx":"2a8a55e97998","ui_kits/website/Header.jsx":"6037f5576cb2","ui_kits/website/HomeScreen.jsx":"04a55aaf32ef","ui_kits/website/ProcessScreen.jsx":"e40745e214fd"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ROFuturoDesignSystem_4f8778 = window.ROFuturoDesignSystem_4f8778 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — compact status / category label.
 * `tone` covers semantic states; `berry` renders a fruit-category
 * chip using the berry accent palette. `solid` fills, otherwise soft.
 */
function Badge({
  children,
  tone = "neutral",
  solid = false,
  berry,
  iconStart,
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      soft: ["var(--neutral-100)", "var(--neutral-700)"],
      solid: ["var(--neutral-700)", "#fff"]
    },
    navy: {
      soft: ["var(--rf-blue-50)", "var(--rf-navy-700)"],
      solid: ["var(--rf-navy-700)", "#fff"]
    },
    forest: {
      soft: ["var(--bf-forest-50)", "var(--bf-forest-700)"],
      solid: ["var(--bf-forest-700)", "#fff"]
    },
    lime: {
      soft: ["var(--bf-lime-100)", "var(--bf-lime-700)"],
      solid: ["var(--bf-lime-500)", "var(--neutral-950)"]
    },
    success: {
      soft: ["var(--success-bg)", "var(--bf-forest-700)"],
      solid: ["var(--success)", "#fff"]
    },
    warning: {
      soft: ["var(--warning-bg)", "#7a4a06"],
      solid: ["var(--warning)", "#fff"]
    },
    danger: {
      soft: ["var(--danger-bg)", "#7a241b"],
      solid: ["var(--danger)", "#fff"]
    }
  };
  const berryColors = {
    strawberry: "var(--berry-strawberry)",
    raspberry: "var(--berry-raspberry)",
    blueberry: "var(--berry-blueberry)",
    blackberry: "var(--berry-blackberry)",
    cherry: "var(--berry-cherry)"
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
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), berry && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: dot,
      flex: "none"
    }
  }), iconStart && /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${iconStart}`,
    style: {
      fontSize: 14
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — Río Futuro / Bueno Farms primary action control.
 * Variants map to the two-brand system: `primary` = corporate navy,
 * `farm` = Bueno Farms forest green, `lime` = accent, plus `secondary`
 * (outline) and `ghost` (text-only).
 */
function Button({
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
    sm: {
      fontSize: 13,
      padding: "8px 14px",
      gap: 6,
      icon: 16,
      radius: "var(--radius-sm)"
    },
    md: {
      fontSize: 15,
      padding: "11px 20px",
      gap: 8,
      icon: 18,
      radius: "var(--radius-md)"
    },
    lg: {
      fontSize: 17,
      padding: "15px 28px",
      gap: 10,
      icon: 20,
      radius: "var(--radius-md)"
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: "var(--rf-navy-700)",
      color: "#fff",
      border: "1.5px solid var(--rf-navy-700)"
    },
    farm: {
      background: "var(--bf-forest-700)",
      color: "#fff",
      border: "1.5px solid var(--bf-forest-700)"
    },
    lime: {
      background: "var(--bf-lime-500)",
      color: "var(--neutral-950)",
      border: "1.5px solid var(--bf-lime-500)"
    },
    secondary: {
      background: "transparent",
      color: "var(--rf-navy-700)",
      border: "1.5px solid var(--border-default)"
    },
    ghost: {
      background: "transparent",
      color: "var(--rf-navy-700)",
      border: "1.5px solid transparent"
    }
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
    ...style
  };
  const hoverMap = {
    primary: "var(--rf-navy-800)",
    farm: "var(--bf-forest-800)",
    lime: "var(--bf-lime-400)"
  };
  function over(e) {
    if (disabled) return;
    if (hoverMap[variant]) {
      e.currentTarget.style.background = hoverMap[variant];
      e.currentTarget.style.borderColor = hoverMap[variant];
    } else if (variant === "secondary") {
      e.currentTarget.style.borderColor = "var(--rf-navy-700)";
      e.currentTarget.style.background = "var(--rf-blue-50)";
    } else if (variant === "ghost") {
      e.currentTarget.style.background = "var(--rf-blue-50)";
    }
  }
  function out(e) {
    if (disabled) return;
    e.currentTarget.style.background = v.background;
    e.currentTarget.style.borderColor = v.border.split(" ").pop();
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: over,
    onMouseLeave: out,
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(1px)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "translateY(0)";
    },
    style: base
  }, rest), iconStart && /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${iconStart}`,
    style: {
      fontSize: s.icon
    }
  }), children, iconEnd && /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${iconEnd}`,
    style: {
      fontSize: s.icon
    }
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — elevated content surface. Optional media (image) header,
 * eyebrow, title, body, and footer slot. `tone` tints the surface;
 * `interactive` adds hover lift for clickable cards.
 */
function Card({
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
    default: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)"
    },
    soft: {
      background: "var(--rf-blue-50)",
      border: "1px solid var(--rf-blue-100)"
    },
    farm: {
      background: "var(--bf-forest-50)",
      border: "1px solid var(--bf-forest-100)"
    },
    inverse: {
      background: "var(--rf-navy-900)",
      border: "1px solid var(--rf-navy-800)"
    }
  };
  const t = tones[tone] || tones.default;
  const onDark = tone === "inverse";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      boxShadow: "var(--shadow-sm)",
      transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
      cursor: interactive ? "pointer" : "default",
      ...t,
      ...style
    },
    onMouseEnter: e => {
      if (interactive) {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
      }
    },
    onMouseLeave: e => {
      if (interactive) {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
      }
    }
  }, rest), media && /*#__PURE__*/React.createElement("div", {
    style: {
      height: mediaHeight,
      overflow: "hidden",
      flex: "none"
    }
  }, typeof media === "string" ? /*#__PURE__*/React.createElement("img", {
    src: media,
    alt: title || "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }) : media), /*#__PURE__*/React.createElement("div", {
    style: {
      padding,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      flex: 1
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: onDark ? "var(--bf-lime-400)" : "var(--brand-primary)"
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      color: onDark ? "#fff" : "var(--text-strong)"
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.6,
      color: onDark ? "var(--rf-blue-200)" : "var(--text-body)"
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 8
    }
  }, footer)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stat — headline figure block for company facts and KPIs
 * (production capacity, markets, tons). Big Lemon Sans Rounded numeral with a
 * label and optional Iconoir icon. The brand leans on these heavily.
 */
function Stat({
  value,
  label,
  sub,
  icon,
  align = "left",
  tone = "navy",
  style,
  ...rest
}) {
  const tones = {
    navy: "var(--rf-navy-700)",
    forest: "var(--bf-forest-700)",
    lime: "var(--bf-lime-600)",
    ink: "var(--neutral-900)"
  };
  const color = tones[tone] || tones.navy;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: align === "center" ? "center" : "flex-start",
      textAlign: align,
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${icon}`,
    style: {
      fontSize: 26,
      color,
      marginBottom: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 48,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      lineHeight: 1,
      color
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      fontWeight: 400,
      textTransform: "none",
      letterSpacing: 0,
      marginTop: 2
    }
  }, sub));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Checkbox — square check control with label. Forest-green when
 * checked, matching the Bueno Farms product register.
 */
function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const fieldId = id || (label ? `cb-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      color: "var(--text-body)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: "none",
      borderRadius: "var(--radius-xs)",
      border: `1.5px solid ${checked ? "var(--bf-forest-700)" : "var(--border-strong)"}`,
      background: checked ? "var(--bf-forest-700)" : "#fff",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)"
    }
  }, checked && /*#__PURE__*/React.createElement("i", {
    className: "iconoir-check",
    style: {
      fontSize: 15,
      color: "#fff",
      strokeWidth: 2
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — labelled text field with optional Iconoir leading icon,
 * helper text, and error state. Lime focus ring matches the brand.
 */
function Input({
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      alignItems: "center"
    }
  }, icon && /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${icon}`,
    style: {
      position: "absolute",
      left: 13,
      fontSize: 18,
      color: focus ? "var(--rf-navy-700)" : "var(--text-subtle)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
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
      boxSizing: "border-box"
    }
  }, rest))), (helper || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: error ? "var(--danger)" : "var(--text-muted)"
    }
  }, error || helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — on/off toggle. Lime track when on, for product/marketing
 * preference toggles.
 */
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const fieldId = id || (label ? `sw-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      color: "var(--text-body)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      if (!disabled && onChange) {
        e.preventDefault();
        onChange({
          target: {
            checked: !checked
          }
        });
      }
    },
    style: {
      width: 44,
      height: 26,
      flex: "none",
      borderRadius: "var(--radius-pill)",
      background: checked ? "var(--bf-lime-500)" : "var(--neutral-300)",
      position: "relative",
      transition: "background var(--dur-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: checked ? 21 : 3,
      width: 20,
      height: 20,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-sm)",
      transition: "left var(--dur-base) var(--ease-out)"
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BerriesScreen.jsx
try { (() => {
// BerriesScreen — full product catalog.
function BerriesScreen({
  onNav
}) {
  const {
    Badge,
    Card,
    Button
  } = window.ROFuturoDesignSystem_4f8778;
  const items = [{
    name: "Blueberries",
    berry: "blueberry",
    photo: "../../assets/packshots/pack-blueberry.png",
    conv: "1,600",
    org: "2,000"
  }, {
    name: "Raspberries",
    berry: "raspberry",
    photo: "../../assets/packshots/pack-raspberry.png",
    conv: "1,200",
    org: "1,000"
  }, {
    name: "Strawberries",
    berry: "strawberry",
    photo: "../../assets/packshots/pack-strawberry.png",
    conv: "400",
    org: "1,000"
  }, {
    name: "Blackberries",
    berry: "blackberry",
    photo: "../../assets/packshots/pack-blackberry.png",
    conv: "450",
    org: "350"
  }, {
    name: "Cherries",
    berry: "cherry",
    photo: "../../assets/photos/raspberry-macro.png",
    conv: "500",
    org: "—"
  }, {
    name: "Berry Mix",
    berry: "blueberry",
    photo: "../../assets/packshots/pack-berrymix.png",
    conv: "800",
    org: "500"
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--rf-navy-900)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "64px 32px 56px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--bf-lime-400)"
    }
  }, "Catalog \xB7 Top varieties"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "14px 0 0",
      fontSize: 48,
      letterSpacing: "-0.03em",
      color: "#fff"
    }
  }, "Our berries"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 0",
      fontSize: 18,
      color: "var(--rf-blue-200)",
      maxWidth: 620
    }
  }, "Conventional and organic fruit, IQF-frozen and packed for retail and bulk. Volumes shown are annual capacity in metric tons."))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "56px 32px 24px",
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 28
    }
  }, items.map(b => /*#__PURE__*/React.createElement(Card, {
    key: b.name,
    interactive: true,
    media: b.photo,
    mediaHeight: 220,
    title: b.name,
    eyebrow: "Frozen IQF",
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      berry: b.berry
    }, "Conv ", b.conv, "t"), /*#__PURE__*/React.createElement(Badge, {
      tone: "forest"
    }, "Org ", b.org, "t"))
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--text-muted)"
    }
  }, "Retail \xB7 bulk \xB7 private label")))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "32px 32px 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bf-forest-50)",
      border: "1px solid var(--bf-forest-100)",
      borderRadius: "var(--radius-xl)",
      padding: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 32,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 540
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 26,
      color: "var(--bf-forest-700)"
    }
  }, "Need a custom blend or format?"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      fontSize: 16,
      color: "var(--text-body)"
    }
  }, "We build Berry Mix, Berry Cherry and Forest Berry combinations to each market's spec \u2014 conventional or organic.")), /*#__PURE__*/React.createElement(Button, {
    variant: "farm",
    size: "lg",
    iconEnd: "arrow-right",
    onClick: () => onNav("contact")
  }, "Talk to our team"))));
}
window.BerriesScreen = BerriesScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BerriesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactScreen.jsx
try { (() => {
// ContactScreen — quote-request form + contact info.
function ContactScreen() {
  const {
    Input,
    Checkbox,
    Button,
    Badge
  } = window.ROFuturoDesignSystem_4f8778;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "72px 32px 96px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "rf-eyebrow"
  }, "Let's talk"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "10px 0 0",
      fontSize: 44,
      letterSpacing: "-0.03em"
    }
  }, "Request a quote"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 32px",
      fontSize: 17,
      lineHeight: 1.6,
      color: "var(--text-muted)",
      maxWidth: 440
    }
  }, "Tell us what you need and our commercial team in R\xEDo Bueno will get back to you within two business days."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20,
      background: "var(--rf-navy-900)",
      borderRadius: "var(--radius-xl)",
      padding: 28,
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.12em",
      color: "var(--bf-lime-400)",
      textTransform: "uppercase"
    }
  }, "Export Manager"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      marginTop: 6
    }
  }, "Vicente P\xE9rez de Arce D."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 18,
      marginTop: 10,
      fontSize: 14,
      color: "var(--rf-blue-200)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 7,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-mail"
  }), " vpa@riofuturo.cl"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 7,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-phone"
  }), " +56 9 6556 5547"))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--rf-navy-800)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center",
      fontSize: 14,
      color: "var(--rf-blue-200)"
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-map-pin"
  }), " Camino Contra Coronel, Lote 4 \u2014 R\xEDo Bueno, Los R\xEDos, Chile"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-xl)",
      padding: 32,
      boxShadow: "var(--shadow-md)"
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      height: "100%",
      gap: 12,
      padding: "40px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: "50%",
      background: "var(--success-bg)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-check",
    style: {
      fontSize: 34,
      color: "var(--success)"
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 24
    }
  }, "Request received"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--text-muted)",
      maxWidth: 320
    }
  }, "Thank you \u2014 our team will reach out within two business days."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => setSent(false)
  }, "Send another")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    placeholder: "Jane Doe"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Company",
    placeholder: "Importer name",
    icon: "building"
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    type: "email",
    icon: "mail",
    placeholder: "you@company.com"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Destination market",
    placeholder: "e.g. Japan",
    icon: "globe"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Volume (tons)",
    placeholder: "24",
    icon: "box-iso"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-strong)",
      marginBottom: 10
    }
  }, "Product interest"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "Conventional",
    checked: true,
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Organic",
    checked: false,
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Private label",
    checked: false,
    onChange: () => {}
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    full: true,
    type: "submit",
    iconEnd: "send-diagonal"
  }, "Send request"))));
}
window.ContactScreen = ContactScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
// Footer — Río Futuro corporate site footer with Bueno Farms submark.
function Footer({
  onNav
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--rf-navy-900)",
      color: "var(--rf-blue-200)",
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 32px 48px",
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1fr 1.4fr",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/LogoRioFuturo.svg",
    alt: "R\xEDo Futuro",
    style: {
      height: 52,
      filter: "brightness(0) invert(1)",
      opacity: 0.96
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 18,
      fontSize: 14,
      lineHeight: 1.7,
      maxWidth: 320,
      color: "var(--rf-blue-300)"
    }
  }, "Premium frozen berries from R\xEDo Bueno, Regi\xF3n de Los R\xEDos \u2014 southern Chilean Patagonia. Grown, processed and exported to the world's most demanding markets.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
    style: {
      margin: "0 0 14px",
      fontSize: 11,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--rf-blue-300)",
      fontWeight: 700
    }
  }, "Company"), ["Home", "Our Berries", "Process", "Contact"].map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(["home", "berries", "process", "contact"][i]);
    },
    style: {
      display: "block",
      fontSize: 14,
      color: "var(--rf-blue-200)",
      padding: "5px 0"
    }
  }, l))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
    style: {
      margin: "0 0 14px",
      fontSize: 11,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--rf-blue-300)",
      fontWeight: 700
    }
  }, "Quality"), ["BRC", "Halal · Kosher", "Vegan · Gluten-free", "Organic (NOP/COR)"].map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      display: "block",
      fontSize: 14,
      color: "var(--rf-blue-200)",
      padding: "5px 0"
    }
  }, l))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
    style: {
      margin: "0 0 14px",
      fontSize: 11,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--rf-blue-300)",
      fontWeight: 700
    }
  }, "Our brand"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bf-forest-700)",
      borderRadius: "var(--radius-lg)",
      padding: "18px 20px"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/LogoBuenoFarms.svg",
    alt: "Bueno Farms",
    style: {
      height: 40
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      fontSize: 13,
      lineHeight: 1.6,
      color: "var(--bf-lime-100)"
    }
  }, "Retail-ready frozen berries. Frozen better than fresh.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--rf-navy-800)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "20px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: 13,
      color: "var(--rf-blue-300)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 R\xEDo Futuro Procesos \xB7 R\xEDo Bueno, Chile"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-globe",
    style: {
      fontSize: 18
    }
  }), /*#__PURE__*/React.createElement("i", {
    className: "iconoir-linkedin",
    style: {
      fontSize: 18
    }
  }), /*#__PURE__*/React.createElement("i", {
    className: "iconoir-instagram",
    style: {
      fontSize: 18
    }
  })))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
// Header — Río Futuro corporate site navigation.
function Header({
  current,
  onNav
}) {
  const links = [{
    id: "home",
    label: "Home"
  }, {
    id: "berries",
    label: "Our Berries"
  }, {
    id: "process",
    label: "Process"
  }, {
    id: "contact",
    label: "Contact"
  }];
  const {
    Button
  } = window.ROFuturoDesignSystem_4f8778;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 200,
      height: "var(--header-height)",
      background: "rgba(255,255,255,0.86)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-subtle)",
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 32px",
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav("home");
    },
    style: {
      display: "flex",
      alignItems: "center",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/LogoRioFuturo.svg",
    alt: "R\xEDo Futuro",
    style: {
      height: 46
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 4,
      marginLeft: 8
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.id,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(l.id);
    },
    style: {
      fontSize: 15,
      fontWeight: 600,
      padding: "8px 14px",
      borderRadius: "var(--radius-sm)",
      color: current === l.id ? "var(--rf-navy-700)" : "var(--text-body)",
      background: current === l.id ? "var(--rf-blue-50)" : "transparent",
      transition: "background var(--dur-fast), color var(--dur-fast)"
    }
  }, l.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconStart: "language"
  }, "EN"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    iconEnd: "arrow-right",
    onClick: () => onNav("contact")
  }, "Request a quote"))));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
// HomeScreen — Río Futuro corporate homepage.
function HomeScreen({
  onNav
}) {
  const {
    Button,
    Badge,
    Card,
    Stat
  } = window.ROFuturoDesignSystem_4f8778;
  const berries = [{
    name: "Blueberries",
    photo: "../../assets/packshots/pack-blueberry.png",
    conv: "1,600",
    org: "2,000",
    berry: "blueberry"
  }, {
    name: "Raspberries",
    photo: "../../assets/packshots/pack-raspberry.png",
    conv: "1,200",
    org: "1,000",
    berry: "raspberry"
  }, {
    name: "Strawberries",
    photo: "../../assets/packshots/pack-strawberry.png",
    conv: "400",
    org: "1,000",
    berry: "strawberry"
  }, {
    name: "Blackberries",
    photo: "../../assets/packshots/pack-blackberry.png",
    conv: "450",
    org: "350",
    berry: "blackberry"
  }];
  const certs = ["BRC", "Halal", "Kosher", "Vegan", "Gluten-free", "Organic"];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      minHeight: 620,
      display: "flex",
      alignItems: "center",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/landscapes/estate-aerial.jpg",
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(100deg, rgba(11,36,51,0.92) 0%, rgba(16,47,68,0.72) 48%, rgba(16,47,68,0.30) 100%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 32px",
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--bf-lime-400)"
    }
  }, "Sweetness from Southern Patagonia"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "18px 0 0",
      fontSize: 58,
      lineHeight: 1.04,
      letterSpacing: "-0.03em",
      color: "#fff",
      fontWeight: 700
    }
  }, "Premium frozen berries from Chilean Patagonia"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "20px 0 0",
      fontSize: 19,
      lineHeight: 1.6,
      color: "var(--rf-blue-200)",
      maxWidth: 540
    }
  }, "We grow, add value to and export conventional and organic berries to the world's most demanding markets \u2014 with full traceability and the highest certifications."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "lime",
    size: "lg",
    iconEnd: "arrow-right",
    onClick: () => onNav("berries")
  }, "Explore our berries"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    style: {
      color: "#fff",
      borderColor: "rgba(255,255,255,0.4)"
    },
    onClick: () => onNav("contact")
  }, "Request a quote"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--rf-navy-800)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "44px 32px",
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 24
    }
  }, [{
    v: "8,500",
    l: "Tons / year",
    i: "box-iso"
  }, {
    v: "12",
    l: "Export markets",
    i: "globe"
  }, {
    v: "167",
    l: "Collaborators",
    i: "community"
  }, {
    v: "100%",
    l: "Traceable",
    i: "shield-check"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.l,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${s.i}`,
    style: {
      fontSize: 24,
      color: "var(--bf-lime-400)",
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 46,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      lineHeight: 1,
      color: "#fff"
    }
  }, s.v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--rf-blue-300)"
    }
  }, s.l))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "88px 32px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "rf-eyebrow"
  }, "Our berries"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "10px 0 0",
      fontSize: 38,
      letterSpacing: "-0.02em"
    }
  }, "Unique varieties from our region"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      fontSize: 17,
      color: "var(--text-muted)",
      maxWidth: 560
    }
  }, "Processing and packaging of conventional and organic fruit with added value for retail.")), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconEnd: "arrow-right",
    onClick: () => onNav("berries")
  }, "Full catalog")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 24
    }
  }, berries.map(b => /*#__PURE__*/React.createElement(Card, {
    key: b.name,
    interactive: true,
    media: b.photo,
    mediaHeight: 200,
    title: b.name,
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      berry: b.berry
    }, "Conv ", b.conv, "t"), /*#__PURE__*/React.createElement(Badge, {
      tone: "forest"
    }, "Org ", b.org, "t"))
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--text-muted)"
    }
  }, "Frozen IQF \xB7 retail & bulk"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "56px 32px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--rf-blue-50)",
      border: "1px solid var(--rf-blue-100)",
      borderRadius: "var(--radius-xl)",
      padding: "36px 40px",
      display: "flex",
      alignItems: "center",
      gap: 40,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 280px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "rf-eyebrow"
  }, "Quality & food safety"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "8px 0 0",
      fontSize: 26
    }
  }, "The most demanding certifications in the world")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap",
      flex: "1 1 360px"
    }
  }, certs.map(c => /*#__PURE__*/React.createElement(Badge, {
    key: c,
    tone: "navy",
    iconStart: "shield-check",
    style: {
      fontSize: 14,
      padding: "9px 16px"
    }
  }, c))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "56px 32px",
      display: "grid",
      gridTemplateColumns: "1.1fr 1fr",
      gap: 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "rf-eyebrow"
  }, "Technology & process"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "10px 0 0",
      fontSize: 38,
      letterSpacing: "-0.02em"
    }
  }, "From the field to your table"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 0",
      fontSize: 17,
      lineHeight: 1.7,
      color: "var(--text-body)"
    }
  }, "At each stage we deploy cutting-edge technology \u2014 optical sorters, IQF tunnels, X-ray and metal detection \u2014 for precise harvesting, calibration and packaging. We ship within 10 days of receiving containers."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 40,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "100",
    label: "Tons / day frozen",
    tone: "forest"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "8\u20139",
    label: "Weeks lead time",
    tone: "navy"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/iqf-strawberries.jpg",
    alt: "IQF freezing line",
    style: {
      width: "100%",
      height: 380,
      objectFit: "cover",
      display: "block"
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bf-forest-700)",
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "72px 32px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/LogoBuenoFarms.svg",
    alt: "Bueno Farms",
    style: {
      height: 64
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "24px 0 0",
      fontSize: 36,
      color: "#fff",
      letterSpacing: "-0.02em"
    }
  }, "Our own retail brand"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 0",
      fontSize: 18,
      lineHeight: 1.7,
      color: "var(--bf-lime-100)",
      maxWidth: 460
    }
  }, "Bueno Farms offers a wide variety of products and formats \u2014 frozen better than fresh \u2014 for customers in every part of the world."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "lime",
    size: "lg",
    iconEnd: "arrow-right"
  }, "Discover Bueno Farms"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-xl)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/packshots/photos/flatlay-white-wood.jpg",
    alt: "Bueno Farms product range",
    style: {
      width: "100%",
      height: 400,
      objectFit: "cover",
      display: "block"
    }
  })))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProcessScreen.jsx
try { (() => {
// ProcessScreen — technology & sustainability story.
function ProcessScreen({
  onNav
}) {
  const {
    Stat,
    Badge
  } = window.ROFuturoDesignSystem_4f8778;
  const steps = [{
    icon: "leaf",
    title: "Harvest",
    body: "Hand-selected fruit from a region free of Lobesia botrana, with mild climate and nutrient-rich soils."
  }, {
    icon: "settings",
    title: "Sort & calibrate",
    body: "Optical sorters for fresh and frozen fruit classify by species, size and quality."
  }, {
    icon: "snow-flake",
    title: "IQF freezing",
    body: "55 t IQF tunnel + 45 t static tunnel — 100 tons per day, locking in quality."
  }, {
    icon: "packages",
    title: "Pack & ship",
    body: "High-speed rotary and vertical packaging, X-ray and metal detection. Shipped within 10 days."
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      minHeight: 360,
      display: "flex",
      alignItems: "center",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/facility-aerial.png",
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(90deg, rgba(11,36,51,0.9), rgba(16,47,68,0.55))"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 32px",
      width: "100%",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--bf-lime-400)"
    }
  }, "Technology focused on quality"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "14px 0 0",
      fontSize: 46,
      letterSpacing: "-0.03em",
      color: "#fff",
      maxWidth: 640
    }
  }, "Precision at every stage"))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "72px 32px",
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 28
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.title,
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: "var(--radius-lg)",
      background: "var(--rf-blue-50)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `iconoir-${s.icon}`,
    style: {
      fontSize: 28,
      color: "var(--rf-navy-700)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.12em",
      color: "var(--text-subtle)"
    }
  }, "STEP ", i + 1), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "6px 0 8px",
      fontSize: 20
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, s.body)))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bf-forest-50)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "64px 32px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "rf-eyebrow",
    style: {
      color: "var(--bf-forest-700)"
    }
  }, "Sustainability & community"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "10px 0 0",
      fontSize: 34,
      letterSpacing: "-0.02em",
      color: "var(--bf-forest-800)"
    }
  }, "A long-term relationship with the land"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 0",
      fontSize: 17,
      lineHeight: 1.7,
      color: "var(--text-body)"
    }
  }, "A solar park covers 60% of our energy needs. Through ", /*#__PURE__*/React.createElement("strong", null, "Social Berry"), ", with Corfo and INDAP, we partner with 71 small producers across 300 hectares of raspberries in the Araucan\xEDa region."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 22,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "forest",
    iconStart: "sun-light"
  }, "60% solar"), /*#__PURE__*/React.createElement(Badge, {
    tone: "forest",
    iconStart: "community"
  }, "71 producers"), /*#__PURE__*/React.createElement(Badge, {
    tone: "forest",
    iconStart: "leaf"
  }, "300 ha"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 40,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "60%",
    label: "Energy from solar",
    tone: "forest",
    icon: "sun-light",
    align: "center"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "71",
    label: "Small producers",
    tone: "forest",
    icon: "community",
    align: "center"
  })))));
}
window.ProcessScreen = ProcessScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProcessScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

})();
