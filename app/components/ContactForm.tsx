"use client";

import { useState } from "react";
import Link from "next/link";

const reasons = [
  { label: "General Question", value: "general" },
  { label: "Formula / Technical", value: "technical" },
  { label: "Report a Bug", value: "bug" },
  { label: "Feature Request", value: "feature" },
  { label: "Privacy / Legal", value: "legal" },
];

const faqs = [
  {
    q: "How accurate are BitumenCalcPro's results?",
    a: "Our calculators use standard industry formulas and typical density values per asphalt mix type. Results are estimates for planning and budgeting — always verify final numbers with your mix design or a qualified engineer before ordering materials.",
  },
  {
    q: "Is BitumenCalcPro free to use?",
    a: "Yes, completely free. No registration, no subscription, and no hidden fees.",
  },
  {
    q: "Can I use results in project reports?",
    a: "You can use our estimates as a starting point for planning and budgeting. For formal engineering reports, confirm all values against your approved project specifications.",
  },
  {
    q: "Do you support imperial units (feet, inches)?",
    a: "Yes. You can enter dimensions in metres, centimetres, millimetres, feet, inches, or yards, and mix density in kg/m³, lb/yd³, or lb/ft³. Results can be viewed in metric or imperial units.",
  },
];

export default function ContactForm() {
  const [selected, setSelected] = useState("general");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const senderEmail = form.email;
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "4946c454-1fd5-410a-b1db-1c4d2803e3bd");
    formData.append("subject", `New message from ${form.name} on BitumenCalcPro`);
    formData.append("reason", selected);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setSubmittedEmail(senderEmail);
        setForm({ name: "", email: "", message: "" });
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* Message Form Section */}
      <section className="pt-6 border-t border-slate-100">
        {submittedEmail ? (
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Message Sent</h2>
            <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed mb-4">
              Thank you for writing in. We will reply to{" "}
              <strong className="text-slate-900">{submittedEmail}</strong> within 1–2 business days.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedEmail(null)}
              className="text-teal-700 hover:text-teal-800 font-semibold text-sm underline underline-offset-2"
            >
              Send another message
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
              Send Us a Message
            </h2>

            {/* Topic Selector */}
            <div className="mb-5">
              <p className="block text-sm font-semibold text-slate-800 mb-2.5">Topic</p>
              <div className="flex flex-wrap gap-2">
                {reasons.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    id={`reason-${r.value}`}
                    onClick={() => setSelected(r.value)}
                    className={`px-3.5 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                      selected === r.value
                        ? "bg-teal-700 border-teal-700 text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-600 hover:text-teal-800"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your question, bug report, or feedback here..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 transition-colors resize-y"
                />
              </div>

              {error && (
                <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg border border-red-200">
                  {error}
                </div>
              )}

              <p className="text-xs text-slate-500">
                By sending a message, you agree to our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-teal-700 hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
                . We only use your email to reply.
              </p>

              <button
                id="contact-submit"
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-xs"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </>
        )}
      </section>

      {/* Common Questions Section */}
      <section className="pt-6 border-t border-slate-100">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">Common Questions</h2>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {faqs.map((faq, idx) => (
            <div key={idx}>
              <button
                id={`faq-${idx}`}
                type="button"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between px-4 sm:px-5 py-3.5 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900 text-sm sm:text-[15px] pr-4">
                  {faq.q}
                </span>
                <span className="text-teal-700 text-lg font-bold shrink-0">
                  {openFaq === idx ? "−" : "+"}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-4 sm:px-5 pb-4 text-slate-700 text-sm leading-relaxed bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
