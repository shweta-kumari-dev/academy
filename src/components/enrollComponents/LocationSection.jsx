// src/components/LocationSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// LOCATION SECTION — Two-column layout:
//   Left (2/3): Map image with grayscale→color hover, centered bouncing pin,
//               academy label badge.
//   Right (1/3): Address, hours, "Get Directions" CTA.
//   Mobile: stacks vertically (map top, details bottom).
// Usage: <LocationSection />
// ─────────────────────────────────────────────────────────────────────────────

import { location as d } from "./data";

export default function LocationSection() {
  return (
    <section className="mt-16 sm:mt-24">
      {/* Section header */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-primary-container p-2 rounded-lg">
          <span className="material-symbols-outlined text-on-primary-container">location_on</span>
        </div>
        <h2 className="font-headline text-2xl sm:text-3xl font-bold text-primary">Our Location</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

        {/* ── Map panel (2/3 width) ── */}
        <div className="lg:col-span-2 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 h-[280px] sm:h-[400px] relative">
          {/* Map image */}
          {/* <img
            src={d.mapImg}
            alt="Campus map location"
            className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
          /> */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.633179567223!2d84.8573279!3d25.383607599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d4deb0fe4c2dd%3A0x300026f2dcc13413!2sVERMA%20EDUCATION%20%26%20COMPUTER%20CENTRE%20(V.E.%26%20C.C)!5e0!3m2!1sen!2sin!4v1775368846323!5m2!1sen!2sin"
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Light tint overlay */}
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

          {/* Centered pin + label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <span
              className="material-symbols-outlined text-primary text-5xl sm:text-6xl animate-bounce pl-1 pb-5"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              location_on
            </span>
            {/* <div className="bg-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg text-xs sm:text-sm font-bold text-primary mt-1 border border-primary/20 whitespace-nowrap">
              {d.markerLabel}
            </div> */}
          </div>
        </div>

        {/* ── Details panel (1/3 width) ── */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col justify-center space-y-5 sm:space-y-6">
          {/* Address */}
          <div>
            <h4 className="text-secondary font-headline text-xs font-bold uppercase tracking-widest mb-3">
              Physical Campus
            </h4>
            <p className="text-primary font-headline text-xl sm:text-2xl font-bold leading-snug whitespace-pre-line">
              {d.address}
            </p>
          </div>

          {/* Hours */}
          <div className="pt-4 sm:pt-6 border-t border-outline-variant/30 space-y-3 sm:space-y-4">
            {d.hours.map((h) => (
              <div key={h.icon} className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary">{h.icon}</span>
                <span className="text-sm font-medium">{h.text}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href={d.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 sm:px-8 py-3 sm:py-4 rounded font-headline font-bold hover:shadow-xl hover:shadow-primary/20 transition-all w-full active:scale-95 text-sm sm:text-base"
          >
            Get Directions
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>

      </div>
    </section>
  );
}
