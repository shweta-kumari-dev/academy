// src/AchievementsPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ACHIEVEMENTS PAGE — Composes all sections in order.
//
//  Section map:
//    1. AchievementsHero       — gradient hero banner
//    2. StatsRibbon            — 3-stat strip
//    3. BoardToppers           — Hall of Fame grid with Class X/XII filter
//    4. ComputerDistinction    — DCA/ADCA featured achievers
//    5. AlumniNetwork          — "Where They Are Now" 3-col cards
//    6. CTASection             — Admission CTA block
//
//  Navbar & Footer excluded — plug in your own.
// ─────────────────────────────────────────────────────────────────────────────

import AchievementsHero from "../components/achievementComponents/AchievementsHero";
import AlumniNetwork from "../components/achievementComponents/AlumniNetwork";
import BoardToppers from "../components/achievementComponents/BoardToppers";
import ComputerDistinction from "../components/achievementComponents/ComputerDistinction";
import CTASection from "../components/achievementComponents/CTASection";
import StatsRibbon from "../components/achievementComponents/StatsRibbon";


export default function Achievements() {
  return (
    <div className="bg-surface text-on-surface">
      <AchievementsHero />
      <StatsRibbon />
      <BoardToppers />
      <ComputerDistinction />
      <AlumniNetwork />
      <CTASection />
    </div>
  );
}
