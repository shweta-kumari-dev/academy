// src/components/GalleryStats.jsx
// ─────────────────────────────────────────────────────────────────────────────
// GALLERY STATS — Dark bg-primary counter strip.
//   4 stats in a responsive grid: 2-col on mobile, 4-col on desktop.
// Usage: <GalleryStats />
// ─────────────────────────────────────────────────────────────────────────────

import { galleryStats } from "./data";

export default function GalleryStats() {
  return (
    <section className="mt-20 sm:mt-32 bg-primary py-16 sm:py-24 text-on-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 text-center">
        {galleryStats.map((s) => (
          <div key={s.label}>
            <div className="text-4xl sm:text-5xl font-extrabold mb-2 font-headline">
              {s.value}
            </div>
            <div className="text-secondary-fixed-dim text-xs font-bold uppercase tracking-widest">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
