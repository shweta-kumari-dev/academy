// src/components/BoardToppers.jsx
// ─────────────────────────────────────────────────────────────────────────────
// BOARD TOPPERS — Hall of Fame section with:
//   • Filter tabs: All / Class X / Class XII
//   • 4-column responsive card grid
//   • Each card: grayscale → color on hover, score overlay, roll/school info
// Usage: <BoardToppers />
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { boardToppers } from "./data";

const FILTERS = ["All Classes", "Class X", "Class XII"];

function TopperCard({ name, board, class: cls, percent, score, rollNo, schoolCode, img }) {
  return (
    <div className="group bg-surface-container-lowest rounded-xl overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-[0_20px_40px_rgba(0,52,102,0.04)] hover:shadow-[0_30px_60px_rgba(0,52,102,0.08)]">
      {/* Photo area */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        {/* Score overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-primary/90 to-transparent flex justify-between items-end">
          <span className="text-secondary-fixed font-headline font-black text-3xl">{percent}</span>
          <span className="text-white/80 font-headline font-bold text-sm mb-1">{score}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="text-xl font-headline font-bold text-primary mb-1">{name}</h3>
        <p className="text-xs font-label text-secondary font-bold uppercase mb-4 tracking-tighter">
          {board} | {cls}
        </p>

        {/* Meta row */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant/10 text-xs font-body">
          <div>
            <p className="text-outline uppercase mb-1">Roll Number</p>
            <p className="font-bold text-on-surface">{rollNo}</p>
          </div>
          <div>
            <p className="text-outline uppercase mb-1">School Code</p>
            <p className="font-bold text-on-surface">{schoolCode}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BoardToppers() {
  const [activeFilter, setActiveFilter] = useState("All Classes");

  const filtered = boardToppers.filter((t) => {
    if (activeFilter === "All Classes") return true;
    if (activeFilter === "Class X")   return t.class === "Class X";
    if (activeFilter === "Class XII") return t.class === "Class XII";
    return true;
  });

  return (
    <section className="py-24 px-8 md:px-24 bg-surface">
      {/* Section header + filter tabs */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="text-4xl font-headline font-extrabold text-primary mb-4">
            Board Exam Hall of Fame
          </h2>
          <p className="text-outline max-w-xl font-body">
            Exceptional performances from our 10th and 12th grade scholars who set new benchmarks
            in the previous academic cycle.
          </p>
        </div>

        {/* Filter pill group */}
        <div className="flex bg-surface-container rounded-lg p-1 shrink-0">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-6 py-2 rounded-md font-headline text-sm font-bold transition-all ${
                activeFilter === f
                  ? "bg-white shadow-sm text-primary"
                  : "text-outline hover:text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((t) => (
          <TopperCard key={t.rollNo} {...t} />
        ))}
      </div>
    </section>
  );
}
