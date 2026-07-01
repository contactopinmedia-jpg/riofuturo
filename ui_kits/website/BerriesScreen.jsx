// BerriesScreen — full product catalog.
function BerriesScreen({ onNav }) {
  const { Badge, Card, Button } = window.ROFuturoDesignSystem_4f8778;
  const items = [
    { name: "Blueberries", berry: "blueberry", photo: "../../assets/packshots/pack-blueberry.png", conv: "1,600", org: "2,000" },
    { name: "Raspberries", berry: "raspberry", photo: "../../assets/packshots/pack-raspberry.png", conv: "1,200", org: "1,000" },
    { name: "Strawberries", berry: "strawberry", photo: "../../assets/packshots/pack-strawberry.png", conv: "400", org: "1,000" },
    { name: "Blackberries", berry: "blackberry", photo: "../../assets/packshots/pack-blackberry.png", conv: "450", org: "350" },
    { name: "Cherries", berry: "cherry", photo: "../../assets/photos/raspberry-macro.png", conv: "500", org: "—" },
    { name: "Berry Mix", berry: "blueberry", photo: "../../assets/packshots/pack-berrymix.png", conv: "800", org: "500" },
  ];
  return (
    <div>
      <section style={{ background: "var(--rf-navy-900)", color: "#fff" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "64px 32px 56px" }}>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--bf-lime-400)" }}>Catalog · Top varieties</span>
          <h1 style={{ margin: "14px 0 0", fontSize: 48, letterSpacing: "-0.03em", color: "#fff" }}>Our berries</h1>
          <p style={{ margin: "16px 0 0", fontSize: 18, color: "var(--rf-blue-200)", maxWidth: 620 }}>
            Conventional and organic fruit, IQF-frozen and packed for retail and bulk. Volumes shown are annual capacity in metric tons.
          </p>
        </div>
      </section>
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "56px 32px 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
        {items.map((b) => (
          <Card key={b.name} interactive media={b.photo} mediaHeight={220} title={b.name}
            eyebrow="Frozen IQF"
            footer={<div style={{ display: "flex", gap: 8 }}><Badge berry={b.berry}>Conv {b.conv}t</Badge><Badge tone="forest">Org {b.org}t</Badge></div>}>
            <span style={{ fontSize: 14, color: "var(--text-muted)" }}>Retail · bulk · private label</span>
          </Card>
        ))}
      </section>
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "32px 32px 80px" }}>
        <div style={{ background: "var(--bf-forest-50)", border: "1px solid var(--bf-forest-100)", borderRadius: "var(--radius-xl)", padding: "40px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }}>
          <div style={{ maxWidth: 540 }}>
            <h3 style={{ margin: 0, fontSize: 26, color: "var(--bf-forest-700)" }}>Need a custom blend or format?</h3>
            <p style={{ margin: "10px 0 0", fontSize: 16, color: "var(--text-body)" }}>We build Berry Mix, Berry Cherry and Forest Berry combinations to each market's spec — conventional or organic.</p>
          </div>
          <Button variant="farm" size="lg" iconEnd="arrow-right" onClick={() => onNav("contact")}>Talk to our team</Button>
        </div>
      </section>
    </div>
  );
}
window.BerriesScreen = BerriesScreen;
