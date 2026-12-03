"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { name: "Bitumen Calculator", href: "/" },
  { name: "Asphalt Tonnage", href: "/asphalt-tonnage-calculator" },
  { name: "Asphalt Millings", href: "/asphalt-millings-calculator" },
  { name: "Driveway Cost", href: "/asphalt-driveway-cost-calculator" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const isOpen = openForPath === pathname;

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const openMenu = () => setOpenForPath(pathname);
  const closeMenu = () => setOpenForPath(null);

  return (
    <>
      <style>{`
        /* ── Asymmetric Hamburger ── */
        .bcp-btn {
          display: flex;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px 4px;
          color: #e2e8f0;
        }
        .bcp-bar {
          width: 22px;
          height: 2px;
          border-radius: 999px;
          background: currentColor;
          transition: width 0.25s ease, background-color 0.2s ease;
        }
        .bcp-bar:nth-child(2) { width: 14px; }
        .bcp-btn:hover .bcp-bar { width: 22px; }
        .bcp-btn:hover { color: #5eead4; }

        /* ── Backdrop ── */
        .bcp-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 23, 0.68);
          backdrop-filter: blur(4px);
          z-index: 999;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.35s ease;
        }
        .bcp-backdrop.open {
          opacity: 1;
          pointer-events: all;
        }

        /* ── Slide-in Drawer ── */
        .bcp-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 100%;
          max-width: 340px;
          height: 100dvh;
          background: #0f172a;
          background-image: linear-gradient(165deg, #0f172a 0%, #0d2f33 58%, #070b14 100%);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1);
          border-left: 1px solid rgba(45, 212, 191, 0.2);
          box-shadow: -16px 0 40px rgba(0, 0, 0, 0.5);
        }
        .bcp-drawer.open { transform: translateX(0); }

        /* ── Drawer Header ── */
        .bcp-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid rgba(45, 212, 191, 0.2);
        }

        .bcp-wordmark {
          font-weight: 800;
          font-size: 17px;
          color: #f8fafc;
          letter-spacing: -0.01em;
        }
        .bcp-wordmark::after {
          content: '.';
          color: #f97316;
        }

        .bcp-x {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 6px 2px;
          transition: color 0.2s;
        }
        .bcp-x:hover { color: #5eead4; }
        .bcp-x::before {
          content: '';
          display: block;
          width: 14px;
          height: 1.5px;
          background: currentColor;
        }

        /* ── Section Label ── */
        .bcp-section {
          padding: 20px 24px 8px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(94, 234, 212, 0.55);
        }

        /* ── Links ── */
        .bcp-links {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          padding-bottom: 12px;
        }

        .bcp-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          font-size: 19px;
          font-weight: 600;
          color: #f1f5f9;
          text-decoration: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.3s ease, transform 0.3s ease, color 0.2s, background 0.2s;
        }
        .bcp-drawer.open .bcp-link:nth-child(1) { opacity: 1; transform: none; transition-delay: 0.12s; }
        .bcp-drawer.open .bcp-link:nth-child(2) { opacity: 1; transform: none; transition-delay: 0.17s; }
        .bcp-drawer.open .bcp-link:nth-child(3) { opacity: 1; transform: none; transition-delay: 0.22s; }
        .bcp-drawer.open .bcp-link:nth-child(4) { opacity: 1; transform: none; transition-delay: 0.27s; }
        .bcp-drawer.open .bcp-link:nth-child(5) { opacity: 1; transform: none; transition-delay: 0.32s; }

        .bcp-link:hover {
          color: #ffffff;
          background: rgba(45, 212, 191, 0.08);
        }
        .bcp-link.active {
          color: #5eead4;
          background: rgba(45, 212, 191, 0.1);
        }

        .bcp-link-arrow {
          font-size: 15px;
          color: rgba(94, 234, 212, 0.45);
          transition: transform 0.2s, color 0.2s;
        }
        .bcp-link:hover .bcp-link-arrow,
        .bcp-link.active .bcp-link-arrow {
          transform: translateX(4px);
          color: #2dd4bf;
        }

        /* ── Drawer Footer ── */
        .bcp-foot {
          padding: 18px 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          opacity: 0;
          transition: opacity 0.3s ease 0.35s;
        }
        .bcp-drawer.open .bcp-foot { opacity: 1; }

        .bcp-foot-text {
          font-size: 11px;
          color: rgba(203, 213, 225, 0.55);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .bcp-foot-badge {
          font-size: 11px;
          font-weight: 600;
          color: #5eead4;
          border: 1px solid rgba(45, 212, 191, 0.3);
          background: rgba(45, 212, 191, 0.08);
          padding: 3px 10px;
          border-radius: 999px;
          letter-spacing: 0.04em;
        }

        @media (min-width: 768px) {
          .bcp-btn, .bcp-drawer, .bcp-backdrop { display: none !important; }
        }
      `}</style>

      <header className="bg-slate-900/95 backdrop-blur-xl sticky top-0 z-50 border-b border-white/15 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="text-xl md:text-2xl font-black text-white flex items-center gap-2.5 tracking-tight hover:opacity-90 transition-opacity shrink-0"
            aria-label="BitumenCalcPro"
          >
            <span
              aria-hidden="true"
              className="brand-logo-icon w-8 h-8 md:w-9 md:h-9 rounded-xl bg-white text-teal-700 flex items-center justify-center text-base shadow-md font-black select-none"
            />
            <span>BitumenCalcPro</span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex gap-2 lg:gap-3 items-center">
            {NAV_LINKS.map((link) => {
              const isActive = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-semibold text-sm transition-colors py-1.5 px-3 rounded-lg whitespace-nowrap ${
                    isActive
                      ? "text-white bg-white/20 shadow-xs"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={openMenu}
            className="bcp-btn md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <span className="bcp-bar" />
            <span className="bcp-bar" />
            <span className="bcp-bar" />
          </button>
        </div>
      </header>

      {/* Backdrop (rendered outside <header> so transform on header doesn't clip fixed positioning) */}
      <div
        className={`bcp-backdrop ${isOpen ? "open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Slide-in Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`bcp-drawer ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
      >
        <div className="bcp-head">
          <span className="bcp-wordmark">BitumenCalcPro</span>
          <button
            type="button"
            className="bcp-x"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            Close
          </button>
        </div>

        <p className="bcp-section">Navigation</p>

        <nav aria-label="Mobile navigation" className="bcp-links">
          {NAV_LINKS.map(({ href, name }) => {
            const isActive = isRouteActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`bcp-link ${isActive ? "active" : ""}`}
                onClick={closeMenu}
              >
                <span>{name}</span>
                <span className="bcp-link-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="bcp-foot">
          <span className="bcp-foot-text">Paving Tools</span>
          <span className="bcp-foot-badge">100% Free</span>
        </div>
      </div>
    </>
  );
}
