// src/components/CTASection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CTA SECTION — "Be the Next Success Story" call-to-action block.
//   Rounded card with decorative giant icon watermark, heading, and CTA button.
// Usage: <CTASection />
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="py-20 px-8">
      <div className="max-w-5xl mx-auto bg-surface-container-highest rounded-3xl p-12 text-center overflow-hidden relative">
        {/* Content */}
        <div className="relative z-10">
          <h2 className="text-3xl font-headline font-black text-primary mb-6">
            Be the Next Success Story
          </h2>
          <p className="text-outline max-w-xl mx-auto mb-10">
            Join the elite ranks of high achievers. Admissions are now open for the next academic session.
          </p>
          <Link to={"/enrol"}>
          <button className="bg-primary text-white px-12 py-4 rounded-full font-headline font-bold hover:shadow-2xl hover:scale-105 transition-all active:scale-95">
            Apply for Admission
          </button>
          </Link>
        </div>

        {/* Decorative watermark icon */}
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none" aria-hidden>
          <span className="material-symbols-outlined" style={{ fontSize: "300px" }}>school</span>
        </div>
      </div>
    </section>
  );
}
