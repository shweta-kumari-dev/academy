// ─── Footer.jsx ───────────────────────────────────────────────────────────────
import { Icon } from "./GlobalStyles";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export function Footer() {
  const S = {
    footer: {
      background: "#001e40",
      padding: "clamp(48px, 8vw, 80px) clamp(20px, 5vw, 80px) 32px",
    },
    grid: {
      maxWidth: 1200,
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
      gap: "clamp(28px, 4vw, 48px)",
      marginBottom: 48,
    },
    brand: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "#fff",
      fontSize: "1rem",
      marginBottom: 12,
    },
    brandDesc: {
      color: "rgba(203,213,225,0.6)",
      fontSize: 12,
      lineHeight: 1.72,
      marginBottom: 20,
    },
    socialRow: { display: "flex", gap: 10 },
    socialIcon: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.08)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "background 0.18s",
    },
    colHead: {
      fontFamily: "Manrope, sans-serif",
      color: "#fff",
      fontWeight: 700,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.16em",
      marginBottom: 18,
    },
    colLink: {
      color: "rgba(203,213,225,0.52)",
      fontSize: 13,
      marginBottom: 12,
      cursor: "pointer",
      display: "block",
      transition: "color 0.15s",
      textDecoration: "none",
    },
    newsletterDesc: {
      color: "rgba(203,213,225,0.52)",
      fontSize: 12,
      marginBottom: 14,
      lineHeight: 1.6,
    },
    emailRow: {
      display: "flex",
      borderRadius: 10,
      overflow: "hidden",
    },
    emailInput: {
      flex: 1,
      background: "rgba(255,255,255,0.07)",
      border: "none",
      padding: "10px 14px",
      fontSize: 12,
      color: "#fff",
      outline: "none",
      fontFamily: "DM Sans, sans-serif",
    },
    joinBtn: {
      background: "var(--secondary)",
      border: "none",
      padding: "10px 16px",
      color: "#fff",
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      fontSize: 12,
      cursor: "pointer",
    },
    bottom: {
      maxWidth: 1200,
      margin: "0 auto",
      paddingTop: 24,
      borderTop: "1px solid rgba(255,255,255,0.07)",
      textAlign: "center",
    },
    copyright: {
      color: "rgba(203,213,225,0.3)",
      fontSize: 11,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
    },
  };

  const explore = ["Home", "About", "Courses", "Faculty", "Gallery", "Contact"];
  const support = ["Academic Classes (6–10)", "DCA", "ADCA", "Tally with GST", "AI Tools Training"];

  return (
    <footer style={S.footer}>
      <div style={S.grid}>
        {/* Brand */}
        <div>
          <div className="font-headline" style={S.brand}>VERMA EDUCATION CENTRE</div>
          <p style={S.brandDesc}>
            Empowering students with quality education, practical computer skills, and personalized mentorship for a successful future.
          </p>

          <div style={S.socialRow}>
            <a
              href="https://facebook.com/yourpage"
              target="_blank"
              rel="noopener noreferrer"
              style={S.socialIcon}
              className="hover:bg-primary"
            >
              <FaFacebookF size={16} color="#fff" />
            </a>

            <a
              href="https://instagram.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              style={S.socialIcon}
            >
              <FaInstagram size={16} color="#fff" />
            </a>

            <a
              href="https://youtube.com/yourchannel"
              target="_blank"
              rel="noopener noreferrer"
              style={S.socialIcon}
            >
              <FaYoutube size={16} color="#fff" />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <div style={S.colHead}>Explore</div>
          {explore.map((l) => (
            <a key={l} href="#" style={S.colLink}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(203,213,225,0.52)"; }}
            >{l}</a>
          ))}
        </div>

        {/* Support */}
        <div>
          <div style={S.colHead}>Courses</div>
          {support.map((l) => (
            <a key={l} href="#" style={S.colLink}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(203,213,225,0.52)"; }}
            >{l}</a>
          ))}
        </div>

        {/* Newsletter */}
        <div>
          <div style={S.colHead}>Newsletter</div>
          <p style={S.newsletterDesc}>Get academic insights and updates directly to your inbox.</p>
          <div style={S.emailRow}>
            <input type="email" placeholder="Email address" style={S.emailInput} />
            <button style={S.joinBtn}>Join</button>
          </div>
        </div>
      </div>

      <div style={S.bottom}>
        <p style={S.copyright}>© 2026 Verma Education Centre. All Rights Reserved.</p>
        <p style={S.copyright}>Developed & Managed by Aniket Maurya Services.</p>
        <p style={S.copyright}>Contact: mauryadevservices@gmail.com</p>
      </div>
    </footer>
  );
}
