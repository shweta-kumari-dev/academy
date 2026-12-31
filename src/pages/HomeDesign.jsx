// src/HomePage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// HOME PAGE — Composes all homepage sections in order.
//
//  Section map:
//    1. HeroSlider   — auto-play 3-slide hero with stats strip
//    2. WhyUs        — 6-point value grid
//    3. CTABanner    — mid-page enroll strip
//    4. Teachers     — 4-col faculty cards
//    5. Testimonials — left header + right stacked cards
//    6. FAQ          — left header + right accordion
//
//  Navbar & Footer are intentionally excluded — plug in your own.
// ─────────────────────────────────────────────────────────────────────────────

import CTABanner from "../components/homeDesign/CTABanner";
import FAQ from "../components/homeDesign/FAQ";
import HeroSlider from "../components/homeDesign/HeroSlider";
import Teachers from "../components/homeDesign/Teachers";
import Testimonials from "../components/homeDesign/Testimonials";
import WhyUs from "../components/homeDesign/WhyUs";

export default function HomeDesign() {
  return (
    <div className="bg-background text-on-surface">
      <HeroSlider />
      <WhyUs />
      <CTABanner />
      <Teachers />
      <Testimonials />
      <FAQ />
    </div>
  );
}
