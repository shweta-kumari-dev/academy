// ─── Testimonials.jsx ─────────────────────────────────────────────────────────
import { Icon } from "./GlobalStyles";
import { testimonials } from "./tokens";

export function Testimonials() {
  const S = {
    section: {
      background: "var(--primary)",
      padding: "clamp(40px, 8vw, 96px) clamp(20px, 5vw, 80px)",
      position: "relative",
      overflow: "hidden",
    },
    glow: {
      position: "absolute",
      top: -80,
      right: -80,
      width: 320,
      height: 320,
      background: "var(--secondary)",
      borderRadius: "50%",
      filter: "blur(120px)",
      opacity: 0.2,
      pointerEvents: "none",
    },
    inner: { maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 },
    head: { marginBottom: 40, textAlign: "center" },
    h2: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "#fff",
      fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
      marginBottom: 10,
    },
    sub: { color: "rgba(213,227,255,0.65)", fontSize: 14, lineHeight: 1.65 },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
      gap: "clamp(14px, 2.5vw, 22px)",
    },
    card: {
      background: "rgba(255,255,255,0.06)",
      backdropFilter: "blur(12px)",
      borderRadius: 22,
      padding: "clamp(22px, 3vw, 32px)",
      border: "1px solid rgba(255,255,255,0.1)",
      transition: "background 0.2s",
      position: "relative",
      overflow: "hidden",
    },
    quoteIcon: {
      position: "absolute",
      top: 12,
      right: 12,
      opacity: 0.12,
    },
    stars: { display: "flex", gap: 3, marginBottom: 18 },
    quote: {
      color: "rgba(255,255,255,0.88)",
      fontSize: "clamp(0.88rem, 2vw, 1rem)",
      fontStyle: "italic",
      lineHeight: 1.72,
      marginBottom: 24,
    },
    author: { display: "flex", alignItems: "center", gap: 14 },
    avatar: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid rgba(147,242,242,0.3)",
    },
    authorName: {
      fontFamily: "Manrope, sans-serif",
      color: "#fff",
      fontWeight: 700,
      fontSize: "0.9rem",
    },
    authorRole: { color: "rgba(213,227,255,0.58)", fontSize: 12, marginTop: 3 },
  };

  return (
    <section style={S.section}>
      <div style={S.glow} />
      <div style={S.inner}>
        <div style={S.head}>
          <h2 className="font-headline" style={S.h2}>Student Success Stories</h2>
          <p style={S.sub}>Real results from students who improved their marks and achieved their goals with our support.</p>
        </div>
        <div style={S.grid}>
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={S.card}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
            >
              <div style={S.quoteIcon}>
                <Icon name="format_quote" size={56} color="#fff" />
              </div>
              <div style={S.stars}>
                {Array(5).fill(0).map((_, i) => (
                  <Icon key={i} name="star" filled size={18} color="#93f2f2" />
                ))}
              </div>
              <p style={S.quote}>"{t.text}"</p>
              <div style={S.author}>
                <img src={t.img} alt={t.name} style={S.avatar} loading="lazy" />
                <div>
                  <div style={S.authorName}>{t.name}</div>
                  <div style={S.authorRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
