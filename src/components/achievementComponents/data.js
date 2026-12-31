// // src/data.js
// // ─── All Achievements page content ───────────────────────────────────────────

// // ─── HERO ─────────────────────────────────────────────────────────────────────
// export const achievementsHero = {
//   badge: "Academic Excellence",
//   title: "Celebrating Excellence:",
//   titleHighlight: "Our Student Achievements",
//   subtitle:
//     "At Aniketmaurya Coaching Center, results are more than just numbers; they are the foundation of futures. We are committed to shaping the architects of tomorrow through rigorous mentorship and unwavering support.",
//   cta1: "Explore Success Stories",
//   cta2: "Enroll for 2025",
// };

// // ─── STATS RIBBON ─────────────────────────────────────────────────────────────
// export const achievementStats = [
//   { value: "500+",  label: "Board Toppers",        color: "text-primary" },
//   { value: "100%",  label: "Computer Pass Rate",   color: "text-secondary" },
//   { value: "10+",   label: "Years of Success",     color: "text-primary" },
// ];

// // ─── BOARD TOPPERS ────────────────────────────────────────────────────────────
// export const boardToppers = [
//   {
//     name: "Rahul Sharma",
//     board: "CBSE",
//     class: "Class X",
//     percent: "98.4%",
//     score: "492/500",
//     rollNo: "2261048",
//     schoolCode: "60542",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDloQc00elSB2nTaBa1KCaQ_W69VcMdSHkmqz6RkjVfcv2fy8rpDmqnVKBXAvZOw7HjuLWArJ2rklK8HYiyy_WPlUfJn1H8hXLJf8YOz4dcRO1kXW60ZNLlCLSJadapjWP3vNuUAh3taNYFcJlBg57BP_SUyuLuybmJgDxB3BBIn7h5Yf8BZb-f45RDWvG1LokhW63UWYeg9704sWx7SJ-98rkMFb7_29bcikIaiqFaGGjBSoGuje0wKZRIH7lZ2dZqauyhd_-U-BY",
//   },
//   {
//     name: "Ishaan Malhotra",
//     board: "CBSE",
//     class: "Class XII",
//     percent: "97.5%",
//     score: "487/500",
//     rollNo: "1189204",
//     schoolCode: "71203",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9tg-lenXo2R0JU7lrjflXb3uzv2GrklYJigeWzHeQgkh4mNG3_g5KUG0zTc0C_87bxsiAh36VbPEPLbV7fPEpM6irSoYZ0HgLHWurOiF6yRbljzmlE6cVjBgBeVF-Qbbnf1pO6P048zx3Pu4zMpp4s7lMhfd5kd7u9wjEB0AySj2QgxRyNP1vi3wGcrfBLjeXrUH0-5w8bEQ03Nx2ibfbvXrnfyrbiAL5n4gob5hixVk2kLRQ30LlzAC1Y88cMzau-jW-mEQMmQ0",
//   },
//   {
//     name: "Aditi Verma",
//     board: "ICSE",
//     class: "Class X",
//     percent: "97.8%",
//     score: "489/500",
//     rollNo: "5829104",
//     schoolCode: "IC-042",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_OL7HqVeiZiAsR-IaPCTaV-JIV-Te20mgpZ0GuUblqcpPo_ZtoYhhSC4D1XUrZ0GytWjRmYRxsobz1cQSHxRNvEIr3y2TkOBLyd8g6DPWGlD_QOB9_OG2s3z5I3kHkR7YTHkBIYjUvlr0NCIP8wt-Zdc1NDv3B-N7O4n4l2qBd5uegL9-WW5NGzBr_QvSs-BIRwVrtWpXtYSt-hI5SNenzWZRjDAlFR--8tN-HjlRJcUVs4X5p3LEg6V4cx_v-xFA9RfeQ0MThbA",
//   },
//   {
//     name: "Sanya Gupta",
//     board: "UP BOARD",
//     class: "Class XII",
//     percent: "95.2%",
//     score: "476/500",
//     rollNo: "0984122",
//     schoolCode: "UP-901",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgasW102jPyserIgUirGdyAbUAvf1HfoaRa6mu-EXg1NHl1FvrrGukYkHhL3I1Go55L45tXK4Id27Zt2tp6AAeKr79SszD1n3upXZwwwf51fH5HmUNP2E_jayqq0fwlrG4nTvNG7JUNwYGdbWOj0J-NfJ6921m9XjsaiF4TJVHIEH1iDwJ7P3c9Pz7vI_B8vY0fHHKk76U7jNw1EBJ8vqclpDnEBotpBACg5f-NCUGC87sCM1P-FaXYUWFjDqyQ5yjEHo-tMpv1fw",
//   },
//   {
//     name: "Kunal Mehta",
//     board: "ICSE",
//     class: "Class X",
//     percent: "98.9%",
//     score: "494.5/500",
//     rollNo: "3345109",
//     schoolCode: "IC-115",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtDHCBmZwiDvrRL8Vt85qMNYlyAQBlH87y8C5XkKi0mM0ifEjl5j-bUWpPXYbmKY3jw_48cjACypUVih_xmBLe9mHZIbp_C4zQG2v5rbd1PEISBbwe6jjBDdUXawO9gEMs0fjqL5RnQ1lTKSeqitnhma6IuYr6fyVNMOMIlwZ6BPQnPEENOHsLltkZX3fSHRK_rRKZ9q5dr-Fp5fEtgcY-HTFJqYIcFea6JURfEEYLPBewzPGvtDJjzJur26dzVdWHLAOx_JHCk5E",
//   },
//   {
//     name: "Rohan Deshmukh",
//     board: "CBSE",
//     class: "Class XII",
//     percent: "96.8%",
//     score: "484/500",
//     rollNo: "8842103",
//     schoolCode: "CB-442",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQuFI25QdAyO2YPB75cnFVMGlOepSgkkRd8VBa7nRe8_MWF-eSoRO-L27P7suUsnWDX65d4VqqAHWMJfwgazyFq3ap7UZxOgXYUFlRkJzJ8rXBhkKQcSd0fwWtmNktJFX1QsHRy0nPaQHrfqXc_L-SDYyqPLg7guJwcIr8cYVzjvCduskko1b1HWnqigbrvz8FHmoeuvCA9rnWuyZMPaDvMiAQK2djVF4hT9dx3WGdrw90agCH8KnzkleaFlEdBl-OWu1Jo86TYIQ",
//   },
//   {
//     name: "Ananya Singh",
//     board: "UP BOARD",
//     class: "Class X",
//     percent: "97.2%",
//     score: "486/500",
//     rollNo: "4567891",
//     schoolCode: "UP-702",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOE-v_LZI0YZKiqYnq9XNqpl2T8mUsh3UQEd0MPRCu4sge5oSoUdzKRT6ZmdajvdsNzqu_f8cea5yAEdPVPM87CEm0jJn3RyH_iq5NI7N8RLM3Z1KE6-kQqOFwSCvuYk_aXWPAEosNQhsK6-70N26YiJ_C4QhQOFYFOJjhKso0TkFq_OjcZkM-M1djOokpgs7s4yxXWy1LBA4CT5SnBPFKnQNxkIESwMfS3fgopvjGHMkfPVG9exL1JmPxC76Tn2FH6BB7M1NWZwo",
//   },
//   {
//     name: "Aryan Khanna",
//     board: "CBSE",
//     class: "Class XII",
//     percent: "94.5%",
//     score: "472.5/500",
//     rollNo: "5561022",
//     schoolCode: "CB-109",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoNJS12v-5cPvQM4nBgv84vL3qlbeMlHj5ssn_Iz1Z7_HEYZQhWOEg_UuCMVAjl4QJuyBkhOgMDNODLsvqL4I62wiylqEPGQT3U1CSHL7OcYjFxO_k9nxm_zOBMRvdClcQki3zxXmGqpYaFSuxWv3d1nmlnTq3B_IjsyJeWBeRFqlXYzEXvFRtwCvHcgI0dnp7Spx1a6FrGcFxZgn3tnS9Uc7vQm2VcRso1AKwgPCXtHcKKD6LFWU1Nb1k2znn767yEmbXvVDl4ls",
//   },
// ];

// // ─── DCA / ADCA DISTINCTION ───────────────────────────────────────────────────
// export const computerDistinction = {
//   heading: "Masters of the Digital Domain",
//   description:
//     "Our Computer Science department prides itself on producing industry-ready professionals. These high achievers have demonstrated exceptional skill in DCA (Diploma in Computer Applications) and ADCA (Advanced Diploma in Computer Applications).",
//   merits: [
//     {
//       icon: "workspace_premium",
//       iconBg: "bg-secondary-container",
//       iconColor: "text-on-secondary-container",
//       borderColor: "border-secondary",
//       title: "DCA Merit List",
//       desc: "12 Students achieved Grade 'A+' with 95% average.",
//     },
//     {
//       icon: "code",
//       iconBg: "bg-primary-fixed",
//       iconColor: "text-primary",
//       borderColor: "border-primary",
//       title: "ADCA Distinction",
//       desc: "Top performers proficient in Advanced Web Development.",
//     },
//   ],
//   featuredStudents: [
//     {
//       name: "Karan Joshi",
//       role: "ADCA Topper",
//       quote: "The hands-on training here was a game changer for my career.",
//       score: "99/100",
//       scoreLabel: "In Database Management",
//       scorePercent: 99,
//       theme: "dark", // bg-primary card
//       img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtDHCBmZwiDvrRL8Vt85qMNYlyAQBlH87y8C5XkKi0mM0ifEjl5j-bUWpPXYbmKY3jw_48cjACypUVih_xmBLe9mHZIbp_C4zQG2v5rbd1PEISBbwe6jjBDdUXawO9gEMs0fjqL5RnQ1lTKSeqitnhma6IuYr6fyVNMOMIlwZ6BPQnPEENOHsLltkZX3fSHRK_rRKZ9q5dr-Fp5fEtgcY-HTFJqYIcFea6JURfEEYLPBewzPGvtDJjzJur26dzVdWHLAOx_JHCk5E",
//     },
//     {
//       name: "Megha Roy",
//       role: "DCA Gold Medalist",
//       quote: "Architecting the future through digital literacy.",
//       badge: "Full-Stack Certified",
//       badgeDesc: "Specialization in Modern Frameworks",
//       theme: "light",
//       img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqiJTXNiSOD238qyJ3IG3NX0idWWG5Q1IyHjZpqz9wwPkk9H7tH5sJcKKBqynPzbGV2yprIQ_rCbpVeg9iAJx5d0uwWNVsuDPZ391Auk53D1h7RIlnnG1pukdkHH6SyT_s-ZInD08r_R9NsPnQXHSwwF9TIyPaFwZRi03_iEZqTeCW0bR140AUB8Mdn_wnijsZ_9MF-f1zTDaf9o1QPO-Sb1Vt5UsKj6FFEMbIlUzBzKQA1jlkEj8Zc_qqAUFlQtfRhJosPz-DYMw",
//     },
//   ],
// };

// // ─── ALUMNI ───────────────────────────────────────────────────────────────────
// export const alumni = [
//   {
//     name: "Vikram Malhotra",
//     university: "IIT Delhi '22",
//     quote: "Aniketmaurya's foundational physics classes were the reason I cracked the JEE with AIR 452.",
//     nowAt: "Google India",
//     badgeIcon: "military_tech",
//     theme: "light",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQuFI25QdAyO2YPB75cnFVMGlOepSgkkRd8VBa7nRe8_MWF-eSoRO-L27P7suUsnWDX65d4VqqAHWMJfwgazyFq3ap7UZxOgXYUFlRkJzJ8rXBhkKQcSd0fwWtmNktJFX1QsHRy0nPaQHrfqXc_L-SDYyqPLg7guJwcIr8cYVzjvCduskko1b1HWnqigbrvz8FHmoeuvCA9rnWuyZMPaDvMiAQK2djVF4hT9dx3WGdrw90agCH8KnzkleaFlEdBl-OWu1Jo86TYIQ",
//   },
//   {
//     name: "Priya Chauhan",
//     university: "SRCC DU '21",
//     quote: "The analytical mindset I developed during my board prep here helped me navigate through my CA exams seamlessly.",
//     nowAt: "Deloitte UK",
//     badgeIcon: "workspace_premium",
//     theme: "dark",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOE-v_LZI0YZKiqYnq9XNqpl2T8mUsh3UQEd0MPRCu4sge5oSoUdzKRT6ZmdajvdsNzqu_f8cea5yAEdPVPM87CEm0jJn3RyH_iq5NI7N8RLM3Z1KE6-kQqOFwSCvuYk_aXWPAEosNQhsK6-70N26YiJ_C4QhQOFYFOJjhKso0TkFq_OjcZkM-M1djOokpgs7s4yxXWy1LBA4CT5SnBPFKnQNxkIESwMfS3fgopvjGHMkfPVG9exL1JmPxC76Tn2FH6BB7M1NWZwo",
//   },
//   {
//     name: "Arjun Saxena",
//     university: "BITS Pilani '23",
//     quote: "From DCA distinction to building my own startup, the coaching center instilled the discipline I needed.",
//     nowAt: "Co-Founder, NexaAI",
//     badgeIcon: "groups",
//     theme: "light",
//     img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoNJS12v-5cPvQM4nBgv84vL3qlbeMlHj5ssn_Iz1Z7_HEYZQhWOEg_UuCMVAjl4QJuyBkhOgMDNODLsvqL4I62wiylqEPGQT3U1CSHL7OcYjFxO_k9nxm_zOBMRvdClcQki3zxXmGqpYaFSuxWv3d1nmlnTq3B_IjsyJeWBeRFqlXYzEXvFRtwCvHcgI0dnp7Spx1a6FrGcFxZgn3tnS9Uc7vQm2VcRso1AKwgPCXtHcKKD6LFWU1Nb1k2znn767yEmbXvVDl4ls",
//   },
// ];


// src/data.js
// ─── Achievements page content (FIXED REAL VERSION) ──────────────────────────

// ─── HERO ─────────────────────────────────────────────────────────────────────
export const achievementsHero = {
  badge: "Student Success",
  title: "Our Students,",
  titleHighlight: "Our Pride",
  subtitle:
    "We focus on building strong academic foundations and practical skills. Our students achieve excellent results in board exams and computer courses through consistent effort and guidance.",
  cta1: "View Student Results",
  cta2: "Join Our Institute",
};

// ─── STATS ────────────────────────────────────────────────────────────────────
export const achievementStats = [
  { value: "1000+", label: "Students Trained", color: "text-primary" },
  { value: "95%+", label: "Board Success Rate", color: "text-secondary" },
  { value: "10+", label: "Years Experience", color: "text-primary" },
];

// ─── TOP STUDENTS ─────────────────────────────────────────────────────────────
export const boardToppers = [
  {
    name: "Tannu Kumari",
    board: "BSEB",
    class: "Intermediate",
    percent: "Top Rank",
    score: "3rd Rank – 2024",
    rollNo: "—",
    schoolCode: "—",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9q00zjDvUlvA6D1cYItqLT0X4CQcPn7LH5TxhGgIaOBFAo0Mc8gYoDATFJrm1PDvc6E9_x8mO7skv6YE-H-vpxZkJZ33bU_TvPonx-VOiNvxnZWWDssz773R7DBnKRJKXa7H9Mc93Gf9iTBQ5aba_xO-vwXo0yK4hQ72e-OKP39Fqfyc84xJOxkAcG8DafCTmWrVBiEypqT6P8CP5O4ShEHqtBApFElMq9YCxdlzjbFJQzZBq80n_EGjjnBDLFWAi-TtvQVhm7qQ",
  },
  {
    name: "Rahul Sharma",
    board: "BSEB",
    class: "Class 10",
    percent: "95%",
    score: "Excellent Performance",
    rollNo: "—",
    schoolCode: "—",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8OXnY1HWYpmU0vgrDUI4uKVdNd-4hfFQks1AZOz5-pk7Ihensjh0DDXwWj2C6pd6ba7Z3sXEDC1eJVSviPlbsPvTaprdaVko2bl-l5p7DwbI8luCKkQjKrtFtSup7jzS9d1waIwowJNnGj6lrSGA4SeXj8WY43b0ujYiLky6SCrsxG-E-zHGZjAzBdBwptjoO7RHrH-nxQ8oKc0PtoZIkoV0B-RM8T5US3WhspmDaw6HqphEEJK5iMJXwBG2BpNL9eabzz1iXMF8",
  },
  {
    name: "Aryan Gupta",
    board: "BSEB",
    class: "Class 10",
    percent: "90%+",
    score: "Strong Result",
    rollNo: "—",
    schoolCode: "—",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8OXnY1HWYpmU0vgrDUI4uKVdNd-4hfFQks1AZOz5-pk7Ihensjh0DDXwWj2C6pd6ba7Z3sXEDC1eJVSviPlbsPvTaprdaVko2bl-l5p7DwbI8luCKkQjKrtFtSup7jzS9d1waIwowJNnGj6lrSGA4SeXj8WY43b0ujYiLky6SCrsxG-E-zHGZjAzBdBwptjoO7RHrH-nxQ8oKc0PtoZIkoV0B-RM8T5US3WhspmDaw6HqphEEJK5iMJXwBG2BpNL9eabzz1iXMF8",
  },
];

// ─── COMPUTER COURSE ACHIEVEMENTS ─────────────────────────────────────────────
export const computerDistinction = {
  heading: "Computer Course Achievements",
  description:
    "Our students gain practical skills through DCA and ADCA courses and successfully apply them in real-world jobs and daily computer applications.",
  merits: [
    {
      icon: "workspace_premium",
      iconBg: "bg-secondary-container",
      iconColor: "text-on-secondary-container",
      borderColor: "border-secondary",
      title: "DCA Completion",
      desc: "Students successfully complete DCA with strong practical knowledge.",
    },
    {
      icon: "verified",
      iconBg: "bg-primary-fixed",
      iconColor: "text-primary",
      borderColor: "border-primary",
      title: "ADCA Certification",
      desc: "Students gain advanced skills in office tools and accounting with Tally.",
    },
  ],
  featuredStudents: [
  {
    name: "Priya Patel",
    role: "ADCA Student",
    quote:
      "The practical training helped me gain confidence and secure my first job.",
    score: "Job Placement",
    scoreLabel: "After Course Completion",
    scorePercent: 100,
    theme: "dark",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9q00zjDvUlvA6D1cYItqLT0X4CQcPn7LH5TxhGgIaOBFAo0Mc8gYoDATFJrm1PDvc6E9_x8mO7skv6YE-H-vpxZkJZ33bU_TvPonx-VOiNvxnZWWDssz773R7DBnKRJKXa7H9Mc93Gf9iTBQ5aba_xO-vwXo0yK4hQ72e-OKP39Fqfyc84xJOxkAcG8DafCTmWrVBiEypqT6P8CP5O4ShEHqtBApFElMq9YCxdlzjbFJQzZBq80n_EGjjnBDLFWAi-TtvQVhm7qQ",
  },
  {
    name: "Rohit Kumar",
    role: "DCA Student",
    quote:
      "I improved my computer skills and now confidently use MS Office and internet tools.",
    score: "Course Completed",
    scoreLabel: "DCA Certification",
    scorePercent: 90,
    theme: "light",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8OXnY1HWYpmU0vgrDUI4uKVdNd-4hfFQks1AZOz5-pk7Ihensjh0DDXwWj2C6pd6ba7Z3sXEDC1eJVSviPlbsPvTaprdaVko2bl-l5p7DwbI8luCKkQjKrtFtSup7jzS9d1waIwowJNnGj6lrSGA4SeXj8WY43b0ujYiLky6SCrsxG-E-zHGZjAzBdBwptjoO7RHrH-nxQ8oKc0PtoZIkoV0B-RM8T5US3WhspmDaw6HqphEEJK5iMJXwBG2BpNL9eabzz1iXMF8",
  },
],
};

// ─── ALUMNI (SIMPLIFIED) ──────────────────────────────────────────────────────
export const alumni = [
  {
    name: "Our Students",
    university: "Various Colleges",
    quote:
      "Many of our students have successfully continued their studies and careers after building strong fundamentals here.",
    nowAt: "Higher Studies & Jobs",
    badgeIcon: "groups",
    theme: "light",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8OXnY1HWYpmU0vgrDUI4uKVdNd-4hfFQks1AZOz5-pk7Ihensjh0DDXwWj2C6pd6ba7Z3sXEDC1eJVSviPlbsPvTaprdaVko2bl-l5p7DwbI8luCKkQjKrtFtSup7jzS9d1waIwowJNnGj6lrSGA4SeXj8WY43b0ujYiLky6SCrsxG-E-zHGZjAzBdBwptjoO7RHrH-nxQ8oKc0PtoZIkoV0B-RM8T5US3WhspmDaw6HqphEEJK5iMJXwBG2BpNL9eabzz1iXMF8",
  },
];