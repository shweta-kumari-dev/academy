// src/components/LibrarySection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// LIBRARY SECTION — Two-column layout: image left (with hover tilt effect),
//   content right (badge, title, description, checklist, CTA button).
//   Mobile: single column, image on top.
// Usage: <LibrarySection />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { library as d } from "./data";

export default function LibrarySection() {
  return (
    <div className="container mx-auto px-6 sm:px-8 md:px-24 py-16 sm:py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">

        {/* ── Left: Image with tilt hover ── */}
        <div className="md:col-span-7 relative group">
          {/* Tilt bg accent */}
          <div className="absolute -inset-3 sm:-inset-4 bg-primary-container/10 rounded-xl -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
          <img
            src={d.img}
            alt={d.imageAlt}
            className="rounded-xl shadow-2xl relative z-10 w-full aspect-[4/3] object-cover"
          />
        </div>

        {/* ── Right: Content ── */}
        <div className="md:col-span-5 space-y-5 sm:space-y-6">
          {/* Badge */}
          <div className="inline-block px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-md font-label font-bold text-xs tracking-widest uppercase">
            {d.badge}
          </div>

          <h2 className="text-3xl sm:text-4xl font-headline font-extrabold text-primary">
            {d.title}
          </h2>

          <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed">
            {d.description}
          </p>

          {/* Feature checklist */}
          <ul className="space-y-3">
            {d.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-on-surface-variant">
                <span
                  className="material-symbols-outlined text-secondary shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

            <button className="bg-primary text-white px-7 py-3 rounded-lg font-headline font-bold hover:bg-primary-container transition-colors active:scale-95">
          <Link to={"/gallery"}>
              Explore Library
          </Link>
            </button>
        </div>

      </div>
    </div>
  );
}
