// app/contact-us/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import ContactForm from "../components/ContactForm";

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
    q: "How quickly will I get a reply?",
    a: "We usually reply within 1 to 2 business days. Bug reports and calculation errors are checked first.",
  },
  {
    q: "What should I include when reporting a wrong result?",
    a: "Include the calculator name, the exact values you entered, the units you used, and the result you expected. This helps us reproduce the problem quickly.",
  },
  {
    q: "Can I suggest a new calculator?",
    a: "Yes. Describe the calculation, the formula or standard you normally use, and a sample example if you have one.",
  },
  {
    q: "Are the results suitable for final engineering decisions?",
    a: "Our calculators give estimates for planning and learning. Please confirm critical values against your project specifications and a qualified engineer.",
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Script
        id="schema-contact-page"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <Script
        id="schema-contact-faq"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="min-h-screen bg-slate-100 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 text-slate-700">
        <div className="max-w-2xl mx-auto">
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
            className="group flex items-center gap-4 rounded-2xl bg-teal-700 hover:bg-teal-800 transition-colors p-4 sm:p-5 mb-8 shadow-md shadow-teal-900/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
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

          {/* FAQ */}
          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold text-slate-900 mb-4">
              Common questions
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-teal-700 text-xl leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-[15px] leading-7 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}