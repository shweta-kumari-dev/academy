// src/components/Teachers.jsx
// ─────────────────────────────────────────────────────────────────────────────
// TEACHERS — Faculty showcase section.
//   4-column responsive card grid.
//   Each card: photo, name, role, experience badge, description, subject tags.
//   Hover: card lifts with a subtle primary tint border.
//
// NOTE: teacher images (teacher1.png etc.) should live in /public folder.
//       Broken images fall back gracefully to an initials avatar.
//
// Usage: <Teachers />
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { teachers } from "./data";

function Avatar({ src, name }) {
  const [broken, setBroken] = useState(false);
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (broken || !src) {
    return (
      <div className="w-full h-48 bg-primary/10 flex items-center justify-center rounded-t-2xl">
        <span className="text-primary font-headline font-bold text-4xl">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setBroken(true)}
      className="w-full h-48 object-cover object-top rounded-t-2xl"
    />
  );
}

function TeacherCard({ name, role, exp, desc, img, tags }) {
  return (
    <div className="bg-white rounded-2xl border border-outline-variant/20 shadow-sm hover:shadow-lg hover:-translate-y-2 hover:border-primary/20 transition-all duration-300 overflow-hidden group flex flex-col">
      {/* Photo */}
      <div className="relative">
        <Avatar src={img} name={name} />
        {/* Experience badge */}
        <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full">
          {exp}+ yrs
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-headline font-bold text-primary text-lg mb-1">{name}</h3>
        <p className="text-secondary text-sm font-semibold mb-3">{role}</p>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-5 flex-1">{desc}</p>

        {/* Subject tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-surface-container text-primary text-xs font-bold px-3 py-1 rounded-full border border-outline-variant/30"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Teachers() {
  return (
    <section className="py-24 px-6 md:px-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.2em] text-secondary font-bold text-xs mb-4 block">
            Our Faculty
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-primary mb-4">
            Meet Your Mentors
          </h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Our team of dedicated educators brings years of subject expertise and a passion for transforming students into confident achievers.
          </p>
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((t) => (
            <TeacherCard key={t.name} {...t} />
          ))}
        </div>

      </div>
    </section>
  );
}
