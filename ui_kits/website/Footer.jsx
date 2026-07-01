// Footer — Río Futuro corporate site footer with Bueno Farms submark.
function Footer({ onNav }) {
  return (
    <footer style={{ background: "var(--rf-navy-900)", color: "var(--rf-blue-200)", paddingTop: 64 }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 32px 48px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.4fr", gap: 40 }}>
        <div>
          <img src="../../assets/logos/LogoRioFuturo.svg" alt="Río Futuro" style={{ height: 52, filter: "brightness(0) invert(1)", opacity: 0.96 }} />
          <p style={{ marginTop: 18, fontSize: 14, lineHeight: 1.7, maxWidth: 320, color: "var(--rf-blue-300)" }}>
            Premium frozen berries from Río Bueno, Región de Los Ríos — southern Chilean Patagonia. Grown, processed and exported to the world's most demanding markets.
          </p>
        </div>
        <div>
          <h5 style={{ margin: "0 0 14px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--rf-blue-300)", fontWeight: 700 }}>Company</h5>
          {["Home", "Our Berries", "Process", "Contact"].map((l, i) => (
            <a key={l} href="#" onClick={(e) => { e.preventDefault(); onNav(["home", "berries", "process", "contact"][i]); }}
              style={{ display: "block", fontSize: 14, color: "var(--rf-blue-200)", padding: "5px 0" }}>{l}</a>
          ))}
        </div>
        <div>
          <h5 style={{ margin: "0 0 14px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--rf-blue-300)", fontWeight: 700 }}>Quality</h5>
          {["BRC", "Halal · Kosher", "Vegan · Gluten-free", "Organic (NOP/COR)"].map((l) => (
            <span key={l} style={{ display: "block", fontSize: 14, color: "var(--rf-blue-200)", padding: "5px 0" }}>{l}</span>
          ))}
        </div>
        <div>
          <h5 style={{ margin: "0 0 14px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--rf-blue-300)", fontWeight: 700 }}>Our brand</h5>
          <div style={{ background: "var(--bf-forest-700)", borderRadius: "var(--radius-lg)", padding: "18px 20px" }}>
            <img src="../../assets/logos/LogoBuenoFarms.svg" alt="Bueno Farms" style={{ height: 40 }} />
            <p style={{ margin: "12px 0 0", fontSize: 13, lineHeight: 1.6, color: "var(--bf-lime-100)" }}>
              Retail-ready frozen berries. Frozen better than fresh.
            </p>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--rf-navy-800)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "20px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, color: "var(--rf-blue-300)" }}>
          <span>© 2026 Río Futuro Procesos · Río Bueno, Chile</span>
          <span style={{ display: "flex", gap: 16 }}>
            <i className="iconoir-globe" style={{ fontSize: 18 }} />
            <i className="iconoir-linkedin" style={{ fontSize: 18 }} />
            <i className="iconoir-instagram" style={{ fontSize: 18 }} />
          </span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
