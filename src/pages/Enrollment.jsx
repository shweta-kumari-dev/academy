// src/EnrollmentPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ENROLLMENT PAGE — Composes all sections in order.
//
//  Section map:
//    1. EnrollmentHero     — large left-aligned headline
//    2. Form + Sidebar     — 7/12 form + 5/12 sidebar (12-col grid)
//    3. LocationSection    — map + address details
//
//  Navbar & Footer excluded — plug in your own.
//  Background: dot-grid pattern via inline CSS, set on the main wrapper.
// ─────────────────────────────────────────────────────────────────────────────

import EnrollmentForm from "../components/enrollComponents/EnrollmentForm";
import EnrollmentHero from "../components/enrollComponents/EnrollmentHero";
import EnrollmentSidebar from "../components/enrollComponents/EnrollmentSidebar";
import LocationSection from "../components/enrollComponents/LocationSection";


export default function Enrollment() {
  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen relative overflow-hidden">
      {/* Page-level dot-grid background */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #c6c5d4 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <main className="pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">

          {/* ── Hero headline ── */}
          <EnrollmentHero />

          {/* ── Form + Sidebar (12-col grid) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            {/* Form: 7/12 cols on desktop */}
            <div className="lg:col-span-7">
              <EnrollmentForm />
            </div>
            {/* Sidebar: 5/12 cols on desktop */}
            <div className="lg:col-span-5">
              <EnrollmentSidebar />
            </div>
          </div>

          {/* ── Location ── */}
          <LocationSection />

        </div>
      </main>
    </div>
  );
}
