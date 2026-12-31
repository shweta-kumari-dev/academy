// src/components/ContactHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CONTACT HERO — Large editorial headline with dot-grid background pattern.
//   Badge → oversized split headline (black + secondary) → left-bordered description.
//   Responsive: headline scales from 5xl → 8xl.
// Usage: <ContactHero />
// ─────────────────────────────────────────────────────────────────────────────

import { contactHero as d } from "./data";

export default function ContactHero() {
  return (
    <section className="relative bg-surface py-16 sm:py-24 md:py-32 overflow-hidden">
      {/* Dot-grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 pointer-events-none text-outline-variant"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <span className="text-secondary font-headline font-bold uppercase tracking-[0.2em] text-xs block mb-4">
            {d.badge}
          </span>

          {/* Headline */}
          <h1 className="text-primary font-headline text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight mb-6 sm:mb-8 leading-[0.9]">
            {d.title}
            <br />
            <span className="text-secondary">{d.highlight}</span>
          </h1>

          {/* Left-bordered description */}
          <div
            className="border-l-2 border-secondary/20"
            style={{ paddingLeft: "clamp(1rem, 5vw, 2.5rem)" }}
          >
            <p className="text-on-surface-variant text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
              {d.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
