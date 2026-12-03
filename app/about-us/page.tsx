// app/about-us/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "About Us | BitumenCalcPro",
  description:
    "Learn about BitumenCalcPro, founded by Nabeel Awan in Islamabad, Pakistan, to provide clear, free bitumen and asphalt calculators and practical guides.",
  alternates: { canonical: "https://bitumencalcpro.com/about-us" },
  openGraph: {
    title: "About Us | BitumenCalcPro",
    description:
      "Learn about BitumenCalcPro — an independent resource for simple, practical bitumen, asphalt, and pavement calculations founded by Nabeel Awan.",
    url: "https://bitumencalcpro.com/about-us",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | BitumenCalcPro",
    description:
      "Learn about BitumenCalcPro — an independent resource for simple, practical bitumen, asphalt, and pavement calculations.",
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

      <div className="bg-white text-slate-800 min-h-screen">
        {/* Top Document Header */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
              <Link href="/" className="hover:text-slate-900 underline underline-offset-2">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-slate-800 font-medium">About Us</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              About BitumenCalcPro
            </h1>
            <p className="text-slate-600 text-base leading-relaxed mb-3">
              Who runs this website, how our formulas are checked, and how to reach us.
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
          {/* At a Glance */}
          <section className="border-l-4 border-teal-600 bg-slate-50 px-5 py-4 rounded-r-md mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900 mb-2">
              At a Glance
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
              <li>
                <strong>Purpose:</strong> Free, transparent asphalt and bitumen calculators with
                metric and imperial units.
              </li>
              <li>
                <strong>Published by:</strong> Nabeel Awan in Islamabad, Pakistan.
              </li>
              <li>
                <strong>References:</strong> Formulas and tables checked against ASTM, AASHTO,
                Asphalt Institute, and NAPA guides.
              </li>
            </ul>
          </section>

          <div className="space-y-9 text-[15px] sm:text-base leading-7 text-slate-700">
            <section>
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-100 mb-3">
                1. What BitumenCalcPro Does
              </h2>
              <p>
                <strong>BitumenCalcPro</strong> (
                <Link
                  href="/"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  bitumencalcpro.com
                </Link>
                ) offers free calculators and plain-language guides for road construction, driveway
                paving, and bitumen estimation. Each tool shows its formula and density settings so
                contractors, engineers, and students can adjust values to match real project mixes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-100 mb-4">
                2. Founder &amp; Maintainer
              </h2>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                <div className="w-24 h-24 shrink-0 relative rounded-full overflow-hidden border border-slate-300 bg-slate-100">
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
                  <p className="text-sm text-slate-500 mb-2">
                    Founder &amp; Developer &middot; Islamabad, Pakistan
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed mb-2">
                    Nabeel Awan builds and maintains the calculators, formulas, and guides on
                    BitumenCalcPro, focusing on fast, practical tools for pavement estimation.
                  </p>
                  <p className="text-sm text-slate-700">
                    <a
                      href="mailto:contact@bitumencalcpro.com"
                      className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                    >
                      contact@bitumencalcpro.com
                    </a>{" "}
                    &middot;{" "}
                    <a
                      href="https://web.facebook.com/p/Nabeel-Awan-61592639548311/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                    >
                      Facebook
                    </a>{" "}
                    &middot;{" "}
                    <a
                      href="https://www.instagram.com/nabeelawan78y7/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                    >
                      Instagram
                    </a>
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-100 mb-3">
                3. Tools on BitumenCalcPro
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Link
                    href="/"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Bitumen &amp; Asphalt Mix Calculator
                  </Link>{" "}
                  — HMA tonnage, binder weight/litres/drums, and aggregates.
                </li>
                <li>
                  <Link
                    href="/asphalt-tonnage-calculator"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Asphalt Tonnage Calculator
                  </Link>{" "}
                  — hot mix asphalt weight from area and depth.
                </li>
                <li>
                  <Link
                    href="/asphalt-driveway-cost-calculator"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Asphalt Driveway Cost Calculator
                  </Link>{" "}
                  — material and paving budget estimates.
                </li>
                <li>
                  <Link
                    href="/tack-coat-calculator"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Tack Coat Calculator
                  </Link>{" "}
                  — emulsion and residual binder application rates.
                </li>
                <li>
                  <Link
                    href="/asphalt-millings-calculator"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Asphalt Millings Calculator
                  </Link>{" "}
                  — recycled asphalt (RAP) volume and weight.
                </li>
                <li>
                  <Link
                    href="/bitumen-tank-volume-calculator"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    Bitumen Tank Volume Calculator
                  </Link>{" "}
                  — horizontal and vertical cylindrical tank capacity.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-100 mb-3">
                4. How Content &amp; Formulas Are Checked
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <a
                    href="https://www.transportation.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                  >
                    AASHTO
                  </a>{" "}
                  — highway design guides and volumetric test standards (T 209, T 166).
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
                  — mix design and pavement handbook references.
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
                  — bituminous testing methods (D6926, D2041).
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
                  — paving and compaction guides.
                </li>
              </ul>
              <p className="mt-3 text-sm text-slate-600">
                All calculations are planning aids — confirm final project orders with a licensed
                engineer or supplier (see{" "}
                <Link
                  href="/disclaimer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Disclaimer
                </Link>
                ).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-100 mb-3">
                5. How the Site Stays Free
              </h2>
              <p>
                BitumenCalcPro has no subscriptions or paywalls. Hosting and maintenance are funded
                by ads (such as Google AdSense). Advertisers have zero influence over our calculator
                formulas or guides.
              </p>
            </section>

            <section className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-sm leading-relaxed">
              <h2 className="text-base font-bold text-slate-900 mb-2">Contact &amp; Feedback</h2>
              <p className="mb-1">
                <strong>Owner:</strong> Nabeel Awan &middot; BitumenCalcPro (Islamabad, Pakistan)
              </p>
              <p>
                <strong>Email:</strong>{" "}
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
          </div>
        </article>
      </div>
    </>
  );
}
