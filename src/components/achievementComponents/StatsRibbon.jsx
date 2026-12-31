// src/components/StatsRibbon.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STATS RIBBON — Compact 3-stat strip between hero and main content.
//   Center stat has vertical border dividers on desktop.
// Usage: <StatsRibbon />
// ─────────────────────────────────────────────────────────────────────────────

import { achievementStats } from "./data";

export default function StatsRibbon() {
  return (
    <section className="bg-surface-container-low py-12 border-y border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {achievementStats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center ${
                i === 1 ? "md:border-x border-outline-variant/30" : ""
              }`}
            >
              <span className={`text-4xl font-headline font-black mb-2 ${stat.color}`}>
                {stat.value}
              </span>
              <span className="text-sm font-label uppercase tracking-widest text-outline">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
