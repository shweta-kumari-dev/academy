// src/components/EnrollmentSidebar.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ENROLLMENT SIDEBAR — Two stacked cards shown beside the form (desktop 5/12).
//   Card 1: Academy image + "Why choose us" feature list
//   Card 2: Dark primary-container "Next Steps" info card with glow blob
//   Mobile: stacks below the form naturally.
// Usage: <EnrollmentSidebar />
// ─────────────────────────────────────────────────────────────────────────────

import { whyChoose, nextSteps } from "./data";

export default function EnrollmentSidebar() {
  return (
    <div className="space-y-6 sm:space-y-10">

      {/* ── Card 1: Why choose us ── */}
      <div className="bg-surface-container rounded-xl overflow-hidden shadow-sm">
        <img
          src={whyChoose.img}
          alt={whyChoose.imageAlt}
          className="w-full h-48 sm:h-64 object-cover"
        />
        <div className="p-6 sm:p-8">
          <h3 className="font-headline text-xl sm:text-2xl font-bold text-primary mb-4">
            {whyChoose.title}
          </h3>
          <ul className="space-y-4">
            {whyChoose.points.map((p) => (
              <li key={p.icon} className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-secondary shrink-0 mt-0.5"
                  style={p.filled ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {p.icon}
                </span>
                <span className="text-on-surface-variant font-medium text-sm sm:text-base leading-snug">
                  {p.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Card 2: Next Steps (dark) ── */}
      <div className="p-6 sm:p-8 bg-primary-container text-on-primary-container rounded-xl relative overflow-hidden">
        {/* Decorative glow blob */}
        <div className="absolute top-0 right-0 w-28 h-28 sm:w-32 sm:h-32 bg-secondary opacity-10 rounded-full -mr-14 sm:-mr-16 -mt-14 sm:-mt-16 pointer-events-none" />

        <h4 className="font-headline font-bold text-base sm:text-lg mb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-base">{nextSteps.icon}</span>
          {nextSteps.title}
        </h4>
        <p className="text-sm leading-relaxed opacity-80">{nextSteps.body}</p>
      </div>

    </div>
  );
}
