import { useState } from "react";
import { motion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full Website Design & Development",
    message: "",
    website: "", // Honeypot field for bot prevention
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Honeypot check (if filled out, silently ignore or reject)
    if (formData.website.trim() !== "") {
      setSubmitted(true);
      return;
    }

    // Basic client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);
    const web3FormsKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ||
      "03ed127f-61ab-48e6-96c0-b44129fe5c22";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: formData.name,
          email: formData.email,
          subject: `New Portfolio Inquiry from ${formData.name} (${formData.projectType})`,
          project_scope: formData.projectType,
          message: formData.message,
          from_name: formData.name,
          replyto: formData.email,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success === false || data?.success === "false") {
        setErrorMsg(
          data?.message || "Unable to send message right now. Please try again shortly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Could not connect to the mail service. Please try again or reach out via X, Instagram, or GitHub."
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 sm:px-10 border-t border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Links & Info */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        >
          <span className="text-[0.72rem] text-[#8d887e] tracking-[0.2em] uppercase font-bold block mb-2">
            Get in touch
          </span>

          <h2 className="font-manrope font-semibold text-4xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em] leading-tight">
            Let&apos;s create <span className="text-[#c9b17a]">something</span> meaningful.
          </h2>

          <p className="text-[#cfc9bd] my-6 text-base sm:text-lg leading-relaxed max-w-md">
            Have a project in mind, a question, or simply want to talk about an idea? Fill out the
            form and I&apos;ll be in touch.
          </p>

          <div className="space-y-3.5 mt-8">
            {/* X Link */}
            <a
              href="https://x.com/Insistigator"
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[#1e1e1e] hover:border-[#c9b17a] bg-[#0b0b0b] rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-[#151515] flex items-center justify-center text-lg text-[#c9b17a] shrink-0">
                𝕏
              </span>
              <div className="flex-1 min-w-0">
                <b className="block text-sm font-semibold text-white">Follow me</b>
                <small className="text-[#8d887e] text-xs">X · @Insistigator</small>
              </div>
              <span className="text-lg text-white group-hover:text-[#c9b17a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>

            {/* Instagram Link */}
            <a
              href="https://www.instagram.com/crognizant?stkn=Y2x2MnJsa2N5MjBi"
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[#1e1e1e] hover:border-[#c9b17a] bg-[#0b0b0b] rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-[#151515] flex items-center justify-center text-lg text-[#c9b17a] shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[19px] h-[19px]"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <div className="flex-1">
                <b className="block text-sm font-semibold text-white">Follow me</b>
                <small className="text-[#8d887e] text-xs">Instagram · @crognizant</small>
              </div>
              <span className="text-lg text-white group-hover:text-[#c9b17a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>

            {/* GitHub Link */}
            <a
              href="https://github.com/CROGNIZANT"
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[#1e1e1e] hover:border-[#c9b17a] bg-[#0b0b0b] rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-[#151515] flex items-center justify-center text-lg text-[#c9b17a] shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[19px] h-[19px]"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </span>
              <div className="flex-1 min-w-0">
                <b className="block text-sm font-semibold text-white">Follow me</b>
                <small className="text-[#8d887e] text-xs">GitHub · @CROGNIZANT</small>
              </div>
              <span className="text-lg text-white group-hover:text-[#c9b17a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Clean Form */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
          className="border border-[#1e1e1e] rounded-2xl p-6 sm:p-8 bg-[#0a0a0a] shadow-xl"
        >
          {submitted ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#151515] border border-[#c9b17a] text-[#c9b17a] text-2xl flex items-center justify-center mx-auto">
                ✓
              </div>

              <h3 className="font-manrope font-bold text-2xl sm:text-3xl text-white">
                Thank You
              </h3>

              <p className="text-sm sm:text-base text-[#cfc9bd] max-w-sm mx-auto leading-relaxed">
                Your message has been received. I&apos;ll get back to you shortly.
              </p>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      projectType: "Full Website Design & Development",
                      message: "",
                      website: "",
                    });
                  }}
                  className="px-6 py-3 bg-[#151515] hover:bg-[#222] border border-[#333] hover:border-[#c9b17a] text-xs font-bold uppercase tracking-wider text-[#cfc9bd] transition-colors rounded-xl cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {errorMsg && (
                <div className="p-3 bg-rose-950/50 border border-rose-800 text-rose-300 text-xs rounded-xl">
                  {errorMsg}
                </div>
              )}

              {/* Honeypot field (hidden from real users, bots will fill it) */}
              <div style={{ display: "none" }} aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#8d887e] block mb-2"
                >
                  Your Name <span className="text-[#c9b17a]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Maya Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#101010] border border-[#1e1e1e] focus:border-[#c9b17a] rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#555] transition-colors outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#8d887e] block mb-2"
                >
                  Your Email <span className="text-[#c9b17a]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#101010] border border-[#1e1e1e] focus:border-[#c9b17a] rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#555] transition-colors outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-scope"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#8d887e] block mb-2"
                >
                  Project Scope
                </label>
                <select
                  id="contact-scope"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full bg-[#101010] border border-[#1e1e1e] focus:border-[#c9b17a] rounded-xl px-4 py-3.5 text-sm text-white transition-colors outline-none cursor-pointer"
                >
                  <option value="Full Website Design & Development">Full Website Design &amp; Development</option>
                  <option value="Creative Motion & Interaction">Creative Motion &amp; Interaction</option>
                  <option value="E-Commerce Brand Platform">E-Commerce Brand Platform</option>
                  <option value="Frontend Engineering & UI Systems">Frontend Engineering &amp; UI Systems</option>
                  <option value="Other / General Collaboration">Other / General Collaboration</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#8d887e] block mb-2"
                >
                  Message <span className="text-[#c9b17a]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Tell me about your project, timeline, and goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#101010] border border-[#1e1e1e] focus:border-[#c9b17a] rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#555] transition-colors outline-none resize-y min-h-[140px]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#f4f4f4] hover:bg-[#c9b17a] text-[#0a0a0a] font-manrope font-extrabold text-sm uppercase tracking-wider py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? "Please wait..." : "Send Message ↗"}</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
