// ═══════════════════════════════════════════════════════════════════════════════
//  Academic Architect — Complete Website (Single-File Bundle for Preview)
//  All components are included inline below, mirroring the separate file structure.
// ═══════════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useRef } from "react";

/* ────────────────────────────────────────────────────────────────────────────
   TOKENS  (tokens.js)
──────────────────────────────────────────────────────────────────────────── */
const heroSlides = [
  {
    badge: "Results Driven Coaching",
    title: "Master Your",
    highlight: "Board Exams",
    sub: "Comprehensive preparation for 10th & 12th Boards with expert faculty and proven study methodologies.",
    cta1: "Start Learning", cta1Icon: "school",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNUiiddLTg8Unw9o0cEXGg9ueZB6Y05OgK8pxS_0s2moczo-8jRIOmQtLZQC9WbttYyVQpN1ChSxJuUTjVwl83baF7sZyVhDDeIHjt3nqK1OOi1th9_h5QzU-OzyxkP6qm_tlAWhBZsbQVgEVpsWstnHrxA3Ovc-M3__R29Dx7EEYoU0WvAoXhjWpgOHHz_e0kvvvKWkgjze-nGQonaJoKLEiKjGNCAPT6XexlrNZuMfPO-V7NiLNeck5GouHh2Vi2tvuZCziPypo",
  },
  {
    badge: "Industry-Ready Skills",
    title: "Launch Your",
    highlight: "IT Career",
    sub: "Professional DCA & ADCA courses designed to make you an expert in office automation and computer applications.",
    cta1: "View Courses", cta1Icon: "terminal",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC85hjJVIxI65So8_OYyGzA3dxWWBfO9ZKq2vrUDkyDFqrbERQr7l0qLOrgQMd9nIHEMweFi0Ifw0WHjghHaueGSJw0cBEhEVAjBc9cr8Rp4noq1tj3zp_AWgMDkzwlvjzWizxGYSOsRiwOM7XToHPeBVLURHJBi3QTmA1__lNbQ0ROxRT3Szvy-i3PNuVUf9-NSgn3xWZ6ZM-qDxoHLWyBKS5o-XYsgA4L8w3Dqd_wDQNkL8BNvcrTP2CwPXnlLCOzCxdibvKk3HU",
  },
  {
    badge: "Lead Architect",
    title: "Expert Mentorship by",
    highlight: "Aniket Maurya",
    sub: "With over 10 years of experience, we guide you through every step of your academic and professional journey.",
    cta1: "Meet the Teacher", cta1Icon: "person",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx6TXv7qhOxpy_s7lEaKzrNwW1B9r4aF79vcDJrmJamcI0TfbgF06ZhE7L2LcarHtJYnMd8x2wlyU9d_2LA6LoYeZKvcYEEYYzFLowTfEy4Hpbv6U-tvlBb4VGxGhfus2PEqGObd6828rIH6fOwEKiQRqAekdVCYw-XBSEbZYoroRthzpfqZxriJcWwaW8Rxn1SYZ_XNHKP6puHH-QGTz6Q-mVgEZI1s5kTH5ZrldqM2mPvmdryxayzjuk3Sy0eze4gjCoMYMgin4",
  },
];

const teachers = [
  { name:"Aniket Maurya", role:"Physics & Lead Mentorship", exp:"10+", desc:"Pioneered a unique teaching philosophy balancing conceptual depth with practical application for board excellence.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAt-McwqUfl9inRGHdGzMmmxrexJl-NKFJWLnyxE1d4ofHw65CzInrwj_CEClCO1kHVeikdEc6lbzDJlvP0BntGyVpKiu9JnEoRVSRXmUhYNj-BxzBr1JTCk18SCAGyMqfrOb5EZSIQBs-yQzXmuOssxNRs-f-bTg2N08Do5RiS_EkFOeFrzEAZgpf96gm_3toTqqdbBpqZHUx9A1wEr0l0Fmgku-fiSeAw-V2oTfRc5WtyqHsNgKRSP6yBIp9MlhtL8QHQAL8y2eU", tags:["Physics","CS"] },
  { name:"Sneha Verma", role:"Mathematics Lead", exp:"8+", desc:"Expert in simplifying complex mathematical theorems into intuitive visual modules for high school toppers.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAdEFf7LvT4vKf8NJLH_71_PWCYfkUVUUB4XvSNmxm3UEKmIS3wfrwHSWQV-NrLv8NWr8pBfbl9mriL_-iu4brzyIXhUeL_r1B3LeBNbqOGEfjdHqt0eIMgtrm60VIRFbS_oLqlW9-Y2d1j4RRhYBkBsA-tM7e_Wj9T9Nzbamg_d6qgK6dwg-WL1TEvoccUiu9O14y8zg1gnGvyCWc2jR8FYo_HFtbWBCrYwJtzLEZ1GvpVidhLhnDdHqqIxmAxbWIK1StEtqM85pE", tags:["Algebra","Calculus"] },
  { name:"Vikram Singh", role:"Computer Science & ADCA", exp:"12+", desc:"Former software architect dedicated to building industry-ready digital competence in computer applications.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAgdFGeuHPS-1PNGU23dunBUHXfb7hid_KueA2Mb1Eh_UN91C14w1zCuhEvubkE3txvTlIGaTfWknnxh1rWEOX-XwN-SY-J_M1oy0mJDa--Nxgp51uYGXNxhMk21jtKhQUUQ5_aFXalfxUZn2vHrIVRRLZGrlqYyWbor8-7xxxviIkmsVRUHXvpqz6VBFY5ypWpH44zoPDMzMaFAwfaa_tiPOvMNzexEc6tBpXOICi_9itckOTh_OW4kby2CFTOU9h7WTjLMSp3hUc", tags:["ADCA","Office"] },
  { name:"Elena Rodriguez", role:"English Language & Literature", exp:"7+", desc:"Passionate about linguistics helping students master communication and critical analysis.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuC8OXnY1HWYpmU0vgrDUI4uKVdNd-4hfFQks1AZOz5-pk7Ihensjh0DDXwWj2C6pd6ba7Z3sXEDC1eJVSviPlbsPvTaprdaVko2bl-l5p7DwbI8luCKkQjKrtFtSup7jzS9d1waIwowJNnGj6lrSGA4SeXj8WY43b0ujYiLky6SCrsxG-E-zHGZjAzBdBwptjoO7RHrH-nxQ8oKc0PtoZIkoV0B-RM8T5US3WhspmDaw6HqphEEJK5iMJXwBG2BpNL9eabzz1iXMF8", tags:["English","Lit"] },
];

const testimonials = [
  { name:"Rahul Sharma", role:"12th Grade Topper", text:"The coaching for 12th Physics was life-changing. Aniket Sir makes complex concepts feel like second nature. I scored 95% in my boards!", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuAgdFGeuHPS-1PNGU23dunBUHXfb7hid_KueA2Mb1Eh_UN91C14w1zCuhEvubkE3txvTlIGaTfWknnxh1rWEOX-XwN-SY-J_M1oy0mJDa--Nxgp51uYGXNxhMk21jtKhQUUQ5_aFXalfxUZn2vHrIVRRLZGrlqYyWbor8-7xxxviIkmsVRUHXvpqz6VBFY5ypWpH44zoPDMzMaFAwfaa_tiPOvMNzexEc6tBpXOICi_9itckOTh_OW4kby2CFTOU9h7WTjLMSp3hUc" },
  { name:"Priya Patel", role:"ADCA Graduate", text:"Completed my ADCA here. The lab facilities are top-notch. I landed my first IT job right after completing the certification.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuD9q00zjDvUlvA6D1cYItqLT0X4CQcPn7LH5TxhGgIaOBFAo0Mc8gYoDATFJrm1PDvc6E9_x8mO7skv6YE-H-vpxZkJZ33bU_TvPonx-VOiNvxnZWWDssz773R7DBnKRJKXa7H9Mc93Gf9iTBQ5aba_xO-vwXo0yK4hQ72e-OKP39Fqfyc84xJOxkAcG8DafCTmWrVBiEypqT6P8CP5O4ShEHqtBApFElMq9YCxdlzjbFJQzZBq80n_EGjjnBDLFWAi-TtvQVhm7qQ" },
  { name:"Aryan Gupta", role:"10th Grade Student", text:"What sets them apart is the discipline. The mock tests really helped me manage time during the actual 10th exams.", img:"https://lh3.googleusercontent.com/aida-public/AB6AXuC8OXnY1HWYpmU0vgrDUI4uKVdNd-4hfFQks1AZOz5-pk7Ihensjh0DDXwWj2C6pd6ba7Z3sXEDC1eJVSviPlbsPvTaprdaVko2bl-l5p7DwbI8luCKkQjKrtFtSup7jzS9d1waIwowJNnGj6lrSGA4SeXj8WY43b0ujYiLky6SCrsxG-E-zHGZjAzBdBwptjoO7RHrH-nxQ8oKc0PtoZIkoV0B-RM8T5US3WhspmDaw6HqphEEJK5iMJXwBG2BpNL9eabzz1iXMF8" },
];

const faqs = [
  { q:"What are the typical batch timings for board exams?", a:"We offer morning (7:00 AM – 10:00 AM) and evening (4:00 PM – 7:00 PM) batches." },
  { q:"Do you provide study materials for computer courses?", a:"Yes, all DCA and ADCA students receive comprehensive digital manuals, exercise sheets, and lifetime access to our online resource portal." },
  { q:"Is there a provision for offline classes?", a:"Absolutely. All our flagship courses are conducted at our modern campus with high-end lab facilities." },
  { q:"Are certifications industry-recognized?", a:"Yes, our DCA and ADCA certifications are valid for both government and private sector placements." },
  { q:"Scholarship options available?", a:"Yes, merit-based and need-based scholarships are available. Contact our counselor for eligibility details." },
];

const navLinks = [
  { icon:"home", label:"Home", active:true },
  { icon:"school", label:"Courses" },
  { icon:"calendar_today", label:"Timetable" },
  { icon:"collections", label:"Gallery" },
  { icon:"info", label:"About" },
  { icon:"contact_support", label:"Contact" },
];

const whyUsPoints = [
  { icon:"psychology", label:"Expert Mentorship", desc:"Personalized guidance tailored to individual learning speeds and academic goals.", bg:"#d5e3ff" },
  { icon:"computer", label:"Modern Labs", desc:"High-performance workstations and high-speed connectivity for seamless digital learning.", bg:"#93f2f2" },
  { icon:"trending_up", label:"Success Methodology", desc:"Proven track record of board toppers and successful professional transitions.", bg:"#ffdbd0" },
  { icon:"verified", label:"Certified Mastery", desc:"Industry-recognized curriculum designed for real-world application and placement.", bg:"#d5e3ff", filled:true },
  { icon:"groups", label:"Limited Batches", desc:"Personalized attention with a focused 15:1 student-teacher ratio.", bg:"#93f2f2" },
  { icon:"schedule", label:"Flexible Hybrid", desc:"Access class recordings and digital notes anytime, anywhere.", bg:"#ffdbd0" },
];

/* ────────────────────────────────────────────────────────────────────────────
   GLOBAL STYLES  (GlobalStyles.jsx)
──────────────────────────────────────────────────────────────────────────── */
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
      @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      :root{
        --primary:#003466;--primary-container:#1a4b84;--primary-fixed:#d5e3ff;--primary-fixed-dim:#a6c8ff;
        --on-primary:#fff;--on-primary-container:#93bcfc;
        --secondary:#006a6a;--secondary-container:#90efef;--secondary-fixed:#93f2f2;--on-secondary:#fff;
        --surface:#f8f9fa;--surface-container:#edeeef;--surface-container-low:#f3f4f5;
        --surface-container-lowest:#fff;--surface-container-high:#e7e8e9;
        --on-surface:#191c1d;--on-surface-variant:#424750;--outline-variant:#c3c6d1;
        --tertiary-fixed:#ffdbd0;
      }
      body{font-family:'DM Sans',sans-serif;background:var(--surface);color:var(--on-surface);overflow-x:hidden;-webkit-font-smoothing:antialiased}
      .fh{font-family:'Manrope',sans-serif}
      .material-symbols-outlined{font-family:'Material Symbols Outlined';font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;display:inline-flex;align-items:center;user-select:none;line-height:1}
      .ns::-webkit-scrollbar{display:none}.ns{-ms-overflow-style:none;scrollbar-width:none}
      .ct{display:flex;transition:transform .7s cubic-bezier(.77,0,.18,1);height:100%}
      .fb{max-height:0;overflow:hidden;transition:max-height .38s cubic-bezier(.4,0,.2,1)}
      .fb.open{max-height:220px}
      .tap:active{transform:scale(.96)}
      @keyframes dIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}
      @keyframes fIn{from{opacity:0}to{opacity:1}}
      .dslide{animation:dIn .28s cubic-bezier(.32,0,.67,0) forwards}
      .ofade{animation:fIn .22s ease forwards}
      @keyframes sUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      .rv{animation:sUp .5s ease both}
      .rv1{animation-delay:.1s}.rv2{animation-delay:.22s}.rv3{animation-delay:.34s}
      @media(min-width:768px){.do{display:flex!important}.mo{display:none!important}}
      @media(max-width:767px){.do{display:none!important}}
    `}</style>
  );
}

/* ── Icon ── */
function Icon({ name, filled=false, size=24, color, style:st={} }) {
  return (
    <span className="material-symbols-outlined" style={{ fontSize:size, fontVariationSettings:filled?"'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24":"'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24", color:color||"inherit", ...st }}>
      {name}
    </span>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   TOP BAR  (TopBar.jsx)
──────────────────────────────────────────────────────────────────────────── */
function TopBar({ onMenuOpen }) {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const h = () => setSc(window.scrollY > 24);
    window.addEventListener("scroll", h, { passive:true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, height:64, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 clamp(16px,4vw,40px)", background: sc?"rgba(255,255,255,.9)":"rgba(255,255,255,.72)", backdropFilter:"blur(20px)", borderBottom: sc?"1px solid rgba(195,198,209,.3)":"1px solid transparent", transition:"all .3s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={onMenuOpen} style={{ width:40, height:40, display:"flex", alignItems:"center", justifyContent:"center", background:"none", border:"none", cursor:"pointer", color:"var(--primary)", marginLeft:-8, borderRadius:10 }}>
          <Icon name="menu" size={26} />
        </button>
        <span className="fh" style={{ fontWeight:800, color:"var(--primary)", fontSize:"clamp(.82rem,2.2vw,1rem)", letterSpacing:"-.01em" }}>ACADEMIC ARCHITECT</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <nav className="do" style={{ display:"none", alignItems:"center", gap:28, marginRight:12 }}>
          {["Courses","About","Contact"].map(l => <a key={l} href="#" style={{ fontFamily:"Manrope,sans-serif", fontWeight:600, fontSize:14, color:"rgba(66,71,80,.75)", textDecoration:"none" }}>{l}</a>)}
        </nav>
        <button className="do tap" style={{ display:"none", background:"none", border:"none", fontFamily:"Manrope,sans-serif", fontWeight:600, fontSize:14, color:"var(--primary)", cursor:"pointer", padding:"8px 14px" }}>Login</button>
        <button className="tap fh" style={{ background:"var(--primary)", color:"#fff", border:"none", fontWeight:700, fontSize:12, letterSpacing:".06em", textTransform:"uppercase", padding:"9px 20px", borderRadius:10, cursor:"pointer", boxShadow:"0 4px 14px rgba(0,52,102,.22)" }}>Enroll Now</button>
      </div>
    </header>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   DRAWER  (Drawer.jsx)
──────────────────────────────────────────────────────────────────────────── */
const DIRECTOR = "https://lh3.googleusercontent.com/aida-public/AB6AXuCw2m-RW6fSPxI_uvojXw9SyVe5JoQ18FUu3dXltvwavkv7WPiPGEJwVvroP4S7hsj4aNiZd2bO6v_nx7rBuM51ivHAGxiTx-fnZjHpKhTR3TujtJro9v5QreeAZ-eEfdrckv5SgpVM2MHIjcMs5M8fPYqfvbFGlITb0kilRtmXuQZp4CeAc-Jy6Z1IgFxKeiRNkvN1c_EtrAhfkQXiPlq6GW-oEnuC7Md07x1rStpUBKUsi1zHfgWy8KVM6jA3ZSnL_3Sm2PaNOk4";
function Drawer({ onClose }) {
  return (
    <div className="ofade" style={{ position:"fixed", inset:0, zIndex:60, background:"rgba(25,28,29,.38)", backdropFilter:"blur(5px)" }} onClick={onClose}>
      <aside className="dslide" onClick={e=>e.stopPropagation()} style={{ position:"fixed", top:0, left:0, bottom:0, width:"clamp(280px,82vw,318px)", background:"#f8f9fa", borderRadius:"0 22px 22px 0", boxShadow:"6px 0 40px rgba(0,52,102,.14)", display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* head */}
        <div style={{ padding:"28px 24px 20px", borderBottom:"1px solid rgba(195,198,209,.25)", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div className="fh" style={{ fontWeight:800, color:"var(--primary)", fontSize:"1.1rem", marginBottom:4 }}>Academy Menu</div>
            <div style={{ fontSize:10, color:"var(--on-surface-variant)", textTransform:"uppercase", letterSpacing:".2em" }}>Digital Curator</div>
          </div>
          <button onClick={onClose} style={{ width:34, height:34, borderRadius:"50%", background:"rgba(0,0,0,.06)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Icon name="close" size={20} color="var(--on-surface-variant)" />
          </button>
        </div>
        {/* nav */}
        <nav style={{ flex:1, overflowY:"auto", padding:"14px 12px" }}>
          {navLinks.map(link => (
            <a key={link.label} href="#" onClick={onClose} style={{ display:"flex", alignItems:"center", gap:14, padding:"13px 16px", borderRadius:12, marginBottom:3, textDecoration:"none", fontFamily:"Manrope,sans-serif", fontWeight:600, fontSize:14, background:link.active?"rgba(0,106,106,.1)":"transparent", color:link.active?"var(--secondary)":"var(--on-surface-variant)" }}>
              <Icon name={link.icon} filled={link.active} size={22} />
              {link.label}
            </a>
          ))}
          <div style={{ padding:"16px 4px 12px", borderTop:"1px solid rgba(195,198,209,.2)", marginTop:8 }}>
            <div style={{ fontSize:10, fontWeight:700, color:"var(--on-surface-variant)", textTransform:"uppercase", letterSpacing:".2em", marginBottom:12, paddingLeft:4 }}>Access Portal</div>
            {[{label:"Student Portal",icon:"login",primary:true},{label:"Enroll Now",icon:"assignment",primary:false}].map(b=>(
              <a key={b.label} href="#" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, padding:"14px 20px", borderRadius:14, fontFamily:"Manrope,sans-serif", fontWeight:700, fontSize:14, textDecoration:"none", marginBottom:10, background:b.primary?"var(--secondary)":"#fff", color:b.primary?"#fff":"var(--primary)", border:b.primary?"none":"1px solid rgba(195,198,209,.4)" }}>
                <Icon name={b.icon} size={20} color={b.primary?"#fff":"var(--secondary)"} />
                {b.label}
              </a>
            ))}
          </div>
        </nav>
        {/* foot */}
        <div style={{ padding:"20px 24px", background:"rgba(195,198,209,.12)", borderTop:"1px solid rgba(195,198,209,.2)" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18 }}>
            <span style={{ fontSize:10, fontWeight:600, color:"var(--on-surface-variant)", textTransform:"uppercase", letterSpacing:".12em" }}>Follow Our Journey</span>
            <div style={{ display:"flex", gap:10 }}>
              {["public","photo_camera","video_library"].map(ic=>(
                <div key={ic} style={{ width:34, height:34, borderRadius:"50%", background:"var(--primary)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                  <Icon name={ic} size={16} color="#fff" />
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <img src={DIRECTOR} alt="Director" style={{ width:40, height:40, borderRadius:"50%", objectFit:"cover" }} />
            <div>
              <div className="fh" style={{ fontWeight:700, color:"var(--primary)", fontSize:13 }}>Aniket Maurya</div>
              <div style={{ fontSize:11, color:"var(--on-surface-variant)" }}>Chief Educator</div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   HERO CAROUSEL  (HeroCarousel.jsx)
──────────────────────────────────────────────────────────────────────────── */
function HeroCarousel() {
  const [cur, setCur] = useState(0);
  useEffect(() => { const t=setInterval(()=>setCur(c=>(c+1)%heroSlides.length),6000); return()=>clearInterval(t); },[]);
  const next=()=>setCur(c=>(c+1)%heroSlides.length);
  const prev=()=>setCur(c=>(c-1+heroSlides.length)%heroSlides.length);
  return (
    <section style={{ position:"relative", overflow:"hidden", height:"clamp(360px,72vw,840px)" }}>
      <div className="ct" style={{ transform:`translateX(-${cur*100}%)` }}>
        {heroSlides.map((sl,i)=>(
          <div key={i} style={{ minWidth:"100%", height:"100%", position:"relative", display:"flex", alignItems:"center" }}>
            <img src={sl.img} alt={sl.badge} style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }} loading={i===0?"eager":"lazy"} />
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right,rgba(0,52,102,.95) 0%,rgba(26,75,132,.48) 100%)" }} />
            <div style={{ position:"relative", zIndex:10, padding:"clamp(24px,6vw,96px)", maxWidth:700 }}>
              <span className="rv rv1 fh" style={{ display:"inline-block", padding:"6px 16px", marginBottom:20, background:"rgba(147,242,242,.14)", color:"#93f2f2", fontSize:11, fontWeight:700, letterSpacing:".2em", textTransform:"uppercase", borderRadius:99, border:"1px solid rgba(147,242,242,.28)" }}>
                {sl.badge}
              </span>
              <h1 className="rv rv2 fh" style={{ color:"#fff", fontSize:"clamp(1.9rem,6vw,4.6rem)", fontWeight:800, lineHeight:1.08, marginBottom:16, textShadow:"0 4px 16px rgba(0,52,102,.2)" }}>
                {sl.title}<br/><span style={{color:"#93f2f2"}}>{sl.highlight}</span>
              </h1>
              <p className="rv rv3" style={{ color:"rgba(213,227,255,.82)", fontSize:"clamp(.88rem,2vw,1.12rem)", lineHeight:1.65, marginBottom:28, fontWeight:300 }}>{sl.sub}</p>
              <div className="rv rv3" style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                <button className="tap fh" style={{ background:"var(--secondary)", color:"#fff", border:"none", padding:"clamp(10px,2vw,14px) clamp(18px,3vw,26px)", borderRadius:12, fontWeight:700, fontSize:"clamp(.82rem,1.8vw,.98rem)", cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
                  {sl.cta1} <Icon name={sl.cta1Icon} size={20} />
                </button>
                <button className="tap fh" style={{ background:"rgba(0,52,102,.65)", color:"#fff", border:"1px solid rgba(255,255,255,.22)", padding:"clamp(10px,2vw,14px) clamp(18px,3vw,26px)", borderRadius:12, fontWeight:700, fontSize:"clamp(.82rem,1.8vw,.98rem)", cursor:"pointer", display:"flex", alignItems:"center", gap:8, backdropFilter:"blur(8px)" }}>
                  Enroll Now <Icon name="edit_note" size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* dots */}
      <div style={{ position:"absolute", bottom:24, left:"50%", transform:"translateX(-50%)", display:"flex", gap:8, zIndex:20 }}>
        {heroSlides.map((_,i)=>(
          <button key={i} onClick={()=>setCur(i)} style={{ width:i===cur?28:10, height:10, borderRadius:99, background:i===cur?"#93f2f2":"rgba(255,255,255,.35)", border:"none", cursor:"pointer", padding:0, transition:"all .32s" }} />
        ))}
      </div>
      {/* arrows */}
      {[{s:"left",fn:prev,ic:"chevron_left"},{s:"right",fn:next,ic:"chevron_right"}].map(({s,fn,ic})=>(
        <button key={s} onClick={fn} style={{ position:"absolute", top:"50%", [s]:"clamp(12px,3vw,28px)", transform:"translateY(-50%)", zIndex:20, width:44, height:44, borderRadius:"50%", background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.2)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", backdropFilter:"blur(8px)" }}>
          <Icon name={ic} size={24} />
        </button>
      ))}
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   PROGRAMS  (Programs.jsx)
──────────────────────────────────────────────────────────────────────────── */
function Programs() {
  const p = "clamp(20px,5vw,80px)";
  return (
    <section style={{ padding:`clamp(40px,8vw,96px) ${p}` }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <p className="fh" style={{ color:"var(--secondary)", fontWeight:700, fontSize:11, letterSpacing:".22em", textTransform:"uppercase", marginBottom:12 }}>Our Offerings</p>
          <h2 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1.5rem,4vw,2.5rem)", marginBottom:10 }}>Crafting Core Competence</h2>
          <div style={{ width:60, height:4, background:"var(--secondary)", borderRadius:99, margin:"0 auto 10px" }} />
          <p style={{ color:"var(--on-surface-variant)", fontSize:14, lineHeight:1.65, maxWidth:420, margin:"0 auto" }}>Tailored educational paths for academic and professional excellence.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"clamp(12px,2vw,20px)" }}>
          {/* Board */}
          <div className="tap" style={{ gridColumn:"span 2", background:"var(--surface-container-high)", borderRadius:22, padding:"clamp(24px,3.5vw,44px)", position:"relative", overflow:"hidden", minHeight:240, display:"flex", flexDirection:"column", justifyContent:"flex-end" }}>
            <span style={{ position:"absolute", top:8, right:8, opacity:.07, fontSize:110, fontFamily:"Material Symbols Outlined", color:"var(--primary)", lineHeight:1 }}>school</span>
            <h3 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1.1rem,3vw,1.7rem)", marginBottom:8 }}>Board Exam Mastery</h3>
            <p style={{ color:"var(--on-surface-variant)", fontSize:14, lineHeight:1.6, maxWidth:480, marginBottom:12 }}>Comprehensive preparation for 10th & 12th Boards. Focused modules covering science, commerce, and humanities.</p>
            {["Daily Practice Sheets","Weekly Mock Assessments","One-on-One Doubt Clearing"].map(item=>(
              <div key={item} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:7 }}>
                <Icon name="check_circle" filled size={18} color="var(--secondary)" />
                <span className="fh" style={{ color:"var(--primary)", fontWeight:600, fontSize:13 }}>{item}</span>
              </div>
            ))}
          </div>
          {/* DCA */}
          <div className="tap" style={{ background:"var(--primary)", borderRadius:18, padding:"clamp(18px,3vw,30px)", color:"#fff", display:"flex", flexDirection:"column", justifyContent:"flex-end", minHeight:170, cursor:"pointer" }}>
            <h4 className="fh" style={{ fontWeight:800, fontSize:"clamp(1rem,2.5vw,1.4rem)", marginBottom:6 }}>DCA</h4>
            <p style={{ color:"rgba(213,227,255,.72)", fontSize:12, marginBottom:12, lineHeight:1.5 }}>Diploma in Computer Applications — start your digital journey.</p>
            <span style={{ color:"#93f2f2", fontWeight:700, fontSize:13, display:"flex", alignItems:"center", gap:4 }}>Learn More <Icon name="north_east" size={14} /></span>
          </div>
          {/* ADCA */}
          <div className="tap" style={{ background:"var(--secondary-container)", borderRadius:18, padding:"clamp(18px,3vw,30px)", display:"flex", flexDirection:"column", justifyContent:"flex-end", minHeight:170, cursor:"pointer", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", bottom:-8, right:-8, opacity:.1 }}><Icon name="terminal" size={80} color="var(--primary)" /></div>
            <h4 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1rem,2.5vw,1.4rem)", marginBottom:6 }}>ADCA</h4>
            <p style={{ color:"var(--on-surface-variant)", fontSize:12, marginBottom:12, lineHeight:1.5 }}>Advanced Diploma — professional level expertise in office automation.</p>
            <span style={{ color:"var(--primary)", fontWeight:700, fontSize:13, display:"flex", alignItems:"center", gap:4 }}>View Curriculum <Icon name="north_east" size={14} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   WHY US  (WhyUs.jsx)
──────────────────────────────────────────────────────────────────────────── */
function WhyUs() {
  return (
    <section style={{ background:"var(--surface-container)", padding:"clamp(40px,8vw,96px) clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <h2 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1.5rem,4vw,2.4rem)", marginBottom:10 }}>Why Choose Us</h2>
          <p style={{ color:"var(--on-surface-variant)", fontSize:14, lineHeight:1.65 }}>We provide the structure, you build the future.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"clamp(13px,2.5vw,20px)" }}>
          {whyUsPoints.map(pt=>(
            <div key={pt.label} className="tap" style={{ background:"#fff", borderRadius:20, padding:"clamp(20px,3vw,32px)", display:"flex", flexDirection:"column", gap:12, border:"1px solid rgba(195,198,209,.18)", boxShadow:"0 2px 10px rgba(0,52,102,.04)" }}>
              <div style={{ width:50, height:50, borderRadius:14, background:pt.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Icon name={pt.icon} filled={pt.filled} size={25} color="var(--primary)" />
              </div>
              <h3 className="fh" style={{ fontWeight:700, color:"var(--primary)", fontSize:".97rem" }}>{pt.label}</h3>
              <p style={{ color:"var(--on-surface-variant)", fontSize:13, lineHeight:1.65 }}>{pt.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   FACULTY  (Faculty.jsx)
──────────────────────────────────────────────────────────────────────────── */
function Faculty() {
  const ref = useRef(null);
  const scroll = d => ref.current?.scrollBy({ left:d*340, behavior:"smooth" });
  return (
    <section style={{ background:"#fff", padding:"clamp(40px,8vw,96px) 0", overflow:"hidden" }}>
      <div style={{ padding:"0 clamp(20px,5vw,80px)", maxWidth:1200, margin:"0 auto 32px", display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:16 }}>
        <div>
          <p className="fh" style={{ color:"var(--secondary)", fontWeight:700, fontSize:11, letterSpacing:".22em", textTransform:"uppercase", marginBottom:8 }}>The Faculty Architects</p>
          <h2 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1.4rem,4vw,2.2rem)" }}>Elite Faculty</h2>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          {[{d:-1,ic:"chevron_left"},{d:1,ic:"chevron_right"}].map(({d,ic})=>(
            <button key={ic} onClick={()=>scroll(d)} style={{ width:44, height:44, borderRadius:"50%", border:"2px solid rgba(0,52,102,.18)", background:"transparent", color:"var(--primary)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <Icon name={ic} size={22} />
            </button>
          ))}
        </div>
      </div>
      <div ref={ref} className="ns" style={{ display:"flex", gap:"clamp(14px,2vw,20px)", overflowX:"auto", padding:"8px clamp(20px,5vw,80px) 24px", scrollSnapType:"x mandatory" }}>
        {teachers.map((t,ti)=>(
          <div key={t.name} style={{ minWidth:"clamp(260px,75vw,310px)", background:"#fff", borderRadius:22, overflow:"hidden", boxShadow:"0 4px 24px rgba(0,52,102,.09)", border:"1px solid rgba(195,198,209,.14)", scrollSnapAlign:"start", flexShrink:0 }}>
            <div style={{ height:"clamp(200px,40vw,250px)", position:"relative", overflow:"hidden" }}>
              <img src={t.img} alt={t.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} loading="lazy" />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,52,102,.7) 0%,transparent 55%)" }} />
              <div style={{ position:"absolute", bottom:14, left:16 }}>
                <div className="fh" style={{ color:"#fff", fontWeight:700, fontSize:"1rem" }}>{t.name}</div>
                <div style={{ color:"rgba(255,255,255,.75)", fontSize:12, marginTop:2 }}>{t.role}</div>
              </div>
              <div style={{ position:"absolute", top:12, right:12, background:"var(--primary)", color:"#fff", padding:"4px 10px", borderRadius:99, fontSize:11, fontWeight:700 }}>{t.exp} Yrs</div>
            </div>
            <div style={{ padding:"18px 20px" }}>
              <p style={{ color:"var(--on-surface-variant)", fontSize:13, lineHeight:1.65, marginBottom:14 }}>{t.desc}</p>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {t.tags.map((tag,i)=>(
                  <span key={tag} style={{ padding:"4px 10px", borderRadius:99, fontSize:11, fontWeight:700, background:(ti+i)%2===0?"var(--primary-fixed)":"var(--secondary-container)", color:(ti+i)%2===0?"var(--primary)":"var(--secondary)" }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   TESTIMONIALS  (Testimonials.jsx)
──────────────────────────────────────────────────────────────────────────── */
function Testimonials() {
  return (
    <section style={{ background:"var(--primary)", padding:"clamp(40px,8vw,96px) clamp(20px,5vw,80px)", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-80, right:-80, width:320, height:320, background:"var(--secondary)", borderRadius:"50%", filter:"blur(120px)", opacity:.2, pointerEvents:"none" }} />
      <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1 }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <h2 className="fh" style={{ color:"#fff", fontWeight:800, fontSize:"clamp(1.5rem,4vw,2.4rem)", marginBottom:10 }}>Success Stories</h2>
          <p style={{ color:"rgba(213,227,255,.65)", fontSize:14 }}>Real stories from students who transformed their academic journey with us.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))", gap:"clamp(14px,2.5vw,22px)" }}>
          {testimonials.map(t=>(
            <div key={t.name} style={{ background:"rgba(255,255,255,.06)", backdropFilter:"blur(12px)", borderRadius:22, padding:"clamp(22px,3vw,32px)", border:"1px solid rgba(255,255,255,.1)", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:12, right:12, opacity:.12 }}><Icon name="format_quote" size={56} color="#fff" /></div>
              <div style={{ display:"flex", gap:3, marginBottom:18 }}>
                {Array(5).fill(0).map((_,i)=><Icon key={i} name="star" filled size={18} color="#93f2f2" />)}
              </div>
              
              <p style={{ color:"rgba(255,255,255,.88)", fontSize:"clamp(.88rem,2vw,1rem)", fontStyle:"italic", lineHeight:1.72, marginBottom:24 }}>"{t.text}"</p>
              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <img src={t.img} alt={t.name} style={{ width:44, height:44, borderRadius:"50%", objectFit:"cover", border:"2px solid rgba(147,242,242,.3)" }} loading="lazy" />
                <div>
                  <div className="fh" style={{ color:"#fff", fontWeight:700, fontSize:".9rem" }}>{t.name}</div>
                  <div style={{ color:"rgba(213,227,255,.58)", fontSize:12, marginTop:3 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   FAQ  (FAQ.jsx)
──────────────────────────────────────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ background:"var(--surface)", padding:"clamp(40px,8vw,96px) clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:780, margin:"0 auto" }}>
        <h2 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1.4rem,4vw,2.2rem)", textAlign:"center", marginBottom:40 }}>Frequently Asked</h2>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {faqs.map((faq,i)=>{
            const isOpen=open===i;
            return (
              <div key={i} style={{ background:"#fff", borderRadius:16, overflow:"hidden", border:"1px solid rgba(195,198,209,.2)", boxShadow:"0 2px 8px rgba(0,52,102,.04)" }}>
                <button onClick={()=>setOpen(isOpen?null:i)} style={{ width:"100%", padding:"clamp(16px,2.5vw,22px) clamp(18px,3vw,26px)", display:"flex", justifyContent:"space-between", alignItems:"center", background:"none", border:"none", cursor:"pointer", textAlign:"left", gap:16 }}>
                  <span className="fh" style={{ fontWeight:700, color:"var(--primary)", fontSize:"clamp(.87rem,2vw,.98rem)", lineHeight:1.4 }}>{faq.q}</span>
                  <div style={{ flexShrink:0, transition:"transform .3s", transform:isOpen?"rotate(45deg)":"rotate(0)" }}>
                    <Icon name="add" size={22} color="var(--secondary)" />
                  </div>
                </button>
                <div className={`fb${isOpen?" open":""}`}>
                  <p style={{ padding:"0 clamp(18px,3vw,26px) clamp(14px,2vw,20px)", color:"var(--on-surface-variant)", fontSize:"clamp(.83rem,1.8vw,.93rem)", lineHeight:1.7 }}>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   INQUIRY FORM  (InquiryForm.jsx)
──────────────────────────────────────────────────────────────────────────── */
const inp = { width:"100%", background:"var(--surface-container-low)", border:"none", borderRadius:12, padding:"clamp(11px,2vw,15px) clamp(13px,2vw,17px)", fontSize:14, color:"var(--on-surface)", outline:"none", fontFamily:"DM Sans,sans-serif" };
const lbl = { display:"block", fontFamily:"Manrope,sans-serif", fontWeight:700, fontSize:11, color:"var(--on-surface-variant)", textTransform:"uppercase", letterSpacing:".12em", marginBottom:8 };
function InquiryForm() {
  const contacts=[{icon:"call",label:"Phone",val:"+91 98765 43210"},{icon:"chat",label:"WhatsApp",val:"+91 91234 56789"},{icon:"mail",label:"Email",val:"info@aniketmaurya.edu"},{icon:"location_on",label:"Location",val:"42 Academy Square, New Delhi"}];
  return (
    <section style={{ background:"var(--surface-container-lowest)", padding:"clamp(40px,8vw,96px) clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"clamp(32px,5vw,60px)", alignItems:"start" }}>
        <div>
          <h2 className="fh" style={{ color:"var(--primary)", fontWeight:800, fontSize:"clamp(1.4rem,3.5vw,2rem)", marginBottom:8 }}>Request Information</h2>
          <p style={{ color:"var(--on-surface-variant)", fontSize:14, lineHeight:1.6, marginBottom:28 }}>Our counselor will reach out within 24 hours.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div><label style={lbl}>Full Name</label><input type="text" placeholder="John Doe" style={inp} /></div>
            <div><label style={lbl}>Mobile Number</label><input type="tel" placeholder="+91 00000 00000" style={inp} /></div>
            <div><label style={lbl}>Email Address</label><input type="email" placeholder="john@example.com" style={inp} /></div>
            <div>
              <label style={lbl}>Course Interest</label>
              <select style={{ ...inp, appearance:"none" }}>
                <option>Class 10th Boards</option><option>Class 12th Boards</option>
                <option>DCA (Basic Computer)</option><option>ADCA (Advanced Computer)</option>
              </select>
            </div>
            <div><label style={lbl}>Your Question</label><textarea rows={3} placeholder="How can we help you?" style={{ ...inp, resize:"vertical" }} /></div>
            <button className="tap fh" style={{ width:"100%", background:"var(--primary)", color:"#fff", border:"none", borderRadius:14, padding:"clamp(13px,2vw,17px) 24px", fontWeight:800, fontSize:13, letterSpacing:".1em", textTransform:"uppercase", cursor:"pointer", boxShadow:"0 8px 24px rgba(0,52,102,.22)" }}>Submit Inquiry</button>
          </div>
          {/* Quick icons */}
          <div style={{ marginTop:32, background:"var(--surface-container)", borderRadius:20, padding:"clamp(18px,3vw,26px)", textAlign:"center" }}>
            <div className="fh" style={{ fontWeight:700, color:"var(--primary)", fontSize:"1rem", marginBottom:6 }}>Still Need Help?</div>
            <p style={{ color:"var(--on-surface-variant)", fontSize:13, marginBottom:16 }}>Contact our direct support channels.</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
              {[{icon:"chat",bg:"rgba(16,185,129,.12)",c:"#047857",label:"WhatsApp"},{icon:"call",bg:"rgba(59,130,246,.12)",c:"#1d4ed8",label:"Phone"},{icon:"mail",bg:"rgba(239,68,68,.12)",c:"#b91c1c",label:"Email"}].map(q=>(
                <a key={q.label} href="#" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, textDecoration:"none" }}>
                  <div style={{ width:50, height:50, borderRadius:"50%", background:q.bg, color:q.c, display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name={q.icon} size={22} /></div>
                  <span className="fh" style={{ fontSize:11, fontWeight:700, color:"var(--on-surface-variant)" }}>{q.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* Contact panel */}
        <div style={{ background:"var(--primary)", borderRadius:26, padding:"clamp(28px,4vw,44px)", color:"#fff", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:-60, right:-60, width:200, height:200, background:"var(--secondary)", borderRadius:"50%", filter:"blur(80px)", opacity:.3 }} />
          <h3 className="fh" style={{ fontWeight:800, fontSize:"clamp(1.3rem,3vw,1.7rem)", marginBottom:32, position:"relative", zIndex:1 }}>Get in Touch</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:24, position:"relative", zIndex:1 }}>
            {contacts.map(c=>(
              <div key={c.label} style={{ display:"flex", alignItems:"flex-start", gap:18 }}>
                <div style={{ width:44, height:44, background:"rgba(255,255,255,.12)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Icon name={c.icon} size={22} color="#fff" /></div>
                <div>
                  <div style={{ fontSize:10, fontWeight:700, color:"rgba(213,227,255,.6)", textTransform:"uppercase", letterSpacing:".14em", marginBottom:4 }}>{c.label}</div>
                  <div style={{ fontWeight:600, fontSize:".93rem" }}>{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   FOOTER  (Footer.jsx)
──────────────────────────────────────────────────────────────────────────── */
function Footer() {
  const explore=["Programs","Success Stories","Faculty","Gallery"];
  const support=["Contact Us","Privacy Policy","Terms of Service","FAQ"];
  const lkS = { color:"rgba(203,213,225,.52)", fontSize:13, marginBottom:12, cursor:"pointer", display:"block", textDecoration:"none" };
  return (
    <footer style={{ background:"#001e40", padding:"clamp(48px,8vw,80px) clamp(20px,5vw,80px) 32px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:"clamp(28px,4vw,48px)", marginBottom:48 }}>
        <div>
          <div className="fh" style={{ fontWeight:800, color:"#fff", fontSize:"1rem", marginBottom:12 }}>ACADEMIC ARCHITECT</div>
          <p style={{ color:"rgba(203,213,225,.6)", fontSize:12, lineHeight:1.72, marginBottom:20 }}>Empowering students with industry-recognized curriculum and personalized mentorship for a brighter future.</p>
          <div style={{ display:"flex", gap:10 }}>
            {["public","photo_camera","video_library"].map(ic=>(
              <div key={ic} style={{ width:34, height:34, borderRadius:"50%", background:"rgba(255,255,255,.08)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                <Icon name={ic} size={16} color="#fff" />
              </div>
            ))}
          </div>
        </div>
        <div><div className="fh" style={{ color:"#fff", fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:".16em", marginBottom:18 }}>Explore</div>{explore.map(l=><a key={l} href="#" style={lkS}>{l}</a>)}</div>
        <div><div className="fh" style={{ color:"#fff", fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:".16em", marginBottom:18 }}>Support</div>{support.map(l=><a key={l} href="#" style={lkS}>{l}</a>)}</div>
        <div>
          <div className="fh" style={{ color:"#fff", fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:".16em", marginBottom:18 }}>Newsletter</div>
          <p style={{ color:"rgba(203,213,225,.52)", fontSize:12, marginBottom:14, lineHeight:1.6 }}>Get academic insights and updates.</p>
          <div style={{ display:"flex", borderRadius:10, overflow:"hidden" }}>
            <input type="email" placeholder="Email address" style={{ flex:1, background:"rgba(255,255,255,.07)", border:"none", padding:"10px 14px", fontSize:12, color:"#fff", outline:"none", fontFamily:"DM Sans,sans-serif" }} />
            <button style={{ background:"var(--secondary)", border:"none", padding:"10px 16px", color:"#fff", fontFamily:"Manrope,sans-serif", fontWeight:700, fontSize:12, cursor:"pointer" }}>Join</button>
          </div>
        </div>
      </div>
      <div style={{ maxWidth:1200, margin:"0 auto", paddingTop:24, borderTop:"1px solid rgba(255,255,255,.07)", textAlign:"center" }}>
        <p style={{ color:"rgba(203,213,225,.3)", fontSize:11, letterSpacing:".1em", textTransform:"uppercase" }}>© 2024 Academic Architect Academy. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   BOTTOM NAV  (BottomNav.jsx)
──────────────────────────────────────────────────────────────────────────── */
const bottomTabs=[{icon:"home",label:"Home"},{icon:"menu_book",label:"Courses"},{icon:"event_note",label:"Schedule"},{icon:"account_circle",label:"Profile"}];
function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:50, display:"flex", justifyContent:"space-around", alignItems:"center", padding:"8px 0", background:"rgba(255,255,255,.92)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(195,198,209,.22)", boxShadow:"0 -4px 20px rgba(0,52,102,.06)", borderRadius:"22px 22px 0 0" }}>
      {bottomTabs.map(tab=>{
        const active=activeTab===tab.label;
        return (
          <button key={tab.label} onClick={()=>setActiveTab(tab.label)} style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:3, padding:"6px 16px", background:active?"rgba(0,106,106,.1)":"transparent", borderRadius:13, border:"none", cursor:"pointer", color:active?"var(--secondary)":"rgba(66,71,80,.5)", transition:"all .18s", minWidth:56 }}>
            <Icon name={tab.icon} filled={active} size={23} color="inherit" />
            <span style={{ fontSize:10, fontFamily:"Manrope,sans-serif", fontWeight:600 }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   APP  (App.jsx)  ← Root assembler
──────────────────────────────────────────────────────────────────────────── */
export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab]   = useState("Home");
  const [isMobile, setIsMobile]     = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  return (
    <>
      <GlobalStyles />
      <TopBar onMenuOpen={() => setDrawerOpen(true)} />
      {drawerOpen && <Drawer onClose={() => setDrawerOpen(false)} />}
      <main style={{ paddingTop: 64, paddingBottom: isMobile ? 72 : 0 }}>
        <HeroCarousel />
        <Programs />
        <WhyUs />
        <Faculty />
        <Testimonials />
        <FAQ />
        <InquiryForm />
      </main>
      <Footer />
      {isMobile && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />}
    </>
  );
}
