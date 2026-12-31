// src/AboutPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ABOUT PAGE — Composes all sections in order.
//
//  Section map:
//    1. AboutHero        — two-col hero: headline + rotating image
//    2. EducatorProfile  — tinted band: portrait + bio + stats
//    3. VisionMission    — asymmetric two-card grid (light + dark)
//    4. CoreValues       — tinted band: 3-pillar icon grid
//    5. OurEvolution     — center-line alternating timeline
//
//  Navbar & Footer excluded — plug in your own.
// ─────────────────────────────────────────────────────────────────────────────

import AboutHero from "../components/aboutComponents/AboutHero";
import CoreValues from "../components/aboutComponents/CoreValues";
import EducatorProfile from "../components/aboutComponents/EducatorProfile";
import OurEvolution from "../components/aboutComponents/OurEvolution";
import VisionMission from "../components/aboutComponents/VisionMission";


export default function About() {
  return (
    <div className="bg-background text-on-surface font-body antialiased">
      <main className="pt-20 sm:pt-24">
        <AboutHero />
        <EducatorProfile />
        <VisionMission />
        <CoreValues />
        <OurEvolution />
      </main>
    </div>
  );
}
