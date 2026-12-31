// // ─── BottomNav.jsx ────────────────────────────────────────────────────────────
// import { Link } from "react-router-dom";
// import { Icon } from "./GlobalStyles";

// import {
//   FaHome,
//   FaBookOpen,
//   FaUniversity,
//   FaTrophy,
//   FaBars,
// } from "react-icons/fa";
// import { PiBookOpenTextBold } from "react-icons/pi";
// import { RiBuilding2Fill } from "react-icons/ri";
// import { HiMiniBookOpen } from "react-icons/hi2";


// const tabs = [
//   { icon: <FaHome />, label: "Home", path: "/" },
//   { icon: <HiMiniBookOpen />, label: "Courses", path: "/courses" },
//   { icon: <RiBuilding2Fill />, label: "Facilities", path: "/facilities" },
//   { icon: <FaTrophy />, label: "Achievements", path: "/achievements" },
// ];

// export function BottomNav({ activeTab, setActiveTab }) {
//   const S = {
//     nav: {
//       position: "fixed",
//       bottom: 0,
//       left: 0,
//       right: 0,
//       zIndex: 50,
//       display: "flex",
//       justifyContent: "space-around",
//       alignItems: "center",
//       padding: "8px 0",
//       background: "rgba(255,255,255,0.90)",
//       backdropFilter: "blur(20px)",
//       borderTop: "1px solid rgba(195,198,209,0.22)",
//       boxShadow: "0 -4px 20px rgba(0,52,102,0.06)",
//       borderRadius: "22px 22px 0 0",
//     },
//     btn: (active) => ({
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: 3,
//       padding: "6px 16px",
//       background: active ? "rgba(0,106,106,0.1)" : "transparent",
//       borderRadius: 13,
//       border: "none",
//       cursor: "pointer",
//       color: active ? "var(--secondary)" : "rgba(66,71,80,0.5)",
//       transition: "all 0.18s",
//       minWidth: 60,
//     }),
//     label: {
//       fontSize: 10,
//       fontFamily: "Manrope, sans-serif",
//       fontWeight: 600,
//     },
//   };

//   return (
//     <nav style={S.nav} className="safe-bottom mobile-only">
//       {tabs.map((tab) => {
//         const active = activeTab === tab.label;
//         return (
//           <Link to={tab.path}
//             key={tab.label}
//             style={S.btn(active)}
//             onClick={() => setActiveTab(tab.label)}
//             aria-label={tab.label}
//           >
//             <Icon name={tab.icon} filled={active} size={23} color="inherit" />
//             <span style={S.label}>{tab.label}</span>
//           </Link>
//         );
//       })}
//     </nav>
//   );
// }



// Updated BottomNav.jsx to include a left-side menu button and right-side navigation tabs. The menu button triggers the drawer, while the tabs allow navigation between main sections. The design is optimized for mobile with a blurred background and clear active state indication.
// ─── BottomNav.jsx ─────────────────────────────────────────────
import { Link } from "react-router-dom";
import { Icon } from "./GlobalStyles";

import {
  FaHome,
  FaTrophy,
  FaBars,
} from "react-icons/fa";
import { RiBuilding2Fill } from "react-icons/ri";
import { HiMiniBookOpen } from "react-icons/hi2";

const tabs = [
  { icon: <HiMiniBookOpen />, label: "Courses", path: "/courses" },
  { icon: <FaHome />, label: "Home", path: "/" },
  { icon: <RiBuilding2Fill />, label: "Facilities", path: "/facilities" },
  { icon: <FaTrophy />, label: "Achievements", path: "/achievements" },
];

export function BottomNav({ activeTab, setActiveTab, onMenuOpen }) {
  const S = {
    nav: {
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "8px 6px",
      background: "rgba(255,255,255,0.90)",
      backdropFilter: "blur(20px)",
      borderTop: "1px solid rgba(195,198,209,0.22)",
      boxShadow: "0 -4px 20px rgba(0,52,102,0.06)",
      borderRadius: "22px 22px 0 0",
    },

    btn: (active) => ({
      flex: 1, // 🔥 equal width for all items
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      padding: "6px 0",
      background: active ? "rgba(0,106,106,0.1)" : "transparent",
      borderRadius: 13,
      border: "none",
      cursor: "pointer",
      color: active ? "var(--secondary)" : "rgba(66,71,80,0.5)",
      transition: "all 0.18s",
    }),

    label: {
      fontSize: 9,
      fontFamily: "Manrope, sans-serif",
      fontWeight: 600,
    },
  };

  return (
    <nav style={S.nav} className="safe-bottom mobile-only">

      {/* 🔥 MENU BUTTON */}
      <button style={S.btn(false)} onClick={onMenuOpen}>
        <Icon name={<FaBars />} size={22} />
        <span style={S.label}>Menu</span>
      </button>

      {/* 🔹 ALL TABS */}
      {tabs.map((tab) => {
        const active = activeTab === tab.label;
        return (
          <Link
            to={tab.path}
            key={tab.label}
            style={S.btn(active)}
            onClick={() => setActiveTab(tab.label)}
          >
            <Icon name={tab.icon} filled={active} size={22} />
            <span style={S.label}>{tab.label}</span>
          </Link>
        );
      })}

    </nav>
  );
}