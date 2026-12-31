// src/ContactPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CONTACT PAGE — Composes all sections in order.
//
//  Section map:
//    1. ContactHero      — editorial oversized headline + left-bordered description
//    2. ContactCards     — 3-col tinted card grid (phone, email, address)
//    3. LocationSection  — header + full-bleed map with animated pin badge
//    4. CTABanner        — dark enrollment/brochure CTA strip
//
//  Navbar & Footer excluded — plug in your own.
// ─────────────────────────────────────────────────────────────────────────────

import ContactCards from "../components/contactComponents/ContactCards";
import ContactHero from "../components/contactComponents/ContactHero";
import CTABanner from "../components/contactComponents/CTABanner";
import LocationSection from "../components/contactComponents/LocationSection";


export default function Contact() {
  return (
    <div className="bg-surface text-on-surface font-body overflow-hidden">
      <main className="pt-16">
        <ContactHero />
        <ContactCards />
        <LocationSection />
        <CTABanner />
      </main>
    </div>
  );
}
