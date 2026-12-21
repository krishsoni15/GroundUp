"use client";

import {
  LayoutDashboard,
  FolderKanban,
  ShoppingBag,
  FileText,
  ShoppingCart,
  Clock,
  Truck,
  Package,
  Boxes,
  Warehouse,
  Store,
  Building2,
  Scale,
  Users,
  ScrollText,
  ShieldCheck,
  ChevronDown,
  Bell,
  StickyNote,
  MessageSquare,
  Moon,
  Activity,
  PenLine,
  PackageCheck,
  AlertTriangle,
  BarChart3,
  Calendar,
  Search,
  Eye,
} from "lucide-react";
import { GroundUpLogo } from "@/components/brand/groundup-logo";

const followUpRows = [
  {
    po: "PO-2026-4829",
    project: "Apex Titan Towers",
    vendor: "Metro Steel Supply",
    reqDate: "22 Dec 26",
    urgency: "Urgent",
    item: "12mm Fe-550D TMT (14 MT)",
    talk: "Dispatched · ETA 9 AM",
  },
  {
    po: "PO-2026-4824",
    project: "Vanguard Infra Corridor",
    vendor: "Shree Cement Depot",
    reqDate: "24 Dec 26",
    urgency: "2d left",
    item: "UltraTech OPC 53 (800 Bags)",
    talk: "Truck GJ-01-4412 En Route",
  },
  {
    po: "PO-2026-4819",
    project: "Aurelia Sky Residences",
    vendor: "Apex Electricals",
    reqDate: "26 Dec 26",
    urgency: "On Track",
    item: "Finolex Conduit 25mm (2,400 m)",
    talk: "E-Way Bill #8841 Verified",
  },
  {
    po: "PO-2026-4812",
    project: "Apex Titan Towers",
    vendor: "PrimeBuild RMC",
    reqDate: "27 Dec 26",
    urgency: "On Track",
    item: "M30 Ready-Mix Concrete (45 m³)",
    talk: "Batching Slot Confirmed",
  },
  {
    po: "PO-2026-4806",
    project: "Nexus Logistics Park",
    vendor: "Bharat Aggregates",
    reqDate: "28 Dec 26",
    urgency: "On Track",
    item: "20mm Crushed Grit (120 Tons)",
    talk: "Gate 2 Unloading Scheduled",
  },
];

function MiniRing({
  pct,
  label,
  sub,
  color,
}: {
  pct: number;
  label: string;
  sub: string;
  color: string;
}) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 flex flex-col items-center justify-center text-center shadow-2xs">
      <div className="relative h-14 w-14 flex items-center justify-center">
        <svg className="h-14 w-14 -rotate-90" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r={r} strokeWidth="4" className="stroke-slate-100 fill-none" />
          <circle
            cx="24"
            cy="24"
            r={r}
            strokeWidth="4"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${color} fill-none`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-extrabold text-slate-900 leading-none tabular-nums">{pct}%</span>
          <span className="text-[7px] font-semibold text-slate-400 uppercase mt-0.5">Pending</span>
        </div>
      </div>
      <p className="text-[11.5px] font-bold text-slate-900 mt-1.5 leading-tight">{label}</p>
      <p className="text-[10px] text-slate-400">{sub}</p>
    </div>
  );
}

export function HeroLaptopDashboard() {
  const sidebarGroups = [
    {
      label: "Procurement",
      icon: ShoppingBag,
      expanded: true,
      items: [
        { label: "RFQs & CC", icon: FileText },
        { label: "Purchase Order", icon: ShoppingCart },
        { label: "Pending POs", icon: Clock },
        { label: "Delivery Challan", icon: Truck },
      ],
    },
    { label: "Dispatch", icon: Package, expanded: false, items: [] },
    { label: "Supply Chain", icon: Boxes, expanded: false, items: [{ label: "Inventory", icon: Warehouse }, { label: "Vendors", icon: Store }] },
    { label: "Accounting", icon: Building2, expanded: false, items: [{ label: "Measuring", icon: Scale }, { label: "Vouchers", icon: ReceiptIcon }] },
    { label: "Administration", icon: ShieldCheck, expanded: false, items: [{ label: "User Management", icon: Users }, { label: "Logs", icon: ScrollText }] },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full pointer-events-none select-none"
    >
      {/* Rich Dual-Tone Sky-Blue & Sunset-Orange Aura Glow Behind Showcase Window */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-[#3B82F6]/22 via-[#6366F1]/12 to-[#F97316]/24 rounded-[44px] blur-3xl opacity-90" />

      {/* Spacious Frosted-Glass Rounded Frame */}
      <div className="relative rounded-[32px] p-2.5 sm:p-3 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_36px_95px_-20px_rgba(37,99,235,0.22),0_20px_60px_-18px_rgba(249,115,22,0.18)] ring-1 ring-slate-200/80">
        <div className="rounded-[26px] bg-white border border-slate-200/80 overflow-hidden">
          <div className="flex text-left">
            {/* Sidebar Replica */}
            <aside className="hidden md:flex w-56 xl:w-60 shrink-0 bg-white border-r border-slate-200/80 flex-col justify-between">
              <div>
                <div className="h-13 px-4 border-b border-slate-200/70 flex items-center">
                  <GroundUpLogo variant="full" size={22} />
                </div>

                <div className="p-3 space-y-1.5 text-xs">
                  <div className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold bg-gradient-to-r from-[#FF7A00] to-[#F97316] text-white shadow-xs">
                    <LayoutDashboard className="h-4 w-4 shrink-0" />
                    <span>Dashboard</span>
                  </div>

                  <div className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-medium text-slate-600">
                    <FolderKanban className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>Projects (Site)</span>
                  </div>

                  {sidebarGroups.map((group) => {
                    const GroupIcon = group.icon;
                    return (
                      <div key={group.label} className="pt-0.5">
                        <div className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                          <span className="flex items-center gap-2.5">
                            <GroupIcon className="h-4 w-4 text-slate-400" />
                            <span>{group.label}</span>
                          </span>
                          <ChevronDown className={`h-3.5 w-3.5 text-slate-400 ${group.expanded ? "rotate-0" : "-rotate-90"}`} />
                        </div>
                        {group.expanded && (
                          <div className="ml-4 pl-3 border-l border-slate-200 mt-1 space-y-1">
                            {group.items.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <div
                                  key={sub.label}
                                  className="w-full flex items-center gap-2 px-2.5 py-1 rounded-lg text-[11.5px] font-medium text-slate-500"
                                >
                                  <SubIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                  <span className="truncate">{sub.label}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 border-t border-slate-200/70 text-[11px] text-slate-400 text-center">
                v1.0.0 · Role: Manager
              </div>
            </aside>

            {/* Main Dashboard Workspace */}
            <div className="flex-1 flex flex-col bg-[#F8FAFC]">
              <header className="h-13 px-5 bg-white border-b border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                  <span>Dashboard</span>
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px] font-medium text-slate-500">
                    Apex Group ERP
                  </span>
                </div>

                <div className="flex items-center gap-3 text-slate-400">
                  <div className="relative p-1.5">
                    <Bell className="h-4 w-4" />
                    <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
                  </div>
                  <StickyNote className="h-4 w-4" />
                  <MessageSquare className="h-4 w-4" />
                  <Moon className="h-4 w-4" />
                  <div className="flex items-center gap-2 pl-2">
                    <div className="relative h-7 w-7 rounded-full bg-orange-100 text-[#FF7A00] font-bold text-[11px] flex items-center justify-center">
                      AS
                      <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                    </div>
                    <span className="hidden sm:inline text-xs font-semibold text-slate-700">Aarav Singhania</span>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                </div>
              </header>

              <div className="p-4 sm:p-5 space-y-4">
                {/* Header Bar */}
                <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold mb-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live Procurement Overview
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                      Manager Dashboard
                    </h2>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
                      <FolderKanban className="h-3.5 w-3.5 text-[#FF7A00]" />
                      <span>All Projects (4)</span>
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Date: 20 Dec 26</span>
                    </div>
                  </div>
                </div>

                {/* Process States Row */}
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="h-6 w-6 rounded-lg bg-orange-50 text-[#FF7A00] flex items-center justify-center">
                      <Activity className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-900">Process States</span>
                    <span className="text-[11px] text-slate-400">· Actionable items requiring attention</span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      {
                        title: "CC Pending Approval",
                        val: 4,
                        sub: "Awaiting quote review",
                        badge: "Review",
                        icon: Clock,
                        iconCls: "bg-amber-50 text-amber-600",
                        badgeCls: "bg-amber-50 text-amber-700 border-amber-200",
                      },
                      {
                        title: "PO Sign Pending",
                        val: 7,
                        sub: "Awaiting manager sign-off",
                        badge: "Sign-off",
                        icon: PenLine,
                        iconCls: "bg-blue-50 text-blue-600",
                        badgeCls: "bg-blue-50 text-blue-700 border-blue-200",
                      },
                      {
                        title: "Active Challans",
                        val: 19,
                        sub: "Challans in active dispatch",
                        badge: "In Transit",
                        icon: PackageCheck,
                        iconCls: "bg-indigo-50 text-indigo-600",
                        badgeCls: "bg-indigo-50 text-indigo-700 border-indigo-200",
                      },
                      {
                        title: "Overdue Requests",
                        val: 52,
                        sub: "Past due, pending delivery",
                        badge: "Attention",
                        icon: AlertTriangle,
                        iconCls: "bg-rose-50 text-rose-600",
                        badgeCls: "bg-rose-50 text-rose-700 border-rose-200",
                      },
                    ].map((card) => {
                      const Icon = card.icon;
                      return (
                        <div
                          key={card.title}
                          className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs"
                        >
                          <div className="flex items-center justify-between mb-2.5">
                            <div className={`h-7 w-7 rounded-xl flex items-center justify-center ${card.iconCls}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className={`px-2 py-0.5 rounded-full border text-[9.5px] font-bold ${card.badgeCls}`}>
                              {card.badge}
                            </span>
                          </div>
                          <div className="text-2xl font-extrabold text-slate-900 leading-none tabular-nums">{card.val}</div>
                          <p className="text-xs font-bold text-slate-800 mt-1.5">{card.title}</p>
                          <p className="text-[10.5px] text-slate-400">{card.sub}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Activity Rings + Spend Chart */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
                    <MiniRing pct={18} label="CC Pipeline" sub="7 / 38 total" color="stroke-[#FF7A00]" />
                    <MiniRing pct={16} label="PO Pipeline" sub="13 / 82 total" color="stroke-blue-600" />
                    <MiniRing pct={76} label="DC Pipeline" sub="19 / 25 total" color="stroke-indigo-600" />
                  </div>

                  <div className="lg:col-span-7 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <BarChart3 className="h-4 w-4 text-[#FF7A00]" />
                          <span className="text-xs font-bold text-slate-900">PO Spend &amp; Request Velocity</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Period POs: <strong className="text-slate-800 tabular-nums">₹88,45,000</strong> (34 orders)
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-white p-0.5 rounded-xl border border-slate-200 text-[10px] font-bold">
                        <span className="px-2 py-0.5 text-slate-500">7D</span>
                        <span className="px-2 py-0.5 rounded-lg bg-[#0F172A] text-white">30D</span>
                        <span className="px-2 py-0.5 text-slate-500">ALL</span>
                      </div>
                    </div>

                    <div className="h-24 w-full mt-2">
                      <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="realMgrGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                          </linearGradient>
                        </defs>
                        <line x1="0" y1="30" x2="400" y2="30" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                        <line x1="0" y1="65" x2="400" y2="65" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                        <path d="M0,82 C45,62 85,68 130,44 C175,20 215,42 260,26 C305,12 355,24 400,10 L400,100 L0,100 Z" fill="url(#realMgrGrad)" />
                        <path d="M0,90 C60,82 120,74 180,68 C240,62 320,52 400,44" fill="none" stroke="#FF7A00" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
                        <path d="M0,82 C45,62 85,68 130,44 C175,20 215,42 260,26 C305,12 355,24 400,10" fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-[10.5px] text-slate-500 pt-1.5 border-t border-slate-200/70">
                      <span className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-600" /> PO Spend</span>
                        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#FF7A00]" /> Requests</span>
                      </span>
                      <span className="text-[#FF7A00] font-semibold">Live Convex Sync</span>
                    </div>
                  </div>
                </div>

                {/* Vendor Follow-ups Table */}
                <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
                  <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">Vendor Follow-ups</span>
                      <span className="text-[11px] text-slate-400">5 active POs shown</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200 text-[10.5px] text-slate-400">
                      <Search className="h-3 w-3" />
                      <span>Search PO, vendor, item...</span>
                    </div>
                  </div>

                  <div className="px-4 py-2 bg-slate-50/70 border-b border-slate-100 hidden sm:grid grid-cols-12 text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                    <span className="col-span-2">PO / Urgency</span>
                    <span className="col-span-3">Project / Vendor</span>
                    <span className="col-span-1">Req Date</span>
                    <span className="col-span-3">Material &amp; Qty</span>
                    <span className="col-span-2">Follow-Up Status</span>
                    <span className="col-span-1 text-right">PO</span>
                  </div>

                  <div className="divide-y divide-slate-100 text-[11px]">
                    {followUpRows.map((row) => (
                      <div key={row.po} className="px-4 py-2.5 grid grid-cols-2 sm:grid-cols-12 items-center gap-2">
                        <div className="sm:col-span-2">
                          <span className="font-bold text-[#FF7A00] block tabular-nums">{row.po}</span>
                          <span className="text-[9.5px] font-semibold text-slate-400">{row.urgency}</span>
                        </div>
                        <div className="sm:col-span-3 min-w-0">
                          <p className="text-slate-800 font-semibold truncate">{row.project}</p>
                          <p className="text-[10px] text-slate-500 truncate">{row.vendor}</p>
                        </div>
                        <span className="hidden sm:inline sm:col-span-1 text-slate-500 text-[10.5px]">{row.reqDate}</span>
                        <span className="hidden sm:inline sm:col-span-3 text-slate-700 font-medium truncate">{row.item}</span>
                        <span className="hidden sm:inline sm:col-span-2 text-emerald-700 font-medium text-[10.5px] truncate">{row.talk}</span>
                        <div className="sm:col-span-1 flex justify-end">
                          <span className="px-2.5 py-0.5 rounded-lg border border-blue-200 text-blue-600 font-semibold inline-flex items-center gap-1 text-[10px]">
                            <Eye className="h-3 w-3" /> View
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReceiptIcon({ className }: { className?: string }) {
  return <FileText className={className} />;
}
