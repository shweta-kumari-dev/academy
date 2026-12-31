// ─── Programs.jsx ─────────────────────────────────────────────────────────────
import { useEffect, useState } from "react";
import { Icon } from "./GlobalStyles";

export function Programs() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const S = {
    section: {
      padding: "clamp(40px, 8vw, 96px) clamp(20px, 5vw, 80px)",
      maxWidth: 1200,
      margin: "0 auto",
    },
    sectionHead: { marginBottom: 52, textAlign: "center" },
    eyebrow: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      color: "var(--secondary)",
      fontSize: 11,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      marginBottom: 12,
    },
    h2: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "var(--primary)",
      fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
      marginBottom: 10,
    },
    divider: {
      width: 60,
      height: 4,
      background: "var(--secondary)",
      borderRadius: 99,
      margin: "0 auto",
    },
    subtext: {
      color: "var(--on-surface-variant)",
      fontSize: 14,
      lineHeight: 1.7,
      marginTop: 10,
    },

    // On mobile: single column. On desktop: 2-col grid
    grid: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
      gap: "clamp(12px, 2vw, 20px)",
    },

    boardCard: {
      gridColumn: "span 1", // always full width since grid is 1-col on mobile
      background: "var(--surface-container-high)",
      borderRadius: 24,
      padding: "clamp(28px, 4vw, 48px)",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      minHeight: 280,
      cursor: "pointer",
      transition: "transform 0.15s",
    },

    // On desktop, DCA & ADCA are side by side (1fr each).
    // On mobile, each is full width (grid is already 1-col).
    dcaCard: {
      background: "var(--primary)",
      borderRadius: 18,
      padding: "clamp(18px,3vw,32px)",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      minHeight: isMobile ? 160 : 180,
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
      transition: "transform 0.15s",
    },

    adcaCard: {
      background: "var(--secondary-container)",
      borderRadius: 18,
      padding: "clamp(18px,3vw,32px)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      minHeight: isMobile ? 160 : 180,
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
      transition: "transform 0.15s",
    },

    boardGhost: {
      position: "absolute",
      top: 8,
      right: 8,
      opacity: 0.07,
      fontSize: 120,
      fontFamily: "Material Symbols Outlined",
      color: "var(--primary)",
      lineHeight: 1,
    },
    checkList: {
      marginTop: 16,
      display: "flex",
      flexDirection: "column",
      gap: 8,
    },
    checkItem: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      color: "var(--primary)",
      fontWeight: 600,
      fontSize: 14,
    },
  };

  return (
    <section>
      <div style={S.section}>
        {/* Section header */}
        <div style={S.sectionHead}>
          <p style={S.eyebrow}>Our Courses</p>
          <h2 className="font-headline" style={S.h2}>
            Building Strong Foundations for Your Future
          </h2>
          <div style={S.divider} />
          <p style={S.subtext}>
            We provide quality education and professional training to help
            students succeed in academics and career.
          </p>
        </div>

        <div style={S.grid}>
          {/* Board Prep — always full width */}
          <div
            className="tap"
            style={{
              ...S.boardCard,
              gridColumn: isMobile ? "1 / -1" : "1 / -1", // span full in both
            }}
          >
            <span style={S.boardGhost}>school</span>
            <div>
              <h3
                className="font-headline"
                style={{
                  color: "var(--primary)",
                  fontWeight: 800,
                  fontSize: "clamp(1.2rem,3vw,1.8rem)",
                  marginBottom: 8,
                }}
              >
                Board Exam Preparation (Class 6–10)
              </h3>
              <p
                style={{
                  color: "var(--on-surface-variant)",
                  fontSize: 14,
                  lineHeight: 1.6,
                  maxWidth: 480,
                  marginBottom: 12,
                }}
              >
                Complete preparation for Bihar Board (BSEB) with structured
                learning and regular practice.
              </p>
              <div style={S.checkList}>
                {[
                  "Daily Practice Worksheets",
                  "Weekly Tests & Performance Tracking",
                  "One-on-One Doubt Clearing Sessions",
                ].map((item) => (
                  <div key={item} style={S.checkItem}>
                    <Icon
                      name="check_circle"
                      filled
                      size={18}
                      color="var(--secondary)"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DCA — full width on mobile, half on desktop */}
          <div className="tap" style={S.dcaCard}>
            <h4
              className="font-headline"
              style={{
                fontWeight: 800,
                fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
                marginBottom: 6,
              }}
            >
              DCA (Diploma in Computer Applications)
            </h4>
            <p
              style={{
                color: "rgba(213,227,255,0.72)",
                fontSize: 12,
                marginBottom: 12,
                lineHeight: 1.5,
              }}
            >
              Learn essential computer skills with practical training in MS
              Office, Internet, and basic IT tools.
            </p>
            <span
              style={{
                color: "#93f2f2",
                fontWeight: 700,
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              Learn More <Icon name="north_east" size={15} />
            </span>
          </div>

          {/* ADCA — full width on mobile, half on desktop */}
          <div className="tap" style={S.adcaCard}>
            <div
              style={{
                position: "absolute",
                bottom: -8,
                right: -8,
                opacity: 0.1,
              }}
            >
              <Icon name="terminal" size={90} color="var(--primary)" />
            </div>
            <h4
              className="font-headline"
              style={{
                fontWeight: 800,
                fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
                color: "var(--primary)",
                marginBottom: 6,
              }}
            >
              ADCA (Advanced Diploma in Computer Applications)
            </h4>
            <p
              style={{
                color: "var(--on-surface-variant)",
                fontSize: 12,
                marginBottom: 12,
                lineHeight: 1.5,
              }}
            >
              Master advanced computer skills with practical training in MS
              Office, Tally, Internet, and real-world projects.
            </p>
            <span
              style={{
                color: "var(--primary)",
                fontWeight: 700,
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              View Curriculum <Icon name="north_east" size={15} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}