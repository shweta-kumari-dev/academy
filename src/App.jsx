import React, { useEffect, useState } from 'react'
import { Routes, Route } from "react-router-dom";
import { TopBar } from './components/homeComponents/TopBar';
import Home from './pages/Home';
import { Footer } from './components/homeComponents/Footer';
import { BottomNav } from './components/homeComponents/BottomNav';
import { Drawer } from './components/homeComponents/Drawer';
import { GlobalStyles } from './components/homeComponents/GlobalStyles';
import Courses from './pages/Courses';
import Facilities from './pages/Facilities';
import Achievements from './pages/Achievement';
import HomeDesign from './pages/HomeDesign';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Enrollment from './pages/Enrollment';
import ScrollToTop from './components/homeComponents/ScrollToTop';
import ScrollToTopButton from './components/homeComponents/ScrollToTopButton';
import Contact from './pages/Contact';

const App = () => {

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  return (
    <>
    <div >
      <GlobalStyles />
      <ScrollToTop />
      {/* ── Navigation ─────────────────────────────── */}
      <TopBar onMenuOpen={() => setDrawerOpen(true)} />
      {drawerOpen && <Drawer onClose={() => setDrawerOpen(false)} />}
      <div style={{ paddingTop: 64, paddingBottom: isMobile ? 72 : 0 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/homedesign" element={<HomeDesign />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/enrol" element={<Enrollment />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {/* ── Footer ──────────────────────────────────── */}
      <Footer />

      {/* ── Scroll to Top Button ───────────────────────── */}
      <ScrollToTopButton />

      {/* ── Mobile Bottom Nav ───────────────────────── */}
      {isMobile && (
        // <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        <BottomNav
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  onMenuOpen={() => setDrawerOpen(true)}
/>
      )}
    </div>

    </>
  )
}

export default App
