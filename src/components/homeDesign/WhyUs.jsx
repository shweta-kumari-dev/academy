// src/components/WhyUs.jsx
// ─────────────────────────────────────────────────────────────────────────────
// WHY US — 6-point value proposition grid.
//   Left column: section header + CTA
//   Right column: 2×3 responsive card grid
//   Each card: colored icon bg, bold label, short description
//
// Usage: <WhyUs />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { whyUsPoints } from "./data";

function WhyUsCard({ icon, label, desc, bg, filled }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
      {/* Icon bubble */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: bg }}
      >
        <span
          className="material-symbols-outlined text-primary text-xl"
          style={filled ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          {icon}
        </span>
      </div>
      <h4 className="font-headline font-bold text-primary text-base mb-2">{label}</h4>
      <p className="text-on-surface-variant text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="py-24 px-6 md:px-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">

        {/* ── Left: Header ── */}
        <div className="lg:col-span-1">
          <span className="uppercase tracking-[0.2em] text-secondary font-bold text-xs mb-4 block">
            Our Advantage
          </span>
          <h2 className="text-4xl font-extrabold font-headline text-primary leading-tight mb-6">
            Why Students Choose Us
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
            We've built an environment where every student is set up to succeed — academically and professionally.
          </p>
          <Link to={"courses"}>
            <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
              Explore All Courses
            </button>
          </Link>
        </div>

        {/* ── Right: 2-column card grid ── */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {whyUsPoints.map((point) => (
            <WhyUsCard key={point.label} {...point} />
          ))}
        </div>

      </div>
    </section>
  );
}
