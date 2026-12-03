// app/cookie-policy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Cookie Policy | BitumenCalcPro",
  description:
    "Cookie Policy for BitumenCalcPro. Learn what cookies we use for site performance, analytics, and Google AdSense, and how to manage your preferences.",
  alternates: { canonical: "https://bitumencalcpro.com/cookie-policy" },
  openGraph: {
    title: "Cookie Policy | BitumenCalcPro",
    description:
      "Detailed Cookie Policy explaining how BitumenCalcPro uses cookies and how you can control or disable them.",
    url: "https://bitumencalcpro.com/cookie-policy",
    siteName: "BitumenCalcPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | BitumenCalcPro",
    description:
      "Detailed Cookie Policy explaining how BitumenCalcPro uses cookies and how you can control or disable them.",
  },
};

export default function CookiePolicyPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Cookie Policy | BitumenCalcPro",
    url: "https://bitumencalcpro.com/cookie-policy",
    description:
      "Cookie Policy for BitumenCalcPro covering essential cookies, analytics, usability, and advertising cookies.",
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
        id="schema-cookie-page"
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
              <span className="text-slate-800 font-medium">Cookie Policy</span>
            </nav>

            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80 mb-3">
              Cookie Disclosures
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Cookie Policy
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              How BitumenCalcPro and our analytics and advertising partners use cookies and similar
              technologies, plus how you can control them.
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
              <strong className="text-slate-900">Summary:</strong> Every calculator on{" "}
              <Link href="/" className="text-teal-700 underline underline-offset-2 font-medium">
                BitumenCalcPro
              </Link>{" "}
              works without cookies. You can disable or clear cookies in your browser at any time
              without losing access to our calculation tools.
            </p>
          </div>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files stored on your computer or mobile device by your web
              browser when you visit a website. They are widely used to keep sites functioning
              smoothly, measure visitor traffic, and support advertising on free websites. Cookies
              cannot access files on your device or run executable code.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              2. How We Use Cookies
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-slate-900">Essential &amp; Performance:</strong> Support
                core page delivery, security, and responsive navigation.
              </li>
              <li>
                <strong className="text-slate-900">Traffic Analytics:</strong> Understand which
                paving guides and calculators visitors rely on most.
              </li>
              <li>
                <strong className="text-slate-900">Usability Diagnostics:</strong> Spot layout or
                interaction issues on desktop and mobile browsers.
              </li>
              <li>
                <strong className="text-slate-900">Advertising:</strong> Allow third-party ad
                partners (such as Google AdSense) to serve and limit repeated ads.
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
              3. Cookies &amp; Third-Party Services
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-900">
                    <th className="py-3.5 px-4 font-semibold">Category</th>
                    <th className="py-3.5 px-4 font-semibold">Provider</th>
                    <th className="py-3.5 px-4 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">Essential</td>
                    <td className="py-3.5 px-4">BitumenCalcPro</td>
                    <td className="py-3.5 px-4">
                      Supports basic page rendering, routing, and security.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">Analytics</td>
                    <td className="py-3.5 px-4">Google Analytics (GA4)</td>
                    <td className="py-3.5 px-4">
                      Measures aggregated visits, popular calculators, and page performance.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">Usability</td>
                    <td className="py-3.5 px-4">Microsoft Clarity</td>
                    <td className="py-3.5 px-4">
                      Helps identify broken UI controls, layout shifts, and mobile UX issues.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">Advertising</td>
                    <td className="py-3.5 px-4">Google AdSense</td>
                    <td className="py-3.5 px-4">
                      Serves relevant advertisements and prevents repetitive ad impressions.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              4. Managing Cookies &amp; Opting Out
            </h2>
            <p className="mb-3">
              You can control personalized advertising and analytics cookies using industry opt-out
              tools:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-5">
              <li>
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Google Ads Settings
                </a>{" "}
                — turn off personalized Google ads.
              </li>
              <li>
                <a
                  href="https://optout.aboutads.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  AboutAds.info (DAA)
                </a>{" "}
                and{" "}
                <a
                  href="https://www.youronlinechoices.eu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Your Online Choices (EU)
                </a>{" "}
                — manage third-party advertising cookies.
              </li>
              <li>
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>{" "}
                — disable Google Analytics measurement across sites.
              </li>
            </ul>

            <p className="mb-3">
              You can also view, block, or delete cookies directly in your browser settings:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <a
                  href="https://support.google.com/chrome/answer/95647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                >
                  Google Chrome Cookie Settings
                </a>
              </li>
              <li>
                <a
                  href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                >
                  Mozilla Firefox Privacy &amp; Cookies
                </a>
              </li>
              <li>
                <a
                  href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                >
                  Apple Safari Cookie Settings
                </a>
              </li>
              <li>
                <a
                  href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 underline underline-offset-2"
                >
                  Microsoft Edge Cookie Settings
                </a>
              </li>
            </ul>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              5. Updates &amp; Contact
            </h2>
            <p className="mb-3">
              This Cookie Policy should be read alongside our{" "}
              <Link
                href="/privacy-policy"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                Privacy Policy
              </Link>
              . We may update this page if our cookies or service providers change.
            </p>
            <p className="text-sm sm:text-[15px] text-slate-700">
              Questions? Contact <strong>Nabeel Awan</strong> (BitumenCalcPro, Islamabad, Pakistan)
              at{" "}
              <a
                href="mailto:contact@bitumencalcpro.com"
                className="text-teal-700 hover:text-teal-800 underline underline-offset-2 font-medium"
              >
                contact@bitumencalcpro.com
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
