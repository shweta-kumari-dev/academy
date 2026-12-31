// src/components/JuniorSchool.jsx
// ─────────────────────────────────────────────────────────────────────────────
// JUNIOR SCHOOL SECTION — Class 5–9 course block.
//   Two-column layout: text left, angled image right (desktop).
// Usage: <JuniorSchool />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { juniorSchool as d } from "./data";


export default function JuniorSchool() {
  return (
    <section className="px-6 md:px-24 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── Left: Content ── */}
        <div className="order-2 lg:order-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed mb-8">
            <span className="material-symbols-outlined text-sm">{d.badgeIcon}</span>
            <span className="text-xs font-bold tracking-wider uppercase">{d.badge}</span>
          </div>

          <h2 className="text-4xl font-bold font-headline text-primary mb-6">{d.title}</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8">{d.description}</p>

          {/* Subject mini cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {d.subjects.map((s) => (
              <div
                key={s.name}
                className="bg-surface-container-low p-6 rounded-xl border-l-4 border-secondary"
              >
                <span className="text-primary font-bold block mb-1">{s.name}</span>
                <span className="text-sm text-on-surface-variant">{s.sub}</span>
              </div>
            ))}
          </div>

          {/* Feature list */}
          <ul className="space-y-4 mb-10 text-on-surface">
            {d.features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            {/* <Link to={"/enrol"}>
              <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                Enroll Now
              </button>
            </Link> */}
            <a href="VEC_Prospectus_Redesigned.html" target="_blank" download>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary-fixed transition-colors">
                Download Brochure
              </button>
            </a>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="order-1 lg:order-2 relative">
          <img
            src={d.image}
            alt={d.imageAlt}
            className="rounded-2xl shadow-2xl relative z-10 w-full"
            style={{ clipPath: "polygon(0 0, 100% 5%, 100% 100%, 0 95%)" }}
          />
          {/* Soft glow accent */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-tertiary/10 rounded-full blur-2xl pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
