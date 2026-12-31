// src/components/OurEvolution.jsx
// ─────────────────────────────────────────────────────────────────────────────
// OUR EVOLUTION — Vertical center-line timeline.
//   Desktop: alternating left/right text with center colored year circles.
//   Mobile: single column with year circle on left, text on right.
//   The vertical line is hidden on mobile; items simply stack.
// Usage: <OurEvolution />
// ─────────────────────────────────────────────────────────────────────────────

import { timeline } from "./data";

export default function OurEvolution() {
  return (
    <section className="px-6 sm:px-8 py-16 sm:py-24 max-w-5xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-primary font-headline mb-12 sm:mb-16 text-center">
        Our Evolution
      </h2>

      <div className="relative space-y-10 sm:space-y-12">
        {/* Center vertical line — desktop only */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant/30 hidden md:block" />

        {timeline.map((item, idx) => {
          const isOdd = idx % 2 === 0; // 0, 2 → text on left; 1 → text on right
          const circleBg = item.theme === "primary" ? "bg-primary text-on-primary" : "bg-secondary text-on-secondary";

          return (
            <div key={item.year} className="relative flex items-center gap-6">

              {/* ── MOBILE layout: circle left, text right ── */}
              <div className="flex md:hidden items-start gap-5 w-full">
                {/* Year circle */}
                <div
                  className={`w-12 h-12 shrink-0 ${circleBg} flex items-center justify-center rounded-full font-bold text-sm z-10`}
                >
                  {item.shortYear}
                </div>
                {/* Text */}
                <div>
                  <h5 className="text-lg font-bold text-primary font-headline">
                    {item.title} ({item.year})
                  </h5>
                  <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">{item.body}</p>
                </div>
              </div>

              {/* ── DESKTOP layout: alternating left/right ── */}
              {/* Left text block */}
              <div
                className={`hidden md:block md:w-1/2 text-right pr-10 ${
                  isOdd ? "opacity-100" : "invisible"
                }`}
              >
                <h5 className="text-xl font-bold text-primary font-headline">{item.title}</h5>
                <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">{item.body}</p>
              </div>

              {/* Year circle — desktop center */}
              <div
                className={`hidden md:flex w-12 h-12 shrink-0 ${circleBg} items-center justify-center rounded-full font-bold z-10 mx-auto`}
                style={{ position: "relative", left: 0 }}
              >
                {item.shortYear}
              </div>

              {/* Right text block */}
              <div
                className={`hidden md:block md:w-1/2 text-left pl-10 ${
                  !isOdd ? "opacity-100" : "invisible"
                }`}
              >
                <h5 className="text-xl font-bold text-primary font-headline">{item.title}</h5>
                <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">{item.body}</p>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
