// src/components/AchievementsHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ACHIEVEMENTS HERO — Full-width gradient banner with headline, subtitle,
//   two CTA buttons, and a decorative radial glow blob.
// Usage: <AchievementsHero />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { achievementsHero } from "./data";

export default function AchievementsHero() {
  const d = achievementsHero;

  return (
    <section
      className="relative min-h-[614px] flex items-center overflow-hidden py-24 px-8 md:px-24"
      style={{ background: "linear-gradient(135deg, #003466 0%, #1a4b84 100%)" }}
    >
      {/* Content */}
      <div className="max-w-4xl z-10 relative">
        {/* Badge */}
        <span className="inline-block py-1 px-4 bg-secondary-container text-on-secondary-container font-headline text-xs font-bold rounded-full mb-6 tracking-widest uppercase">
          {d.badge}
        </span>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-white leading-tight mb-8">
          {d.title}
          <br />
          <span className="text-secondary-fixed">{d.titleHighlight}</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-primary-fixed leading-relaxed max-w-2xl font-light">
          {d.subtitle}
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap gap-6">
          <button className="bg-secondary text-white px-8 py-4 rounded-md font-headline font-bold hover:-translate-y-0.5 transition-transform shadow-xl shadow-primary/20 active:scale-95">
            {d.cta1}
          </button>
          <Link to={"/enrol"}>
            <button className="border border-white/30 text-white px-8 py-4 rounded-md font-headline font-bold hover:bg-white/10 backdrop-blur-sm transition-all active:scale-95">
              {d.cta2}
            </button>
          </Link>
        </div>
      </div>

      {/* Decorative glow blob */}
      <div className="absolute right-[-10%] top-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}

