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

      <div className="bg-white text-slate-700 min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <article className="max-w-4xl mx-auto bg-white border border-slate-200/90 rounded-2xl shadow-sm p-6 sm:p-10 lg:p-12 space-y-8 text-[15px] sm:text-base leading-7">
          {/* Unified Document Header */}
          <header className="border-b border-slate-200 pb-7">
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500 mb-4">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <span className="mx-2 text-slate-400">/</span>
              <span className="text-slate-800 font-medium">Contact Us</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80 mb-3">
              Support &amp; Inquiries
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Contact Us
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              Have a question about our bitumen or asphalt calculators, spotted a formula issue, or
              want to suggest a new tool? Reach out anytime.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span>
                <strong className="text-slate-700 font-semibold">Maintainer:</strong> Nabeel Awan
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Location:</strong> Islamabad,
                Pakistan
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Response Time:</strong> 1–2
                business days
              </span>
            </div>
          </header>

          {/* Direct Contact Summary */}
          <div className="bg-teal-50/50 border border-teal-200/70 rounded-xl p-5 text-sm sm:text-[15px] text-slate-700 space-y-1.5">
            <p>
              <strong className="text-slate-900">Direct Email:</strong>{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>
            </p>
            <p>
              <strong className="text-slate-900">Support Hours:</strong> Monday to Friday (replies
              typically within 1–2 business days). For bug reports, sharing the calculator name and
              the numbers you entered helps us check faster.
            </p>
          </div>

          <ContactForm />
        </article>
      </div>
    </>
  );
}
