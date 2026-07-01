// ProcessScreen — technology & sustainability story.
function ProcessScreen({ onNav }) {
  const { Stat, Badge } = window.ROFuturoDesignSystem_4f8778;
  const steps = [
    { icon: "leaf", title: "Harvest", body: "Hand-selected fruit from a region free of Lobesia botrana, with mild climate and nutrient-rich soils." },
    { icon: "settings", title: "Sort & calibrate", body: "Optical sorters for fresh and frozen fruit classify by species, size and quality." },
    { icon: "snow-flake", title: "IQF freezing", body: "55 t IQF tunnel + 45 t static tunnel — 100 tons per day, locking in quality." },
    { icon: "packages", title: "Pack & ship", body: "High-speed rotary and vertical packaging, X-ray and metal detection. Shipped within 10 days." },
  ];
  return (
    <div>
      <section style={{ position: "relative", minHeight: 360, display: "flex", alignItems: "center", overflow: "hidden" }}>
        <img src="../../assets/photos/facility-aerial.png" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(11,36,51,0.9), rgba(16,47,68,0.55))" }} />
        <div style={{ position: "relative", maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 32px", width: "100%", color: "#fff" }}>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--bf-lime-400)" }}>Technology focused on quality</span>
          <h1 style={{ margin: "14px 0 0", fontSize: 46, letterSpacing: "-0.03em", color: "#fff", maxWidth: 640 }}>Precision at every stage</h1>
        </div>
      </section>

      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "72px 32px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }}>
        {steps.map((s, i) => (
          <div key={s.title} style={{ position: "relative" }}>
            <div style={{ width: 56, height: 56, borderRadius: "var(--radius-lg)", background: "var(--rf-blue-50)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
              <i className={`iconoir-${s.icon}`} style={{ fontSize: 28, color: "var(--rf-navy-700)" }} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-subtle)" }}>STEP {i + 1}</span>
            <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>{s.title}</h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--text-muted)" }}>{s.body}</p>
          </div>
        ))}
      </section>

      <section style={{ background: "var(--bf-forest-50)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "64px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <span className="rf-eyebrow" style={{ color: "var(--bf-forest-700)" }}>Sustainability &amp; community</span>
            <h2 style={{ margin: "10px 0 0", fontSize: 34, letterSpacing: "-0.02em", color: "var(--bf-forest-800)" }}>A long-term relationship with the land</h2>
            <p style={{ margin: "16px 0 0", fontSize: 17, lineHeight: 1.7, color: "var(--text-body)" }}>
              A solar park covers 60% of our energy needs. Through <strong>Social Berry</strong>, with Corfo and INDAP, we partner with 71 small producers across 300 hectares of raspberries in the Araucanía region.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
              <Badge tone="forest" iconStart="sun-light">60% solar</Badge>
              <Badge tone="forest" iconStart="community">71 producers</Badge>
              <Badge tone="forest" iconStart="leaf">300 ha</Badge>
            </div>
          </div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center" }}>
            <Stat value="60%" label="Energy from solar" tone="forest" icon="sun-light" align="center" />
            <Stat value="71" label="Small producers" tone="forest" icon="community" align="center" />
          </div>
        </div>
      </section>
    </div>
  );
}
window.ProcessScreen = ProcessScreen;
