"use client";

/**
 * Marketing Footer
 *
 * Full-width footer featuring high-contrast GroundUp logo badge, clean navigation, and demo CTA.
 */

import Link from "next/link";
import Image from "next/image";
import { Calendar } from "lucide-react";

const ERP_PORTAL_URL = process.env.NEXT_PUBLIC_ERP_URL || "https://groundup-erp.vercel.app";

interface MarketingFooterProps {
  onOpenDemoModal?: () => void;
}

export function MarketingFooter({ onOpenDemoModal }: MarketingFooterProps) {
  return (
    <footer className="w-full bg-[#090D16] text-white pt-16 pb-10 border-t border-slate-800/80 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10 text-left pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4 pr-0 lg:pr-6">
            <Link
              href="/"
              className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl shadow-sm hover:opacity-95 transition-opacity"
            >
              <Image
                src="/logo/logo.png"
                alt="GroundUp Construction ERP"
                width={150}
                height={36}
                style={{ height: "34px", width: "auto" }}
                className="object-contain"
                priority
              />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-xs font-normal">
              Connect site engineers, project managers, purchase officers, and finance in real time — from Site Request to Delivery.
            </p>

            <button
              type="button"
              onClick={onOpenDemoModal}
              className="px-5 py-2.5 rounded-full bg-[#F97316] text-white font-semibold text-xs hover:bg-[#EA580C] transition-colors inline-flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Calendar className="h-3.5 w-3.5" /> Book Free Demo Call ↗
            </button>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h4 className="text-[11px] font-mono font-semibold text-[#F97316] tracking-wider uppercase mb-4">
                Product
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li><Link href="/#workflow" className="hover:text-white transition-colors">Workflow</Link></li>
                <li><Link href="/#features" className="hover:text-white transition-colors">Platform</Link></li>
                <li><Link href="/#calculator" className="hover:text-white transition-colors">ROI Calculator</Link></li>
                <li><Link href="/#integrations" className="hover:text-white transition-colors">Integrations</Link></li>
                <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-mono font-semibold text-[#F97316] tracking-wider uppercase mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li><Link href="/about" className="hover:text-white transition-colors">About GroundUp</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/security" className="hover:text-white transition-colors">Security &amp; Trust</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-mono font-semibold text-[#F97316] tracking-wider uppercase mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/features" className="hover:text-white transition-colors">Platform Features</Link></li>
                <li><Link href="/guest" className="hover:text-white transition-colors">Guest Mode</Link></li>
                <li><a href={ERP_PORTAL_URL} className="hover:text-white transition-colors">Workspace Login</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-mono font-semibold text-[#F97316] tracking-wider uppercase mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} GroundUp Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 font-medium text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Construction Procurement &amp; Operations OS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
