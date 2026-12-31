// ─── WhyUs.jsx ────────────────────────────────────────────────────────────────
import { Icon } from "./GlobalStyles";
import { whyUsPoints } from "./tokens";

export function WhyUs() {
  const S = {
    section: {
      background: "var(--surface-container)",
      padding: "clamp(40px, 8vw, 96px) clamp(20px, 5vw, 80px)",
    },
    inner: { maxWidth: 1200, margin: "0 auto" },
    head: { textAlign: "center", marginBottom: 52 },
    h2: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "var(--primary)",
      fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
      marginBottom: 10,
    },
    sub: {
      color: "var(--on-surface-variant)",
      fontSize: 14,
      lineHeight: 1.65,
      maxWidth: 460,
      margin: "0 auto",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "clamp(14px, 2.5vw, 22px)",
    },
    card: {
      background: "#fff",
      borderRadius: 20,
      padding: "clamp(22px, 3vw, 36px)",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      border: "1px solid rgba(195,198,209,0.18)",
      boxShadow: "0 2px 10px rgba(0,52,102,0.04)",
      transition: "transform 0.15s, box-shadow 0.15s",
    },
    iconBox: (bg) => ({
      width: 52,
      height: 52,
      borderRadius: 14,
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }),
    label: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      color: "var(--primary)",
      fontSize: "0.98rem",
    },
    desc: {
      color: "var(--on-surface-variant)",
      fontSize: 13,
      lineHeight: 1.65,
    },
    /* Mobile list layout - stacks vertically on narrow screens */
    listItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "clamp(16px, 3vw, 22px)",
    },
  };

  return (
    <section style={S.section}>
      <div style={S.inner}>
        <div style={S.head}>
          <h2 className="font-headline" style={S.h2}>Why Choose Us</h2>
          <p style={S.sub}>We provide quality education, expert guidance, and practical training to help students succeed.</p>
        </div>

        <div style={S.grid}>
          {whyUsPoints.map((pt) => (
            <div key={pt.label} className="tap" style={S.card}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,52,102,0.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,52,102,0.04)"; }}
            >
              <div style={S.iconBox(pt.bg)}>
                <Icon name={pt.icon} filled={pt.filled} size={26} color="var(--primary)" />
              </div>
              <h3 className="font-headline" style={S.label}>{pt.label}</h3>
              <p style={S.desc}>{pt.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
