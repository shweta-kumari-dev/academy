// src/components/Testimonials.jsx
// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS — Student success stories section.
//   Left: large decorative quote, header text, CTA
//   Right: stacked testimonial cards (scrollable on mobile)
//   Each card: avatar photo, star rating, quote text, name + role
//
// Usage: <Testimonials />
// ─────────────────────────────────────────────────────────────────────────────

import { testimonials } from "./data";

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined text-secondary text-lg"
          style={{ fontVariationSettings: i < count ? "'FILL' 1" : "'FILL' 0" }}
        >
          star
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({ name, role, text, img, stars }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  return (
    <div className="bg-white rounded-2xl p-7 shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow duration-300">
      <StarRating count={stars} />
      <p className="text-on-surface-variant leading-relaxed italic mb-6 text-[15px]">
        "{text}"
      </p>
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <img
          src={img}
          alt={name}
          onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
          className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
        />
        <div
          className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center font-bold text-primary text-sm hidden"
          aria-hidden
        >
          {initials}
        </div>
        <div>
          <p className="font-headline font-bold text-primary text-sm">{name}</p>
          <p className="text-outline text-xs">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-24 bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

        {/* ── Left: Header (2/5 width) ── */}
        <div className="lg:col-span-2">
          {/* Decorative quote mark */}
          <div
            className="text-[10rem] font-headline font-extrabold text-primary/8 leading-none select-none mb-2"
            aria-hidden
          >
            "
          </div>

          <span className="uppercase tracking-[0.2em] text-secondary font-bold text-xs mb-4 block">
            Student Voices
          </span>
          <h2 className="text-4xl font-extrabold font-headline text-primary leading-tight mb-6">
            Real Results, Real Stories
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
            Our students come from all backgrounds. They share one thing: a transformed academic or professional future.
          </p>

          {/* Trust badge */}
          <div className="inline-flex items-center gap-3 bg-surface-container-low border border-outline-variant/30 px-5 py-3 rounded-xl mb-8">
            <div className="flex -space-x-2">
              {testimonials.map((t) => (
                <img
                  key={t.name}
                  src={t.img}
                  alt={t.name}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div>
              <p className="text-primary font-bold text-sm">1000+ happy students</p>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-secondary text-xs"
                    style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
                <span className="text-outline text-xs ml-1">5.0 avg rating</span>
              </div>
            </div>
          </div>

          <div className="block">
            <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
              Read All Stories
            </button>
          </div>
        </div>

        {/* ── Right: Cards (3/5 width) ── */}
        <div className="lg:col-span-3 space-y-5">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>

      </div>
    </section>
  );
}
