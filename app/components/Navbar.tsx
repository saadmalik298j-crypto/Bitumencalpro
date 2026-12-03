"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Calculator,
  BookOpen,
  Info,
  Mail,
  ChevronRight,
} from "lucide-react";

const DESKTOP_LINKS = [
  { name: "Bitumen Calculator", href: "/" },
  { name: "Asphalt Tonnage", href: "/asphalt-tonnage-calculator" },
  { name: "Asphalt Millings", href: "/asphalt-millings-calculator" },
  { name: "Driveway Cost", href: "/asphalt-driveway-cost-calculator" },
  { name: "Blog", href: "/blog" },
];

const MOBILE_CALCULATORS = [
  { name: "Bitumen Calculator", href: "/" },
  { name: "Asphalt Tonnage Calculator", href: "/asphalt-tonnage-calculator" },
  { name: "Asphalt Millings Calculator", href: "/asphalt-millings-calculator" },
  { name: "Driveway Cost Calculator", href: "/asphalt-driveway-cost-calculator" },
  { name: "Tack Coat Calculator", href: "/tack-coat-calculator" },
  { name: "Bitumen Tank Volume", href: "/bitumen-tank-volume-calculator" },
];

const MOBILE_INFO = [
  { name: "Blog & Engineering Guides", href: "/blog", icon: BookOpen },
  { name: "About Us", href: "/about-us", icon: Info },
  { name: "Contact Us", href: "/contact-us", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const isOpen = openForPath === pathname;

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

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
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer + Tap-Outside Backdrop */}
      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="md:hidden fixed inset-x-0 top-16 h-[100dvh] bg-slate-950/70 backdrop-blur-xs z-40"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden absolute top-full left-0 right-0 z-50 bg-slate-900 border-t border-b border-white/15 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain animate-slide-down"
          >
            <div className="px-4 py-4 space-y-5">
              {/* Calculators Group */}
              <div>
                <p className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-teal-400">
                  Calculators
                </p>
                <ul className="space-y-1">
                  {MOBILE_CALCULATORS.map((link) => {
                    const isActive = isRouteActive(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeMenu}
                          className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                            isActive
                              ? "bg-teal-500/20 text-teal-300 border border-teal-400/30"
                              : "text-slate-100 hover:bg-white/10 active:bg-white/15"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <Calculator
                              size={17}
                              className={isActive ? "text-teal-300" : "text-slate-400"}
                            />
                            {link.name}
                          </span>
                          <ChevronRight
                            size={16}
                            className={isActive ? "text-teal-300" : "text-slate-500"}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Guides & Site Info Group */}
              <div className="pt-4 border-t border-white/10">
                <p className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-teal-400">
                  Resources &amp; Info
                </p>
                <ul className="space-y-1">
                  {MOBILE_INFO.map((item) => {
                    const Icon = item.icon;
                    const isActive = isRouteActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                            isActive
                              ? "bg-teal-500/20 text-teal-300 border border-teal-400/30"
                              : "text-slate-100 hover:bg-white/10 active:bg-white/15"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <Icon
                              size={17}
                              className={isActive ? "text-teal-300" : "text-slate-400"}
                            />
                            {item.name}
                          </span>
                          <ChevronRight
                            size={16}
                            className={isActive ? "text-teal-300" : "text-slate-500"}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
