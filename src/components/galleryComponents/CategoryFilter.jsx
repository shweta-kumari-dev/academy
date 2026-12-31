// src/components/CategoryFilter.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY FILTER — Horizontally scrollable pill filter bar.
//   Active pill: bg-primary. Inactive: bg-surface-container-low.
//   On mobile: scrolls horizontally with no visible scrollbar.
//
// Props:
//   active    {string}    — currently selected category label
//   onChange  {function}  — called with the new category label
//
// Usage:
//   const [cat, setCat] = useState("All Access");
//   <CategoryFilter active={cat} onChange={setCat} />
// ─────────────────────────────────────────────────────────────────────────────

import { galleryCategories } from "./data";

export default function CategoryFilter({ active, onChange }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 sm:mb-12">
      {/* Scrollable pill row */}
      <div className="flex items-center gap-3 py-4 border-b border-outline-variant/20 overflow-x-auto pb-4 scrollbar-hide">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all shrink-0 ${
              active === cat
                ? "bg-primary text-on-primary shadow-md"
                : "bg-surface-container-low hover:bg-surface-container-high text-on-surface"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}
