// app/contact-us/page.tsx
'use client';
import type { Metadata } from "next";
import Script from "next/script";
import ContactForm from "../components/ContactForm";
import { useState } from "react";
export const metadata: Metadata = {
  title: "Contact Us | BitumenCalcPro",
  description:
    "Contact BitumenCalcPro directly at contact@bitumencalcpro.com or use our contact form for calculator questions, formula feedback, or bug reports.",
  alternates: { canonical: "https://bitumencalcpro.com/contact-us" },
  openGraph: {
    title: "Contact Us | BitumenCalcPro",
    description:
      "Have a calculation question, spotted a bug, or want to share feedback? Contact BitumenCalcPro directly.",
    url: "https://bitumencalcpro.com/contact-us",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | BitumenCalcPro",
    description:
      "Get in touch with BitumenCalcPro. We typically reply within 1 to 2 business days.",
  },
};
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

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
  "aria-hidden": true,
};

export default function ContactUsPage() {
   const [openFaq, setOpenFaq] = useState<number | null>(null);

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Us | BitumenCalcPro",
    url: "https://bitumencalcpro.com/contact-us",
    description:
      "Contact BitumenCalcPro for calculator feedback, formula questions, or bug reports.",
    mainEntity: {
      "@type": "Organization",
      name: "BitumenCalcPro",
      url: "https://bitumencalcpro.com",
      email: "contact@bitumencalcpro.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Islamabad",
        addressCountry: "PK",
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: "BitumenCalcPro",
      url: "https://bitumencalcpro.com",
    },
  };

  return (
    <>
      <Script
        id="schema-contact-page"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <div className="min-h-screen bg-slate-100 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 text-slate-700">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="text-center mb-8 sm:mb-10">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Contact Us
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Have a question about our bitumen or asphalt calculators, spotted a formula issue, or
              want to suggest a new tool? Reach out anytime.
            </p>
          </header>

          {/* Form */}
          <div className="rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-900/5 p-6 sm:p-10 mb-8">
            <ContactForm />
          </div>

          {/* Quick info */}
          <dl className="grid gap-3 sm:grid-cols-3 mb-6 text-sm">
            <div className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <svg {...iconProps}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div>
                <dt className="font-semibold text-slate-900">Response time</dt>
                <dd className="text-slate-600">1 to 2 business days</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <svg {...iconProps}>
                  <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div>
                <dt className="font-semibold text-slate-900">Based in</dt>
                <dd className="text-slate-600">Islamabad, Pakistan</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <svg {...iconProps}>
                  <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12Z" />
                </svg>
              </span>
              <div>
                <dt className="font-semibold text-slate-900">Best for</dt>
                <dd className="text-slate-600">Questions, bugs, feedback</dd>
              </div>
            </div>
          </dl>

          {/* Direct email */}
          <a
            href="mailto:contact@bitumencalcpro.com"
            className="group flex items-center gap-4 rounded-2xl bg-teal-700 hover:bg-teal-800 transition-colors p-4 sm:p-5 shadow-md shadow-teal-900/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
              <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <span className="min-w-0 text-sm sm:text-[15px] leading-6 text-teal-50">
              <strong className="block text-white font-semibold">Direct Email</strong>
              <span className="break-all font-medium underline underline-offset-2 decoration-teal-200/60 group-hover:decoration-white">
                contact@bitumencalcpro.com
              </span>
            </span>
          </a>

        </div>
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
      </div>
    </>
  );
}