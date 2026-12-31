// src/components/ComputerLabsSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// COMPUTER LABS — Full-width cinematic card: dark overlay on lab photo,
//   two glass panels inside: left = text + tags, right = stat boxes.
//   On mobile: single column (stat boxes hidden, text only).
// Usage: <ComputerLabsSection />
// ─────────────────────────────────────────────────────────────────────────────

import { computerLabs as d } from "./data";

export default function ComputerLabsSection() {
  return (
    <div className="container mx-auto px-6 sm:px-8 md:px-24 py-16 sm:py-24">
      <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-slate-900 aspect-auto sm:aspect-[21/9] group">
        {/* Background image */}
        <img
          src={d.img}
          alt={d.imageAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />

        {/* Overlay content */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 w-full p-6 sm:p-12 gap-6 sm:gap-12 py-10 sm:py-0 md:items-center md:min-h-[350px]">

          {/* Left: Text glass panel */}
          <div className="bg-white/10 backdrop-blur-xl p-7 sm:p-10 rounded-2xl border border-white/20 text-white">
            <span className="material-symbols-outlined text-secondary-fixed text-3xl sm:text-4xl mb-4 block">
              terminal
            </span>
            <h2 className="text-2xl sm:text-4xl font-headline font-extrabold mb-4">{d.title}</h2>
            <p className="text-blue-100/80 leading-relaxed mb-6 text-sm sm:text-base">
              {d.description}
            </p>
            {/* Tag pills */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {d.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 sm:px-4 py-1.5 bg-white/10 rounded-full text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Stat boxes — desktop only */}
          <div className="hidden md:flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4">
              {d.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`w-28 h-28 sm:w-32 sm:h-32 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-white ${
                    i === 0
                      ? "bg-secondary/80"
                      : "bg-white/10 border border-white/10 mt-8"
                  }`}
                >
                  <span className="text-2xl sm:text-3xl font-black">{s.value}</span>
                  <span className="text-[10px] uppercase tracking-tighter opacity-80 text-center px-1">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile stat strip */}
          <div className="flex md:hidden gap-4">
            {d.stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex-1 py-4 rounded-xl flex flex-col items-center text-white ${
                  i === 0 ? "bg-secondary/80" : "bg-white/10 border border-white/10"
                }`}
              >
                <span className="text-2xl font-black">{s.value}</span>
                <span className="text-[10px] uppercase tracking-tighter opacity-80 text-center">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
