// src/components/VisionMission.jsx
// ─────────────────────────────────────────────────────────────────────────────
// VISION & MISSION — Asymmetric two-card grid:
//   Card 1 (Vision): white, normal position
//   Card 2 (Mission): dark bg-primary, shifted down 12 units on desktop
//   Mobile: stacks vertically, no offset shift.
// Usage: <VisionMission />
// ─────────────────────────────────────────────────────────────────────────────

import { visionMission } from "./data";

export default function VisionMission() {
  return (
    <section className="px-6 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-start">
        {visionMission.map((card) => {
          const isDark = card.theme === "dark";
          return (
            <div
              key={card.id}
              className={`p-8 sm:p-12 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-500 ${
                isDark
                  ? "bg-primary md:translate-y-12 shadow-xl"
                  : "bg-surface-container-lowest border border-outline-variant/20"
              }`}
            >
              {/* Icon bubble */}
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-7 sm:mb-8 ${
                  isDark ? "bg-white/10" : "bg-primary-fixed"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-3xl ${
                    isDark ? "text-white" : "text-primary"
                  }`}
                >
                  {card.icon}
                </span>
              </div>

              <h3
                className={`text-2xl font-bold font-headline mb-4 ${
                  isDark ? "text-white" : "text-primary"
                }`}
              >
                {card.title}
              </h3>

              <p
                className={`leading-relaxed text-base ${
                  isDark ? "text-primary-fixed" : "text-on-surface-variant"
                }`}
              >
                {card.body}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
