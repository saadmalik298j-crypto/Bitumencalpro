// app/about-us/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "About Us | BitumenCalcPro",
  description:
    "Learn about BitumenCalcPro, founded by Nabeel Awan in Islamabad, Pakistan, providing transparent bitumen and asphalt calculators and technical guides.",
  alternates: { canonical: "https://bitumencalcpro.com/about-us" },
  openGraph: {
    title: "About Us | BitumenCalcPro",
    description:
      "Learn about BitumenCalcPro — an independent platform for practical bitumen, asphalt, and pavement calculations founded by Nabeel Awan.",
    url: "https://bitumencalcpro.com/about-us",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | BitumenCalcPro",
    description:
      "Learn about BitumenCalcPro — an independent platform for practical bitumen, asphalt, and pavement calculations.",
  },
};

export default function AboutUsPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About BitumenCalcPro",
    url: "https://bitumencalcpro.com/about-us",
    description:
      "Learn about BitumenCalcPro — an independent online resource for practical bitumen, asphalt, and pavement calculations.",
    isPartOf: {
      "@type": "WebSite",
      name: "BitumenCalcPro",
      url: "https://bitumencalcpro.com",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BitumenCalcPro",
    url: "https://bitumencalcpro.com",
    logo: {
      "@type": "ImageObject",
      url: "https://bitumencalcpro.com/icon.png",
      width: 512,
      height: 512,
    },
    email: "contact@bitumencalcpro.com",
    description:
      "Free online bitumen and asphalt calculation platform for civil engineers, paving contractors, and students.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    sameAs: [
      "https://x.com/bitumencalcpro",
      "https://web.facebook.com/profile.php?id=61592790119864",
      "https://www.instagram.com/bitumencalcpro/",
      "https://www.youtube.com/@bitumencalcpro",
    ],
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nabeel Awan",
    url: "https://bitumencalcpro.com/about-us",
    image: "https://bitumencalcpro.com/nabeel-awan-bitumencalcpro-founder.webp",
    jobTitle: "Founder & Developer",
    email: "contact@bitumencalcpro.com",
    description:
      "Web developer and founder of BitumenCalcPro based in Islamabad, Pakistan, focused on clear bitumen, asphalt, and pavement calculation tools.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    worksFor: {
      "@type": "Organization",
      name: "BitumenCalcPro",
      url: "https://bitumencalcpro.com",
    },
    sameAs: [
      "https://web.facebook.com/p/Nabeel-Awan-61592639548311/",
      "https://www.instagram.com/nabeelawan78y7/",
    ],
  };

  return (
    <>
      <Script
        id="schema-about-page"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <Script
        id="schema-organization"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="schema-person"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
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
              <span className="text-slate-800 font-medium">About Us</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80 mb-3">
              About BitumenCalcPro
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              About Us
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              Built to make pavement, asphalt, and bitumen material estimation faster, clearer, and
              accessible anywhere without spreadsheets or paywalls.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span>
                <strong className="text-slate-700 font-semibold">Founder:</strong> Nabeel Awan
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Location:</strong> Islamabad,
                Pakistan
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Access:</strong> 100% Free &amp;
                No Sign-Up
              </span>
            </div>
          </header>

          {/* Overview Callout */}
          <div className="bg-teal-50/50 border border-teal-200/70 rounded-xl p-5">
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Our Mission:</strong> BitumenCalcPro (
              <Link href="/" className="text-teal-700 underline underline-offset-2 font-medium">
                https://bitumencalcpro.com
              </Link>
              ) provides formula-transparent calculators and plain-language guides so contractors,
              quantity surveyors, engineers, and civil engineering students can check pavement
              material quantities in seconds.
            </p>
          </div>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              1. Why We Built BitumenCalcPro
            </h2>
            <p className="mb-3">
              On paving jobs and in civil engineering coursework, estimating asphalt tonnage,
              bitumen binder percentage, tack coat dilution, and recycled millings often relies on
              manual spreadsheets where unit conversions (metric tonnes vs. US short tons, kg/m³
              vs. lb/ft³) easily cause costly errors.
            </p>
            <p>
              BitumenCalcPro was created to solve that problem with clean, mobile-friendly tools
              that show their underlying math, support both metric and imperial units, and let you
              adjust mix density and waste allowances to match real site conditions.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
              2. Meet the Founder
            </h2>
            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
              <div className="w-24 h-24 shrink-0 relative rounded-full overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                <Image
                  src="/nabeel-awan-bitumencalcpro-founder.webp"
                  alt="Nabeel Awan, founder of BitumenCalcPro"
                  fill
                  className="object-cover"
                  sizes="96px"
                  priority
                />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-bold text-slate-900">Nabeel Awan</h3>
                <p className="text-sm text-teal-700 font-medium mb-2">
                  Founder &amp; Developer &middot; Islamabad, Pakistan
                </p>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-3">
                  Nabeel Awan develops and maintains BitumenCalcPro&apos;s calculators, unit
                  converters, and educational reference guides, checking calculation models against
                  published highway engineering handbooks and contractor feedback.
                </p>
                <p className="text-sm text-slate-600">
                  Follow:{" "}
                  <a
                    href="https://web.facebook.com/p/Nabeel-Awan-61592639548311/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Facebook
                  </a>{" "}
                  &middot;{" "}
                  <a
                    href="https://www.instagram.com/nabeelawan78y7/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Instagram
                  </a>
                </p>
              </div>
            </div>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              3. Calculators &amp; Resources on This Site
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Bitumen &amp; Asphalt Mix Calculator
                </Link>{" "}
                — estimates HMA weight, bitumen binder tonnes/litres/drums, and aggregate tonnage.
              </li>
              <li>
                <Link
                  href="/asphalt-tonnage-calculator"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Asphalt Tonnage Calculator
                </Link>{" "}
                — computes hot mix asphalt tonnage from pavement area, thickness, and density.
              </li>
              <li>
                <Link
                  href="/asphalt-driveway-cost-calculator"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Asphalt Driveway Cost Calculator
                </Link>{" "}
                — estimates material weight, base prep, and residential or commercial budgets.
              </li>
              <li>
                <Link
                  href="/tack-coat-calculator"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Tack Coat Calculator
                </Link>{" "}
                — calculates emulsion spray volumes, added water, and residual binder rates.
              </li>
              <li>
                <Link
                  href="/asphalt-millings-calculator"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Asphalt Millings Calculator
                </Link>{" "}
                — estimates recycled asphalt pavement (RAP) loose and compacted quantities.
              </li>
              <li>
                <Link
                  href="/bitumen-tank-volume-calculator"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Bitumen Tank Volume Calculator
                </Link>{" "}
                — computes horizontal and vertical cylindrical storage tank capacity and fill
                levels.
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              4. Editorial Standards &amp; Engineering References
            </h2>
            <p className="mb-3">
              We publish transparent formulas and default densities derived from recognized civil
              engineering literature and highway manuals, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li>
                <a
                  href="https://www.transportation.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  AASHTO
                </a>{" "}
                — highway pavement design guides and volumetric test methods (T 209, T 166).
              </li>
              <li>
                <a
                  href="https://www.asphaltinstitute.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Asphalt Institute (MS-2 &amp; MS-4)
                </a>{" "}
                — mix design methods and asphalt handbook references.
              </li>
              <li>
                <a
                  href="https://www.astm.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  ASTM International
                </a>{" "}
                — bituminous mixture testing standards (such as D6926 and D2041).
              </li>
              <li>
                <a
                  href="https://www.asphaltpavement.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  National Asphalt Pavement Association (NAPA)
                </a>{" "}
                — paving, compaction, and mix production publications.
              </li>
            </ul>
            <p className="text-sm text-slate-600">
              All calculator outputs are planning aids — confirm final quantities with a licensed
              engineer or material supplier before ordering. See our{" "}
              <Link
                href="/disclaimer"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                Disclaimer
              </Link>
              .
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              5. How BitumenCalcPro Stays Free
            </h2>
            <p>
              BitumenCalcPro is completely free with no subscriptions, accounts, or gated tools.
              Hosting, domain maintenance, and ongoing updates may be supported by third-party
              advertising (such as Google AdSense). Any advertising partners have zero influence
              over our mathematical formulas, density defaults, or educational guides.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              6. Contact &amp; Corrections
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-700">
              Have feedback, a correction, or a suggestion for a new calculator? Write to{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>{" "}
              or use our{" "}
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
