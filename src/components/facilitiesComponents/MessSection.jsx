// src/components/MessSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// MESS & DINING SECTION — 3-column grid:
//   Col 1: dark tertiary-container info card with icon, title, desc, serving count
//   Col 2: dining hall photo
//   Col 3: menu highlights card with stats + quote
//   Mobile: stacks to single column.
// Usage: <MessSection />
// ─────────────────────────────────────────────────────────────────────────────

import { mess as d } from "./data";

export default function MessSection() {
  return (
    <div className="container mx-auto px-6 sm:px-8 md:px-24 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

        {/* ── Col 1: Info card (dark) ── */}
        <div className="bg-tertiary-container text-white p-8 sm:p-10 rounded-3xl flex flex-col justify-between">
          <div>
            <span className="material-symbols-outlined text-4xl mb-5 block">restaurant</span>
            <h2 className="text-2xl sm:text-3xl font-headline font-extrabold mb-4">{d.title}</h2>
            <p className="opacity-80 leading-relaxed text-sm sm:text-base">{d.description}</p>
          </div>

          {/* Serving count */}
          <div className="pt-8">
            <div className="flex -space-x-2 mb-2">
              {[200, 300, 400].map((shade) => (
                <div
                  key={shade}
                  className={`w-10 h-10 rounded-full border-2 border-tertiary-container bg-slate-${shade}`}
                />
              ))}
            </div>
            <p className="text-xs opacity-70">{d.serving}</p>
          </div>
        </div>

        {/* ── Cols 2 + 3: Photo + Menu highlights (span 2 cols, inner 2-col grid) ── */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {/* Dining photo */}
          <img
            src={d.img}
            alt={d.imageAlt}
            className="rounded-3xl w-full h-56 sm:h-full object-cover"
          />

          {/* Menu highlights card */}
          <div className="bg-surface-container-high p-6 sm:p-8 rounded-3xl space-y-5 sm:space-y-6">
            <h3 className="text-xl font-bold text-primary">Menu Highlights</h3>

            <div className="space-y-4">
              {d.menuHighlights.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-center border-b border-outline-variant pb-2"
                >
                  <span className="font-medium text-sm sm:text-base">{item.label}</span>
                  <span className="text-secondary font-bold">{item.value}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-on-surface-variant italic leading-relaxed">"{d.quote}"</p>
          </div>
        </div>

      </div>
    </div>
  );
}
