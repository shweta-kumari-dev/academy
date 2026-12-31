// src/components/GalleryFeature.jsx
// ─────────────────────────────────────────────────────────────────────────────
// GALLERY FEATURE — Asymmetric editorial two-column section.
//   Left: image with decorative offset square behind it + soft glow blob.
//   Right: badge, headline, description, arrow CTA link.
//   Mobile: stacks vertically (image on top, text below).
// Usage: <GalleryFeature />
// ─────────────────────────────────────────────────────────────────────────────

import { galleryFeature as d } from "./data";

export default function GalleryFeature() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-32">
      <div className="flex flex-col md:flex-row gap-10 sm:gap-16 items-center">

        {/* ── Left: Image ── */}
        <div className="w-full md:w-1/2">
          <div className="relative">
            {/* Glow blob */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

            {/* Photo */}
            <img
              src={d.img}
              alt={d.imageAlt}
              className="rounded-2xl shadow-2xl relative z-10 w-full h-[280px] sm:h-[400px] object-cover"
            />

            {/* Decorative offset square behind image */}
            <div className="absolute -bottom-6 sm:-bottom-8 -right-6 sm:-right-8 w-48 sm:w-64 h-48 sm:h-64 bg-surface-container-high rounded-2xl -z-10" />
          </div>
        </div>

        {/* ── Right: Text ── */}
        <div className="w-full md:w-1/2 space-y-5 sm:space-y-6 mt-8 md:mt-0">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">
            {d.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary leading-tight font-headline">
            {d.title}
          </h2>
          <p className="text-on-surface-variant leading-relaxed text-base sm:text-lg">
            {d.description}
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-secondary font-bold hover:gap-4 transition-all duration-200 group"
          >
            {d.cta}
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200">
              arrow_forward
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
