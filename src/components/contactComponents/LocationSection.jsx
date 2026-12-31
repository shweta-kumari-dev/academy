// src/components/LocationSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// LOCATION SECTION — Header row + full-bleed map image.
//   Header: title, description (left), "Get Directions" button (right).
//   Map: full-width 400-600px height image with grayscale + multiply blend,
//        centered pulsing location badge overlay, dot-grid + gradient overlays.
//   Mobile: header stacks vertically, map height reduces to 280px.
// Usage: <LocationSection />
// ─────────────────────────────────────────────────────────────────────────────

import { locationSection as d } from "./data";

export default function LocationSection() {
  return (
    <section className="bg-surface py-16 sm:py-20 md:py-32">
      {/* Header row */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 sm:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div>
            <h2 className="text-primary font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              {d.title}
            </h2>
            <p className="text-on-surface-variant mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
              {d.description}
            </p>
          </div>
          {/* <button className="bg-secondary-container text-on-secondary-container px-5 sm:px-6 py-2.5 sm:py-3 rounded font-label font-bold text-sm hover:opacity-90 transition-opacity self-start md:self-auto whitespace-nowrap active:scale-95">
            {d.mapUrl}
          </button> */}
          <a
            href={d.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary-container text-on-secondary-container px-5 sm:px-6 py-2.5 sm:py-3 rounded font-label font-bold text-sm hover:opacity-90 transition-opacity self-start md:self-auto whitespace-nowrap active:scale-95 flex items-center gap-2"
          >
            Get Directions
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>
      </div>

      {/* Full-width map */}
      <div className="w-full h-[280px] sm:h-[420px] md:h-[600px] relative bg-surface-container-highest overflow-hidden">
        {/* Map image */}
        {/* <img
          src={d.mapImg}
          alt="Map showing campus location"
          className="w-full h-full object-cover mix-blend-multiply opacity-80 filter grayscale brightness-110"
        /> */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.633179567223!2d84.8573279!3d25.383607599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d4deb0fe4c2dd%3A0x300026f2dcc13413!2sVERMA%20EDUCATION%20%26%20COMPUTER%20CENTRE%20(V.E.%26%20C.C)!5e0!3m2!1sen!2sin!4v1775368846323!5m2!1sen!2sin"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Bottom gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent pointer-events-none" />

        {/* Dot-grid overlay */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.03] text-primary pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Centered location badge */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-primary p-4 pl-2 sm:p-6 rounded-lg  flex items-center gap-2 sm:gap-4 animate-bounce">
            <span
              className="material-symbols-outlined text-3xl sm:text-4xl pl-6 pb-8"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              location_on
            </span>
            <div>
              <p className="font-headline font-bold text-base sm:text-lg leading-tight">
                {/* {d.markerLabel} */}
              </p>
              {/* <p className="text-xs opacity-80 uppercase tracking-widest mt-0.5">{d.markerSub}</p> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
