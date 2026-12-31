// src/components/CTABanner.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CTA BANNER — Dark bg-primary-container full-width strip.
//   Left: bold headline + subtitle.
//   Right: two CTA buttons (stacked on mobile, row on sm+).
//   Decorative glow blobs in corners.
// Usage: <CTABanner />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { ctaBanner as d } from "./data";

export default function CTABanner() {
  return (
    <section className="bg-primary-container text-on-primary py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-12 relative z-10">

        {/* Left: Text */}
        <div className="max-w-2xl text-center md:text-left">
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            {d.title}
          </h2>
          <p className="text-on-primary-container text-base sm:text-lg leading-relaxed opacity-90">
            {d.subtitle}
          </p>
        </div>

        {/* Right: Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <Link to={"/enrol"}>
            <button className="bg-secondary text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded font-label font-bold hover:opacity-90 transition-all text-center active:scale-95 text-sm sm:text-base">
              {d.cta1}
            </button>
          </Link>
          <a href="VEC_Prospectus_Redesigned.html" target="_blank" download>
            <button className="bg-white/10 backdrop-blur-md text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded font-label font-bold border border-white/20 hover:bg-white/20 transition-all text-center active:scale-95 text-sm sm:text-base">
              {d.cta2}
            </button>
          </a>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute -bottom-24 -right-24 w-64 sm:w-96 h-64 sm:h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-48 sm:w-64 h-48 sm:h-64 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}

