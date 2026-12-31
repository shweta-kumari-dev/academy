// src/components/CTABanner.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CTA BANNER — Full-width enrollment call-to-action strip.
//   Dark bg-primary with decorative blobs, headline, two buttons.
//   Best placed between sections (e.g., after WhyUs or before FAQ).
//
// Usage: <CTABanner />
// ─────────────────────────────────────────────────────────────────────────────

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 px-6 md:px-24">
      {/* Decorative blobs */}
      <div className="absolute -top-16 -left-16 w-64 h-64 bg-secondary rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-secondary rounded-full opacity-10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="inline-block bg-secondary/20 border border-secondary/30 text-secondary-fixed px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
          Limited Seats Available
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-white mb-6 leading-tight">
          Ready to Start Your Journey?<br />
          <span className="text-secondary-fixed">New Batches Forming Now.</span>
        </h2>
        <p className="text-primary-fixed-dim text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Join hundreds of students already on the path to academic and professional success. Book your free counseling session today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-secondary text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl shadow-secondary/25 hover:bg-secondary/90 transition-all active:scale-95">
            Enroll Now — Free Counseling
          </button>
          <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all active:scale-95">
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}
