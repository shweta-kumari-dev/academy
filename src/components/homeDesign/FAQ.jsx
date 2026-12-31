// src/components/FAQ.jsx
// ─────────────────────────────────────────────────────────────────────────────
// FAQ ACCORDION — Controlled accordion, one item open at a time.
//   Left: section header + CTA
//   Right: stacked accordion items
//   Smooth max-height CSS transition for open/close animation
//
// Usage: <FAQ />
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { faqs } from "./data";
import { Link } from "react-router-dom";

function FAQItem({ q, a, isOpen, onToggle, index }) {
  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "border-primary/30 bg-primary/5 shadow-md"
          : "border-outline-variant/30 bg-white shadow-sm hover:shadow-md"
      }`}
    >
      {/* Question row */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        {/* Index + question */}
        <div className="flex items-center gap-4">
          <span
            className={`text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              isOpen ? "bg-primary text-white" : "bg-surface-container text-primary"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-headline font-bold text-primary text-base">{q}</span>
        </div>

        {/* Chevron */}
        <span
          className={`material-symbols-outlined text-secondary shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          expand_more
        </span>
      </button>

      {/* Answer (smooth height transition) */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? "200px" : "0px", opacity: isOpen ? 1 : 0 }}
      >
        <div className="px-6 pb-6 pl-[68px]">
          {/* Preserve newlines in the answer */}
          {a.split("\n").map((line, i) => (
            <p key={i} className="text-on-surface-variant leading-relaxed text-sm">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // first item open by default

  const toggle = (i) => setOpenIndex(openIndex === i ? -1 : i);

  return (
    <section className="py-24 px-6 md:px-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

        {/* ── Left: Header (2/5 width) ── */}
        <div className="lg:col-span-2">
          <span className="uppercase tracking-[0.2em] text-secondary font-bold text-xs mb-4 block">
            Got Questions?
          </span>
          <h2 className="text-4xl font-extrabold font-headline text-primary leading-tight mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
            Everything you need to know before joining. Can't find your answer? Reach out directly.
          </p>

          {/* Contact CTA */}
          <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-base">support_agent</span>
              </div>
              <div className="">
                <p className="font-bold text-primary text-sm">Still have questions?</p>
                <p className="text-on-surface-variant text-xs ">We reply within 24 hours</p>
              </div>
            </div>
            <Link to="/contact">
              <button className="w-full bg-primary text-white py-3 mt-5 rounded-xl font-bold hover:bg-primary-container transition-colors active:scale-95">
                Contact Us
              </button>
            </Link>
          </div>
        </div>

        {/* ── Right: Accordion (3/5 width) ── */}
        <div className="lg:col-span-3 space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              index={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
