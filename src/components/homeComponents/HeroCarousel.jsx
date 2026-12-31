import { useState, useEffect } from "react";
import { Icon } from "./GlobalStyles";
import { heroSlides } from "./tokens";
import { Link } from "react-router-dom";

export function HeroCarousel() {
  const [current, setCurrent] = useState(1);
  const [transition, setTransition] = useState(true);
  const [startX, setStartX] = useState(0);

  // ✅ Clone slides for infinite effect
  const extendedSlides = [
    heroSlides[heroSlides.length - 1],
    ...heroSlides,
    heroSlides[0],
  ];

  // ✅ Auto slide
  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => c + 1);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  // ✅ Infinite loop fix
  useEffect(() => {
    if (current === extendedSlides.length - 1) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(1);
      }, 600);
    }

    if (current === 0) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(heroSlides.length);
      }, 600);
    }
  }, [current]);

  // ✅ Restore transition after jump
  useEffect(() => {
    if (!transition) {
      requestAnimationFrame(() => setTransition(true));
    }
  }, [transition]);

  const next = () => setCurrent((c) => c + 1);
  const prev = () => setCurrent((c) => c - 1);

  // ✅ Swipe (mobile)
  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  const S = {
    section: {
      position: "relative",
      overflow: "hidden",
      height: "clamp(380px, 75vw, 672px)",
    },
    track: {
      display: "flex",
      height: "100%",
      transform: `translateX(-${current * 100}%)`,
      transition: transition ? "transform 0.6s ease" : "none",
    },
    slide: {
      minWidth: "100%",
      height: "100%",
      position: "relative",
      display: "flex",
      alignItems: "center",
    },
    img: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to right, rgba(0,52,102,0.95) 0%, rgba(26,75,132,0.48) 100%)",
    },
    content: {
      position: "relative",
      zIndex: 10,
      padding: "clamp(24px, 6vw, 96px)",
      maxWidth: 700,
    },
    badge: {
      display: "inline-block",
      padding: "6px 16px",
      marginBottom: 20,
      background: "rgba(147,242,242,0.14)",
      color: "#93f2f2",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      borderRadius: 99,
      border: "1px solid rgba(147,242,242,0.28)",
      backdropFilter: "blur(8px)",
      fontFamily: "Manrope, sans-serif",
    },
    h1: {
      fontFamily: "Manrope, sans-serif",
      color: "#fff",
      fontSize: "clamp(2rem, 6.5vw, 4.8rem)",
      fontWeight: 800,
      lineHeight: 1.08,
      marginBottom: 16,
      textShadow: "0 4px 16px rgba(0,52,102,0.2)",
    },
    highlight: { color: "#93f2f2" },
    sub: {
      color: "rgba(213,227,255,0.82)",
      fontSize: "clamp(0.88rem, 2vw, 1.15rem)",
      lineHeight: 1.65,
      marginBottom: 32,
      fontWeight: 300,
    },
    btnRow: { display: "flex", gap: 12, flexWrap: "wrap" },
    btn1: {
      background: "var(--secondary)",
      color: "#fff",
      border: "none",
      padding: "clamp(10px,2vw,14px) clamp(18px,3vw,28px)",
      borderRadius: 12,
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      fontSize: "clamp(0.82rem,1.8vw,1rem)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 8,
      transition: "transform 0.15s",
    },
    btn2: {
      background: "rgba(0,52,102,0.65)",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.22)",
      padding: "clamp(10px,2vw,14px) clamp(18px,3vw,28px)",
      borderRadius: 12,
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      fontSize: "clamp(0.82rem,1.8vw,1rem)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 8,
      backdropFilter: "blur(8px)",
      transition: "transform 0.15s",
    },
    dots: {
      position: "absolute",
      bottom: 28,
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      gap: 8,
      zIndex: 20,
    },
    arrowBtn: (side) => ({
      position: "absolute",
      top: "50%",
      [side]: "clamp(12px, 3vw, 28px)",
      transform: "translateY(-50%)",
      zIndex: 20,
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.2)",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      backdropFilter: "blur(8px)",
      transition: "background 0.15s",
    }),
  };

  return (
    <section
      style={S.section}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div style={S.track}>
        {extendedSlides.map((slide, i) => (
          <div key={i} style={S.slide}>
            <img
              src={slide.img}
              alt={slide.badge}
              style={S.img}
              loading={i === 1 ? "eager" : "lazy"}
            />
            <div style={S.overlay} />

            {/* ✅ ORIGINAL CONTENT (UNCHANGED) */}
            <div style={S.content}>
              <span className="reveal reveal-1" style={S.badge}>
                {slide.badge}
              </span>

              <h1 className="reveal reveal-2" style={S.h1}>
                {slide.title}
                <br />
                <span style={S.highlight}>{slide.highlight}</span>
              </h1>

              <p className="reveal reveal-3" style={S.sub}>
                {slide.sub}
              </p>

              <div className="reveal reveal-3" style={S.btnRow}>
                  <Link to={slide.link} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button className="tap" style={S.btn1}>
                  {slide.cta1}
                    <Icon name={slide.cta1Icon} size={20} />
                </button>
                  </Link>

                <Link to={"/enrol"}>
                  <button className="tap" style={S.btn2}>
                    Enroll Now
                    <Icon name="edit_note" size={20} />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ FIXED DOTS */}
      <div style={S.dots}>
        {heroSlides.map((_, i) => {
          let activeIndex = current;

          if (current === 0) activeIndex = heroSlides.length;
          if (current === extendedSlides.length - 1) activeIndex = 1;

          return (
            <button
              key={i}
              onClick={() => setCurrent(i + 1)}
              style={{
                width: i + 1 === activeIndex ? 28 : 10,
                height: 10,
                borderRadius: 99,
                background:
                  i + 1 === activeIndex
                    ? "#93f2f2"
                    : "rgba(255,255,255,0.35)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.32s ease",
              }}
            />
          );
        })}
      </div>

      {/* Arrows */}
      {/* <button style={S.arrowBtn("left")} onClick={prev} >
        <Icon name="chevron_left" size={24} />
      </button>
      <button style={S.arrowBtn("right")} onClick={next}>
        <Icon name="chevron_right" size={24} />
      </button> */}
    </section>
  );
}