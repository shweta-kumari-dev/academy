// src/components/DCASection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// DCA SECTION — Dark full-bleed card with abstract skew decoration.
//   Two-column: text + stats left, rotated image right (desktop).
// Usage: <DCASection />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { dcaCourse as d } from "./data";

export default function DCASection() {
  return (
    <section className="px-4 sm:px-6 md:px-24">
      <div className="bg-primary text-white rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-20 overflow-hidden relative">

        {/* Abstract skew decoration */}
        <div
          className="absolute top-0 right-0 w-1/3 h-full bg-secondary opacity-10 pointer-events-none"
          style={{ transform: "skewX(-20deg)" }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Left: Content ── */}
          <div>
            <span className="text-secondary-fixed text-xs font-bold tracking-widest uppercase mb-4 block">
              {d.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-headline mb-6 sm:mb-8">
              {d.title}
            </h2>
            <p className="text-primary-fixed-dim text-base sm:text-lg mb-8 sm:mb-10 leading-relaxed">
              {d.description}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 sm:gap-8 mb-8 sm:mb-12">
              {d.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-secondary-container text-xl sm:text-2xl font-bold">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm opacity-80 uppercase tracking-tighter">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Modules grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
              {d.modules.map((m) => (
                <div key={m.text} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-container text-[20px]">
                    {m.icon}
                  </span>
                  <span className="text-sm sm:text-base">{m.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Button — full-width on mobile, auto on larger screens */}
            <Link to="/enrol" className="block sm:inline-block w-full sm:w-auto">
              <button className="
                w-full sm:w-auto
                bg-secondary text-white
                px-8 py-4
                rounded-xl
                font-bold text-base sm:text-lg
                hover:bg-secondary-fixed hover:text-on-secondary-fixed
                transition-all active:scale-95
                min-h-[52px]
                touch-manipulation
              ">
                Start Your Journey
              </button>
            </Link>
          </div>

          {/* ── Right: Image ── */}
          <div className="hidden lg:block">
            <img
              src={d.image}
              alt={d.imageAlt}
              className="rounded-3xl shadow-2xl w-full"
              style={{ transform: "rotate(3deg)" }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}