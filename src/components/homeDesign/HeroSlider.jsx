// src/components/HeroSlider.jsx
// ─────────────────────────────────────────────────────────────────────────────
// HERO SLIDER — Auto-playing 3-slide hero with:
//   • Left: badge, split headline (title + colored highlight), subtitle, CTA
//   • Right: full-bleed image with overlay gradient
//   • Bottom: dot navigation + prev/next arrows
//   • Auto-advances every 5s; pauses on hover
//
// Usage: <HeroSlider />
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { heroSlides, stats } from "./data";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const go = (idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 500);
  };

  const next = () => go((current + 1) % heroSlides.length);
  const prev = () => go((current - 1 + heroSlides.length) % heroSlides.length);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [current]);

  const slide = heroSlides[current];

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden bg-primary"
      onMouseEnter={() => clearInterval(timerRef.current)}
      onMouseLeave={startTimer}
    >
      {/* ── Background image (cross-fade) ── */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            style={{ opacity: i === current ? 0.25 : 0 }}
          />
        ))}
        {/* Left gradient mask so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center px-6 md:px-24 pt-28 pb-16">
        <div
          className="max-w-2xl transition-all duration-500"
          style={{ opacity: animating ? 0 : 1, transform: animating ? "translateY(16px)" : "translateY(0)" }}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/40 text-secondary-fixed px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-8">
            <span className="material-symbols-outlined text-sm">{slide.cta1Icon}</span>
            {slide.badge}
          </span>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold font-headline leading-[1.08] mb-6 text-white">
            {slide.title}{" "}
            <span className="text-secondary-fixed relative">
              {slide.highlight}
              {/* Underline accent */}
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-secondary rounded-full" />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-primary-fixed-dim text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            {slide.sub}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-secondary text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-secondary/90 transition-all shadow-xl shadow-secondary/25 active:scale-95 flex items-center gap-2">
              <span className="material-symbols-outlined text-base">{slide.cta1Icon}</span>
              {slide.cta1}
            </button>
            <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all active:scale-95">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* ── Stats strip ── */}
      <div className="relative z-10 border-t border-white/10 bg-primary/60 backdrop-blur-sm px-6 md:px-24 py-6">
        <div className="max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="text-secondary-fixed font-headline font-extrabold text-2xl">{s.value}</p>
              <p className="text-primary-fixed-dim text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Slide controls ── */}
      <div className="absolute bottom-24 right-6 md:right-24 z-20 flex items-center gap-4">
        {/* Prev */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
        >
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 h-2 bg-secondary"
                  : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Next slide"
          className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
        >
          <span className="material-symbols-outlined text-lg">chevron_right</span>
        </button>
      </div>
    </section>
  );
}
