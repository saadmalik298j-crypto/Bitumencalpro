// app/contact-us/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import ContactForm from "../components/ContactForm";

const SITE_URL = "https://bitumencalcpro.com";
const PAGE_URL = `${SITE_URL}/contact-us`;
const EMAIL = "contact@bitumencalcpro.com";

export const metadata: Metadata = {
  title: "Contact Us | BitumenCalcPro",
  description:
    "Contact BitumenCalcPro at contact@bitumencalcpro.com or use the contact form for calculator questions, formula feedback, bug reports, or tool suggestions. We reply within 1 to 2 business days.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Contact Us | BitumenCalcPro",
    description:
      "Have a calculation question, spotted a bug, or want to share feedback? Contact BitumenCalcPro directly.",
    url: PAGE_URL,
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

const topics = [
  {
    title: "Calculator question",
    text: "Not sure which inputs to use, or how a result was reached? Ask and we will explain the method.",
  },
  {
    title: "Formula or result issue",
    text: "Think a result looks wrong? Send the tool name and your inputs so we can check it.",
  },
  {
    title: "Bug report",
    text: "Something broken on a page or on mobile? Tell us your device and browser.",
  },
  {
    title: "Tool suggestion",
    text: "Need a bitumen, asphalt, or road-works calculator we do not have yet? Let us know.",
  },
  {
    title: "Corrections and feedback",
    text: "Found an error in an article or guide? We review every correction and update the page.",
  },
  {
    title: "Business and other enquiries",
    text: "For partnerships, content questions, or anything else, use the email address above.",
  },
];

const faqs = [
  {
    q: "How quickly will I get a reply?",
    a: "We usually reply within 1 to 2 business days. Bug reports and calculation errors are checked first.",
  },
  {
    q: "What should I include when reporting a wrong result?",
    a: "Please include the name of the calculator, the exact values you entered, the units you used, and the result you expected. This lets us reproduce the problem quickly.",
  },
  {
    q: "Can you give project-specific engineering advice?",
    a: "Our calculators give estimates for planning and learning. For design, tender, or site decisions, please confirm results with a qualified engineer and your project specifications.",
  },
  {
    q: "Do you store the details I send?",
    a: "We use your name, email, and message only to reply to you. See our Privacy Policy for full details.",
  },
  {
    q: "Can I suggest a new calculator?",
    a: "Yes. Describe the calculation, the formula or standard you normally use, and a sample example if you have one.",
  },
];

export default function ContactUsPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Us | BitumenCalcPro",
    url: PAGE_URL,
    description:
      "Contact BitumenCalcPro for calculator feedback, formula questions, or bug reports.",
    mainEntity: {
      "@type": "Organization",
      name: "BitumenCalcPro",
      url: SITE_URL,
      email: EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Islamabad",
        addressCountry: "PK",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: EMAIL,
        availableLanguage: ["English"],
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: "BitumenCalcPro",
      url: SITE_URL,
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: PAGE_URL },
    ],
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
      <Script
        id="schema-contact-breadcrumb"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="bg-white text-slate-700 min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <article className="max-w-4xl mx-auto bg-white border border-slate-200/90 rounded-2xl shadow-sm p-6 sm:p-10 lg:p-12 space-y-10 text-[15px] sm:text-base leading-7">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-teal-700 underline-offset-2 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-700 font-medium">
                Contact Us
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Contact Us
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Have a question about our bitumen or asphalt calculators, spotted a formula issue, or
              want to suggest a new tool? Send us a message and a real person will reply, usually
              within 1 to 2 business days.
            </p>
          </header>

          {/* Direct contact summary */}
          <section
            aria-labelledby="direct-contact"
            className="bg-teal-50/50 border border-teal-200/70 rounded-xl p-5 sm:p-6"
          >
            <h2 id="direct-contact" className="text-lg font-bold text-slate-900 mb-3">
              Contact details
            </h2>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 text-sm sm:text-[15px]">
              <div>
                <dt className="font-semibold text-slate-900">Email</dt>
                <dd>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium break-all"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Response time</dt>
                <dd>Within 1 to 2 business days</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Location</dt>
                <dd>Islamabad, Pakistan</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Language</dt>
                <dd>English</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm">
              <a
                href="#contact-form"
                className="inline-block bg-teal-700 hover:bg-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 text-white font-semibold rounded-lg px-4 py-2 transition-colors"
              >
                Go to the contact form
              </a>
            </p>
          </section>

          {/* Topics */}
          <section aria-labelledby="how-we-can-help">
            <h2 id="how-we-can-help" className="text-2xl font-bold text-slate-900 mb-2">
              What you can contact us about
            </h2>
            <p className="text-slate-600 mb-5">
              Choose the closest topic below and mention it in your message. It helps us route your
              request and answer faster.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {topics.map((t) => (
                <li key={t.title} className="border border-slate-200 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-900 mb-1">{t.title}</h3>
                  <p className="text-sm text-slate-600 leading-6">{t.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Form */}
          <section id="contact-form" aria-labelledby="form-heading" className="scroll-mt-24">
            <h2 id="form-heading" className="text-2xl font-bold text-slate-900 mb-2">
              Send us a message
            </h2>
            <p className="text-slate-600 mb-5">
              Fill in the form and we will reply to the email address you provide. If you are
              reporting a wrong result, please include the calculator name, your inputs, and the
              units used.
            </p>
            <ContactForm />
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold text-slate-900 mb-4">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group border border-slate-200 rounded-xl p-4 open:bg-slate-50/60"
                >
                  <summary className="cursor-pointer font-semibold text-slate-900 list-none flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-teal-700 transition-transform group-open:rotate-45 text-xl leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Notice and policy links */}
          <section
            aria-labelledby="notice-heading"
            className="border-t border-slate-200 pt-6 space-y-3 text-sm text-slate-600"
          >
            <h2 id="notice-heading" className="text-base font-bold text-slate-900">
              Before you write
            </h2>
            <p>
              BitumenCalcPro provides calculators and guides for estimation and educational use. We
              cannot provide site-specific engineering approval or professional advice by email.
              Please verify critical results against your project specifications.
            </p>
            <p>
              Learn more about us and how we handle information:{" "}
              <Link
                href="/about-us"
                className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
              >
                About Us
              </Link>
              ,{" "}
              <Link
                href="/privacy-policy"
                className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
              >
                Privacy Policy
              </Link>
              ,{" "}
              <Link
                href="/terms-and-conditions"
                className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
              >
                Terms and Conditions
              </Link>
              , and{" "}
              <Link
                href="/disclaimer"
                className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
              >
                Disclaimer
              </Link>
              .
            </p>
          </section>
        </article>
      </div>
    </>
  );
}