// src/components/FacilitiesCTA.jsx
// ─────────────────────────────────────────────────────────────────────────────
// FACILITIES CTA — Dark bg-primary full-width enrollment strip.
//   Centered headline, subtitle, two buttons (stacked on mobile, row on sm+).
// Usage: <FacilitiesCTA />
// ─────────────────────────────────────────────────────────────────────────────

import { facilitiesCTA as d } from "./data";

export default function FacilitiesCTA() {
  return (
    <section className="py-16 sm:py-24 bg-primary text-white text-center">
      <div className="container mx-auto px-6 sm:px-8 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-headline font-extrabold mb-5 sm:mb-6">
          {d.title}
        </h2>
        <p className="text-base sm:text-xl text-blue-100/70 mb-8 sm:mb-10 max-w-xl mx-auto">
          {d.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* <button className="bg-secondary-fixed text-on-secondary-fixed px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-headline font-bold text-base sm:text-lg hover:bg-secondary-fixed-dim transition-all active:scale-95">
            {d.cta1}
          </button> */}
          <a href="VEC_Prospectus_Redesigned.html" target="_blank" download>
            <button className="border border-white/30 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-headline font-bold text-base sm:text-lg hover:bg-white/10 transition-all active:scale-95">
              {d.cta2}
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
