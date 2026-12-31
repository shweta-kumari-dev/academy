// // src/data.js — Enrollment page content

// // ─── PAGE HERO ────────────────────────────────────────────────────────────────
// export const enrollmentHero = {
//   title: "Enroll at",
//   highlight: "Aniketmaurya Academy.",
//   subtitle:
//     "Precision in pedagogy. Excellence in execution. Begin your academic journey with a structured approach to learning.",
// };

// // ─── COURSE OPTIONS (radio buttons) ──────────────────────────────────────────
// export const courseOptions = [
//   { value: "junior",  label: "Junior (Class 5–9)" },
//   { value: "10th",    label: "10th Grade" },
//   { value: "12th",    label: "12th Grade" },
//   { value: "DCA",     label: "DCA" },
//   { value: "ADCA",    label: "ADCA" },
//   { value: "other",   label: "Other / Not Sure" },
// ];

// // ─── WHY CHOOSE US (sidebar card) ────────────────────────────────────────────
// export const whyChoose = {
//   title: "Why choose Aniketmaurya?",
//   img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYGA28DfxGFNFMUHKyEC_RfNogY0RJe-zHEIfJPI3Azn3Akrn9JTN_6fWGNTG9Iip917JWVm7WDQIDsOjhA09GVbO-mOyLck1PNbk1-5E1ipNx5_NvK9ZYBXVGxzIeH_d4pmdPfV0FrNTz48Wuw4VdElErvS41saq1L9T3Qk9ND_t8RAjL8YR_ggT-07qz_rLlYxcz3fFt1xEJmDC6BXU42f73BbbzVbc31LPClAiAYlt_iK9FEhItKIYy3Bxb6sDFsAuNSc2MAXc",
//   imageAlt: "Clean minimal library study space with soft natural lighting",
//   points: [
//     { icon: "verified_user", filled: true, text: "Industry-Standard DCA & ADCA certification." },
//     { icon: "architecture",  filled: false, text: "Structured curriculum designed for logical flow." },
//     { icon: "history_edu",   filled: false, text: "Expert mentorship for board preparations." },
//   ],
// };

// // ─── NEXT STEPS CARD ─────────────────────────────────────────────────────────
// export const nextSteps = {
//   title: "Next Steps",
//   icon: "info",
//   body: "Upon submission, our admissions council will review your profile. You will receive a follow-up email within 24 hours regarding the next phase of the enrollment architecture.",
// };

// // ─── LOCATION ─────────────────────────────────────────────────────────────────
// // export const location = {
// //   address: "123 Scholastic Plaza,\nTech Enclave, Varanasi,\nUttar Pradesh, 221005",
// //   hours: [
// //     { icon: "calendar_today", text: "Monday – Saturday" },
// //     { icon: "schedule",       text: "08:00 AM – 09:00 PM" },
// //   ],
// //   mapImg: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.633179567223!2d84.8573279!3d25.383607599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d4deb0fe4c2dd%3A0x300026f2dcc13413!2sVERMA%20EDUCATION%20%26%20COMPUTER%20CENTRE%20(V.E.%26%20C.C)!5e0!3m2!1sen!2sin!4v1775368846323!5m2!1sen!2sin"",
// //   mapsUrl: "https://maps.app.goo.gl/iBi8FvFwjfb8iogV8",
// //   markerLabel: "Aniketmaurya Academy",
// // };

// export const location = {
//   address: "Gupta Gali, Dulhin Bazar, Bihar 801102",
//   hours: [
//     { icon: "calendar_today", text: "Monday – Saturday" },
//     { icon: "schedule", text: "08:00 AM – 09:00 PM" },
//   ],
//   mapEmbed:
//     "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.633179567223!2d84.8573279!3d25.383607599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d4deb0fe4c2dd%3A0x300026f2dcc13413!2sVERMA%20EDUCATION%20%26%20COMPUTER%20CENTRE%20(V.E.%26%20C.C)!5e0!3m2!1sen!2sin!4v1775368846323!5m2!1sen!2sin",
//   mapsUrl: "https://maps.app.goo.gl/iBi8FvFwjfb8iogV8",
//   markerLabel: "Aniketmaurya Academy",
// };





// src/data.js — Enrollment page content (FIXED)

// ─── PAGE HERO ────────────────────────────────────────────────────────────────
export const enrollmentHero = {
  title: "Enroll Now at",
  highlight: "Our Institute",
  subtitle:
    "Start your learning journey with expert guidance in academic subjects and computer courses.",
};


// ─── COURSE OPTIONS ──────────────────────────────────────────────────────────
export const courseOptions = [
  { value: "junior", label: "Class 6–9" },
  { value: "10th", label: "Class 10" },
  { value: "11th", label: "Class 11 & 12" },
  // { value: "12th", label: "Class 12" },
  { value: "DCA", label: "DCA (Diploma in Computer Applications)" },
  { value: "ADCA", label: "ADCA (Advanced Diploma)" },
  { value: "other", label: "Not Sure / Need Guidance" },
];


// ─── WHY CHOOSE US ───────────────────────────────────────────────────────────
export const whyChoose = {
  title: "Why Choose Us?",
  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYGA28DfxGFNFMUHKyEC_RfNogY0RJe-zHEIfJPI3Azn3Akrn9JTN_6fWGNTG9Iip917JWVm7WDQIDsOjhA09GVbO-mOyLck1PNbk1-5E1ipNx5_NvK9ZYBXVGxzIeH_d4pmdPfV0FrNTz48Wuw4VdElErvS41saq1L9T3Qk9ND_t8RAjL8YR_ggT-07qz_rLlYxcz3fFt1xEJmDC6BXU42f73BbbzVbc31LPClAiAYlt_iK9FEhItKIYy3Bxb6sDFsAuNSc2MAXc",
  imageAlt: "Students studying",
  points: [
    {
      icon: "school",
      filled: true,
      text: "Experienced teachers for academic and computer courses.",
    },
    {
      icon: "computer",
      filled: false,
      text: "Practical training in DCA, ADCA, and Tally.",
    },
    {
      icon: "groups",
      filled: false,
      text: "Small batch size with personal attention.",
    },
  ],
};


// ─── NEXT STEPS ──────────────────────────────────────────────────────────────
export const nextSteps = {
  title: "Next Steps",
  icon: "info",
  body:
    "After submitting your inquiry, our team will contact you shortly to guide you about courses, fees, and admission process.",
};


// ─── LOCATION ────────────────────────────────────────────────────────────────
export const location = {
  address: "Gupta Gali, Dulhin Bazar, Bihar 801102",
  hours: [
    { icon: "calendar_today", text: "Monday – Saturday" },
    { icon: "schedule", text: "08:00 AM – 09:00 PM" },
  ],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.633179567223!2d84.8573279!3d25.383607599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d4deb0fe4c2dd%3A0x300026f2dcc13413!2sVERMA%20EDUCATION%20%26%20COMPUTER%20CENTRE%20(V.E.%26%20C.C)!5e0!3m2!1sen!2sin!4v1775368846323!5m2!1sen!2sin",
  mapsUrl: "https://maps.app.goo.gl/iBi8FvFwjfb8iogV8",
  markerLabel: "Verma Education Center",
};