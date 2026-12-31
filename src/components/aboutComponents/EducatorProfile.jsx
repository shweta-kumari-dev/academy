// src/components/EducatorProfile.jsx
// ─────────────────────────────────────────────────────────────────────────────
// EDUCATOR PROFILE — Tinted bg-surface-container-low band.
//   Left (5 cols): portrait with grayscale→color hover, floating "years" badge.
//   Right (7 cols): name, role, italic quote, two stat counters.
//   Mobile: single column (portrait top, text bottom).
// Usage: <EducatorProfile />
// ─────────────────────────────────────────────────────────────────────────────

import { educator as d } from "./data";

export default function EducatorProfile() {
  return (
    <section className="bg-surface-container-low px-6 sm:px-8 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10 sm:gap-16 items-center">

        {/* ── Left: Portrait (5/12 cols) ── */}
        <div className="md:col-span-5 relative">
          {/* Portrait with grayscale hover */}
          <div className="aspect-[4/5] bg-surface-container-highest rounded-2xl overflow-hidden shadow-xl">
            <img
              src={d.img}
              alt={d.imageAlt}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Floating experience badge */}
          <div className="absolute -bottom-5 sm:-bottom-6 -right-4 sm:-right-6 bg-primary text-on-primary p-6 sm:p-8 rounded-2xl shadow-2xl">
            <div className="text-3xl sm:text-4xl font-extrabold font-headline">{d.experience}</div>
            <div className="text-xs font-label uppercase tracking-widest opacity-80 mt-1">
              {d.experienceLabel}
            </div>
          </div>
        </div>

        {/* ── Right: Text (7/12 cols) ── */}
        <div className="md:col-span-7 mt-8 md:mt-0">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-headline mb-3 sm:mb-4">
            {d.name}
          </h2>
          <h3 className="text-lg sm:text-xl text-secondary font-semibold mb-6 sm:mb-8">
            {d.role}
          </h3>

          {/* Quote */}
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-8 sm:mb-10 italic">
            "{d.quote}"
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8">
            {d.stats.map((s) => (
              <div key={s.label} className="border-l-4 border-secondary pl-5 sm:pl-6 py-2">
                <div className="text-2xl sm:text-3xl font-bold text-primary font-headline">
                  {s.value}
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant font-label uppercase tracking-wide mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
