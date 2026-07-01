// ContactScreen — quote-request form + contact info.
function ContactScreen() {
  const { Input, Checkbox, Button, Badge } = window.ROFuturoDesignSystem_4f8778;
  const [sent, setSent] = React.useState(false);
  return (
    <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "72px 32px 96px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
      <div>
        <span className="rf-eyebrow">Let's talk</span>
        <h1 style={{ margin: "10px 0 0", fontSize: 44, letterSpacing: "-0.03em" }}>Request a quote</h1>
        <p style={{ margin: "16px 0 32px", fontSize: 17, lineHeight: 1.6, color: "var(--text-muted)", maxWidth: 440 }}>
          Tell us what you need and our commercial team in Río Bueno will get back to you within two business days.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, background: "var(--rf-navy-900)", borderRadius: "var(--radius-xl)", padding: 28, color: "#fff" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--bf-lime-400)", textTransform: "uppercase" }}>Export Manager</div>
            <div style={{ fontSize: 19, fontWeight: 600, marginTop: 6 }}>Vicente Pérez de Arce D.</div>
            <div style={{ display: "flex", gap: 18, marginTop: 10, fontSize: 14, color: "var(--rf-blue-200)", flexWrap: "wrap" }}>
              <span style={{ display: "flex", gap: 7, alignItems: "center" }}><i className="iconoir-mail" /> vpa@riofuturo.cl</span>
              <span style={{ display: "flex", gap: 7, alignItems: "center" }}><i className="iconoir-phone" /> +56 9 6556 5547</span>
            </div>
          </div>
          <div style={{ height: 1, background: "var(--rf-navy-800)" }} />
          <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: "var(--rf-blue-200)" }}>
            <i className="iconoir-map-pin" /> Camino Contra Coronel, Lote 4 — Río Bueno, Los Ríos, Chile
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-xl)", padding: 32, boxShadow: "var(--shadow-md)" }}>
        {sent ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", height: "100%", gap: 12, padding: "40px 0" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--success-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <i className="iconoir-check" style={{ fontSize: 34, color: "var(--success)" }} />
            </div>
            <h3 style={{ margin: 0, fontSize: 24 }}>Request received</h3>
            <p style={{ margin: 0, color: "var(--text-muted)", maxWidth: 320 }}>Thank you — our team will reach out within two business days.</p>
            <Button variant="secondary" onClick={() => setSent(false)}>Send another</Button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Input label="Full name" placeholder="Jane Doe" />
              <Input label="Company" placeholder="Importer name" icon="building" />
            </div>
            <Input label="Work email" type="email" icon="mail" placeholder="you@company.com" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Input label="Destination market" placeholder="e.g. Japan" icon="globe" />
              <Input label="Volume (tons)" placeholder="24" icon="box-iso" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-strong)", marginBottom: 10 }}>Product interest</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <Checkbox label="Conventional" checked={true} onChange={() => {}} />
                <Checkbox label="Organic" checked={false} onChange={() => {}} />
                <Checkbox label="Private label" checked={false} onChange={() => {}} />
              </div>
            </div>
            <Button variant="primary" size="lg" full type="submit" iconEnd="send-diagonal">Send request</Button>
          </form>
        )}
      </div>
    </section>
  );
}
window.ContactScreen = ContactScreen;
