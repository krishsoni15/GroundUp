"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { HeroLaptopDashboard } from "@/components/marketing/hero-laptop-dashboard";
import { LaunchVideoModal } from "@/components/marketing/launch-video-modal";
import { useMarketingDemoModal } from "@/components/marketing/marketing-shell";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Plus,
  Minus,
  Search,
  Sparkles,
  FileText,
  Camera,
  ShieldCheck,
  ClipboardList,
  Scale,
  Receipt,
  Truck,
  FileCheck2,
  Building2,
  Coins,
  TrendingUp,
  Hourglass,
  HardHat,
  Eye,
  Play,
  Calendar,
} from "lucide-react";

/* ============================================================================
   HERO ROTATING OUTCOME PHRASE
   ============================================================================ */
function RotatingOutcome() {
  const phrases = ["Zero Leakage.", "One Truth.", "On Budget."];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex relative overflow-hidden align-bottom whitespace-nowrap h-[1.14em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -22, opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="inline-block whitespace-nowrap text-[#F97316]"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const SCROLL_VIEWPORT = { once: true, amount: 0.16 } as const;

/** Thin top scroll progress indicator */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] origin-left z-50 pointer-events-none"
    />
  );
}

/** Shared smooth scroll-reveal container */
function ScrollReveal({
  children,
  delay = 0,
  y = 24,
  x = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   1. SEAMLESS BREATHING REVERSE-CIRCLE ORANGE AURA HERO
   ============================================================================ */
function HeroSection({
  onOpenDemoModal,
  onOpenVideoModal,
}: {
  onOpenDemoModal: () => void;
  onOpenVideoModal: () => void;
}) {
  const heroDashRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: dashProgress } = useScroll({
    target: heroDashRef,
    offset: ["start end", "end start"],
  });
  const dashScale = useTransform(dashProgress, [0, 0.42, 1], [0.96, 1, 0.985]);
  const dashY = useTransform(dashProgress, [0, 0.45, 1], [24, 0, -14]);
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden text-[#0F172A] bg-white border-b border-slate-200/80">
      {/* Unified Seamless Backdrop (No Mid-Section Clip Boxes, Zero Horizontal Seams) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Atmospheric Feathered Construction Crane & Site Backdrop */}
        <div
          className="absolute inset-x-0 top-0 h-[720px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.42) 48%, rgba(0,0,0,0) 84%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.42) 48%, rgba(0,0,0,0) 84%)",
          }}
        >
          <Image
            src="/images/construction-bg.png"
            alt=""
            fill
            unoptimized
            priority
            className="object-cover object-center opacity-[0.11]"
          />
          {/* Bright Soft Mist Over Center Headline Area for Crisp Text Contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 48% at 50% 34%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.65) 56%, rgba(255, 255, 255, 0.14) 100%)",
            }}
          />
        </div>

        {/* Subtle Architectural Hairline Grid */}
        <div
          className="absolute inset-x-0 top-0 h-[680px] opacity-38"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(15,23,42,0.036) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.03) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse 68% 46% at 50% 34%, black 16%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(ellipse 68% 46% at 50% 34%, black 16%, transparent 72%)",
          }}
        />

        {/* Upper-Left Warm Apricot Atmospheric Breathing Glow */}
        <motion.div
          animate={{ y: [-16, 22, -16], scale: [0.96, 1.08, 0.96], opacity: [0.64, 0.95, 0.64] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 -left-40 w-[760px] h-[640px] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(251, 146, 60, 0.30) 0%, rgba(253, 186, 116, 0.16) 48%, rgba(255, 255, 255, 0) 76%)",
          }}
        />
        {/* Upper-Right Sunset Orange Atmospheric Breathing Glow */}
        <motion.div
          animate={{ y: [20, -16, 20], scale: [1.06, 0.96, 1.06], opacity: [0.92, 0.62, 0.92] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 -right-40 w-[760px] h-[640px] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(249, 115, 22, 0.26) 0%, rgba(253, 186, 116, 0.16) 48%, rgba(255, 255, 255, 0) 76%)",
          }}
        />

        {/* Main Breathing Orange Silk Horizon Wave (Up & Down Tide) */}
        <motion.div
          animate={{ y: [24, -24, 24], scaleX: [0.98, 1.05, 0.98], scaleY: [0.92, 1.14, 0.92], opacity: [0.74, 1, 0.74] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[290px] sm:top-[320px] lg:top-[340px] inset-x-0 h-[580px] origin-center"
          style={{
            background:
              "radial-gradient(ellipse 88% 48% at 50% 48%, rgba(251, 146, 60, 0.48) 0%, rgba(249, 115, 22, 0.40) 38%, rgba(253, 186, 116, 0.20) 66%, rgba(255, 255, 255, 0) 88%)",
          }}
        />

        {/* Left Sweeping Silk Orange Cloud (Up & Down Breathing) */}
        <motion.div
          animate={{ y: [26, -28, 26], scale: [0.94, 1.10, 0.94], opacity: [0.72, 1, 0.72] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[310px] sm:top-[340px] lg:top-[360px] -left-36 w-[740px] h-[460px] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(249, 115, 22, 0.46) 0%, rgba(251, 146, 60, 0.24) 52%, rgba(255, 255, 255, 0) 78%)",
          }}
        />

        {/* Right Sweeping Silk Orange Cloud (Up & Down Breathing) */}
        <motion.div
          animate={{ y: [-24, 26, -24], scale: [1.08, 0.95, 1.08], opacity: [0.98, 0.70, 0.98] }}
          transition={{ duration: 6.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[310px] sm:top-[340px] lg:top-[360px] -right-36 w-[740px] h-[460px] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(251, 146, 60, 0.48) 0%, rgba(249, 115, 22, 0.24) 52%, rgba(255, 255, 255, 0) 78%)",
          }}
        />

        {/* Reverse-Circle Concave White Center Belly (Centered Wrapper + Vertical Tide Breathing) */}
        <div className="absolute inset-x-0 top-0 flex justify-center">
          <motion.div
            animate={{ y: [-20, 28, -20], scaleY: [0.97, 1.04, 0.97] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="-mt-[320px] sm:-mt-[440px] lg:-mt-[510px] w-[1150px] sm:w-[1650px] lg:w-[1950px] shrink-0 h-[760px] sm:h-[900px] lg:h-[980px] rounded-[50%] blur-[36px]"
            style={{
              background:
                "radial-gradient(closest-side, #FFFFFF 58%, rgba(255, 255, 255, 0.92) 76%, rgba(255, 255, 255, 0) 100%)",
            }}
          />
        </div>
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 border border-slate-200/90 text-xs font-medium text-slate-600 mb-7 shadow-2xs"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
          <span>Construction Procurement &amp; Site Operations OS</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="text-4xl sm:text-6xl lg:text-[4.35rem] font-semibold text-[#0F172A] tracking-[-0.025em] leading-[1.1] max-w-5xl"
        >
          From Site Request to Delivery.
          <br />
          <span className="inline-flex flex-wrap sm:flex-nowrap items-baseline justify-center gap-x-3">
            <span className="whitespace-nowrap">Every Material,</span>
            <RotatingOutcome />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal"
        >
          Connect site engineers, project managers, purchase officers, and finance in real time — replacing scattered WhatsApp threads and Excel sheets with budget-controlled procurement.
        </motion.p>

        {/* Launch Video + Book 21-Day Demo CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3.5"
        >
          <button
            type="button"
            onClick={onOpenVideoModal}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0F172A] bg-white/95 hover:bg-slate-50 border border-slate-200/90 rounded-full transition-all shadow-sm cursor-pointer"
          >
            <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-orange-50 text-[#F97316]">
              <Play className="h-3 w-3 fill-current ml-0.5" />
            </span>
            <span>Watch Video</span>
            <span className="text-[11px] font-medium text-slate-400 tabular-nums">1:00</span>
          </button>
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full transition-all shadow-[0_12px_28px_-8px_rgba(249,115,22,0.52)] cursor-pointer"
          >
            <Calendar className="h-4 w-4" />
            <span>21-Day Free Demo</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.21, ease: EASE_OUT_EXPO }}
          className="mt-4"
        >
          <Link
            href="/guest"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#F97316] transition-colors"
          >
            <Eye className="h-3.5 w-3.5 text-[#F97316]" />
            <span>Try Live Guest Mode (Explore all 15 ERP modules, no login)</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </motion.div>

        {/* Single Verified Company Trust Mark (Notion Only) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="mt-10 sm:mt-12 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/92 backdrop-blur-md border border-orange-200/70 shadow-xs"
        >
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Trusted by
          </span>
          <Image
            src="/images/logos/Notion_Logo-removebg-preview.png"
            alt="Notion"
            width={100}
            height={22}
            unoptimized
            style={{ height: "20px", width: "auto" }}
            className="object-contain"
          />
        </motion.div>

        <motion.div
          ref={heroDashRef}
          style={{ scale: dashScale, y: dashY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="mt-9 w-full max-w-[1360px]"
        >
          <HeroLaptopDashboard />
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================================
   1B. WIDESCREEN PRODUCT FILM SHOWCASE SECTION
   ============================================================================ */
function LaunchVideoSection({ onOpenDemoModal }: { onOpenDemoModal: () => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const stageScale = useTransform(stageProgress, [0, 1], [0.94, 1]);
  const stageOpacity = useTransform(stageProgress, [0, 0.5, 1], [0.65, 0.95, 1]);

  const handlePlay = () => {
    setHasStarted(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const chapters = [
    "Site Request & BOQ Check",
    "Side-by-Side Cost Matrix",
    "Vector GST Purchase Orders",
    "Delivery Challan, GRN & Vouchers",
  ];

  return (
    <section
      id="launch-video"
      className="relative py-16 lg:py-20 bg-[#0B1120] text-white overflow-hidden border-b border-slate-800/80 scroll-mt-20"
    >
      {/* Subtle Ambient Corner Lighting Framing the Cinema Screen */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-24 -left-32 w-[620px] h-[520px] rounded-full blur-[130px] opacity-60"
          style={{ background: "radial-gradient(circle, rgba(37, 99, 235, 0.34) 0%, transparent 72%)" }}
        />
        <div
          className="absolute -bottom-28 -right-32 w-[680px] h-[560px] rounded-full blur-[130px] opacity-65"
          style={{ background: "radial-gradient(circle, rgba(249, 115, 22, 0.36) 0%, transparent 72%)" }}
        />
      </div>

      <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Minimal Centered Section Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-200 mb-3.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span>60-Second Product Film</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.025em] leading-[1.15]">
            See how GroundUp connects{" "}
            <span className="text-[#F97316]">site to finance</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
            Watch the complete flow in one minute — from a field requisition and vendor Cost Comparison to GST Purchase Orders, Gate Deliveries &amp; Receipts, and Subcontractor Vouchers.
          </p>
        </ScrollReveal>

        {/* Widescreen 16:9 Cinema Stage (Scroll Scale Reveal) */}
        <motion.div
          ref={stageRef}
          style={{ scale: stageScale, opacity: stageOpacity }}
          className="relative rounded-[24px] sm:rounded-[30px] p-2 sm:p-2.5 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/15 shadow-[0_36px_100px_-24px_rgba(249,115,22,0.34)]"
        >
          <div className="relative aspect-video w-full rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#FFF8F1]">
            <video
              ref={videoRef}
              src="/videos/groundup-launch.mp4"
              poster="/images/launch-video-poster.jpg"
              controls={hasStarted}
              playsInline
              preload="metadata"
              onPlay={() => setHasStarted(true)}
              className="w-full h-full object-cover"
            />

            {!hasStarted && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Play GroundUp launch video"
                className="group absolute inset-0 flex items-end justify-start p-5 sm:p-10 lg:p-12 cursor-pointer transition-all"
              >
                <span className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#0F172A] group-hover:bg-[#F97316] text-white font-semibold text-sm shadow-[0_18px_38px_-10px_rgba(15,23,42,0.45)] group-hover:shadow-[0_18px_38px_-8px_rgba(249,115,22,0.55)] group-hover:scale-[1.03] transition-all">
                  <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#F97316] group-hover:bg-white text-white group-hover:text-[#F97316] transition-colors">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Launch Video</span>
                  <span className="text-xs font-medium text-slate-300 group-hover:text-orange-100 tabular-nums">
                    1:00
                  </span>
                </span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Clean Horizontal Chapter Strip & Actions */}
        <ScrollReveal delay={0.1} y={16} className="mt-8 flex flex-col lg:flex-row items-center justify-between gap-6 pt-2">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-300">
            {chapters.map((label, idx) => (
              <span key={label} className="inline-flex items-center gap-2">
                <span className="text-[#F97316] font-bold tabular-nums">0{idx + 1}</span>
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors cursor-pointer shadow-md"
            >
              21-Day Free Demo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href="/guest"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors"
            >
              <Eye className="h-3.5 w-3.5 text-orange-300" />
              Try Read-Only Guest Mode
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ============================================================================
   2. EDITORIAL SITE-TO-OFFICE SPLIT
   ============================================================================ */
function FieldImpactShowcase() {
  const stats = [
    { value: "6%", label: "Avg. material leakage prevented", border: "border-[#F97316]" },
    { value: "30s", label: "Site requisition raised on phone", border: "border-blue-600" },
    { value: "100%", label: "3-way PO, GRN & bill reconciliation", border: "border-emerald-500" },
    { value: "4 Roles", label: "Isolated RBAC team workspaces", border: "border-[#0F172A]" },
  ];

  return (
    <section className="py-18 lg:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <ScrollReveal x={-28} y={0} className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full rounded-[28px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(15,23,42,0.22)] ring-1 ring-slate-200 pointer-events-none select-none">
            <Image
              src="/images/site-engineers.png"
              alt="Site engineers and project manager reviewing procurement plan on construction site"
              fill
              unoptimized
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/75 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left text-white">
                <div className="h-10 w-10 rounded-full bg-[#F97316] text-white flex items-center justify-center shrink-0 shadow-md">
                  <HardHat className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold">Built for Real Job Sites</p>
                  <p className="text-xs text-slate-200">Mobile &amp; desktop browser sync across every project</p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Real-Time Ledger
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="lg:col-span-5 space-y-8 text-left">
          <ScrollReveal y={20}>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2.5">
              Site-to-Office Clarity
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
              Every engineer, buyer &amp; accountant on one truth
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Replace scattered WhatsApp orders and spreadsheet guesswork with controlled site-to-finance execution.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-2">
            {stats.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.45, delay: 0.08 + idx * 0.08, ease: EASE_OUT_EXPO }}
                className={`pl-4 border-l-2 ${s.border}`}
              >
                <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums text-[#0F172A]">
                  {s.value}
                </p>
                <p className="text-xs font-medium text-slate-500 mt-1 leading-snug">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   3. WORKFLOW SHOWCASE (COOL SLATE CANVAS + CLEAN WHITE PRODUCT ARTIFACTS)
   ============================================================================ */
function ConnectedWorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);

  const ccQuotes = [
    { vendor: "Metro Steel Supply", rate: 58900, freight: "Free", terms: "30d Credit", selected: true },
    { vendor: "Apex Infra Traders", rate: 60400, freight: "+₹18k", terms: "15d Credit", selected: false },
    { vendor: "Shree Iron Works", rate: 61500, freight: "Extra", terms: "50% Adv", selected: false },
  ];

  const steps = [
    {
      step: "01",
      tab: "Site Request",
      role: "Site Engineer",
      icon: ClipboardList,
      badgeColor: "bg-orange-50 text-[#F97316] border-orange-200",
      title: "Raise site requisitions in 30 seconds",
      desc: "Site engineers request cement, steel, or MEP items straight from their phone browser with quantity, urgency, and photo specs.",
      points: [
        "Auto-tagged to active Project & Floor/Slab location",
        "Eliminates lost WhatsApp text orders and duplicate requests",
      ],
    },
    {
      step: "02",
      tab: "Approval",
      role: "Project Manager",
      icon: ShieldCheck,
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-200",
      title: "Approve requests against live BOQ budgets",
      desc: "Managers inspect remaining Bill of Quantities limits alongside each request and approve or query in one click.",
      points: [
        "Blocks unbudgeted material spend before purchasing begins",
        "Instant duplicate requisition check across active sites",
      ],
    },
    {
      step: "03",
      tab: "Cost Matrix",
      role: "Purchase Officer",
      icon: Scale,
      badgeColor: "bg-blue-50 text-blue-600 border-blue-200",
      title: "Compare vendor rates side-by-side",
      desc: "Evaluate multiple supplier quotes in a structured Cost Comparison matrix factoring rate, GST, freight, and credit days.",
      points: [
        "Crowning L1 vendor locks full negotiation & rate history",
        "Highlights net savings automatically for management sign-off",
      ],
    },
    {
      step: "04",
      tab: "Purchase Order",
      role: "Purchase & Manager",
      icon: Receipt,
      badgeColor: "bg-slate-100 text-[#0F172A] border-slate-200",
      title: "Generate branded GST Purchase Orders",
      desc: "Turn approved Cost Comparisons into standardized vector PDF Purchase Orders with GST breakdown and dispatch via Email or WhatsApp.",
      points: [
        "Zero manual Word or Excel formatting errors",
        "Every PO tracks directly back to its CC and Request ID",
      ],
    },
    {
      step: "05",
      tab: "Challan & GRN",
      role: "Site Storekeeper",
      icon: Truck,
      badgeColor: "bg-orange-50 text-[#F97316] border-orange-200",
      title: "Verify deliveries with photo-backed GRNs",
      desc: "Capture Delivery Challan numbers, vehicle plates, and actual unloaded quantities with gate photos directly on site.",
      points: [
        "Shortages or rejected material get flagged before invoice approval",
        "Verified deliveries update central & site stock immediately",
      ],
    },
    {
      step: "06",
      tab: "3-Way Match",
      role: "Accounting & Finance",
      icon: FileCheck2,
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-200",
      title: "3-way match PO, GRN, and vendor bills",
      desc: "Finance reconciles Purchase Orders, site GRNs, and vendor vouchers cleanly with one-click Tally Prime and CSV exports.",
      points: [
        "Prevents duplicate payments and billing for undelivered stock",
        "Complete digital audit trail for every rupee spent on site",
      ],
    },
  ];

  const current = steps[activeStep];

  return (
    <section
      id="workflow"
      className="py-18 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
            Connected Workflow
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-[-0.025em] leading-[1.12]">
            One seamless flow <span className="text-[#F97316]">from site to finance</span>
          </h2>
        </ScrollReveal>

        {/* Clean Stage Pill Bar */}
        <ScrollReveal delay={0.08} y={16} className="flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto pb-3 mb-12 no-scrollbar">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0F172A] text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200/90 hover:border-[#F97316]/60 shadow-2xs"
                }`}
              >
                <span
                  className={`p-1 rounded-full border ${
                    isActive ? "bg-white/10 border-white/15 text-[#F97316]" : item.badgeColor
                  }`}
                >
                  <Icon className="h-3 w-3" />
                </span>
                <span>{item.step}. {item.tab}</span>
              </button>
            );
          })}
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className="lg:col-span-5 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#F97316] text-xs font-bold shadow-2xs">
                <span>Step {current.step}</span>
                <span className="text-slate-300">·</span>
                <span className="text-[#0F172A]">{current.role}</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-semibold text-[#0F172A] tracking-[-0.02em] leading-tight">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {current.desc}
              </p>
              <ul className="space-y-3 pt-2">
                {current.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 pointer-events-none select-none text-left">
              <div className="bg-white rounded-[28px] p-7 sm:p-9 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] border border-slate-200/80">
                {activeStep === 0 && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">REQ-1052 · Apex Titan Towers</p>
                        <p className="text-xs text-slate-500">Tower B · 4th Floor Slab Pour</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold">
                        <Camera className="h-3.5 w-3.5" /> spec_photo.jpg
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <div>
                        <p className="text-base font-bold text-[#0F172A]">UltraTech OPC 53 Cement</p>
                        <p className="text-xs text-slate-500">Urgency: High · Required within 48 hrs</p>
                      </div>
                      <span className="px-4 py-1.5 rounded-full bg-[#0F172A] text-white text-xs font-bold tabular-nums">
                        800 Bags
                      </span>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-500">BOQ Allocation Check</span>
                        <span className="text-emerald-600 tabular-nums">78% Used · Within Approved Limit</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#0F172A] to-emerald-500 rounded-full w-[78%]" />
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">Approval Queue · Vanguard Infra</p>
                        <p className="text-xs text-slate-500">Submitted 12 mins ago by Site Engineer</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        Zero Duplicates
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                        <p className="text-xs text-slate-500 font-medium">Estimated Spend</p>
                        <p className="text-2xl font-extrabold tracking-tight tabular-nums text-[#0F172A] mt-0.5">₹2,88,000</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
                        <p className="text-xs text-emerald-700 font-medium">BOQ Remaining</p>
                        <p className="text-2xl font-extrabold tracking-tight tabular-nums text-emerald-700 mt-0.5">₹14,20,000</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="text-xs font-semibold text-slate-600">Approved by Project Manager</span>
                      <span className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold">
                        ✓ Forwarded to Purchase
                      </span>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                      <span className="text-sm font-bold text-[#0F172A]">CC-405 · Fe-550D 16mm TMT (65 MT)</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0F172A] text-[11px] font-bold">3 Quotes Verified</span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {ccQuotes.map((q) => (
                        <div
                          key={q.vendor}
                          className={`py-3 flex items-center justify-between rounded-xl px-3 ${
                            q.selected ? "bg-orange-50/80" : ""
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                              {q.vendor}
                              {q.selected && (
                                <span className="px-2 py-0.5 rounded-full bg-[#F97316] text-white text-[10px]">
                                  L1 Recommended
                                </span>
                              )}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {q.terms} · Freight {q.freight}
                            </p>
                          </div>
                          <span className="text-sm font-extrabold tracking-tight tabular-nums text-[#0F172A]">
                            ₹{q.rate.toLocaleString("en-IN")}/MT
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-500">Savings vs highest vendor quote</span>
                      <span className="text-emerald-600 tabular-nums">₹1,69,000 Saved</span>
                    </div>
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tax Purchase Order</p>
                        <p className="text-base font-extrabold text-[#0F172A] tabular-nums">PO-2026-4829</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-bold">
                        <FileText className="h-3.5 w-3.5" /> Vector GST PDF
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-400">Vendor</p>
                        <p className="font-bold text-[#0F172A] mt-0.5">Metro Steel Supply Pvt. Ltd.</p>
                        <p className="text-[11px] text-slate-500">GSTIN: 24AAACM9102R1Z</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-400">Delivery Site</p>
                        <p className="font-bold text-[#0F172A] mt-0.5">Apex Titan Towers · Gate 2</p>
                        <p className="text-[11px] text-slate-500">30 Days Credit</p>
                      </div>
                    </div>

                    <div className="border-t border-b border-slate-100 py-3 text-xs space-y-1.5">
                      <div className="flex justify-between text-slate-700">
                        <span>Fe-550D 16mm TMT Rebar (65 MT)</span>
                        <span className="font-semibold tabular-nums">₹12,28,814</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>CGST + SGST (18%)</span>
                        <span className="tabular-nums">₹2,21,186</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-600">✓ Dispatched via Email &amp; WhatsApp</span>
                      <span className="text-lg font-extrabold tracking-tight tabular-nums text-[#0F172A]">₹14,50,000</span>
                    </div>
                  </div>
                )}

                {activeStep === 4 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">DC-9845 → GRN-2026-0718</p>
                        <p className="text-xs text-slate-500">Vehicle GJ-01-XX-4412 · Gate Weighbridge</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold">
                        <Camera className="h-3.5 w-3.5" /> challan_photo.jpg
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <div>
                        <p className="text-xs text-slate-500">Ordered vs Verified Gate Count</p>
                        <p className="text-xl font-extrabold tabular-nums text-[#0F172A] mt-0.5">800 / 800 Bags</p>
                      </div>
                      <span className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold">
                        ✓ Quantity Matched
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-500">Yard Ledger Sync</span>
                      <span className="text-emerald-600">+800 Bags credited to Apex Titan stock</span>
                    </div>
                  </div>
                )}

                {activeStep === 5 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                      <span className="text-sm font-bold text-[#0F172A]">3-Way Accounting Reconciliation</span>
                      <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        100% Matched
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center text-xs">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                        <p className="text-[10px] font-semibold text-slate-500">1. PO ISSUED</p>
                        <p className="font-bold text-[#0F172A] mt-1">PO #4829</p>
                        <p className="text-emerald-600 font-semibold mt-0.5 tabular-nums">₹14,50,000 ✓</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200/60">
                        <p className="text-[10px] font-semibold text-slate-500">2. SITE GRN</p>
                        <p className="font-bold text-[#0F172A] mt-1">GRN #0718</p>
                        <p className="text-emerald-600 font-semibold mt-0.5 tabular-nums">65.0 MT ✓</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/60">
                        <p className="text-[10px] font-semibold text-slate-500">3. VOUCHER</p>
                        <p className="font-bold text-[#0F172A] mt-1">VOUCH #154</p>
                        <p className="text-emerald-600 font-semibold mt-0.5">Cleared ✓</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-500">Total Yard Valuation: ₹28,40,000</span>
                      <span className="text-[#0F172A]">Tally Prime &amp; CSV Ready</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ============================================================================
   4. PLATFORM ARCHITECTURE (DEEP OBSIDIAN BANNER + CLEAN UNBOXED 2-COL)
   ============================================================================ */
function PlatformShowcaseSection() {
  const boqRows = [
    { label: "OPC 53 Cement", amt: "₹18.4L / ₹22L", pct: "84%", bar: "bg-[#F97316]" },
    { label: "Fe-550D Steel", amt: "₹31.2L / ₹40L", pct: "78%", bar: "bg-blue-400" },
    { label: "MEP Conduits", amt: "₹9.6L / ₹18L", pct: "53%", bar: "bg-emerald-400" },
  ];

  const roles = [
    { role: "Site Engineer", scope: "Requests, DC & Daily Logs", dot: "bg-[#F97316]" },
    { role: "Project Manager", scope: "Approvals, BOQ & Analytics", dot: "bg-blue-600" },
    { role: "Purchase Officer", scope: "Vendors, CC Matrix & POs", dot: "bg-[#0F172A]" },
    { role: "Accounting", scope: "Measuring, Agencies & Vouchers", dot: "bg-emerald-600" },
  ];

  const stack = ["Tally Prime", "SAP ERP", "QuickBooks", "WhatsApp Business", "Cloudflare R2", "Excel / CSV"];

  return (
    <section id="features" className="py-18 lg:py-24 bg-white border-b border-slate-200/80 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-14">
        {/* ROW 1: DEEP OBSIDIAN BANNER WITH NATURAL-SKY COMMERCIAL TOWER PHOTO */}
        <ScrollReveal y={28} className="relative overflow-hidden rounded-[28px] bg-[#0B1120] text-white grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] pointer-events-none select-none">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8 relative z-10 text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#F97316] text-xs font-bold mb-4">
                Real-Time BOQ &amp; Cost Control
              </span>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1]">
                Catch budget overruns before the PO is ever issued
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Track every requisition, Purchase Order, and gate delivery live against site-wise Bill of Quantities allocations — across towers, roads, and warehouses.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
              {boqRows.map((row, idx) => (
                <div key={row.label} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-white">{row.label}</span>
                    <span className="text-slate-400 tabular-nums">{row.pct}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{ width: row.pct }}
                      viewport={SCROLL_VIEWPORT}
                      transition={{ duration: 0.85, delay: 0.15 + idx * 0.1, ease: EASE_OUT_EXPO }}
                      className={`h-full rounded-full ${row.bar}`}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 tabular-nums">{row.amt}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[420px]">
            <Image
              src="/images/building-project.png"
              alt="Commercial tower construction project managed with GroundUp"
              fill
              unoptimized
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B1120] via-[#0B1120]/45 to-transparent" />
          </div>
        </ScrollReveal>

        {/* ROW 2: CLEAN UNBOXED 7/5 EDITORIAL PAIR (ZERO HEAVY DROP-SHADOW CLUTTER) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pointer-events-none select-none">
          <ScrollReveal x={-22} y={12} className="lg:col-span-7 rounded-[28px] bg-[#F8FAFC] border border-slate-200/80 p-8 sm:p-10 flex flex-col justify-between gap-8 text-left">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
                  Role-Scoped Isolation
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-[-0.02em]">
                  Dedicated workspaces for every role on site
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                Strict RBAC
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 pt-4 border-t border-slate-200/80">
              {roles.map((r) => (
                <div key={r.role} className="flex items-start gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full mt-1.5 shrink-0 ${r.dot}`} />
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">{r.role}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{r.scope}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal x={22} y={12} delay={0.1} className="lg:col-span-5 rounded-[28px] bg-[#0B1120] text-white p-8 sm:p-10 flex flex-col justify-between gap-6 text-left">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316]">
                  <Sparkles className="h-3.5 w-3.5" /> Zero-API AI Copilot
                </span>
                <span className="text-[11px] font-semibold text-slate-400">Instant Lookup</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                Ask for POs, vendor rates &amp; low stock in plain English
              </h3>
            </div>

            <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-5 space-y-3 text-xs">
              <div className="flex items-center gap-2.5 text-slate-200 pb-3 border-b border-white/10">
                <Search className="h-4 w-4 text-[#F97316] shrink-0" />
                <span className="truncate">&ldquo;Show pending POs over ₹5L for Apex Titan&rdquo;</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">PO-2026-4829 · Metro Steel · ₹14.5L</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  Vector PDF
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Clean Stack Row */}
        <ScrollReveal
          y={14}
          className="pt-8 border-t border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <span id="integrations" className="text-xs font-bold uppercase tracking-wider text-slate-400 scroll-mt-24">
            Connects cleanly with your existing stack
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm font-semibold text-[#0F172A]">
            {stack.map((tool, idx) => (
              <div key={tool} className="flex items-center gap-8">
                <span>{tool}</span>
                {idx < stack.length - 1 && (
                  <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#F97316]" />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ============================================================================
   5. UNBOXED ROI CALCULATOR
   ============================================================================ */
function ROICalculatorSection({ onOpenDemoModal }: { onOpenDemoModal: () => void }) {
  const [numSites, setNumSites] = useState(4);
  const [monthlyBudget, setMonthlyBudget] = useState(25);

  const leakagePrevented = Math.round(monthlyBudget * 0.06 * 100) / 100;
  const hoursSaved = numSites * 16;
  const annualSavings = Math.round(leakagePrevented * 12 * 100) / 100;

  return (
    <section
      id="calculator"
      className="py-18 lg:py-22 bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <ScrollReveal x={-22} y={10} className="lg:col-span-6 space-y-8 text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
              ROI Calculator
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-[-0.025em] leading-[1.12]">
              Estimate your monthly material savings
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-lg">
              Adjust active construction sites and monthly spend to project leakage prevented (avg. 6%).
            </p>
          </div>

          <div className="space-y-7">
            <div>
              <div className="flex justify-between items-center mb-2.5">
                <label className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#F97316]" /> Active Sites
                </label>
                <span className="px-3.5 py-1 rounded-full bg-white border border-orange-200 text-[#F97316] font-bold tabular-nums text-xs shadow-2xs">
                  {numSites} Sites
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={numSites}
                onChange={(e) => setNumSites(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#F97316]"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2.5">
                <label className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                  <Coins className="h-4 w-4 text-[#0F172A]" /> Monthly Material Spend
                </label>
                <span className="px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F172A] font-bold tabular-nums text-xs shadow-2xs">
                  ₹{monthlyBudget} Lakhs / mo
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0F172A]"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal x={22} y={10} delay={0.1} className="lg:col-span-6 bg-[#0B1120] text-white rounded-[28px] p-8 sm:p-11 space-y-6 text-left shadow-xl">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Projected Operational Impact
          </p>

          <div>
            <p className="text-xs text-slate-300">Estimated Material Leakage Prevented</p>
            <p className="text-4xl sm:text-5xl font-extrabold text-emerald-400 mt-1 tracking-tight tabular-nums">
              ₹{leakagePrevented}L
              <span className="text-sm font-medium text-slate-400"> / month</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/10">
            <div>
              <p className="text-xs text-slate-300 flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" /> Annual Savings
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums mt-0.5">
                ₹{annualSavings} Lakhs
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-300 flex items-center gap-1.5">
                <Hourglass className="h-3.5 w-3.5 text-[#F97316]" /> Hours Reclaimed
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums mt-0.5">
                {hoursSaved} hrs/mo
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDemoModal}
            className="w-full py-3.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
          >
            Get Custom ROI Walkthrough →
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ============================================================================
   6. PRICING
   ============================================================================ */
function PricingSection({ onOpenDemoModal }: { onOpenDemoModal: () => void }) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "halfyearly" | "annual">("annual");

  const getPrice = (annual: number, halfYearly: number, monthly: number) => {
    if (billingCycle === "monthly") return `₹${monthly.toLocaleString("en-IN")}`;
    if (billingCycle === "halfyearly") return `₹${halfYearly.toLocaleString("en-IN")}`;
    return `₹${annual.toLocaleString("en-IN")}`;
  };

  const plans = [
    {
      name: "Starter",
      desc: "For contractors managing up to 5 active sites.",
      price: getPrice(1999, 2299, 2699),
      popular: false,
      cta: "Book Setup Demo",
      features: [
        "Up to 5 projects & 10 team users",
        "Material Requests & Manager Approvals",
        "Cost Comparison (CC) & GST PO PDFs",
        "Delivery Challans (DC) & GRN verification",
      ],
    },
    {
      name: "Growth",
      desc: "For multi-site builders standardizing control.",
      price: getPrice(2499, 2899, 3399),
      popular: true,
      cta: "Book Setup Demo",
      features: [
        "Up to 25 projects & 50 team users",
        "Multi-site inventory & stock transfers",
        "3-Way Match (PO + GRN + Vendor Bill)",
        "Tally Prime exports, Agencies & Vouchers",
      ],
    },
    {
      name: "Enterprise",
      desc: "For infrastructure & EPC teams at scale.",
      price: getPrice(4999, 5799, 6749),
      popular: false,
      cta: "Book Architecture Demo",
      features: [
        "Unlimited projects, sites & team roles",
        "Custom multi-stage approval rules",
        "SAP / custom ERP API integrations",
        "Dedicated onboarding & priority SLA",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-18 lg:py-24 bg-white border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 text-center">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
            Transparent Pricing
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-[-0.025em]">
            Simple plans built for real site teams
          </h2>
        </ScrollReveal>

        <div className="mt-7 mb-12 inline-flex items-center gap-1 p-1 bg-slate-100 rounded-full border border-slate-200/80">
          <button
            type="button"
            onClick={() => setBillingCycle("monthly")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              billingCycle === "monthly" ? "bg-white text-[#0F172A] shadow-2xs" : "text-slate-600"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle("halfyearly")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              billingCycle === "halfyearly" ? "bg-white text-[#0F172A] shadow-2xs" : "text-slate-600"
            }`}
          >
            Half-Yearly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle("annual")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              billingCycle === "annual" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600"
            }`}
          >
            Annual <span className="text-[10px] text-[#F97316] font-extrabold">-26%</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.09, ease: EASE_OUT_EXPO }}
              className={`rounded-[28px] p-8 sm:p-9 flex flex-col justify-between text-left transition-all ${
                plan.popular
                  ? "bg-[#0B1120] text-white shadow-2xl md:-translate-y-1"
                  : "bg-[#F8FAFC] text-[#0F172A] border border-slate-200/90"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  {plan.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F97316] text-white text-[10px] font-bold">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1.5 ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                  {plan.desc}
                </p>

                <div className={`my-6 pb-6 border-b ${plan.popular ? "border-white/10" : "border-slate-200/80"}`}>
                  <span className="text-4xl font-extrabold tracking-tight tabular-nums">{plan.price}</span>
                  <span className={`text-xs ml-1.5 ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                    / month
                  </span>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#F97316]" />
                      <span className={plan.popular ? "text-slate-200" : "text-slate-700"}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onOpenDemoModal}
                className={`w-full py-3.5 rounded-full text-center text-xs font-bold transition-colors cursor-pointer ${
                  plan.popular
                    ? "bg-[#F97316] hover:bg-[#EA580C] text-white shadow-md"
                    : "bg-[#0F172A] hover:bg-[#1E293B] text-white"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   7. UNBOXED HAIRLINE FAQ + GOLDEN-HOUR CONSTRUCTION CLOSING CTA
   ============================================================================ */
function FAQAndClosingSection({ onOpenDemoModal }: { onOpenDemoModal: () => void }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do site engineers use GroundUp on construction sites?",
      a: "GroundUp runs directly in Chrome or Safari on Android, iOS, and desktop — no app store download needed. Engineers raise requests and verify Delivery Challans on site in seconds.",
    },
    {
      q: "How does GroundUp prevent material leakage and duplicate orders?",
      a: "Every request checks remaining BOQ budgets before approval, runs through multi-vendor Cost Comparisons (CC), becomes a GST Purchase Order, and closes only after photo-backed GRN verification.",
    },
    {
      q: "Can we restrict what Site Engineers vs Accounting can see?",
      a: "Yes. Strict Role-Based Access Control isolates Site Engineer, Project Manager, Purchase Officer, and Accounting views down to assigned projects.",
    },
    {
      q: "How fast can we onboard our team and existing BOQs?",
      a: "Setup takes minutes. Import your BOQ and vendor sheets from Excel/CSV, or schedule a 15-minute live setup call.",
    },
  ];

  return (
    <section id="faq" className="py-18 lg:py-24 bg-[#F8FAFC] scroll-mt-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <ScrollReveal x={-18} y={10} className="lg:col-span-4 space-y-3 text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0F172A] tracking-[-0.02em]">
              Frequently asked questions
            </h2>
            <p className="text-sm text-slate-600">
              Want a tailored walkthrough for your engineering and purchase teams?
            </p>
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:text-[#F97316] pt-1 cursor-pointer transition-colors"
            >
              Book a 15-min demo call <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-8 divide-y divide-slate-200/90 border-t border-b border-slate-200/90">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q} className="text-left">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-bold text-[#0F172A] text-sm sm:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-[#F97316] shrink-0" />
                    ) : (
                      <Plus className="h-4 w-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-600 leading-relaxed max-w-2xl">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </ScrollReveal>
        </div>

        {/* Golden-Hour Construction Site Closing Banner (Natural Neutral Charcoal Scrim) */}
        <ScrollReveal y={28} className="relative overflow-hidden rounded-[28px] text-white p-8 sm:p-14 shadow-xl min-h-[300px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <Image
            src="/images/construction-bg.png"
            alt="Sunset construction site cranes and steel structure"
            fill
            unoptimized
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090D16]/95 via-[#090D16]/75 to-[#090D16]/25" />

          <div className="text-left max-w-2xl relative z-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F97316] mb-2">
              Explore Before Onboarding
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">
              Run every site with zero material leakage.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-200">
              Experience every procurement module in read-only Guest Mode right now, or book an onboarding setup call for your team.
            </p>
          </div>
          <div className="shrink-0 relative z-10 flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <Link
              href="/guest"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm text-center transition-all shadow-lg inline-flex items-center justify-center gap-2"
            >
              <Eye className="h-4 w-4" />
              Guest Login →
            </Link>
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-semibold text-sm text-center border border-white/25 transition-colors cursor-pointer"
            >
              21-Day Free Demo
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ============================================================================
   MAIN PAGE COMPONENT
   ============================================================================ */
export function MarketingHomeView({ initialVideoOpen = false }: { initialVideoOpen?: boolean }) {
  const { openDemoModal } = useMarketingDemoModal();
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(initialVideoOpen);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (
      params.get("video") === "1" ||
      params.get("video") === "true" ||
      params.get("walkthrough") === "1" ||
      params.get("walkthrough") === "true" ||
      window.location.hash === "#walkthrough"
    ) {
      setIsVideoModalOpen(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#F97316] selection:text-white relative">
      <ScrollProgressBar />
      <HeroSection
        onOpenDemoModal={openDemoModal}
        onOpenVideoModal={() => setIsVideoModalOpen(true)}
      />
      <LaunchVideoSection onOpenDemoModal={openDemoModal} />
      <FieldImpactShowcase />
      <ConnectedWorkflowSection />
      <PlatformShowcaseSection />
      <ROICalculatorSection onOpenDemoModal={openDemoModal} />
      <PricingSection onOpenDemoModal={openDemoModal} />
      <FAQAndClosingSection onOpenDemoModal={openDemoModal} />
      <LaunchVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        onBookDemo={openDemoModal}
      />
    </div>
  );
}
