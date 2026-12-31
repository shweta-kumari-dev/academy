// src/components/ContactCards.jsx
// ─────────────────────────────────────────────────────────────────────────────
// CONTACT CARDS — Tinted band with 3-col responsive card grid.
//   Each card: icon bubble, title, subtitle, clickable value (phone/email)
//   or plain address text. Hover lifts to white bg.
//   Mobile: single column stack.
// Usage: <ContactCards />
// ─────────────────────────────────────────────────────────────────────────────

import { contactCards } from "./data";

function ContactCard({ icon, title, subtitle, value, href }) {
  return (
    <div className="bg-surface-container-lowest p-8 sm:p-10 rounded-lg group hover:bg-white transition-all duration-300 hover:shadow-md">
      {/* Icon bubble */}
      <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container mb-7 sm:mb-8">
        <span className="material-symbols-outlined">{icon}</span>
      </div>

      <h3 className="font-headline font-bold text-xl sm:text-2xl text-primary mb-3 sm:mb-4">
        {title}
      </h3>

      <p className="text-on-surface-variant mb-5 sm:mb-6 text-sm leading-relaxed">{subtitle}</p>

      {/* Value: link or plain text */}
      {href ? (
        <a
          href={href}
          className="text-secondary font-bold text-base sm:text-lg hover:underline underline-offset-4 decoration-2 transition-all break-all"
        >
          {value}
        </a>
      ) : (
        <p className="text-secondary font-bold text-base sm:text-lg leading-snug whitespace-pre-line">
          {value}
        </p>
      )}
    </div>
  );
}

export default function ContactCards() {
  return (
    <section className="bg-surface-container-low py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {contactCards.map((card) => (
            <ContactCard key={card.id} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
