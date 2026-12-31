// ─── InquiryForm.jsx ─────────────────────────────────────────────
import { Icon } from "./GlobalStyles";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import { useState } from "react";


const inputStyle = {
  width: "100%",
  background: "var(--surface-container-low)",
  border: "none",
  borderRadius: 12,
  padding: "clamp(12px, 2vw, 16px) clamp(14px, 2vw, 18px)",
  fontSize: 14,
  color: "var(--on-surface)",
  outline: "none",
  fontFamily: "DM Sans, sans-serif",
  transition: "box-shadow 0.18s",
  border: "1px solid rgba(195,198,209,0.6)",
};

const labelStyle = {
  display: "block",
  fontFamily: "Manrope, sans-serif",
  fontWeight: 700,
  fontSize: 11,
  color: "var(--on-surface-variant)",
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  marginBottom: 8,
};

export function InquiryForm() {
  const S = {
    section: {
      background: "var(--surface-container-lowest)",
      padding: "clamp(40px, 8vw, 96px) clamp(20px, 5vw, 80px)",
    },

    inner: {
      maxWidth: 1100,
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "clamp(32px, 5vw, 64px)",
      alignItems: "stretch",
    },

    h2: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      color: "var(--primary)",
      fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
      marginBottom: 8,
    },

    formSub: {
      color: "var(--on-surface-variant)",
      fontSize: 14,
      lineHeight: 1.6,
      marginBottom: 28,
    },

    fieldGroup: {
      display: "flex",
      flexDirection: "column",
      gap: 18,
    },

    submitBtn: {
      width: "100%",
      background: "var(--primary)",
      color: "#fff",
      border: "none",
      borderRadius: 14,
      padding: "clamp(14px,2vw,18px) 24px",
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      cursor: "pointer",
      boxShadow: "0 8px 24px rgba(0,52,102,0.22)",
      transition: "transform 0.15s",
    },

    /* PANEL */
    panel: {
      background: "var(--primary)",
      borderRadius: 26,
      padding: "clamp(28px, 4vw, 44px)",
      color: "#fff",
      position: "relative",
      overflow: "hidden",

      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between", // 🔥 keeps bottom section pinned
    },

    panelGlow: {
      position: "absolute",
      top: -60,
      right: -60,
      width: 200,
      height: 200,
      background: "var(--secondary)",
      borderRadius: "50%",
      filter: "blur(80px)",
      opacity: 0.3,
    },

    panelH3: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 800,
      fontSize: "clamp(1.3rem, 3vw, 1.7rem)",
      marginBottom: 32,
      position: "relative",
      zIndex: 1,
    },

    contactList: {
      display: "flex",
      flexDirection: "column",
      gap: 24,
      position: "relative",
      zIndex: 1,
    },

    contactRow: {
      display: "flex",
      alignItems: "flex-start",
      gap: 18,
    },

    contactIcon: {
      width: 44,
      height: 44,
      background: "rgba(255,255,255,0.12)",
      borderRadius: 12,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },

    contactLabel: {
      fontSize: 10,
      fontWeight: 700,
      color: "rgba(213,227,255,0.6)",
      textTransform: "uppercase",
      letterSpacing: "0.14em",
      marginBottom: 4,
    },

    contactVal: {
      fontWeight: 600,
      fontSize: "0.95rem",
    },

    /* QUICK SECTION (BOTTOM) */
    quickWrapper: {
      marginTop: 32,
      paddingTop: 20,
      borderTop: "1px solid rgba(255,255,255,0.15)",
    },

    quickHead: {
      fontFamily: "Manrope, sans-serif",
      fontWeight: 700,
      color: "#fff",
      fontSize: "1rem",
      marginBottom: 6,
    },

    quickSub: {
      color: "rgba(255,255,255,0.7)",
      fontSize: 13,
      marginBottom: 16,
    },

    quickRow: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 16,
    },

    quickItem: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      textDecoration: "none",
      transition: "transform 0.2s",
    },

    quickCircle: (bg, color) => ({
      width: 50,
      height: 50,
      borderRadius: "50%",
      background: bg,
      color: color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "transform 0.2s",
    }),

    quickLabel: {
      fontSize: 11,
      fontWeight: 700,
      color: "rgba(255,255,255,0.85)",
      fontFamily: "Manrope, sans-serif",
    },
  };

  const contacts = [
    { icon: "call", label: "Phone", val: "+91 82104 04899" },
    { icon: "chat", label: "WhatsApp", val: "+91 82104 04899 " },
    { icon: "mail", label: "Email", val: "vecdb2016@gmail.com" },
    { icon: "location_on", label: "Location", val: "Jagdev Chowk, Kushwaha Colony, Dulhin Bazar, Patna, Bihar – 801102" },
  ];

  // ✅ FORM SETUP
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  // ✅ SUBMIT FUNCTION (EMAILJS CONNECTED)
  const onSubmit = (data) => {
    setLoading(true);

    const payload = {
      ...data,
      time: new Date().toLocaleString(),
    };

    // for producation 
    //     emailjs.send(
    //   process.env.REACT_APP_EMAILJS_SERVICE_ID,
    //   process.env.REACT_APP_EMAILJS_ENQUIRY_TEMPLATE_ID,
    //   payload,
    //   process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    // )

    emailjs.send(
      "service_zs374jd",     // ✅ your service ID
      "template_lx8pv43",    // 🔴 REPLACE THIS
      payload,
      "72tTA1bd6FTfqGNzV"      // 🔴 REPLACE THIS
    )
      .then(() => {
        alert("Message sent successfully!");
        reset(); // clear form
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message");
        setLoading(false);
      });
  };

  return (
    <section style={S.section}>
      <div style={S.inner}>

        <div>
          <h2 style={S.h2}>Request Information</h2>
          <p style={S.formSub}>
            Our counselor will reach out within 24 hours.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} style={S.fieldGroup}>

            {/* NAME */}
            <div>
              <input
                style={inputStyle}
                placeholder="Full Name"
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 3, message: "Minimum 3 characters" },
                })}
              />
              <p style={{ color: "red" }}>{errors.name?.message}</p>
            </div>

            {/* PHONE */}
            <div>
              <input
                style={inputStyle}
                placeholder="Mobile Number"
                {...register("phone", {
                  required: "Phone is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter valid 10-digit number",
                  },
                })}
              />
              <p style={{ color: "red" }}>{errors.phone?.message}</p>
            </div>

            {/* EMAIL */}
            <div>
              <input
                style={inputStyle}
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email",
                  },
                })}
              />
              <p style={{ color: "red" }}>{errors.email?.message}</p>
            </div>

            {/* MESSAGE */}
            <div>
              <textarea
                style={inputStyle}
                rows={3}
                placeholder="Your Question"
                {...register("message", {
                  required: "Message is required",
                  minLength: { value: 10, message: "Minimum 10 characters" },
                })}
              />
              <p style={{ color: "red" }}>{errors.message?.message}</p>
            </div>

            {/* BUTTON */}
            <button type="submit" style={S.submitBtn} disabled={loading}>
              {loading ? "Sending..." : "Submit Inquiry"}
            </button>

          </form>
        </div>

        {/* CONTACT PANEL */}
        <div id="contact" style={S.panel}>
          <div style={S.panelGlow} />

          <div>

            <h3 style={S.panelH3}>Get in Touch</h3>

            <div style={S.contactList}>
              {contacts.map((c) => (
                <div key={c.label} style={S.contactRow}>
                  <div style={S.contactIcon}>
                    <Icon name={c.icon} size={22} color="#fff" />
                  </div>
                  <div>
                    <div style={S.contactLabel}>{c.label}</div>
                    <div style={S.contactVal}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ ALWAYS STICKS TO BOTTOM */}
          <div style={S.quickWrapper}>
            <div style={S.quickHead}>Still Need Help?</div>
            <div style={S.quickSub}>
              Contact our direct support channels.
            </div>

            <div style={S.quickRow}>

              <a
                href="https://wa.me/918210404899?text=Hi%20I%20am%20interested%20in%20your%20courses"
                target="_blank"
                rel="noopener noreferrer"
                style={S.quickItem}
              >
                <div style={S.quickCircle("rgba(16,185,129,0.15)", "#10b981")}>
                  <Icon name="chat" size={20} />
                </div>
                <span style={S.quickLabel}>WhatsApp</span>
              </a>


              <a
                href="tel:+918210404899"
                style={S.quickItem}
              >
                <div style={S.quickCircle("rgba(59,130,246,0.15)", "#3b82f6")}>
                  <Icon name="call" size={20} />
                </div>
                <span style={S.quickLabel}>Phone</span>
              </a>


              <a
                href="mailto:vecdb2016@gmail.com?subject=Course%20Enquiry&body=Hi%20I%20want%20details%20about%20your%20courses"
                style={S.quickItem}
              >
                <div style={S.quickCircle("rgba(239,68,68,0.15)", "#ef4444")}>
                  <Icon name="mail" size={20} />
                </div>
                <span style={S.quickLabel}>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}