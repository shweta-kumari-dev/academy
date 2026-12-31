// src/components/ComputerDistinction.jsx
// ─────────────────────────────────────────────────────────────────────────────
// COMPUTER DISTINCTION — DCA/ADCA top achievers section.
//   Left col: heading, description, 2 merit achievement rows
//   Right col: 2×2 asymmetric card grid (dark card + score card + profile + badge)
// Usage: <ComputerDistinction />
// ─────────────────────────────────────────────────────────────────────────────

import { computerDistinction as d } from "./data";

export default function ComputerDistinction() {
  const [karan, megha] = d.featuredStudents;

  return (
    <section className="py-24 px-8 md:px-24 bg-surface-container-low">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* ── Left: Text + merit list ── */}
        <div className="relative">
          {/* Soft glow */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-4xl font-headline font-black text-primary mb-8 leading-tight">
            {d.heading}
          </h2>
          <p className="text-on-surface/70 text-lg mb-12 font-body leading-relaxed">
            {d.description}
          </p>

          <div className="space-y-6">
            {d.merits.map((m) => (
              <div
                key={m.title}
                className={`flex items-center p-6 bg-white rounded-xl shadow-sm border-l-4 ${m.borderColor}`}
              >
                <div className={`w-12 h-12 rounded-full ${m.iconBg} flex items-center justify-center mr-6 shrink-0`}>
                  <span className={`material-symbols-outlined ${m.iconColor}`}>{m.icon}</span>
                </div>
                <div>
                  <h4 className="font-headline font-bold text-primary">{m.title}</h4>
                  <p className="text-sm text-outline">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: 2×2 featured grid ── */}
        <div className="grid grid-cols-2 gap-6">

          {/* Column 1 */}
          <div className="space-y-6 pt-12">
            {/* Dark profile card (Karan) */}
            <div className="bg-primary rounded-2xl p-6 text-white hover:scale-[1.02] transition-transform">
              <img
                src={karan.img}
                alt={karan.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-secondary mb-4"
              />
              <h4 className="font-headline font-bold">{karan.name}</h4>
              <p className="text-xs text-primary-fixed-dim uppercase tracking-wider mb-3">
                {karan.role}
              </p>
              <p className="text-sm opacity-80 italic font-light">"{karan.quote}"</p>
            </div>

            {/* Score progress card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:scale-[1.02] transition-transform">
              <h4 className="font-headline font-bold text-primary">{karan.score}</h4>
              <p className="text-xs text-outline font-bold uppercase mb-4">{karan.scoreLabel}</p>
              <div className="w-full bg-surface-container rounded-full h-1">
                <div
                  className="bg-secondary h-full rounded-full"
                  style={{ width: `${karan.scorePercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-6">
            {/* Light profile card (Megha) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:scale-[1.02] transition-transform">
              <img
                src={megha.img}
                alt={megha.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-secondary mb-4"
              />
              <h4 className="font-headline font-bold text-primary">{megha.name}</h4>
              <p className="text-xs text-outline uppercase tracking-wider mb-3">{megha.role}</p>
              <p className="text-sm text-on-surface/70 italic font-light">"{megha.quote}"</p>
            </div>

            {/* Badge card */}
            <div className="bg-secondary rounded-2xl p-6 text-white hover:scale-[1.02] transition-transform">
              <span className="material-symbols-outlined text-4xl mb-4 block">terminal</span>
              <h4 className="font-headline font-bold">{megha.badge}</h4>
              <p className="text-sm opacity-90 mt-2">{megha.badgeDesc}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
