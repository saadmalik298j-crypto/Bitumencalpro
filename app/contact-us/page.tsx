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

      <div className="bg-white text-slate-800 min-h-screen">
        {/* Top Document Header */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
              <Link href="/" className="hover:text-slate-900 underline underline-offset-2">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-slate-800 font-medium">Contact Us</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              Contact Us
            </h1>
            <p className="text-slate-600 text-base leading-relaxed mb-3">
              Have a question about our bitumen or asphalt calculators, spotted a bug, or want to
              suggest an improvement? Send us a note anytime.
            </p>
            <p className="text-sm text-slate-500">
              Owner: Nabeel Awan &middot; Islamabad, Pakistan &middot;{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
              >
                contact@bitumencalcpro.com
              </a>
            </p>
          </div>
        </div>

        {/* Document Body */}
        <article className="max-w-3xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
          {/* Direct Contact Summary */}
          <section className="border-l-4 border-teal-600 bg-slate-50 px-5 py-4 rounded-r-md mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900 mb-2">
              Direct Contact Details
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:contact@bitumencalcpro.com"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  contact@bitumencalcpro.com
                </a>
              </li>
              <li>
                <strong>Maintainer:</strong> Nabeel Awan &middot; BitumenCalcPro
              </li>
              <li>
                <strong>Location:</strong> Islamabad, Pakistan
              </li>
              <li>
                <strong>Response time:</strong> Usually within 1–2 business days (Monday–Friday).
              </li>
            </ul>
          </section>

          <ContactForm />
        </article>
      </div>
    </>
  );
}
