// app/contact-us/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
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

  return (
    <>
      <Script
        id="schema-contact-page"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <div className="bg-slate-50 text-slate-700 min-h-screen py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <article className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <header className="border-t-4 border-teal-600 px-6 sm:px-10 pt-8 sm:pt-10 pb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Contact Us
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-prose">
              Have a question about our bitumen or asphalt calculators, spotted a formula issue, or
              want to suggest a new tool? Reach out anytime.
            </p>
          </header>

          <div className="px-6 sm:px-10 pb-8 sm:pb-10 space-y-8">
            {/* Direct Contact Summary */}
            <div className="flex items-center gap-4 bg-teal-50 border border-teal-200 rounded-xl p-4 sm:p-5">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <p className="min-w-0 text-sm sm:text-[15px] leading-6">
                <strong className="block text-slate-900">Direct Email</strong>
                <a
                  href="mailto:contact@bitumencalcpro.com"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium break-all rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  contact@bitumencalcpro.com
                </a>
              </p>
            </div>

            <div className="border-t border-slate-200" />

            <ContactForm />
          </div>
        </article>
      </div>
    </>
  );
}