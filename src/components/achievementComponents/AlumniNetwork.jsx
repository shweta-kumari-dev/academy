// src/components/AlumniNetwork.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ALUMNI NETWORK — "Where They Are Now" section.
//   3-column card grid. Center card uses dark bg-primary theme.
//   Each card: avatar + badge, name, university, quote, "Now At" footer.
// Usage: <AlumniNetwork />
// ─────────────────────────────────────────────────────────────────────────────

import { alumni } from "./data";

function AlumniCard({ name, university, quote, nowAt, badgeIcon, theme, img }) {
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col items-center text-center p-8 rounded-3xl group transition-all duration-300 ${
        isDark
          ? "bg-primary shadow-2xl shadow-primary/30"
          : "bg-surface-container-low border-2 border-transparent hover:border-secondary/20"
      }`}
    >
      {/* Avatar + badge */}
      <div className="relative mb-6">
        <img
          src={img}
          alt={name}
          className={`w-32 h-32 rounded-full object-cover shadow-lg ${
            isDark ? "border-4 border-white/20" : "border-4 border-white"
          }`}
        />
        <div
          className={`absolute -bottom-2 -right-2 p-2 rounded-full shadow-lg ${
            isDark ? "bg-secondary-fixed text-on-secondary-fixed" : "bg-secondary text-white"
          }`}
        >
          <span
            className="material-symbols-outlined text-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {badgeIcon}
          </span>
        </div>
      </div>

      {/* Name */}
      <h4 className={`text-xl font-headline font-bold mb-1 ${isDark ? "text-white" : "text-primary"}`}>
        {name}
      </h4>

      {/* University */}
      <p
        className={`text-sm font-label font-bold uppercase tracking-widest mb-4 ${
          isDark ? "text-primary-fixed-dim" : "text-secondary"
        }`}
      >
        {university}
      </p>

      {/* Quote */}
      <p className={`text-sm italic font-light mb-6 ${isDark ? "text-white/70" : "text-on-surface/60"}`}>
        "{quote}"
      </p>

      {/* Now At footer */}
      <div
        className={`mt-auto pt-6 w-full ${
          isDark ? "border-t border-white/10" : "border-t border-outline-variant/20"
        }`}
      >
        <p className={`text-xs font-bold uppercase mb-1 ${isDark ? "text-primary-fixed-dim" : "text-outline"}`}>
          Now At
        </p>
        <p className={`font-headline font-black ${isDark ? "text-white" : "text-primary"}`}>
          {nowAt}
        </p>
      </div>
    </div>
  );
}

export default function AlumniNetwork() {
  return (
    <section className="py-24 px-8 md:px-24 bg-surface">
      {/* Section header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-headline font-black text-primary mb-4">Where They Are Now</h2>
        <p className="text-outline max-w-2xl mx-auto font-body">
          Our legacy is built by the alumni who are now leading in top universities and global industries.
        </p>
      </div>

      {/* 3-col grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {alumni.map((a) => (
          <AlumniCard key={a.name} {...a} />
        ))}
      </div>
    </section>
  );
}
