// app/dmca/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "DMCA Policy | BitumenCalcPro",
  description:
    "BitumenCalcPro Digital Millennium Copyright Act (DMCA) Policy. Learn how to submit copyright takedown notices and counter-notifications.",
  alternates: { canonical: "https://bitumencalcpro.com/dmca" },
  openGraph: {
    title: "DMCA Policy | BitumenCalcPro",
    description:
      "Learn how to report copyright infringement to BitumenCalcPro and how DMCA notices are processed.",
    url: "https://bitumencalcpro.com/dmca",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DMCA Policy | BitumenCalcPro",
    description:
      "Learn how to report copyright infringement to BitumenCalcPro and how DMCA notices are processed.",
  },
};

export default function DmcaPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "DMCA Policy | BitumenCalcPro",
    url: "https://bitumencalcpro.com/dmca",
    description:
      "DMCA copyright policy and procedures for filing takedown notices and counter-notices with BitumenCalcPro.",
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
        id="schema-dmca-page"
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
              <span className="text-slate-800 font-medium">DMCA Policy</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80 mb-3">
              Copyright Protection
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              DMCA Copyright Policy
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              BitumenCalcPro respects intellectual property rights and responds promptly to valid
              notices under the Digital Millennium Copyright Act (DMCA).
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span>
                <strong className="text-slate-700 font-semibold">Effective:</strong> December 3, 2026
              </span>
              <span className="hidden sm:inline text-slate-300">&bull;</span>
              <span>
                <strong className="text-slate-700 font-semibold">Designated Agent:</strong> Nabeel
                Awan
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
              1. Copyright Policy Overview
            </h2>
            <p>
              BitumenCalcPro (
              <Link href="/" className="text-teal-700 underline underline-offset-2 font-medium">
                https://bitumencalcpro.com
              </Link>
              ) respects the intellectual property rights of authors, engineers, and creators. In
              accordance with Title 17, United States Code, Section 512(c) (
              <a
                href="https://www.copyright.gov/dmca/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
              >
                DMCA
              </a>
              ), we will investigate and remove or disable access to material claimed to be
              infringing upon receipt of a complete notice.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              2. How to File a DMCA Takedown Notice
            </h2>
            <p className="mb-3">
              To submit a valid copyright infringement notice, please include all five statutory
              elements below:
            </p>
            <ol className="list-decimal pl-6 space-y-2.5">
              <li>
                <strong className="text-slate-900">Contact Information:</strong> Your full legal
                name, physical mailing address, telephone number, and email address.
              </li>
              <li>
                <strong className="text-slate-900">Copyrighted Work:</strong> A clear description or
                link identifying the original copyrighted text, diagram, or image claimed to be
                infringed.
              </li>
              <li>
                <strong className="text-slate-900">Infringing URL:</strong> The exact page URL on{" "}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm">
                  bitumencalcpro.com
                </code>{" "}
                where the material is located.
              </li>
              <li>
                <strong className="text-slate-900">Good-Faith Statement:</strong> A statement that
                you have a good-faith belief that the disputed use is not authorized by the
                copyright owner, its agent, or the law.
              </li>
              <li>
                <strong className="text-slate-900">Accuracy &amp; Signature:</strong> A statement,
                under penalty of perjury, that the information in your notice is accurate and that
                you are the copyright owner or authorized to act on the owner&apos;s behalf,
                followed by your physical or electronic signature.
              </li>
            </ol>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              3. Designated Copyright Contact
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-700">
              Send all DMCA takedown notices and counter-notices to <strong>Nabeel Awan</strong>{" "}
              (BitumenCalcPro, Islamabad, Pakistan) at{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>{" "}
              with the subject line <strong>&ldquo;DMCA Takedown Notice&rdquo;</strong>. Valid
              notices are acknowledged within 24 to 48 business hours.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              4. Filing a Counter-Notification
            </h2>
            <p className="mb-3">
              If you believe material was removed or disabled due to mistake or misidentification
              under 17 U.S.C. § 512(g), you may send a written counter-notice to{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>{" "}
              including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your physical or electronic signature.</li>
              <li>
                Identification of the removed material and the exact URL where it previously
                appeared.
              </li>
              <li>
                A statement under penalty of perjury that you have a good-faith belief the material
                was removed by mistake or misidentification.
              </li>
              <li>Your name, mailing address, telephone number, and email address.</li>
              <li>
                A statement consenting to the jurisdiction of the appropriate judicial court for your
                address.
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              5. Good-Faith Notice &amp; Repeat Infringer Policy
            </h2>
            <p className="mb-3">
              Under{" "}
              <a
                href="https://www.copyright.gov/title17/92chap5.html#512"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
              >
                17 U.S.C. § 512(f)
              </a>
              , any person who knowingly materially misrepresents that material is infringing may be
              liable for damages, including costs and attorneys&apos; fees.
            </p>
            <p>
              BitumenCalcPro maintains a policy of terminating access or privileges for repeat
              infringers where applicable.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
