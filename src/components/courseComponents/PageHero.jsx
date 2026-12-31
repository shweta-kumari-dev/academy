// src/components/PageHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// PAGE HERO — Full-width gradient header for the Courses page.
// Props: badge, title, subtitle  (or uses defaults from data.js)
// Usage: <PageHero />
// ─────────────────────────────────────────────────────────────────────────────

import { pageHero } from "./data";

export default function PageHero({ badge, title, subtitle } = {}) {
  const d = { badge, title, subtitle };
  const content = {
    badge:    d.badge    ?? pageHero.badge,
    title:    d.title    ?? pageHero.title,
    subtitle: d.subtitle ?? pageHero.subtitle,
  };

  return (
    <header className="pt-32 pb-20 bg-gradient-to-br from-primary to-primary-container text-white overflow-hidden relative">
      <div className="px-6 md:px-24 relative z-10">
        {/* Badge */}
        <span className="uppercase tracking-[0.2em] text-on-primary-container font-medium mb-4 block text-sm">
          {content.badge}
        </span>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold font-headline leading-[1.1] mb-6 max-w-4xl">
          {content.title}
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-primary-fixed-dim max-w-2xl font-light leading-relaxed">
          {content.subtitle}
        </p>
      </div>

      {/* Decorative glow blob */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary opacity-20 rounded-full blur-3xl pointer-events-none" />
    </header>
  );
}
