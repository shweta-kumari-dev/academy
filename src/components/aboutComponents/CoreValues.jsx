// src/components/CoreValues.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CORE VALUES — Tinted bg-surface-container-low band.
//   Centered header, then 3-column (1-col mobile) icon + title + description.
//   Each pillar: circular icon bubble, bold headline, short body text.
// Usage: <CoreValues />
// ─────────────────────────────────────────────────────────────────────────────

import { coreValues } from "./data";

export default function CoreValues() {
  return (
    <section className="bg-surface-container-low px-6 sm:px-8 py-16 sm:py-24 mt-8 sm:mt-12 md:mt-24">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-headline mb-4">
            The Pillars of Mastery
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Our foundation is built on three unwavering commitments to our students and their journey.
          </p>
        </div>

        {/* 3-col card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {coreValues.map((v) => (
            <div
              key={v.title}
              className="text-center p-7 sm:p-8 bg-surface-container-lowest rounded-2xl hover:shadow-md transition-shadow duration-300"
            >
              {/* Icon bubble */}
              <div className="mb-5 sm:mb-6 inline-flex p-4 sm:p-5 rounded-full bg-surface-container shadow-inner">
                <span className="material-symbols-outlined text-secondary text-3xl sm:text-4xl">
                  {v.icon}
                </span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-primary font-headline mb-3 sm:mb-4">
                {v.title}
              </h4>

              <p className="text-sm text-on-surface-variant leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
