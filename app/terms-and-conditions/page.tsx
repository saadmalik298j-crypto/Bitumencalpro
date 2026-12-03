// app/terms-and-conditions/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Terms and Conditions | BitumenCalcPro",
  description:
    "Terms and Conditions governing your use of BitumenCalcPro calculators, engineering guides, intellectual property, advertising disclosures, and liability limits.",
  alternates: { canonical: "https://bitumencalcpro.com/terms-and-conditions" },
  openGraph: {
    title: "Terms and Conditions | BitumenCalcPro",
    description:
      "Review the Terms and Conditions of use for BitumenCalcPro calculators and guides.",
    url: "https://bitumencalcpro.com/terms-and-conditions",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | BitumenCalcPro",
    description:
      "Review the Terms and Conditions of use for BitumenCalcPro calculators and guides.",
  },
};

export default function TermsPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms and Conditions | BitumenCalcPro",
    url: "https://bitumencalcpro.com/terms-and-conditions",
    description:
      "Terms and Conditions governing use of BitumenCalcPro calculators and educational resources.",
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
        id="schema-terms-page"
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
              <span className="text-slate-800 font-medium">Terms and Conditions</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80 mb-3">
              Terms of Service
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Terms and Conditions
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              Please read these Terms and Conditions carefully before using BitumenCalcPro&apos;s
              calculators, tables, and technical guides.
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

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using BitumenCalcPro (
              <Link href="/" className="text-teal-700 underline underline-offset-2 font-medium">
                https://bitumencalcpro.com
              </Link>
              ), you agree to be bound by these Terms and Conditions and our{" "}
              <Link
                href="/privacy-policy"
                className="text-teal-700 underline underline-offset-2 font-medium"
              >
                Privacy Policy
              </Link>
              . If you do not agree with any part of these terms, please discontinue use of the
              website.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              2. Description of Service
            </h2>
            <p>
              BitumenCalcPro provides free, browser-based calculation tools — including the Bitumen
              Calculator, Asphalt Tonnage Calculator, Driveway Cost Estimator, Tack Coat Calculator,
              Asphalt Millings Calculator, and Bitumen Tank Volume Calculator — along with
              educational articles for contractors, civil engineers, quantity surveyors, and
              students.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              3. Estimation &amp; Engineering Notice
            </h2>
            <p className="mb-3">
              All calculations and technical guides are provided strictly for preliminary planning,
              budgeting, and educational use. Actual paving quantities depend on project-specific
              Job-Mix Formulas (JMF), aggregate bulk specific gravity, field compaction, base
              surface irregularities, and construction waste factors.
            </p>
            <p>
              BitumenCalcPro does not provide licensed civil or structural engineering certification.
              Always verify final quantities with your asphalt plant, testing laboratory, or a
              licensed engineer before ordering materials or submitting bids. See our{" "}
              <Link
                href="/disclaimer"
                className="text-teal-700 underline underline-offset-2 font-medium"
              >
                Disclaimer
              </Link>{" "}
              for full details.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              4. Acceptable Use
            </h2>
            <p className="mb-3">
              <strong className="text-slate-900">Permitted Use:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-5">
              <li>
                Use all calculators freely for personal, academic, or commercial project estimates.
              </li>
              <li>
                Share links to our calculators and guides with clients, students, or team members.
              </li>
              <li>Reference standard formulas in your own notes after verifying local mix data.</li>
            </ul>
            <p className="mb-3">
              <strong className="text-slate-900">Prohibited Conduct:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Copy, republish, scrape, or mirror our articles, graphics, or calculator code
                without written permission.
              </li>
              <li>Resell or repackage our free web tools as a paid product or service.</li>
              <li>Use automated bots or scripts that place excessive load on our servers.</li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              5. Intellectual Property
            </h2>
            <p>
              All original text, calculator software, interface layouts, diagrams, and branding on
              BitumenCalcPro are the property of BitumenCalcPro and its founder, Nabeel Awan, and
              are protected by applicable copyright laws. Copyright notices and takedown requests
              are handled under our{" "}
              <Link href="/dmca" className="text-teal-700 underline underline-offset-2 font-medium">
                DMCA Policy
              </Link>
              .
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              6. Advertising &amp; External Links
            </h2>
            <p className="mb-3">
              To keep our calculators free to access, BitumenCalcPro may display advertisements from
              third-party networks including Google AdSense. BitumenCalcPro does not endorse,
              verify, or guarantee any product or service advertised on the site.
            </p>
            <p>
              Our pages also link to external organizations (such as ASTM, AASHTO, and FHWA) for
              reference. We have no control over third-party sites and assume no responsibility for
              their content or policies.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              7. Disclaimer of Warranties
            </h2>
            <p>
              BitumenCalcPro is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo;
              basis without warranties of any kind, express or implied, including implied warranties
              of merchantability, fitness for a particular purpose, accuracy, or uninterrupted
              availability.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              8. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, BitumenCalcPro and its owner, Nabeel Awan,
              shall not be liable for any direct, indirect, incidental, consequential, or special
              damages — including material shortages, over-orders, cost overruns, bidding losses, or
              construction defects — arising from your use of or reliance upon this website.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              9. Changes &amp; General Terms
            </h2>
            <p>
              We may revise these Terms and Conditions at any time by updating this page. Continued
              use of BitumenCalcPro after changes are posted constitutes acceptance of the updated
              terms. If any provision is found unenforceable, the remaining sections remain in
              effect.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              10. Contact Information
            </h2>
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
