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

       

        </div>
      </div>
    </>
  );
}