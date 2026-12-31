// ─── FAQ.jsx ──────────────────────────────────────────────────────────────────
import { useState } from "react";
import { Icon } from "./GlobalStyles";
import { faqs } from "./tokens";

export function FAQ() {
  const [open, setOpen] = useState(null);

  const S = {
    section: {
      background: "var(--surface)",
      padding: "clamp(40px, 8vw, 96px) clamp(20px, 5vw, 80px)",
    },
    inner: { maxWidth: 780, margin: "0 auto" },
    h2: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "var(--primary)",
      fontSize: "clamp(1.4rem, 4vw, 2.2rem)",
      textAlign: "center",
      marginBottom: 40,
    },
    list: { display: "flex", flexDirection: "column", gap: 10 },
    item: {
      background: "#fff",
      borderRadius: 16,
      overflow: "hidden",
      border: "1px solid rgba(195,198,209,0.2)",
      boxShadow: "0 2px 8px rgba(0,52,102,0.04)",
    },
    trigger: {
      width: "100%",
      padding: "clamp(16px, 2.5vw, 22px) clamp(18px, 3vw, 28px)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "none",
      border: "none",
      cursor: "pointer",
      textAlign: "left",
      gap: 16,
    },
    q: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      color: "var(--primary)",
      fontSize: "clamp(0.88rem, 2vw, 1rem)",
      lineHeight: 1.4,
    },
    iconWrap: (isOpen) => ({
      flexShrink: 0,
      transition: "transform 0.3s ease",
      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
    }),
    answer: {
      padding: "0 clamp(18px, 3vw, 28px) clamp(14px, 2vw, 20px)",
      color: "var(--on-surface-variant)",
      fontSize: "clamp(0.83rem, 1.8vw, 0.94rem)",
      lineHeight: 1.7,
    },
  };

  return (
    <section style={S.section}>
      <div style={S.inner}>
        <h2 className="font-headline" style={S.h2}>Frequently Asked</h2>
        <div style={S.list}>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={S.item}>
                <button style={S.trigger} onClick={() => setOpen(isOpen ? null : i)}>
                  <span style={S.q}>{faq.q}</span>
                  <div style={S.iconWrap(isOpen)}>
                    <Icon name="add" size={22} color="var(--secondary)" />
                  </div>
                </button>
                <div className={`faq-body ${isOpen ? "open" : ""}`}>
                  <p style={S.answer}>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
