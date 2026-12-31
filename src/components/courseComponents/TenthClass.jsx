// src/components/TenthClass.jsx
// ─────────────────────────────────────────────────────────────────────────────
// 10TH CLASS EXCELLENCE — Board prep section.
//   Two-column layout: image left (with decorative border), content right.
//   Background: surface-container-low for visual rhythm break.
// Usage: <TenthClass />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { tenthClass as d } from "./data";

export default function TenthClass() {
  return (
    <section className="bg-surface-container-low py-24 px-6 md:px-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── Left: Image with decorative border ── */}
        <div className="relative">
          {/* Decorative offset border */}
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary rounded-2xl z-0" />
          <img
            src={d.image}
            alt={d.imageAlt}
            className="rounded-2xl shadow-xl relative z-10 object-cover w-full h-[400px]"
          />
        </div>

        {/* ── Right: Content ── */}
        <div>
          <span className="uppercase tracking-[0.2em] text-secondary font-bold mb-4 block text-sm">
            {d.badge}
          </span>
          <h2 className="text-4xl font-bold font-headline text-primary mb-6">{d.title}</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8">{d.description}</p>

          {/* Highlights */}
          <div className="space-y-6 mb-10">
            {d.highlights.map((h) => (
              <div key={h.title} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">{h.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary">{h.title}</h4>
                  <p className="text-sm text-on-surface-variant">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>

<Link to={"/enrol"}>
          <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
            Enroll for 10th Board
          </button>
          </Link>
        </div>

      </div>
    </section>
  );
}
