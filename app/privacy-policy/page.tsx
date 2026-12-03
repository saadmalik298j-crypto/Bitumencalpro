// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Privacy Policy | BitumenCalcPro",
  description:
    "Privacy Policy for BitumenCalcPro. Learn how we handle contact information, calculator inputs, server logs, cookies, Google Analytics, Microsoft Clarity, and Google AdSense.",
  alternates: { canonical: "https://bitumencalcpro.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | BitumenCalcPro",
    description:
      "Learn how BitumenCalcPro collects, uses, and protects information, including cookies, analytics, GDPR, CCPA, and Google AdSense disclosures.",
    url: "https://bitumencalcpro.com/privacy-policy",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | BitumenCalcPro",
    description:
      "Learn how BitumenCalcPro collects, uses, and protects information, including cookies, analytics, GDPR, CCPA, and Google AdSense disclosures.",
  },
};

export default function PrivacyPolicyPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | BitumenCalcPro",
    url: "https://bitumencalcpro.com/privacy-policy",
    description:
      "Privacy Policy for BitumenCalcPro covering data collection, calculator privacy, cookies, analytics, Google AdSense, GDPR, and CCPA.",
    dateModified: "2026-12-03",
    isPartOf: {
      "@type": "WebSite",
      name: "BitumenCalcPro",
      url: "https://bitumencalcpro.com",
    },
  };

  return (
    <>
      <Script
        id="schema-privacy-page"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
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
              <span className="text-slate-800 font-medium">Privacy Policy</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80 mb-3">
              Legal &amp; Privacy
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Privacy Policy
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              This Privacy Policy explains how BitumenCalcPro handles information when you use our
              calculators, read our guides, or contact our team.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span>
                <strong className="text-slate-700 font-semibold">Effective:</strong> December 3, 2026
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Operator:</strong> Nabeel Awan
                (BitumenCalcPro)
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Location:</strong> Islamabad,
                Pakistan
              </span>
            </div>
          </header>

          <div className="bg-teal-50/50 border border-teal-200/70 rounded-xl p-5">
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Overview:</strong> BitumenCalcPro (
              <Link href="/" className="text-teal-700 underline underline-offset-2 font-medium">
                https://bitumencalcpro.com
              </Link>
              ) is an open-access website offering bitumen and asphalt calculation tools. No
              account registration is required, calculator inputs stay inside your browser, and we
              never sell personal information.
            </p>
          </div>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              1. Information We Collect
            </h2>
            <p className="mb-3">
              We collect only the limited information needed to operate this website, answer
              messages, and measure site performance:
            </p>
            <ul className="list-disc pl-6 space-y-2.5">
              <li>
                <strong className="text-slate-900">Information You Provide Directly:</strong> When
                you submit our{" "}
                <Link
                  href="/contact-us"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Contact Us
                </Link>{" "}
                form (processed via Web3Forms) or email{" "}
                <a
                  href="mailto:contact@bitumencalcpro.com"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  contact@bitumencalcpro.com
                </a>
                , we receive your name, email address, topic, and message content.
              </li>
              <li>
                <strong className="text-slate-900">Calculator Inputs (Client-Side):</strong> Project
                dimensions, densities, percentages, and prices entered into our calculators are
                processed locally in your browser. We do not store or log your project inputs on
                our servers.
              </li>
              <li>
                <strong className="text-slate-900">Automated Log Data:</strong> Our hosting
                infrastructure automatically records standard technical logs, including IP address,
                browser type, operating system, referring URL, and timestamps.
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              2. How We Use Information
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To respond to user questions, bug reports, and formula feedback.</li>
              <li>To monitor site uptime, prevent spam or abuse, and fix technical errors.</li>
              <li>
                To understand which calculators and guides are most useful so we can improve site
                layout and accuracy.
              </li>
              <li>To display advertisements that keep our tools free to use.</li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              3. Cookies &amp; Analytics
            </h2>
            <p className="mb-3">
              Cookies are small text files placed on your device by your browser. We use analytics
              and usability tools to improve BitumenCalcPro:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 mb-3">
              <li>
                <strong className="text-slate-900">Google Analytics (GA4):</strong> Collects
                aggregated traffic statistics such as page views, session duration, and general
                region. You can learn more in{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                >
                  Google&apos;s Partner Sites Policy
                </a>{" "}
                or install the{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
                .
              </li>
              <li>
                <strong className="text-slate-900">Microsoft Clarity:</strong> Records anonymized
                interaction patterns (such as scroll depth and clicks) to help us detect broken
                controls and mobile layout issues.
              </li>
            </ul>
            <p>
              For a full breakdown of cookies and browser opt-out steps, please read our{" "}
              <Link
                href="/cookie-policy"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              4. Advertising &amp; Google AdSense
            </h2>
            <p className="mb-3">
              BitumenCalcPro displays third-party advertisements, including{" "}
              <strong className="text-slate-900">Google AdSense</strong>, to fund hosting and
              ongoing maintenance without subscriptions or paywalls.
            </p>
            <ul className="list-disc pl-6 space-y-2.5">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on a
                user&apos;s prior visits to this website or other websites on the internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to
                visitors based on their visit to BitumenCalcPro and/or other sites.
              </li>
              <li>
                You may opt out of personalized advertising by visiting{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Google Ads Settings
                </a>
                , or opt out of third-party vendor cookies at{" "}
                <a
                  href="https://optout.aboutads.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  AboutAds.info
                </a>{" "}
                and{" "}
                <a
                  href="https://www.youronlinechoices.eu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Your Online Choices (EU)
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              5. Data Sharing &amp; Retention
            </h2>
            <p className="mb-3">
              We do not sell, rent, or trade your personal data. Information is shared only with
              essential infrastructure providers (hosting, Web3Forms email delivery, analytics, and
              ad networks) strictly as needed to run the site.
            </p>
            <p>
              Contact emails are kept only as long as necessary to address your inquiry or maintain
              support records, unless deletion is requested earlier.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              6. Your Privacy Rights (GDPR &amp; CCPA)
            </h2>
            <p className="mb-3">
              Depending on your jurisdiction — including the European Economic Area (EEA), the
              United Kingdom, and California — you have specific rights regarding personal
              information you provide to us:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-slate-900">Access &amp; Correction:</strong> Request a copy
                of personal contact details or ask us to correct inaccurate information.
              </li>
              <li>
                <strong className="text-slate-900">Deletion:</strong> Request deletion of past
                contact messages or emails you sent us.
              </li>
              <li>
                <strong className="text-slate-900">No Sale of Personal Data:</strong> BitumenCalcPro
                has not sold personal information in the past 12 months and does not sell user data.
              </li>
              <li>
                <strong className="text-slate-900">Non-Discrimination:</strong> We never limit
                access to our calculators if you exercise your privacy rights or disable cookies.
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              7. Children&apos;s Privacy (COPPA)
            </h2>
            <p>
              BitumenCalcPro is intended for adult professionals, paving contractors, and
              university-level students. We do not knowingly collect personal information from
              children under 13. If you believe a child under 13 has submitted contact details to
              us, please email us immediately so we can delete the record.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              8. Third-Party Links
            </h2>
            <p>
              Our calculators and technical articles include links to external standards bodies and
              government resources (such as ASTM, AASHTO, and FHWA). We are not responsible for the
              privacy practices or content of external websites.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our tools,
              analytics, advertising partners, or legal obligations. Updates take effect when posted
              on this page with a revised &ldquo;Effective&rdquo; date.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">10. Contact Us</h2>
            <p className="text-sm sm:text-[15px] text-slate-700">
              <strong>BitumenCalcPro</strong> &middot; Nabeel Awan &middot; Islamabad, Pakistan
              <br />
              Email:{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>{" "}
              &middot;{" "}
              <Link
                href="/contact-us"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                Contact Form
              </Link>
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
