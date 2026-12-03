"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Calculator,
  Scale,
  Layers,
  DollarSign,
  BookOpen,
  ChevronRight,
} from "lucide-react";

const NAV_LINKS = [
  { name: "Bitumen Calculator", href: "/", icon: Calculator },
  { name: "Asphalt Tonnage", href: "/asphalt-tonnage-calculator", icon: Scale },
  { name: "Asphalt Millings", href: "/asphalt-millings-calculator", icon: Layers },
  { name: "Driveway Cost", href: "/asphalt-driveway-cost-calculator", icon: DollarSign },
  { name: "Blog", href: "/blog", icon: BookOpen },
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

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 transition-all"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Polished 5-Link Mobile Menu */}
      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="md:hidden fixed inset-x-0 top-16 h-[100dvh] bg-slate-950/65 backdrop-blur-xs z-40"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden absolute top-full left-3 right-3 mt-2 z-50 bg-slate-900/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-2.5 flex flex-col gap-1.5 shadow-2xl shadow-black/50 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain animate-slide-down"
          >
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-semibold border transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-teal-500/25 to-teal-400/10 border-teal-400/35 text-white shadow-sm"
                      : "bg-white/[0.03] border-white/5 text-slate-200 hover:bg-white/10 hover:border-white/15 hover:text-white active:scale-[0.99]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                        isActive
                          ? "bg-teal-500/25 border-teal-400/35 text-teal-300"
                          : "bg-white/5 border-white/10 text-slate-300"
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                    <span>{link.name}</span>
                  </span>
                  <ChevronRight
                    size={16}
                    className={isActive ? "text-teal-300" : "text-slate-500"}
                  />
                </Link>
              );
            })}
          </nav>
        </>
      )}
    </header>
  );
}
