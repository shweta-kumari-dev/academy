// src/components/GalleryHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// GALLERY HERO — Centered text header for the Gallery page.
//   Badge pill → large headline → subtitle paragraph.
//   Fully responsive: text scales from mobile to desktop.
// Usage: <GalleryHero />
// ─────────────────────────────────────────────────────────────────────────────

import { galleryHero } from "./data";

export default function GalleryHero() {
  const d = galleryHero;

  return (
    <header className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 text-center">
      {/* Badge */}
      <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase text-secondary bg-secondary-fixed rounded-full">
        {d.badge}
      </span>

      {/* Headline */}
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-primary mb-6 tracking-tight font-headline">
        {d.title}
      </h1>

      {/* Subtitle */}
      <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed font-body">
        {d.subtitle}
      </p>
    </header>
  );
}
