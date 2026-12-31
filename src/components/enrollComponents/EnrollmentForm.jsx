// src/components/EnrollmentForm.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ENROLLMENT FORM — Controlled React form with:
//   • Full Name, Email, Phone (text inputs, underline style)
//   • Course selection (2-col radio grid)
//   • Optional message textarea
//   • Submit button with success state
//   • Client-side basic validation feedback
//   • Fully mobile responsive
// Usage: <EnrollmentForm />
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { courseOptions } from "./data";
import emailjs from "emailjs-com"; // ✅ ADD THIS

const INITIAL = { name: "", email: "", phone: "", course: "", message: "" };

function Field({ label, id, children }) {
  return (
    <div className="group">
      <label
        className="block text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-widest font-label"
        htmlFor={id}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export default function EnrollmentForm() {
  const [form, setForm]       = useState(INITIAL);
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())   e.name   = "Full name is required.";
    if (!form.email.trim())  e.email  = "Email is required.";
    if (!form.phone.trim())  e.phone  = "Phone number is required.";
    if (!form.course)        e.course = "Please select a program.";
    return e;
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const errs = validate();
  if (Object.keys(errs).length) {
    setErrors(errs);
    return;
  }

  setErrors({});
  setLoading(true);

  const payload = {
    name: form.name,
    email: form.email,
    phone: form.phone,
    course: form.course,
    message: form.message,
    time: new Date().toLocaleString(),
  };

  // for producation 
    //     emailjs.send(
    //   process.env.REACT_APP_EMAILJS_SERVICE_ID,
    //   process.env.REACT_APP_EMAILJS_ENROLLMENT_TEMPLATE_ID,
    //   payload,
    //   process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    // )

  emailjs.send(
    "service_zs374jd",      // ✅ SAME SERVICE ID
    "template_fijn2ze",     // 🔴 USE SAME TEMPLATE OR NEW ONE
    payload,
    "72tTA1bd6FTfqGNzV"       // 🔴 YOUR KEY
  )
  .then(() => {
    setLoading(false);
    setSubmitted(true);
  })
  .catch((error) => {
    console.error("EMAIL ERROR:", error);
    alert("Failed to send enrollment");
    setLoading(false);
  });
};

  const inputClass =
    "w-full bg-surface-container-low border-0 border-b-2 px-4 border-outline-variant/30 focus:border-secondary focus:ring-0 px-0 py-3 text-base sm:text-lg transition-all placeholder:text-outline/50 placeholder:font-light outline-none";

  if (submitted) {
    return (
      <div className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-sm border border-outline-variant/10 text-center space-y-6">
        <span
          className="material-symbols-outlined text-secondary text-6xl block"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          check_circle
        </span>
        <h2 className="font-headline text-3xl font-bold text-primary">Application Submitted!</h2>
        <p className="text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          Our admissions council will review your profile and reach out within 24 hours.
        </p>
        <button
          onClick={() => { setForm(INITIAL); setSubmitted(false); }}
          className="bg-primary text-on-primary px-8 py-3 rounded-lg font-headline font-bold hover:opacity-90 transition-all"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 md:p-12 shadow-sm border border-outline-variant/10">
      <form onSubmit={handleSubmit} noValidate className="space-y-7 sm:space-y-8">

        {/* Full Name */}
        <Field label="Full Name" id="full-name">
          <input
            id="full-name"
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="Enter your complete legal name"
            className={inputClass}
          />
          {errors.name && <p className="text-error text-xs mt-1">{errors.name}</p>}
        </Field>

        {/* Email */}
        <Field label="Email Address" id="email">
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="example@domain.com"
            className={inputClass}
          />
          {errors.email && <p className="text-error text-xs mt-1">{errors.email}</p>}
        </Field>

        {/* Phone */}
        <Field label="Phone Number" id="phone">
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
          {errors.phone && <p className="text-error text-xs mt-1">{errors.phone}</p>}
        </Field>

        {/* Course Selection */}
        <div>
  <label className="block text-xs font-semibold mb-4 uppercase tracking-widest">
    Select Your Program
  </label>

  <div className="grid grid-cols-2 gap-3">
    {courseOptions.map((opt) => (
      <label
        key={opt.value}
        className={`flex items-center gap-2 p-3 border rounded cursor-pointer ${
          form.course === opt.value ? "bg-blue-100 border-blue-500" : ""
        }`}
      >
        <input
          type="radio"
          name="course"
          value={opt.value}
          checked={form.course === opt.value}
          onChange={set("course")}
        />
        <span>{opt.label}</span>
      </label>
    ))}
  </div>

  {errors.course && (
    <p className="text-red-500 text-xs mt-2">{errors.course}</p>
  )}
</div>

        {/* Message */}
        <Field label="Additional Queries" id="message">
          <textarea
            id="message"
            value={form.message}
            onChange={set("message")}
            placeholder="Tell us about your academic goals..."
            rows={3}
            className={`${inputClass} resize-none px-4`}
          />
        </Field>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-on-primary py-4 sm:py-5 rounded-lg font-headline text-lg sm:text-xl font-bold tracking-tight hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
                Submitting…
              </>
            ) : (
              <>
                Submit Enrollment
                <span className="material-symbols-outlined">arrow_forward</span>
              </>
            )}
          </button>
          <p className="text-center text-on-surface-variant text-xs mt-4 sm:mt-6 uppercase tracking-widest opacity-60 font-medium">
            Registration for the Academic Session 2024–25
          </p>
        </div>

      </form>
    </div>
  );
}




// // Captch Added version
// // src/components/EnrollmentForm.jsx

// import { useState } from "react";
// import { courseOptions } from "./data";
// import emailjs from "emailjs-com";
// import ReCAPTCHA from "react-google-recaptcha"; // ✅ ADD

// const INITIAL = { name: "", email: "", phone: "", course: "", message: "" };

// function Field({ label, id, children }) {
//   return (
//     <div className="group">
//       <label className="block text-xs font-semibold mb-2 uppercase tracking-widest">
//         {label}
//       </label>
//       {children}
//     </div>
//   );
// }

// export default function EnrollmentForm() {
//   const [form, setForm] = useState(INITIAL);
//   const [errors, setErrors] = useState({});
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [captchaValue, setCaptchaValue] = useState(null); // ✅ ADD

//   const set = (key) => (e) =>
//     setForm((f) => ({ ...f, [key]: e.target.value }));

//   const validate = () => {
//     const e = {};
//     if (!form.name.trim()) e.name = "Full name is required.";
//     if (!form.email.trim()) e.email = "Email is required.";
//     if (!form.phone.trim()) e.phone = "Phone number is required.";
//     if (!form.course) e.course = "Please select a program.";
//     if (!captchaValue) e.captcha = "Please verify you are not a robot."; // ✅ ADD
//     return e;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const errs = validate();
//     if (Object.keys(errs).length) {
//       setErrors(errs);
//       return;
//     }

//     setErrors({});
//     setLoading(true);

//     const payload = {
//       name: form.name,
//       email: form.email,
//       phone: form.phone,
//       course: form.course,
//       message: form.message,
//       time: new Date().toLocaleString(),
//     };

//     emailjs
//       .send(
//         "service_zs374jd",
//         "template_fijn2ze",
//         payload,
//         "72tTA1bd6FTfqGNzV"
//       )
//       .then(() => {
//         setLoading(false);
//         setSubmitted(true);
//         setCaptchaValue(null); // reset captcha
//       })
//       .catch((error) => {
//         console.error("EMAIL ERROR:", error);
//         alert("Failed to send enrollment");
//         setLoading(false);
//       });
//   };

//   const inputClass =
//     "w-full border-b-2 px-0 py-3 text-base outline-none";

//   if (submitted) {
//     return (
//       <div className="p-8 text-center">
//         <h2 className="text-2xl font-bold">Application Submitted!</h2>
//         <button
//           onClick={() => {
//             setForm(INITIAL);
//             setSubmitted(false);
//           }}
//           className="mt-4 px-6 py-2 bg-blue-500 text-white rounded"
//         >
//           Submit Another
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       <form onSubmit={handleSubmit} className="space-y-6">

//         <Field label="Full Name">
//           <input
//             type="text"
//             value={form.name}
//             onChange={set("name")}
//             className={inputClass}
//           />
//           {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
//         </Field>

//         <Field label="Email">
//           <input
//             type="email"
//             value={form.email}
//             onChange={set("email")}
//             className={inputClass}
//           />
//           {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
//         </Field>

//         <Field label="Phone">
//           <input
//             type="tel"
//             value={form.phone}
//             onChange={set("phone")}
//             className={inputClass}
//           />
//           {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
//         </Field>

//         <div>
//           <label className="text-xs font-semibold">Select Program</label>
//           <div className="grid grid-cols-2 gap-2">
//             {courseOptions.map((opt) => (
//               <label key={opt.value} className="flex gap-2">
//                 <input
//                   type="radio"
//                   value={opt.value}
//                   checked={form.course === opt.value}
//                   onChange={set("course")}
//                 />
//                 {opt.label}
//               </label>
//             ))}
//           </div>
//           {errors.course && <p className="text-red-500 text-xs">{errors.course}</p>}
//         </div>

//         <Field label="Message">
//           <textarea
//             value={form.message}
//             onChange={set("message")}
//             className={inputClass}
//           />
//         </Field>

//         {/* ✅ CAPTCHA */}
//         <div>
//           <ReCAPTCHA
//             sitekey="6LdYRKgsAAAAAHVzP3RPZsgx3jiF7QkCnnpREEWw"
//             onChange={(value) => setCaptchaValue(value)}
//           />
//           {errors.captcha && (
//             <p className="text-red-500 text-xs mt-2">{errors.captcha}</p>
//           )}
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-500 text-white py-3 rounded"
//         >
//           {loading ? "Submitting..." : "Submit Enrollment"}
//         </button>
//       </form>
//     </div>
//   );
// }