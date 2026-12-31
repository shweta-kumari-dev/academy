// src/components/AboutHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ABOUT HERO — Two-column layout:
//   Left: badge pill, large headline (split color), description, two CTA buttons.
//   Right: image with subtle rotate-to-flat hover animation + soft glow blob.
//   Mobile: single column (text top, image bottom).
// Usage: <AboutHero />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { aboutHero as d } from "./data";

export default function AboutHero() {
  return (
    <section className="relative px-6 sm:px-8 py-16 sm:py-24 md:py-20 max-w-7xl mx-auto overflow-hidden">
      <div className="grid md:grid-cols-2 gap-10 sm:gap-12 items-center">

        {/* ── Left: Text ── */}
        <div className="z-10">
          {/* Badge */}
          <span className="inline-block px-4 py-1.5 mb-5 sm:mb-6 text-xs font-bold tracking-widest uppercase bg-primary-fixed text-on-primary-fixed-variant rounded-full font-label">
            {d.badge}
          </span>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-primary font-headline leading-[1.1] mb-6 sm:mb-8 tracking-tight">
            {d.title}{" "}
            <span className="text-secondary">{d.highlight}</span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-on-surface-variant leading-relaxed mb-8 sm:mb-10 max-w-xl">
            {d.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a href="VEC_Prospectus_Redesigned.html" target="_blank" download>
              <button className="bg-primary text-on-primary px-7 sm:px-8 py-3 sm:py-4 rounded-xl font-bold shadow-lg shadow-primary/10 hover:opacity-95 transition-all active:scale-95">
                {d.cta1}
              </button>
            </a>
            <Link to={"/gallery"}>
              <button className="bg-secondary-container text-on-secondary-container px-7 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:opacity-95 transition-all active:scale-95">
                {d.cta2}
              </button>
            </Link>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="relative flex justify-center items-center mt-8 md:mt-0">
          {/* Soft glow blob */}
          <div className="absolute -z-10 w-56 sm:w-72 h-56 sm:h-72 bg-secondary-container/30 rounded-full blur-3xl" />

          <img
            src={d.img}
            alt={d.imageAlt}
            className="rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md transform rotate-2 hover:rotate-0 transition-transform duration-500"
          />
        </div>

      </div>
    </section>
  );
}

