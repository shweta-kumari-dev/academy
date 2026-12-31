// src/components/CampusTourSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CAMPUS TOUR — Two-column editorial section.
//   Left (5 cols): badge, headline, description, avatar stack + visitor count.
//   Right (7 cols): video thumbnail with play button, live badge, duration.
//   Mobile: stacks vertically (text → video).
// Usage: <CampusTourSection />
// ─────────────────────────────────────────────────────────────────────────────

import { campusTour as d } from "./data";

const AVATAR_COLORS = ["bg-blue-100", "bg-teal-100", "bg-amber-100"];

export default function CampusTourSection() {
  return (
    <div className="container mx-auto px-6 sm:px-8 md:px-24 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">

        {/* ── Left: Text (5/12 cols) ── */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="inline-block px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-md font-label font-bold text-xs tracking-widest uppercase">
            {d.badge}
          </div>

          <h2 className="text-3xl sm:text-4xl font-headline font-extrabold text-primary leading-tight">
            {d.title}
          </h2>

          <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed">
            {d.description}
          </p>

          {/* Avatar stack */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {d.avatars.map((initials, i) => (
                <div
                  key={initials}
                  className={`w-10 h-10 rounded-full border-2 border-white ${AVATAR_COLORS[i]} flex items-center justify-center text-[10px] font-bold text-slate-700`}
                >
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-on-surface-variant font-medium">{d.visitors}</span>
          </div>
        </div>

        {/* ── Right: Video thumbnail (7/12 cols) ── */}
        <div className="lg:col-span-7">
          <div className="relative group cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl aspect-video bg-slate-200">
            {/* Thumbnail image */}
            <img
              src={d.img}
              alt={d.imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-300" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span
                  className="material-symbols-outlined text-primary text-3xl sm:text-4xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 sm:px-4 py-2 rounded-full border border-white/20">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">{d.videoLabel}</span>
              </div>
              <span className="text-sm font-medium bg-black/30 px-2 py-1 rounded-md">
                {d.videoDuration}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

