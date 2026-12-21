"use client";

/**
 * Marketing Navbar
 * 
 * Premium sticky navbar seamlessly blended with Hero background featuring official /logo/logo.png.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Calendar } from "lucide-react";

interface MarketingNavbarProps {
  onOpenDemoModal?: () => void;
}

const ERP_PORTAL_URL = process.env.NEXT_PUBLIC_ERP_URL || "https://groundup-erp.vercel.app";

const navLinks = [
  { label: "Workflow", href: "/#workflow" },
  { label: "Platform", href: "/#features" },
  { label: "ROI Calculator", href: "/#calculator" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Guest Mode", href: "/guest" },
  { label: "FAQ", href: "/#faq" },
];

export function MarketingNavbar({ onOpenDemoModal }: MarketingNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 py-3.5 shadow-2xs"
          : "bg-transparent py-5 lg:py-6"
      }`}
    >
      <nav className="max-w-[1640px] w-full mx-auto px-5 sm:px-10 lg:px-14 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6">
        
        {/* Official GroundUp Logo Image */}
        <Link href="/" className="flex items-center gap-2.5 group md:justify-self-start">
          <div className="relative h-11 lg:h-12 w-auto flex items-center">
            <Image
              src="/logo/logo.png"
              alt="GroundUp Construction ERP"
              width={190}
              height={48}
              style={{ height: "46px", width: "auto" }}
              className="object-contain max-h-11 lg:max-h-12 hover:opacity-95 transition-opacity"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 md:justify-self-center">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Action CTAs */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6 md:justify-self-end">
          <a
            href={ERP_PORTAL_URL}
            className="text-sm font-semibold text-slate-700 hover:text-[#0F172A] px-2 py-2 transition-colors whitespace-nowrap"
          >
            Log in
          </a>
          <button
            onClick={onOpenDemoModal}
            className="h-11 px-6 text-sm font-semibold bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="h-4 w-4 text-[#F97316]" />
            21-Day Free Demo
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-xl text-[#0F172A] hover:bg-slate-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6 text-[#0F172A]" /> : <Menu className="h-6 w-6 text-[#0F172A]" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-[74px] bg-white z-40 overflow-y-auto border-t border-slate-200 p-6 space-y-4">
          <div className="space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-bold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <hr className="border-slate-200 my-4" />

          <div className="space-y-3">
            <a
              href={ERP_PORTAL_URL}
              onClick={() => setMobileOpen(false)}
              className="block w-full py-3.5 text-center text-sm font-bold text-[#0F172A] border border-slate-200 rounded-full"
            >
              Log in to Workspace
            </a>

            <button
              onClick={() => {
                setMobileOpen(false);
                if (onOpenDemoModal) onOpenDemoModal();
              }}
              className="w-full py-3.5 text-center text-sm font-bold bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full shadow-md flex items-center justify-center gap-2"
            >
              <Calendar className="h-4 w-4" /> 21-Day Free Demo ↗
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
