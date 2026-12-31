// src/components/HostelSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// HOSTEL SECTION — Light bg-surface-container-low band.
//   Two columns: text left (badge, title, desc, amenity mini-cards),
//   image right with a floating info badge (desktop only).
//   Mobile: image first (order-1), text second (order-2).
// Usage: <HostelSection />
// ─────────────────────────────────────────────────────────────────────────────

import { hostel as d } from "./data";

export default function HostelSection() {
  return (
    <div className="bg-surface-container-low py-16 sm:py-24">
      <div className="container mx-auto px-6 sm:px-8 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">

          {/* ── Left: Content (order-2 on mobile so image shows first) ── */}
          <div className="md:col-span-5 order-2 md:order-1 space-y-5 sm:space-y-6">
            <div className="inline-block px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-md font-label font-bold text-xs tracking-widest uppercase">
              {d.badge}
            </div>

            <h2 className="text-3xl sm:text-4xl font-headline font-extrabold text-primary">
              {d.title}
            </h2>

            <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed">
              {d.description}
            </p>

            {/* Amenity mini-cards */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {d.amenities.map((a) => (
                <div key={a.title} className="p-4 bg-surface-container-lowest rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-primary mb-2 block">{a.icon}</span>
                  <h4 className="font-bold text-primary text-sm leading-tight">{a.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Image with floating badge ── */}
          <div className="md:col-span-7 order-1 md:order-2">
            <div className="relative">
              <img
                src={d.img}
                alt={d.imageAlt}
                className="rounded-xl shadow-xl w-full aspect-video object-cover"
              />

              {/* Floating badge — desktop only */}
              <div className="absolute -bottom-5 -left-5 bg-white p-4 sm:p-6 rounded-xl shadow-lg hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-secondary-container">
                      {d.floatingBadge.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">{d.floatingBadge.title}</p>
                    <p className="text-xs text-on-surface-variant">{d.floatingBadge.sub}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
