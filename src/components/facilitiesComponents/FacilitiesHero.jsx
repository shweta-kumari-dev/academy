// src/components/FacilitiesHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// FACILITIES HERO — Full-width bg-primary banner with overlay image,
//   left-gradient mask, badge, and split headline.
//   Responsive: headline scales from 3xl → 5xl → 7xl.
// Usage: <FacilitiesHero />
// ─────────────────────────────────────────────────────────────────────────────

import { facilitiesHero as d } from "./data";

export default function FacilitiesHero() {
  return (
    <header className="relative h-[320px] sm:h-[409px] min-h-[300px] flex items-center overflow-hidden bg-primary">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={d.img}
          alt="Academy Campus"
          className="w-full h-full object-cover opacity-30"
        />
        {/* Left gradient mask keeps text readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 sm:px-8 md:px-24 relative z-10">
        <p className="text-secondary-fixed font-label font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-xs sm:text-sm">
          {d.badge}
        </p>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-headline font-extrabold text-white max-w-3xl leading-tight">
          {d.title}{" "}
          <span className="text-secondary-container">{d.highlight}</span>.
        </h1>
      </div>
    </header>
  );
}
