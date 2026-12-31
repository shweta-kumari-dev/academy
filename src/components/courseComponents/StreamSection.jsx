// src/components/StreamSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STREAM SECTION — Reusable component used for Science, Commerce & Arts.
//   Renders: badge, title, description, 4-col subject cards, info banner.
//
// Props:
//   stream  {object}  — one entry from streams[] in data.js
//
// Usage:
//   import { streams } from "../data";
//   <StreamSection stream={streams[0]} />   ← Science
//   <StreamSection stream={streams[1]} />   ← Commerce
//   <StreamSection stream={streams[2]} />   ← Arts
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";

export default function StreamSection({ stream: s }) {
  return (
    <div className="mt-20 sm:mt-32 first:mt-0">
      {/* Section header */}
      <div className="text-center mb-10 sm:mb-16">
        <span className="uppercase tracking-[0.2em] text-secondary font-bold mb-4 block text-sm">
          {s.badge}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-headline text-primary mb-4 sm:mb-6">
          {s.title}
        </h2>
        <p className="text-on-surface-variant max-w-3xl mx-auto text-base sm:text-lg px-2">
          {s.description}
        </p>
      </div>

      {/* 4-column subject cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {s.subjects.map((sub) => (
          <div
            key={sub.name}
            className="bg-white p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <span className="material-symbols-outlined text-primary text-4xl mb-4 sm:mb-6 block">
              {sub.icon}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-primary mb-2 sm:mb-3">{sub.name}</h3>
            <p className="text-on-surface-variant text-sm mb-4">{sub.desc}</p>
            <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded">
              {sub.tag}
            </span>
          </div>
        ))}
      </div>

      {/* Info + CTA banner */}
      <div className="
  mt-8 sm:mt-12
  bg-primary p-6 sm:p-10
  rounded-3xl text-white
  flex flex-col lg:flex-row
  lg:items-center lg:justify-between
  gap-8
">

        {/* Info items */}
        <div className="space-y-3 sm:space-y-4">
          {s.info.map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary-container shrink-0">
                {item.icon}
              </span>
              <span className="font-bold text-sm sm:text-base">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Buttons — stacked full-width on mobile, row on lg+ */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:self-end">
          <Link to="/enrol" className="w-full sm:w-auto">
            <button className="
              w-full sm:w-auto
              bg-secondary text-white
              px-8 py-4
              rounded-xl font-bold text-base
              hover:bg-secondary-container hover:text-on-secondary-container
              transition-colors active:scale-95
              min-h-[52px] touch-manipulation
            ">
              {/* {s.cta1} */}
              Apply Now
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
              border border-white/30 text-white
              px-8 py-4
              rounded-xl font-bold text-base
              hover:bg-white/10 transition-colors active:scale-95
              min-h-[52px] touch-manipulation
            ">
              Course Details
            </button>
          </a>
        </div>

      </div>
    </div>
  );
}