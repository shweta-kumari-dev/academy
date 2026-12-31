// src/components/EnrollmentHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ENROLLMENT HERO — Left-aligned large headline with italic colored highlight,
//   a left-bordered italic subtitle, and a subtle dot-grid background pattern.
//   Responsive: headline scales from 4xl → 5xl → 7xl.
// Usage: <EnrollmentHero />
// ─────────────────────────────────────────────────────────────────────────────

import { enrollmentHero as d } from "./data";

export default function EnrollmentHero() {
  return (
    <div className="mb-12 sm:mb-16 text-left relative">
      {/* Dot grid bg (CSS via inline style, scoped to this element) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-15"
        style={{
          backgroundImage: "radial-gradient(circle, #c6c5d4 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Headline */}
      <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-primary tracking-tighter leading-none">
        {d.title}
        <br />
        <span className="text-secondary">{d.highlight}</span>
      </h1>

      {/* Subtitle — left-bordered italic */}
      <p className="text-on-surface-variant text-base sm:text-lg md:text-xl max-w-2xl font-light border-l-4 border-secondary-container pl-5 sm:pl-6 mt-6 sm:mt-8 leading-relaxed">
        {d.subtitle}
      </p>
    </div>
  );
}
