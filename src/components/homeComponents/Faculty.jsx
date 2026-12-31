import { useRef } from "react";
import { Icon } from "./GlobalStyles";
import { teachers } from "./tokens";

export function Faculty() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current?.scrollBy({
      left: dir * 300,
      behavior: "smooth",
    });
  };

  const S = {
    section: {
      background: "#f8fafc",
      padding: "80px 0",
    },

    inner: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "0 24px",
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      flexWrap: "wrap",
      gap: 20,
      marginBottom: 40,
    },

    eyebrow: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.2em",
      color: "#2a9d8f",
      textTransform: "uppercase",
      marginBottom: 6,
    },

    title: {
      fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
      fontWeight: 800,
      color: "#0d3b66",
    },

    arrowGroup: {
      display: "flex",
      gap: 10,
    },

    arrowBtn: {
      width: 42,
      height: 42,
      borderRadius: "50%",
      border: "1px solid #e2e8f0",
      background: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.2s ease",
    },

    sliderWrapper: {
      width: "100%",
      overflow: "hidden",
    },

    slider: {
      display: "flex",
      gap: 20,
      overflowX: "auto",
      scrollSnapType: "x mandatory",
      scrollBehavior: "smooth",
      WebkitOverflowScrolling: "touch",
      maxWidth: 1320,
      margin: "0 auto",
      // Padding trick: first & last card align with page center
      padding: "10px 24px 20px",
      boxSizing: "border-box",
    },

    card: {
      // Responsive width: ~85vw on mobile, fixed 300px on desktop
      width: "clamp(260px, 80vw, 300px)",
      flex: "0 0 auto",
      background: "#fff",
      borderRadius: 18,
      overflow: "hidden",
      scrollSnapAlign: "center",   // ← center snap so card sits in middle on mobile
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      transition: "all 0.25s ease",
      cursor: "pointer",
    },

    imgWrap: {
      height: 200,
      position: "relative",
      overflow: "hidden",
    },

    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    expBadge: {
      position: "absolute",
      top: 12,
      right: 12,
      background: "#0d3b66",
      color: "#fff",
      padding: "5px 10px",
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 600,
    },

    body: {
      padding: 18,
    },

    name: {
      fontSize: 16,
      fontWeight: 700,
      color: "#1a1a1a",
      marginBottom: 4,
    },

    role: {
      fontSize: 12,
      fontWeight: 700,
      color: "#2a9d8f",
      marginBottom: 10,
      letterSpacing: "0.04em",
    },

    desc: {
      fontSize: 13,
      color: "#666",
      lineHeight: 1.6,
      marginBottom: 14,
    },

    footer: {
      display: "flex",
      gap: 12,
      color: "#9aa3af",
    },
  };

  return (
    <section style={S.section}>
      {/* Centered header */}
      <div style={S.inner}>
        <div style={S.header}>
          <div>
            <p style={S.eyebrow}>Our Expert Faculty</p>
            <h2 style={S.title}>Learn from Experienced & Dedicated Teachers</h2>
          </div>

          <div style={S.arrowGroup}>
            {[{ dir: -1, icon: "chevron_left" }, { dir: 1, icon: "chevron_right" }].map(({ dir, icon }) => (
              <button
                key={icon}
                style={S.arrowBtn}
                onClick={() => scroll(dir)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#0d3b66";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.color = "#000";
                }}
              >
                <Icon name={icon} size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Slider */}
      <div style={S.sliderWrapper}>
        <div ref={sliderRef} style={S.slider} className="no-scrollbar">

          {/* Leading spacer — keeps first card centered on mobile */}
          <div style={{ flex: "0 0 0", scrollSnapAlign: "none" }} />

          {teachers.map((t, i) => (
            <div
              key={t.name + i}
              style={S.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
              }}
            >
              <div style={S.imgWrap}>
                <img src={t.img} alt={t.name} style={S.img} />
                <div style={S.expBadge}>{t.exp}+ Years Exp</div>
              </div>

              <div style={S.body}>
                <div style={S.name}>{t.name}</div>
                <div style={S.role}>{t.role}</div>
                <p style={S.desc}>{t.desc}</p>
                <div style={S.footer}>
                  <Icon name="language" size={16} />
                  <Icon name="groups" size={16} />
                </div>
              </div>
            </div>
          ))}

          {/* Trailing spacer — keeps last card centered on mobile */}
          <div style={{ flex: "0 0 0", scrollSnapAlign: "none" }} />

        </div>
      </div>
    </section>
  );
}