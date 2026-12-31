// src/GalleryPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// GALLERY PAGE — Composes all gallery sections in order.
//   Manages the active category filter state here and passes it down.
//
//  Section map:
//    1. GalleryHero      — centered text hero
//    2. CategoryFilter   — horizontally scrollable pill tabs
//    3. BentoGallery     — bento grid + lightbox (filtered by category)
//    4. GalleryStats     — dark 4-stat strip
//    5. GalleryFeature   — asymmetric editorial feature block
//
//  Navbar & Footer excluded — plug in your own.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import BentoGallery from "../components/galleryComponents/BentoGallery";
import CategoryFilter from "../components/galleryComponents/CategoryFilter";
import GalleryFeature from "../components/galleryComponents/GalleryFeature";
import GalleryHero from "../components/galleryComponents/GalleryHero";
import GalleryStats from "../components/galleryComponents/GalleryStats";


export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Access");

  return (
    <div className="bg-background text-on-background min-h-screen">
      <main className="pt-6 pb-20">
        <GalleryHero />
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        <BentoGallery activeCategory={activeCategory} />
        <GalleryStats />
        <GalleryFeature />
      </main>
    </div>
  );
}
