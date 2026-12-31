// ─── Drawer.jsx ───────────────────────────────────────────────────────────────
import { Link } from "react-router-dom";
import { Icon } from "./GlobalStyles";
import { navLinks } from "./tokens";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const DIRECTOR_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCw2m-RW6fSPxI_uvojXw9SyVe5JoQ18FUu3dXltvwavkv7WPiPGEJwVvroP4S7hsj4aNiZd2bO6v_nx7rBuM51ivHAGxiTx-fnZjHpKhTR3TujtJro9v5QreeAZ-eEfdrckv5SgpVM2MHIjcMs5M8fPYqfvbFGlITb0kilRtmXuQZp4CeAc-Jy6Z1IgFxKeiRNkvN1c_EtrAhfkQXiPlq6GW-oEnuC7Md07x1rStpUBKUsi1zHfgWy8KVM6jA3ZSnL_3Sm2PaNOk4";

export function Drawer({ onClose }) {
  const S = {
    overlay: {
      position: "fixed",
      inset: 0,
      zIndex: 60,
      background: "rgba(25,28,29,0.35)",
      backdropFilter: "blur(5px)",
    },
    aside: {
      position: "fixed",
      top: 0,
      left: 0,
      bottom: 0,
      width: "clamp(280px, 82vw, 318px)",
      background: "#f8f9fa",
      borderRadius: "0 22px 22px 0",
      boxShadow: "6px 0 40px rgba(0,52,102,0.14)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    },
    drawerHead: {
      padding: "28px 24px 20px",
      borderBottom: "1px solid rgba(195,198,209,0.25)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    drawerTitle: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "var(--primary)",
      fontSize: "1.1rem",
      marginBottom: 4,
    },
    drawerSub: {
      fontSize: 10,
      color: "var(--on-surface-variant)",
      textTransform: "uppercase",
      letterSpacing: "0.2em",
    },
    closeBtn: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      background: "rgba(0,0,0,0.06)",
      border: "none",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    nav: {
      flex: 1,
      overflowY: "auto",
      padding: "14px 12px",
    },
    navLink: (active) => ({
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "13px 16px",
      borderRadius: 12,
      marginBottom: 3,
      textDecoration: "none",
      fontFamily: "Manrope, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      background: active ? "rgba(0,106,106,0.1)" : "transparent",
      color: active ? "var(--secondary)" : "var(--on-surface-variant)",
      transition: "background 0.15s",
    }),
    portalSection: {
      padding: "16px 12px 12px",
      borderTop: "1px solid rgba(195,198,209,0.2)",
    },
    sectionLabel: {
      fontSize: 10,
      fontWeight: 700,
      color: "var(--on-surface-variant)",
      textTransform: "uppercase",
      letterSpacing: "0.2em",
      marginBottom: 12,
      paddingLeft: 4,
    },
    portalBtn: (primary) => ({
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      padding: "14px 20px",
      borderRadius: 14,
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      fontSize: 14,
      textDecoration: "none",
      cursor: "pointer",
      marginBottom: 10,
      background: primary ? "var(--secondary)" : "#fff",
      color: primary ? "#fff" : "var(--primary)",
      border: primary ? "none" : "1px solid rgba(195,198,209,0.4)",
      boxShadow: primary ? "0 4px 14px rgba(0,106,106,0.15)" : "none",
      transition: "transform 0.15s",
    }),
    drawerFoot: {
      padding: "20px 24px",
      background: "rgba(195,198,209,0.12)",
      borderTop: "1px solid rgba(195,198,209,0.2)",
    },
    socialRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 18,
    },
    socialLabel: {
      fontSize: 10,
      fontWeight: 600,
      color: "var(--on-surface-variant)",
      textTransform: "uppercase",
      letterSpacing: "0.12em",
    },
    socialIcons: { display: "flex", gap: 10 },
    socialIcon: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      background: "var(--primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },
    directorRow: {
      display: "flex",
      alignItems: "center",
      gap: 12,
    },
    directorImg: {
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    },
    directorName: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      color: "var(--primary)",
      fontSize: 13,
    },
    directorRole: {
      fontSize: 11,
      color: "var(--on-surface-variant)",
      marginTop: 2,
    },
  };

  return (
    <div className="overlay-fade" style={S.overlay} onClick={onClose}>
      <aside className="drawer-slide" style={S.aside} onClick={(e) => e.stopPropagation()}>

        {/* ── Header ── */}
        <div style={S.drawerHead}>
          <div>
            <div style={S.drawerTitle}>VERMA EDUCATION </div>
            <div style={S.drawerSub}>And Computer Center</div>
            {/* <div style={S.drawerSub}>Excellence in Academics & Computer Training</div> */}
          </div>
          <button style={S.closeBtn} onClick={onClose} aria-label="Close menu">
            <Icon name="close" size={20} color="var(--on-surface-variant)" />
          </button>
        </div>

        {/* ── Nav Links ── */}
        <nav style={S.nav}>
          {navLinks.map((link) => (
            <Link key={link.label} to={link.path} onClick={onClose} style={S.navLink(location.pathname === link.path)}>
              <Icon name={link.icon} filled={link.active} size={22} />
              {link.label}
            </Link>
          ))}

          {/* ── Portal CTAs ── */}
          <div style={S.portalSection}>
            <div style={S.sectionLabel}>USEFUL Links</div>
            {/* <a href="#" style={S.portalBtn(true)}>
              <Icon name="login" size={20} color="#fff" />
              Student Portal
            </a> */}
            <Link to="/enrol" style={S.portalBtn(true)} onClick={onClose}>
              <Icon name="assignment" size={20} color="#fff" />
              Enroll Now
            </Link>
          </div>
        </nav>

        {/* ── Footer ── */}
        <div style={S.drawerFoot}>
          <div style={S.socialRow}>
            <span style={S.socialLabel}>Follow Our Journey</span>
            <div style={S.socialIcons}>
              <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer" style={S.socialIcon}>
                <FaFacebookF size={16} color="#fff" />
              </a>
              <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" style={S.socialIcon}>
                <FaInstagram size={16} color="#fff" />
              </a>
              <a href="https://youtube.com/yourchannel" target="_blank" rel="noopener noreferrer" style={S.socialIcon}>
                <FaYoutube size={16} color="#fff" />
              </a>
            </div>
          </div>
          {/* <div style={S.directorRow}>
            <img src={DIRECTOR_IMG} alt="Director" style={S.directorImg} />
            <div>
              <div style={S.directorName}>Er. Neeraj Maurya</div>
              <div style={S.directorRole}>Chief Educator</div>
            </div>
          </div> */}
        </div>
      </aside>
    </div>
  );
}
