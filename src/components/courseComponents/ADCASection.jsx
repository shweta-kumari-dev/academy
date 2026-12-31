// src/components/ADCASection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ADCA SECTION — Advanced diploma course. 5-column asymmetric layout:
//   2 cols image | 3 cols content with 2×2 module grid + schedule banner.
// Usage: <ADCASection />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { adcaCourse as d } from "./data";

export default function ADCASection() {
  return (
    <section className="px-4 sm:px-6 md:px-24 py-12 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-16">

        {/* ── Left: Image (2/5 width) ── */}
        <div className="lg:col-span-2 max-h-72 sm:max-h-96 lg:max-h-none">
          <img
            src={d.image}
            alt={d.imageAlt}
            className="rounded-2xl shadow-xl h-full w-full object-cover"
          />
        </div>

        {/* ── Right: Content (3/5 width) ── */}
        <div className="lg:col-span-3 space-y-8 sm:space-y-10">

          {/* Header */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-headline text-primary mb-4 sm:mb-6">
              {d.title}
            </h2>
            <p className="text-on-surface-variant text-base sm:text-xl leading-relaxed">
              {d.description}
            </p>
          </div>

          {/* 2×2 module grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {d.modules.map((m) => (
              <div key={m.title} className="space-y-2 sm:space-y-4">
                <h4 className="text-base sm:text-lg font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] sm:text-[24px]">{m.icon}</span>
                  {m.title}
                </h4>
                <p className="text-on-surface-variant text-sm sm:text-base">{m.desc}</p>
              </div>
            ))}
          </div>

          {/* Schedule + CTA banner */}
          <div className="bg-surface-container p-6 sm:p-8 rounded-2xl">

  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

    {/* Schedule */}
    <div className="flex flex-col">
      <span className="text-on-surface-variant font-medium text-sm sm:text-base">
        Batch Schedule:
      </span>
      <span className="text-primary font-bold text-base sm:text-lg">
        {d.schedule}
      </span>
    </div>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">

      <Link to="/enrol" className="w-full sm:w-auto">
        <button className="
          w-full sm:w-auto
          bg-primary text-white
          px-8 py-4
          rounded-lg font-bold text-base
          hover:bg-primary-container transition-colors active:scale-95
          min-h-[52px]
        ">
          Enroll Today
        </button>
      </Link>

      <a
        href="VEC_Prospectus_Redesigned.html"
        target="_blank"
        download
        className="w-full sm:w-auto"
      >
        <button className="
          w-full sm:w-auto
          bg-surface-container-highest text-primary
          px-8 py-4
          rounded-lg font-bold text-base
          hover:bg-outline-variant transition-colors active:scale-95
          min-h-[52px]
        ">
          Syllabus
        </button>
      </a>

    </div>

  </div>
</div>
        </div>
      </div>
    </section>
  );
}