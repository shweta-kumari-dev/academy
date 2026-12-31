// src/FacilitiesPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// FACILITIES PAGE — Composes all sections in order.
//
//  Section map:
//    1. FacilitiesHero      — full-width gradient banner
//    2. LibrarySection      — image + checklist (image left)
//    3. HostelSection       — image + amenity cards (image right, tinted bg)
//    4. MessSection         — 3-col: dark card + photo + menu highlights
//    5. ComputerLabsSection — cinematic full-width card
//    6. CampusTourSection   — editorial text + video thumbnail
//    7. FacilitiesCTA       — dark enrollment strip
//
//  Navbar & Footer excluded — plug in your own.
// ─────────────────────────────────────────────────────────────────────────────

import CampusTourSection from "../components/facilitiesComponents/CampusTourSection";
import ComputerLabsSection from "../components/facilitiesComponents/ComputerLabsSection";
import FacilitiesCTA from "../components/facilitiesComponents/FacilitiesCTA";
import FacilitiesHero from "../components/facilitiesComponents/FacilitiesHero";
import HostelSection from "../components/facilitiesComponents/HostelSection";
import LibrarySection from "../components/facilitiesComponents/LibrarySection";
import MessSection from "../components/facilitiesComponents/MessSection";


export default function FacilitiesPage() {
  return (
    <div className="bg-surface text-on-surface antialiased">
      <FacilitiesHero />
      <main className="space-y-0">
        <LibrarySection />
        <HostelSection />
        <MessSection />
        <ComputerLabsSection />
        <CampusTourSection />
        <FacilitiesCTA />
      </main>
    </div>
  );
}
