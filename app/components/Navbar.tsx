"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const DESKTOP_LINKS = [
  { name: "Bitumen Calculator", href: "/" },
  { name: "Asphalt Tonnage", href: "/asphalt-tonnage-calculator" },
  { name: "Asphalt Millings", href: "/asphalt-millings-calculator" },
  { name: "Driveway Cost", href: "/asphalt-driveway-cost-calculator" },
  { name: "Blog", href: "/blog" },
];

const MOBILE_LINKS = [
  { name: "Bitumen Calculator", href: "/" },
  { name: "Asphalt Tonnage", href: "/asphalt-tonnage-calculator" },
  { name: "Asphalt Millings", href: "/asphalt-millings-calculator" },
  { name: "Driveway Cost", href: "/asphalt-driveway-cost-calculator" },
  { name: "Tack Coat", href: "/tack-coat-calculator" },
  { name: "Tank Volume", href: "/bitumen-tank-volume-calculator" },
  { name: "Blog", href: "/blog" },
  { name: "Contact Us", href: "/contact-us" },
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
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const toggleMenu = () => setOpenForPath((prev) => (prev === pathname ? null : pathname));
  const closeMenu = () => setOpenForPath(null);

  return (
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
          {DESKTOP_LINKS.map((link) => {
            const isActive = isRouteActive(link.href);
            return (
              <Link
                key={link.name}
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

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Simple Mobile Menu */}
      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="md:hidden fixed inset-x-0 top-16 h-[100dvh] bg-black/40 z-40"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden absolute top-full left-0 right-0 z-50 bg-slate-900 border-t border-b border-white/15 px-4 py-3 flex flex-col gap-1 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            {MOBILE_LINKS.map((link) => {
              const isActive = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                    isActive
                      ? "text-white bg-white/15 font-semibold"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </>
      )}
    </header>
  );
}
