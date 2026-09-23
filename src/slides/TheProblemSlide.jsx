import { useState } from "react";

const SECTORS = [
  {
    id: "cement",
    tag: "CEMENT",
    teaser: "The carbon is in the recipe itself",
    headline: "The carbon is baked into the recipe, not the fuel",
    lede: "Limestone calcination releases CO₂ as a chemical byproduct — fuel switching addresses less than half the problem.",
    stats: [
      { value: "~7-8%", label: "of global CO₂ from cement production" },
      { value: "~60%", label: "of plant CO₂ is unavoidable process emissions" },
      { value: "2070", label: "India Net Zero — cement is a priority sector" },
    ],
    reasons: [
      {
        title: "Regulation closing the gap",
        icon: "\uD83D\uDEE1\uFE0F",
        body: "Net Zero 2070 mandates creating compliance demand across thermal power, steel, cement and chemicals — the largest unaddressed emitters.",
      },
      {
        title: "No profitable removal exists",
        icon: "\uD83D\uDCB0",
        body: "CCUS is cost-heavy, needs geological storage, and generates zero revenue — hard for producers on thin margins.",
      },
    ],
  },
  {
    id: "steel",
    tag: "STEEL",
    teaser: "Iron ore won't reduce itself",
    headline: "Iron ore won't reduce itself — that's the problem",
    lede: "Carbon is the reducing agent in the blast furnace. You can't swap the fuel and call it clean.",
    stats: [
      { value: "10–12%", label: "of India's CO₂ from iron and steel" },
      { value: "2.55t", label: "CO₂ per tonne India (1.85t global avg)" },
      { value: "255", label: "plants under draft CCTS targets" },
    ],
    reasons: [
      {
        title: "Compliance bar is too low",
        icon: "\uD83D\uDCCA",
        body: "JSW, Tata, SAIL under revised targets — but only 2–5% cuts required by 2026-27. Real opportunity is above the bar.",
      },
      {
        title: "Capture costs $50–60/tonne",
        icon: "\uD83D\uDEE1\uFE0F",
        body: "Best blast furnace upgrades cap at ~15% emission cut — technically proven but commercially stuck at current prices.",
      },
    ],
  },
  {
    id: "power",
    tag: "POWER",
    teaser: "Coal fleet is still growing",
    headline: "India's coal fleet is still growing",
    lede: "Solar builds the future — it doesn't clean up the present. Coal capacity rising toward 266 GW by 2030.",
    stats: [
      { value: ">50%", label: "of India's CO₂ from coal for power" },
      { value: "266 GW", label: "projected coal capacity by 2030" },
      { value: "20 TPD", label: "captured by India's best pilot" },
    ],
    reasons: [
      {
        title: "Retirement isn't happening",
        icon: "\u26A0\uFE0F",
        body: "Coal supplies 75% of generation, 95% of power emissions. Fleet still expanding — climate math can't wait for retirement.",
      },
      {
        title: "Pilots ≠ grid scale",
        icon: "\uD83D\uDEE0\uFE0F",
        body: "NTPC Vindhyachal captures 20t/day from one 500 MW unit. Proof of concept, not a solution sized to 266 GW.",
      },
    ],
  },
  {
    id: "textile",
    tag: "TEXTILE",
    teaser: "Dyeing runs on coal",
    headline: "Dyeing runs on coal, not sunlight",
    lede: "43% of textile energy is process heat from coal-fired boilers — rooftop solar can't reach a boiler.",
    stats: [
      { value: "~2%", label: "of India's GHG from textiles" },
      { value: "43%", label: "of energy in dyeing — coal-fired" },
      { value: "173", label: "units newly under CCTS" },
    ],
    reasons: [
      {
        title: "Enforcement tightening fast",
        icon: "\uD83D\uDD10",
        body: "173 units entered carbon market Jan 2026. Wet processing classified 'highly polluting' — moving voluntary to mandatory.",
      },
      {
        title: "Composite mills are the exception",
        icon: "\uD83C\uDFED",
        body: "SMEs are too scattered — but composite mills have concentrated flue-gas streams where capture becomes viable.",
      },
    ],
  },
  {
    id: "chemicals",
    tag: "CHEMICALS",
    teaser: "The molecule is the emission",
    headline: "The molecule itself is the emission",
    lede: "Naphtha cracking releases CO₂ from the feedstock chemistry — not just from heating the furnace.",
    stats: [
      { value: "~137 Mt", label: "CO₂ emitted annually by chemicals" },
      { value: "70 Mt", label: "CO₂e from petrochemicals alone" },
      { value: "11", label: "complexes carry whole sector's obligation" },
    ],
    reasons: [
      {
        title: "Compliance already live",
        icon: "\u2705",
        body: "Petrochemicals, refining, chlor-alkali under binding CCTS targets FY 2025-26 and 2026-27.",
      },
      {
        title: "Blue hydrogen isn't ready",
        icon: "\uD83D\uDD04",
        body: "Could cut 88% theoretically — but infrastructure doesn't exist in India at industrial scale yet.",
      },
    ],
  },
];

export function TheProblemSlide() {
  const [active, setActive] = useState(null);

  return (
    <div className="slide problem-slide">
      <div className="slide-ambient" aria-hidden="true">
        <div className="slide-blob slide-blob-green" />
        <div className="slide-blob slide-blob-orange" />
      </div>
      <div className="slide-scroll">
        <header className="slide-header">
          <p className="slide-eyebrow">02 / The Problem</p>
          <h1 className="slide-title">
            Five sectors. One bottleneck.
          </h1>
          <p className="slide-subtitle">
            Efficiency gains and fuel switching hit a ceiling in every
            hard-to-abate industry. The CO₂ at the core needs capturing.
          </p>
        </header>

        <div className="sector-nav">
          {SECTORS.map((s, i) => (
            <button
              key={s.id}
              className={`sector-nav-btn ${active === s.id ? "is-active" : ""}`}
              onClick={() => setActive(active === s.id ? null : s.id)}
            >
              <span className="sector-nav-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="sector-nav-name">{s.tag}</span>
              <span className="sector-nav-teaser">{s.teaser}</span>
              <span className={`sector-nav-chevron ${active === s.id ? "rotated" : ""}`}>&#8250;</span>
            </button>
          ))}
        </div>

        <div className={`sector-detail ${active ? "is-open" : "is-hint"}`}>
          <div className="sector-detail-inner">
          {!active && (
            <div className="sector-detail-hint">
              <span className="sector-detail-hint-icon">&#8595;</span>
              <div>
                <p className="sector-detail-hint-title">Select a sector above to explore the problem</p>
                <p className="sector-detail-hint-sub">Each sector shares the same bottleneck — but the reasons and numbers are different. Expand one to see why.</p>
              </div>
            </div>
          )}
          {active && (() => {
            const s = SECTORS.find((x) => x.id === active);
            return (
              <>
                <div className="sector-detail-top">
                  <p className="sector-detail-tag">{s.tag}</p>
                  <h2 className="sector-detail-title">{s.headline}</h2>
                  <p className="sector-detail-lede">{s.lede}</p>
                </div>
                <div className="sector-detail-stats">
                  {s.stats.map((st) => (
                    <div className="sector-detail-stat" key={st.label}>
                      <span className="sector-detail-stat-val">{st.value}</span>
                      <span className="sector-detail-stat-lbl">{st.label}</span>
                    </div>
                  ))}
                </div>
                <p className="sector-detail-why">Why Now</p>
                <div className="sector-detail-reasons">
                  {s.reasons.map((r) => (
                    <div className="sector-detail-reason" key={r.title}>
                      <span className="sector-detail-reason-icon" aria-hidden="true">{r.icon}</span>
                      <div>
                        <h3>{r.title}</h3>
                        <p>{r.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
          </div>
        </div>
      </div>
    </div>
  );
}
