// ─── GlobalStyles.jsx ─────────────────────────────────────────────────────────
export function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
      @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      :root {
        --primary: #003466;
        --primary-container: #1a4b84;
        --primary-fixed: #d5e3ff;
        --primary-fixed-dim: #a6c8ff;
        --on-primary: #ffffff;
        --on-primary-container: #93bcfc;
        --secondary: #006a6a;
        --secondary-container: #90efef;
        --secondary-fixed: #93f2f2;
        --on-secondary: #ffffff;
        --surface: #f8f9fa;
        --surface-container: #edeeef;
        --surface-container-low: #f3f4f5;
        --surface-container-lowest: #ffffff;
        --surface-container-high: #e7e8e9;
        --on-surface: #191c1d;
        --on-surface-variant: #424750;
        --outline-variant: #c3c6d1;
        --tertiary-fixed: #ffdbd0;
      }

      body {
        font-family: 'DM Sans', sans-serif;
        background: var(--surface);
        color: var(--on-surface);
        overflow-x: hidden;
        -webkit-font-smoothing: antialiased;
      }

      .font-headline { font-family: 'Manrope', sans-serif; }

      .material-symbols-outlined {
        font-family: 'Material Symbols Outlined';
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        display: inline-flex;
        align-items: center;
        user-select: none;
        line-height: 1;
      }

      /* Scrollbar hide */
      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

      /* Carousel transition */
      .carousel-track {
        display: flex;
        transition: transform 0.7s cubic-bezier(0.77, 0, 0.18, 1);
        height: 100%;
      }

      /* FAQ accordion */
      .faq-body {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.38s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .faq-body.open { max-height: 240px; }

      /* Tap feedback */
      .tap:active { transform: scale(0.96); }

      /* Drawer animation */
      @keyframes drawerIn {
        from { transform: translateX(-100%); }
        to   { transform: translateX(0); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to   { opacity: 1; }
      }
      .drawer-slide { animation: drawerIn 0.28s cubic-bezier(0.32, 0, 0.67, 0) forwards; }
      .overlay-fade { animation: fadeIn 0.22s ease forwards; }

      /* Stagger reveals */
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .reveal { animation: slideUp 0.5s ease both; }
      .reveal-1 { animation-delay: 0.1s; }
      .reveal-2 { animation-delay: 0.22s; }
      .reveal-3 { animation-delay: 0.34s; }

      /* Bottom nav safe area */
      @supports (padding-bottom: env(safe-area-inset-bottom)) {
        .safe-bottom { padding-bottom: calc(10px + env(safe-area-inset-bottom)); }
      }

      /* Desktop nav show */
      @media (min-width: 768px) {
        .desktop-only { display: flex !important; }
        .mobile-only  { display: none !important; }
      }
      @media (max-width: 767px) {
        .desktop-only { display: none !important; }
      }
    `}</style>
  );
}

// ─── Icon component ────────────────────────────────────────────────────────────
export function Icon({ name, filled = false, size = 24, color, style = {} }) {
  return (
    <span
      className="material-symbols-outlined"
      style={{
        fontSize: size,
        fontVariationSettings: filled
          ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
          : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
        color: color || "inherit",
        ...style,
      }}
    >
      {name}
    </span>
  );
}
