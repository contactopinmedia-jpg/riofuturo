// HomeScreen — Río Futuro corporate homepage.
function HomeScreen({ onNav }) {
  const { Button, Badge, Card, Stat } = window.ROFuturoDesignSystem_4f8778;

  const berries = [
    { name: "Blueberries", photo: "../../assets/packshots/pack-blueberry.png", conv: "1,600", org: "2,000", berry: "blueberry" },
    { name: "Raspberries", photo: "../../assets/packshots/pack-raspberry.png", conv: "1,200", org: "1,000", berry: "raspberry" },
    { name: "Strawberries", photo: "../../assets/packshots/pack-strawberry.png", conv: "400", org: "1,000", berry: "strawberry" },
    { name: "Blackberries", photo: "../../assets/packshots/pack-blackberry.png", conv: "450", org: "350", berry: "blackberry" },
  ];
  const certs = ["BRC", "Halal", "Kosher", "Vegan", "Gluten-free", "Organic"];

  return (
    <div>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: 620, display: "flex", alignItems: "center", overflow: "hidden" }}>
        <img src="../../assets/photos/landscapes/estate-aerial.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(11,36,51,0.92) 0%, rgba(16,47,68,0.72) 48%, rgba(16,47,68,0.30) 100%)" }} />
        <div style={{ position: "relative", maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 32px", width: "100%" }}>
          <div style={{ maxWidth: 640, color: "#fff" }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--bf-lime-400)" }}>Sweetness from Southern Patagonia</span>
            <h1 style={{ margin: "18px 0 0", fontSize: 58, lineHeight: 1.04, letterSpacing: "-0.03em", color: "#fff", fontWeight: 700 }}>
              Premium frozen berries from Chilean Patagonia
            </h1>
            <p style={{ margin: "20px 0 0", fontSize: 19, lineHeight: 1.6, color: "var(--rf-blue-200)", maxWidth: 540 }}>
              We grow, add value to and export conventional and organic berries to the world's most demanding markets — with full traceability and the highest certifications.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 32 }}>
              <Button variant="lime" size="lg" iconEnd="arrow-right" onClick={() => onNav("berries")}>Explore our berries</Button>
              <Button variant="secondary" size="lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }} onClick={() => onNav("contact")}>Request a quote</Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section style={{ background: "var(--rf-navy-800)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "44px 32px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {[
            { v: "8,500", l: "Tons / year", i: "box-iso" },
            { v: "12", l: "Export markets", i: "globe" },
            { v: "167", l: "Collaborators", i: "community" },
            { v: "100%", l: "Traceable", i: "shield-check" },
          ].map((s) => (
            <div key={s.l} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <i className={`iconoir-${s.i}`} style={{ fontSize: 24, color: "var(--bf-lime-400)", marginBottom: 6 }} />
              <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color: "#fff" }}>{s.v}</div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--rf-blue-300)" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BERRIES */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "88px 32px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36 }}>
          <div>
            <span className="rf-eyebrow">Our berries</span>
            <h2 style={{ margin: "10px 0 0", fontSize: 38, letterSpacing: "-0.02em" }}>Unique varieties from our region</h2>
            <p style={{ margin: "12px 0 0", fontSize: 17, color: "var(--text-muted)", maxWidth: 560 }}>
              Processing and packaging of conventional and organic fruit with added value for retail.
            </p>
          </div>
          <Button variant="ghost" iconEnd="arrow-right" onClick={() => onNav("berries")}>Full catalog</Button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {berries.map((b) => (
            <Card key={b.name} interactive media={b.photo} mediaHeight={200} title={b.name}
              footer={<div style={{ display: "flex", gap: 8 }}><Badge berry={b.berry}>Conv {b.conv}t</Badge><Badge tone="forest">Org {b.org}t</Badge></div>}>
              <span style={{ fontSize: 14, color: "var(--text-muted)" }}>Frozen IQF · retail &amp; bulk</span>
            </Card>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "56px 32px" }}>
        <div style={{ background: "var(--rf-blue-50)", border: "1px solid var(--rf-blue-100)", borderRadius: "var(--radius-xl)", padding: "36px 40px", display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 280px" }}>
            <span className="rf-eyebrow">Quality &amp; food safety</span>
            <h3 style={{ margin: "8px 0 0", fontSize: 26 }}>The most demanding certifications in the world</h3>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", flex: "1 1 360px" }}>
            {certs.map((c) => <Badge key={c} tone="navy" iconStart="shield-check" style={{ fontSize: 14, padding: "9px 16px" }}>{c}</Badge>)}
          </div>
        </div>
      </section>

      {/* FIELD TO TABLE */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "56px 32px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 56, alignItems: "center" }}>
        <div>
          <span className="rf-eyebrow">Technology &amp; process</span>
          <h2 style={{ margin: "10px 0 0", fontSize: 38, letterSpacing: "-0.02em" }}>From the field to your table</h2>
          <p style={{ margin: "16px 0 0", fontSize: 17, lineHeight: 1.7, color: "var(--text-body)" }}>
            At each stage we deploy cutting-edge technology — optical sorters, IQF tunnels, X-ray and metal detection — for precise harvesting, calibration and packaging. We ship within 10 days of receiving containers.
          </p>
          <div style={{ display: "flex", gap: 40, marginTop: 28 }}>
            <Stat value="100" label="Tons / day frozen" tone="forest" />
            <Stat value="8–9" label="Weeks lead time" tone="navy" />
          </div>
        </div>
        <div style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
          <img src="../../assets/photos/iqf-strawberries.jpg" alt="IQF freezing line" style={{ width: "100%", height: 380, objectFit: "cover", display: "block" }} />
        </div>
      </section>

      {/* BUENO FARMS CALLOUT */}
      <section style={{ background: "var(--bf-forest-700)", marginTop: 32 }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "72px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <img src="../../assets/logos/LogoBuenoFarms.svg" alt="Bueno Farms" style={{ height: 64 }} />
            <h2 style={{ margin: "24px 0 0", fontSize: 36, color: "#fff", letterSpacing: "-0.02em" }}>Our own retail brand</h2>
            <p style={{ margin: "16px 0 0", fontSize: 18, lineHeight: 1.7, color: "var(--bf-lime-100)", maxWidth: 460 }}>
              Bueno Farms offers a wide variety of products and formats — frozen better than fresh — for customers in every part of the world.
            </p>
            <div style={{ marginTop: 30 }}>
              <Button variant="lime" size="lg" iconEnd="arrow-right">Discover Bueno Farms</Button>
            </div>
          </div>
          <div style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-xl)" }}>
            <img src="../../assets/packshots/photos/flatlay-white-wood.jpg" alt="Bueno Farms product range" style={{ width: "100%", height: 400, objectFit: "cover", display: "block" }} />
          </div>
        </div>
      </section>
    </div>
  );
}
window.HomeScreen = HomeScreen;
