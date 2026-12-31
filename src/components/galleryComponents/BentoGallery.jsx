// src/components/BentoGallery.jsx
// ─────────────────────────────────────────────────────────────────────────────
// BENTO GALLERY — Responsive bento grid with:
//   • Category filtering (driven by active prop)
//   • Hover: scale image + show gradient overlay with title/badge
//   • Click: full-screen lightbox with prev/next navigation
//   • Mobile: single-column stacked cards with fixed 220px height
//   • Desktop: 4-column bento with colSpan/rowSpan per item
//
// Props:
//   activeCategory {string} — current filter from CategoryFilter
//
// Usage: <BentoGallery activeCategory={cat} />
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useCallback } from "react";
import { bentoItems } from "./data";

// ── Lightbox ──────────────────────────────────────────────────────────────────
function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const item = items[index];

  // Close on Escape, navigate with arrow keys
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Inner — stop propagation so clicking image doesn't close */}
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <img
          src={item.img}
          alt={item.title}
          className="w-full max-h-[80vh] object-contain rounded-xl"
        />

        {/* Caption */}
        <div className="mt-4 text-center">
          {item.badge && (
            <span className="text-secondary-fixed text-xs font-bold uppercase tracking-widest mr-2">
              {item.badge} ·{" "}
            </span>
          )}
          <span className="text-white font-headline font-bold text-lg">{item.title}</span>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-secondary-fixed transition-colors"
          aria-label="Close"
        >
          <span className="material-symbols-outlined text-4xl">close</span>
        </button>

        {/* Prev */}
        <button
          onClick={onPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white hover:text-secondary-fixed transition-colors hidden sm:block"
          aria-label="Previous"
        >
          <span className="material-symbols-outlined text-4xl">chevron_left</span>
        </button>

        {/* Next */}
        <button
          onClick={onNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white hover:text-secondary-fixed transition-colors hidden sm:block"
          aria-label="Next"
        >
          <span className="material-symbols-outlined text-4xl">chevron_right</span>
        </button>

        {/* Mobile prev/next */}
        <div className="flex justify-between mt-4 sm:hidden">
          <button onClick={onPrev} className="text-white p-2">
            <span className="material-symbols-outlined text-3xl">chevron_left</span>
          </button>
          <button onClick={onNext} className="text-white p-2">
            <span className="material-symbols-outlined text-3xl">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Single bento card ─────────────────────────────────────────────────────────
function BentoCard({ item, onClick }) {
  return (
    <div
      className={`
        group relative overflow-hidden rounded-xl bg-surface-container-high cursor-pointer
        ${item.colSpan} ${item.rowSpan}
        /* Mobile: fixed height; desktop: height controlled by row-span */
        h-[220px] md:h-auto
      `}
      onClick={onClick}
    >
      {/* Image */}
      <img
        src={item.img}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />

      {/* Hover gradient overlay */}
      <div
        className={`
          absolute inset-0 bg-gradient-to-t ${item.overlayColor} via-transparent to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity duration-300
          flex flex-col justify-end p-4 sm:p-6
        `}
      >
        {item.badge && (
          <span className="text-secondary-fixed text-xs font-bold uppercase tracking-widest mb-1">
            {item.badge}
          </span>
        )}
        <h3 className="text-white font-headline font-bold text-base sm:text-lg leading-tight">
          {item.title}
        </h3>
        {/* Expand icon hint */}
        <span className="material-symbols-outlined text-white/70 text-sm mt-1">open_in_full</span>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function BentoGallery({ activeCategory }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filter items for current category
  const filtered =
    activeCategory === "All Access"
      ? bentoItems
      : bentoItems.filter((i) => i.category === activeCategory);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevItem = useCallback(
    () => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length),
    [filtered.length]
  );
  const nextItem = useCallback(
    () => setLightboxIndex((i) => (i + 1) % filtered.length),
    [filtered.length]
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8">
      {filtered.length === 0 ? (
        <div className="text-center py-24 text-on-surface-variant">
          <span className="material-symbols-outlined text-5xl mb-4 block">photo_library</span>
          <p className="font-headline font-bold text-lg text-primary">No photos in this category yet.</p>
        </div>
      ) : (
        /* 
          Mobile: single column stack (grid-cols-1)
          Desktop: 4-col bento with auto-rows of 200px so row-span values work
        */
        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[200px] gap-4 sm:gap-6">
          {filtered.map((item, idx) => (
            <BentoCard
              key={item.id}
              item={item}
              onClick={() => openLightbox(idx)}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevItem}
          onNext={nextItem}
        />
      )}
    </section>
  );
}
