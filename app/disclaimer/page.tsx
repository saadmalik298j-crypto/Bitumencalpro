// app/disclaimer/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Disclaimer | BitumenCalcPro",
  description:
    "Engineering estimation Disclaimer for BitumenCalcPro. Understand calculation assumptions, real-world site variables, and advertising disclosures.",
  alternates: { canonical: "https://bitumencalcpro.com/disclaimer" },
  openGraph: {
    title: "Disclaimer | BitumenCalcPro",
    description:
      "Important engineering estimation disclaimer and advertising disclosures for BitumenCalcPro.",
    url: "https://bitumencalcpro.com/disclaimer",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Disclaimer | BitumenCalcPro",
    description:
      "Important engineering estimation disclaimer and advertising disclosures for BitumenCalcPro.",
  },
};

export default function DisclaimerPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Disclaimer | BitumenCalcPro",
    url: "https://bitumencalcpro.com/disclaimer",
    description:
      "Engineering estimation disclaimer, industry standard references, and advertising disclosures for BitumenCalcPro.",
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
        id="schema-disclaimer-page"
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
              <span className="text-slate-800 font-medium">Disclaimer</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 mb-3">
              Engineering &amp; Legal Notice
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Disclaimer
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              Important information regarding the mathematical assumptions, estimation boundaries,
              and advertising disclosures on BitumenCalcPro.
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

          <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-5">
            <p className="text-sm sm:text-[15px] text-amber-950 leading-relaxed">
              <strong>Important Notice:</strong> All calculator results, material weights, emulsion
              volumes, and cost projections on BitumenCalcPro are preliminary estimates for planning
              and educational use. Confirm final numbers with a licensed civil engineer or your
              asphalt supplier before ordering materials.
            </p>
          </div>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              1. Estimation Scope
            </h2>
            <p>
              BitumenCalcPro tools compute asphalt, bitumen, tack coat, millings, and storage tank
              quantities using standard volumetric formulas and representative compacted densities
              (such as 2,300 to 2,450 kg/m³ for dense-graded hot mix asphalt). These values are
              intended for budgeting, early takeoffs, and study — not final stamped construction
              quantities.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              2. Not Professional Engineering Advice
            </h2>
            <p>
              BitumenCalcPro is an independent web resource maintained by Nabeel Awan, not a
              licensed engineering consultancy. Nothing published on this website constitutes
              professional engineering advice, structural certification, or legal guidance.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              3. Real-World Site Variables
            </h2>
            <p className="mb-3">
              Actual jobsite material consumption often differs from theoretical calculations due
              to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-slate-900">Job-Mix Formula (JMF):</strong> Exact aggregate
                specific gravity and lab-tested binder percentage from your plant.
              </li>
              <li>
                <strong className="text-slate-900">Subgrade &amp; Base Irregularities:</strong> Low
                spots, ruts, or soft base sections that require extra material.
              </li>
              <li>
                <strong className="text-slate-900">Field Compaction:</strong> Achieved density under
                roller passes compared to target lab density.
              </li>
              <li>
                <strong className="text-slate-900">Waste Allowance:</strong> Normal site losses,
                edge tapering, and truck residue (commonly 5% to 10%).
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              4. Industry Standards &amp; Local Codes
            </h2>
            <p className="mb-3">
              Regional specifications, highway agency manuals, and approved project drawings always
              take precedence over web calculator defaults. For official standards, consult:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <a
                  href="https://www.astm.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  ASTM International
                </a>{" "}
                — material and laboratory testing standards
              </li>
              <li>
                <a
                  href="https://www.transportation.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  AASHTO Highway Standards
                </a>{" "}
                — pavement design and volumetric guides
              </li>
              <li>
                <a
                  href="https://www.fhwa.dot.gov/pavement/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Federal Highway Administration (FHWA)
                </a>{" "}
                — highway pavement publications
              </li>
              <li>
                <a
                  href="https://www.asphaltinstitute.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Asphalt Institute Manuals
                </a>{" "}
                — MS-2 &amp; MS-4 mix design handbooks
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              5. Cost &amp; Price Estimates
            </h2>
            <p>
              Material and driveway cost ranges shown in our calculators and articles are broad
              illustrative estimates. Local contractor quotes vary significantly based on crude oil
              pricing, hauling distance, site preparation, drainage work, and regional labor rates.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              6. Advertising &amp; Editorial Independence
            </h2>
            <p>
              BitumenCalcPro is supported by third-party advertising networks, primarily Google
              AdSense. Advertisements are clearly separated from editorial content and calculator
              outputs. Showing an ad does not constitute an endorsement, and ad partners have no
              influence over our formulas or guides.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              7. Limitation of Liability
            </h2>
            <p>
              Under no circumstances shall BitumenCalcPro or its founder, Nabeel Awan, be held
              liable for financial losses, material under-runs or over-runs, contractor disputes, or
              pavement failures resulting from reliance on calculations or articles on this website.
              Users assume full responsibility for verifying all inputs and outputs.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              8. Formula Feedback &amp; Contact
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-700">
              Spotted a calculation issue or want to suggest a refinement? Email{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>{" "}
              or reach us via the{" "}
              <Link
                href="/contact-us"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                Contact Form
              </Link>
              .
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
