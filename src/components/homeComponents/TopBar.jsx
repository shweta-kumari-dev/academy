// // ─── TopBar.jsx ─────────────────────────────────────────────
// import { useState, useEffect } from "react";
// import { Icon } from "./GlobalStyles";
// import { Link } from "react-router-dom";

// import { NavLink } from "react-router-dom";

// export function TopBar({ onMenuOpen }) {
//   const [scrolled, setScrolled] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

//   /* Scroll effect */
//   useEffect(() => {
//     const handler = () => setScrolled(window.scrollY > 24);
//     window.addEventListener("scroll", handler, { passive: true });
//     return () => window.removeEventListener("scroll", handler);
//   }, []);

//   /* Screen size detection */
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const S = {
//     header: {
//       position: "fixed",
//       top: 0,
//       left: 0,
//       right: 0,
//       zIndex: 50,
//       height: 64,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "0 clamp(16px, 4vw, 40px)",
//       background: scrolled
//         ? "rgba(255,255,255,0.9)"
//         : "rgba(255,255,255,0.75)",
//       backdropFilter: "blur(20px)",
//       borderBottom: scrolled
//         ? "1px solid rgba(195,198,209,0.3)"
//         : "1px solid transparent",
//       transition: "all 0.3s ease",
//     },

//     left: {
//       display: "flex",
//       alignItems: "center",
//       gap: 10,
//     },

//     menuBtn: {
//       width: 40,
//       height: 40,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       background: "none",
//       border: "none",
//       cursor: "pointer",
//       color: "var(--primary)",
//       borderRadius: 10,
//       marginLeft: -8,
//       transition: "background 0.2s ease",
//     },

//     brand: {
//       fontFamily: "Manrope, sans-serif",
//       fontWeight: 800,
//       color: "var(--primary)",
//       fontSize: "clamp(0.82rem, 2.2vw, 1rem)",
//       letterSpacing: "-0.01em",
//     },


//     right: {
//       display: "flex",
//       alignItems: "center",
//       gap: 12,
//     },

//     desktopLinks: {
//       display: "flex",
//       alignItems: "center",
//       gap: 26,
//       marginRight: 12,
//     },

//     desktopLink: {
//       fontFamily: "Manrope, sans-serif",
//       fontWeight: 600,
//       fontSize: 14,
//       color: "rgba(66,71,80,0.75)",
//       textDecoration: "none",
//       transition: "color 0.2s",
//     },

//     enrollBtn: {
//       background: "var(--primary)",
//       color: "#fff",
//       border: "none",
//       fontFamily: "Manrope, sans-serif",
//       fontWeight: 700,
//       fontSize: 12,
//       letterSpacing: "0.06em",
//       textTransform: "uppercase",
//       padding: "9px 20px",
//       borderRadius: 10,
//       cursor: "pointer",
//       boxShadow: "0 4px 14px rgba(0,52,102,0.22)",
//       transition: "transform 0.15s, box-shadow 0.15s",
//     },

//   };

//   const links = [
//     { name: "Home", path: "/" },
//     { name: "Courses", path: "/courses" },
//     { name: "Facilities", path: "/facilities" },
//     { name: "Achievements", path: "/achievements" },
//     { name: "Gallery", path: "/gallery" },
//     { name: "About", path: "/about" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <header style={S.header}>
//       {/* LEFT */}
//       <div style={S.left}>
//         {/* ✅ Mobile only menu button */}
//         {isMobile && (
//           <button
//             style={S.menuBtn}
//             onClick={onMenuOpen}
//             aria-label="Open menu"
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.background = "rgba(0,0,0,0.05)")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.background = "transparent")
//             }
//           >
//             <Icon name="menu" size={26} />
//           </button>
//         )}

//         <Link to="/">
//           <span style={S.brand}>
//             {isMobile ? (
//               <>
//                 VERMA EDUCATION & <br /> COMPUTER CENTER
//               </>
//             ) : (
//               "VERMA EDUCATION & COMPUTER CENTER"
//             )}
//           </span>
//         </Link>
//       </div>

//       {/* RIGHT */}
//       <div style={S.right}>
//         {/* ✅ Desktop only nav */}
//         {!isMobile && (

//           <nav style={S.desktopLinks}>
//             {links.map((link) => (
//               <NavLink
//                 key={link.name}
//                 to={link.path}
//                 style={({ isActive }) => ({
//                   ...S.desktopLink,
//                   color: isActive ? "var(--primary)" : "rgba(66,71,80,0.75)",
//                   borderBottom: isActive ? "2px solid var(--primary)" : "none",
//                   paddingBottom: 4,
//                 })}
//               >
//                 {link.name}
//               </NavLink>
//             ))}
//           </nav>
//         )}

//         {/* Always visible CTA */}
//         <Link to={"/enrol"}>
//           <button
//             style={S.enrollBtn}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-1px)";
//               e.currentTarget.style.boxShadow =
//                 "0 6px 18px rgba(0,52,102,0.28)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "none";
//               e.currentTarget.style.boxShadow =
//                 "0 4px 14px rgba(0,52,102,0.22)";
//             }}
//           >
//             Enroll Now
//           </button>
//         </Link>
//       </div>
//     </header>
//   );
// }




// Updated TopBar.jsx with better spacing and responsive brand name handling. Also added comments for clarity.

// ─── TopBar.jsx ─────────────────────────────────────────────
import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  /* Scroll effect */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* Screen size detection */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const S = {
    header: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 clamp(16px, 4vw, 40px)",
      background: scrolled
        ? "rgba(255,255,255,0.9)"
        : "rgba(255,255,255,0.75)",
      backdropFilter: "blur(20px)",
      borderBottom: scrolled
        ? "1px solid rgba(195,198,209,0.3)"
        : "1px solid transparent",
      transition: "all 0.3s ease",
    },

//     header: {
//   position: "fixed",
//   top: 0,
//   left: 0,
//   right: 0,
//   zIndex: 50,
//   height: 64,
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "space-between",
//   padding: "0 16px", // 👈 keep consistent padding
//   gap: 12, // 🔥 ADD THIS (main fix)
//   background: scrolled
//     ? "rgba(255,255,255,0.9)"
//     : "rgba(255,255,255,0.75)",
//   backdropFilter: "blur(20px)",
//   borderBottom: scrolled
//     ? "1px solid rgba(195,198,209,0.3)"
//     : "1px solid transparent",
//   transition: "all 0.3s ease",
// },
    // left: {
    //   display: "flex",
    //   alignItems: "center",
    //   gap: 10,
    //   overflow: "hidden", // prevent overflow
    // },

    left: {
  display: "flex",
  alignItems: "center",
  gap: 10,
  overflow: "hidden",
  flex: 1, // 🔥 allows proper spacing
},
    brand: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "var(--primary)",
      fontSize: "clamp(0.75rem, 2.8vw, 1rem)",
      letterSpacing: "-0.01em",
      whiteSpace: "nowrap",      // 🔥 force single line
      overflow: "hidden",
      textOverflow: "ellipsis",  // 🔥 adds "..." if too long
    },

//     brand: {
//   fontFamily: "Manrope, sans-serif",
//   fontWeight: 800,
//   color: "var(--primary)",
//   fontSize: "clamp(0.75rem, 2.8vw, 1rem)",
//   letterSpacing: "-0.01em",
//   whiteSpace: "nowrap",
//   overflow: "hidden",
//   textOverflow: "ellipsis",
//   flex: 1, // 🔥 important: take available space instead of fixed width
// },
    right: {
      display: "flex",
      alignItems: "center",
      gap: 12,
    },

    desktopLinks: {
      display: "flex",
      alignItems: "center",
      gap: 26,
      marginRight: 12,
    },

    desktopLink: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      color: "rgba(66,71,80,0.75)",
      textDecoration: "none",
      transition: "color 0.2s",
    },

    // enrollBtn: {
    //   background: "var(--primary)",
    //   color: "#fff",
    //   border: "none",
    //   fontFamily: "Manrope, sans-serif",
    //   fontWeight: 700,
    //   fontSize: 12,
    //   letterSpacing: "0.06em",
    //   textTransform: "uppercase",
    //   padding: "9px 20px",
    //   borderRadius: 10,
    //   cursor: "pointer",
    //   boxShadow: "0 4px 14px rgba(0,52,102,0.22)",
    //   transition: "transform 0.15s, box-shadow 0.15s",
    // },

    enrollBtn: {
  background: "var(--primary)",
  color: "#fff",
  border: "none",
  fontFamily: "Manrope, sans-serif",
  fontWeight: 700,
  fontSize: 11,              // 🔽 smaller text
  letterSpacing: "0.05em",
  textTransform: "uppercase",
  padding: "6px 14px",       // 🔽 tighter padding
  borderRadius: 8,           // slightly smaller radius
  cursor: "pointer",
  boxShadow: "0 3px 10px rgba(0,52,102,0.18)", // lighter shadow
  transition: "transform 0.15s, box-shadow 0.15s",
},
  };

  const links = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "Facilities", path: "/facilities" },
    { name: "Achievements", path: "/achievements" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header style={S.header}>
      {/* LEFT */}
      <div style={S.left}>
        <Link to="/">
          <span style={S.brand}>
            VERMA EDUCATION & COMPUTER CENTER
          </span>
        </Link>
      </div>

      {/* RIGHT */}
      <div style={S.right}>
        {/* Desktop nav only */}
        {!isMobile && (
          <nav style={S.desktopLinks}>
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                style={({ isActive }) => ({
                  ...S.desktopLink,
                  color: isActive
                    ? "var(--primary)"
                    : "rgba(66,71,80,0.75)",
                  borderBottom: isActive
                    ? "2px solid var(--primary)"
                    : "none",
                  paddingBottom: 4,
                })}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        )}

        {/* CTA */}
        <Link to={"/enrol"}>
          <button
            style={S.enrollBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(0,52,102,0.28)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow =
                "0 4px 14px rgba(0,52,102,0.22)";
            }}
          >
            Enroll Now
          </button>
        </Link>
      </div>
    </header>
  );
}