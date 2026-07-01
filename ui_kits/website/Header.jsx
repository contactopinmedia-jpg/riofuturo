// Header — Río Futuro corporate site navigation.
function Header({ current, onNav }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "berries", label: "Our Berries" },
    { id: "process", label: "Process" },
    { id: "contact", label: "Contact" },
  ];
  const { Button } = window.ROFuturoDesignSystem_4f8778;
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 200, height: "var(--header-height)",
      background: "rgba(255,255,255,0.86)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-subtle)",
      display: "flex", alignItems: "center",
    }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 32px", width: "100%", display: "flex", alignItems: "center", gap: 32 }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onNav("home"); }} style={{ display: "flex", alignItems: "center", flex: "none" }}>
          <img src="../../assets/logos/LogoRioFuturo.svg" alt="Río Futuro" style={{ height: 46 }} />
        </a>
        <nav style={{ display: "flex", gap: 4, marginLeft: 8 }}>
          {links.map((l) => (
            <a key={l.id} href="#" onClick={(e) => { e.preventDefault(); onNav(l.id); }}
              style={{
                fontSize: 15, fontWeight: 600, padding: "8px 14px", borderRadius: "var(--radius-sm)",
                color: current === l.id ? "var(--rf-navy-700)" : "var(--text-body)",
                background: current === l.id ? "var(--rf-blue-50)" : "transparent",
                transition: "background var(--dur-fast), color var(--dur-fast)",
              }}>
              {l.label}
            </a>
          ))}
        </nav>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <Button variant="secondary" size="sm" iconStart="language">EN</Button>
          <Button variant="primary" size="sm" iconEnd="arrow-right" onClick={() => onNav("contact")}>Request a quote</Button>
        </div>
      </div>
    </header>
  );
}
window.Header = Header;
