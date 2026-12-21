"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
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
  Activity,
  PenLine,
  PackageCheck,
  AlertTriangle,
  BarChart3,
  Calendar,
  Search,
  Eye,
  Lock,
  LogOut,
  Menu,
  X,
  CheckCircle2,
  ClipboardList,
  Receipt,
  Sparkles,
  Bell,
} from "lucide-react";
import { GroundUpLogo } from "@/components/brand/groundup-logo";
import {
  GUEST_PERSONAS,
  GUEST_PROJECTS,
  GUEST_FOLLOWUPS,
  GUEST_MODULE_DATA,
  type GuestModule,
  type GuestRole,
} from "@/lib/guest-demo-data";

type ChartRange = "7D" | "30D" | "ALL";

const chartSeries: Record<ChartRange, { spend: string; spendArea: string; req: string; total: string; orders: number }> = {
  "7D": {
    spend: "M0,78 C40,70 75,44 120,48 C165,52 200,28 245,32 C290,36 340,18 400,14",
    spendArea: "M0,78 C40,70 75,44 120,48 C165,52 200,28 245,32 C290,36 340,18 400,14 L400,100 L0,100 Z",
    req: "M0,88 C55,80 105,68 155,70 C205,72 260,54 320,50 C360,48 380,42 400,38",
    total: "₹24,80,000",
    orders: 12,
  },
  "30D": {
    spend: "M0,82 C45,62 85,68 130,44 C175,20 215,42 260,26 C305,12 355,24 400,10",
    spendArea: "M0,82 C45,62 85,68 130,44 C175,20 215,42 260,26 C305,12 355,24 400,10 L400,100 L0,100 Z",
    req: "M0,90 C60,82 120,74 180,68 C240,62 320,52 400,44",
    total: "₹88,45,000",
    orders: 34,
  },
  ALL: {
    spend: "M0,90 C50,80 100,56 155,50 C210,44 255,34 315,20 C355,12 380,14 400,8",
    spendArea: "M0,90 C50,80 100,56 155,50 C210,44 255,34 315,20 C355,12 380,14 400,8 L400,100 L0,100 Z",
    req: "M0,92 C75,84 150,74 230,62 C310,50 355,44 400,36",
    total: "₹6,42,10,000",
    orders: 118,
  },
};

function MiniRing({ pct, label, sub, color }: { pct: number; label: string; sub: string; color: string }) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 flex flex-col items-center justify-center text-center shadow-2xs">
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
          <span className="text-xs font-extrabold text-[#0F172A] tabular-nums leading-none">{pct}%</span>
          <span className="text-[8px] font-semibold text-slate-400 uppercase mt-0.5">Pending</span>
        </div>
      </div>
      <p className="text-xs font-bold text-[#0F172A] mt-2">{label}</p>
      <p className="text-[11px] text-slate-400">{sub}</p>
    </div>
  );
}

export default function GuestWorkspacePage() {
  const [activePage, setActivePage] = useState<GuestModule>("Dashboard");
  const [openGroup, setOpenGroup] = useState<string>("Procurement");
  const [guestRole, setGuestRole] = useState<GuestRole>("Manager");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [projectFilter, setProjectFilter] = useState<string>("All Projects");
  const [chartRange, setChartRange] = useState<ChartRange>("30D");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedPO, setSelectedPO] = useState<(typeof GUEST_FOLLOWUPS)[number] | null>(null);
  const [selectedProjectBoq, setSelectedProjectBoq] = useState<(typeof GUEST_PROJECTS)[number] | null>(null);
  const [sampleFormModal, setSampleFormModal] = useState<{ title: string; module: GuestModule } | null>(null);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [aiPromptIdx, setAiPromptIdx] = useState<0 | 1 | 2>(0);
  const [notifOpen, setNotifOpen] = useState(false);

  const guestAiPrompts = [
    { label: "Pending POs > ₹5L", answer: "PO-DEMO-4829 · Crest Steel Agencies · ₹9,82,940 (Crestline Sky Residences) — Dispatched, Gate ETA 9:30 AM." },
    { label: "Last Cement Rate", answer: "Narmada Cement Works · ₹340/bag (incl. freight, 15d credit) on PO-DEMO-4824." },
    { label: "Low Stock Sites", answer: "Horizon Commercial Plaza: Dr. Fixit Waterproof LW+ at 45 L (below 100 L threshold)." },
  ];

  const activePersona = GUEST_PERSONAS.find((p) => p.role === guestRole) ?? GUEST_PERSONAS[0];
  const chart = chartSeries[chartRange];

  const handleRoleChange = (r: GuestRole) => {
    setGuestRole(r);
    const persona = GUEST_PERSONAS.find((p) => p.role === r);
    if (persona) setActivePage(persona.defaultModule);
  };

  const filteredFollowups = useMemo(() => {
    return GUEST_FOLLOWUPS.filter((row) => {
      const matchProj = projectFilter === "All Projects" || row.project === projectFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        row.po.toLowerCase().includes(q) ||
        row.project.toLowerCase().includes(q) ||
        row.vendor.toLowerCase().includes(q) ||
        row.item.toLowerCase().includes(q);
      return matchProj && matchSearch;
    });
  }, [projectFilter, searchQuery]);

  const projectStats = useMemo(() => {
    if (projectFilter === "All Projects") return { cc: 4, po: 7, dc: 19, overdue: 52 };
    if (projectFilter === "Crestline Sky Residences") return { cc: 2, po: 3, dc: 8, overdue: 18 };
    if (projectFilter === "Orion Logistics Hub") return { cc: 1, po: 2, dc: 5, overdue: 14 };
    if (projectFilter === "Horizon Commercial Plaza") return { cc: 1, po: 1, dc: 4, overdue: 12 };
    return { cc: 0, po: 1, dc: 2, overdue: 8 };
  }, [projectFilter]);

  const sidebarGroups: { label: string; icon: typeof ShoppingBag; items: { label: GuestModule; icon: typeof FileText }[] }[] = [
    {
      label: "Procurement",
      icon: ShoppingBag,
      items: [
        { label: "RFQs & CC", icon: FileText },
        { label: "Purchase Order", icon: ShoppingCart },
        { label: "Pending POs", icon: Clock },
        { label: "Delivery Challan", icon: Truck },
      ],
    },
    {
      label: "Dispatch",
      icon: Package,
      items: [{ label: "GRN", icon: PackageCheck }],
    },
    {
      label: "Supply Chain",
      icon: Boxes,
      items: [
        { label: "Inventory", icon: Warehouse },
        { label: "Vendors", icon: Store },
      ],
    },
    {
      label: "Accounting",
      icon: Building2,
      items: [
        { label: "Measuring", icon: Scale },
        { label: "Agencies", icon: Users },
        { label: "Vouchers", icon: Receipt },
      ],
    },
    {
      label: "Administration",
      icon: ShieldCheck,
      items: [
        { label: "User Management", icon: Users },
        { label: "Daily Reports", icon: ClipboardList },
        { label: "Logs", icon: ScrollText },
      ],
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full">
      <div className="overflow-y-auto">
        <div className="h-14 px-4 border-b border-slate-200/80 flex items-center justify-between">
          <GroundUpLogo variant="full" size={24} />
          <span className="px-2 py-0.5 rounded-full bg-[#FFF4E0] text-[#0F172A] border border-[#F59E0B] text-[9px] font-extrabold uppercase tracking-wider">
            Guest
          </span>
        </div>

        <div className="p-3 space-y-1 text-xs">
          <button
            type="button"
            onClick={() => { setActivePage("Dashboard"); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition-all cursor-pointer ${
              activePage === "Dashboard"
                ? "bg-[#F97316] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => { setActivePage("Projects (Site)"); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-medium transition-all cursor-pointer ${
              activePage === "Projects (Site)"
                ? "bg-[#F97316] text-white font-semibold shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <FolderKanban className="h-4 w-4 shrink-0" />
            <span>Projects (Site)</span>
          </button>

          {sidebarGroups.map((group) => {
            const GroupIcon = group.icon;
            const groupHasActive = group.items.some((i) => i.label === activePage);
            const isExpanded = openGroup === group.label || groupHasActive;
            return (
              <div key={group.label} className="pt-1">
                <button
                  type="button"
                  onClick={() => setOpenGroup(isExpanded && !groupHasActive ? "" : group.label)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl font-semibold cursor-pointer transition-colors ${
                    groupHasActive ? "bg-indigo-50 text-[#0F172A]" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <GroupIcon className={`h-4 w-4 ${groupHasActive ? "text-[#F97316]" : "text-slate-400"}`} />
                    <span>{group.label}</span>
                  </span>
                  <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isExpanded ? "rotate-0" : "-rotate-90"}`} />
                </button>
                {isExpanded && (
                  <div className="ml-4 pl-3 border-l border-slate-200 mt-1 space-y-0.5">
                    {group.items.map((sub) => {
                      const SubIcon = sub.icon;
                      const isSubActive = activePage === sub.label;
                      return (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => {
                            setActivePage(sub.label);
                            setOpenGroup(group.label);
                            setSearchQuery("");
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer ${
                            isSubActive
                              ? "bg-[#F97316] text-white font-semibold shadow-2xs"
                              : "text-slate-500 hover:text-[#0F172A] hover:bg-slate-50"
                          }`}
                        >
                          <SubIcon className={`h-3.5 w-3.5 shrink-0 ${isSubActive ? "text-white" : "text-slate-400"}`} />
                          <span className="truncate">{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-slate-200/80 space-y-2 bg-slate-50/70">
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#F2F2FF] text-[#2563EB] text-[10.5px] font-semibold">
          <Lock className="h-3 w-3 shrink-0" />
          <span>View-Only Sandbox Data</span>
        </div>
        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-[#0F172A] transition-colors"
        >
          <LogOut className="h-3.5 w-3.5 text-[#F97316]" />
          <span>Exit Guest Mode</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-[#0F172A]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-slate-200/80 flex-col sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-64 max-w-[80vw] bg-white h-full z-10 shadow-2xl">
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border border-slate-200 text-[#0F172A]"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-sm font-bold text-[#0F172A] truncate">{activePage}</h1>
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5F2] border border-[#F97316]/25 text-[#F97316] text-[10.5px] font-bold shrink-0">
              <Lock className="h-3 w-3" /> Guest View-Only · Sample Fake Data
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Role Perspective Switcher */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-full">
              {GUEST_PERSONAS.map((p) => (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => handleRoleChange(p.role)}
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold cursor-pointer transition-all ${
                    guestRole === p.role ? p.badgeCls : "text-slate-600 hover:text-[#0F172A]"
                  }`}
                >
                  {p.role}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 relative">
              <button
                type="button"
                onClick={() => setAiDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F172A] hover:bg-[#2563EB] text-white text-[11px] font-semibold cursor-pointer transition-colors"
              >
                <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                <span className="hidden md:inline">AI Copilot</span>
              </button>

              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer"
                aria-label="Sample Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#F97316]" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-11 w-72 bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 space-y-2.5 text-left z-50">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-[#0F172A]">Sample Site Alerts</span>
                    <button type="button" onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2 text-[11px]">
                    <div className="p-2.5 rounded-xl bg-amber-50/70 text-[#0F172A]">
                      <strong>PO-DEMO-4829</strong> awaiting gate arrival at Crestline Sky Residences
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50/70 text-emerald-900">
                      <strong>GRN-DEMO-0718</strong> verified 800/800 OPC Cement bags
                    </div>
                    <div className="p-2.5 rounded-xl bg-rose-50/70 text-rose-900">
                      <strong>Low Stock:</strong> Dr. Fixit LW+ at Horizon Plaza (45 L left)
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="h-7 w-7 rounded-full bg-[#F97316]/15 text-[#F97316] font-bold text-[11px] flex items-center justify-center">
                {activePersona.initials}
              </div>
              <span className="hidden xl:inline text-xs font-semibold text-slate-700">{activePersona.name}</span>
            </div>
          </div>
        </header>

        {/* Main Scroll Area */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto space-y-5">
          {activePage === "Dashboard" && (
            <>
              {/* Overview Bar */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold mb-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Demo Environment · Seeded Sample Data Only
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">Manager Dashboard</h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex items-center">
                    <FolderKanban className="h-3.5 w-3.5 text-[#F97316] absolute left-3 pointer-events-none" />
                    <select
                      aria-label="Filter guest dashboard by project"
                      value={projectFilter}
                      onChange={(e) => setProjectFilter(e.target.value)}
                      className="pl-8 pr-8 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#0F172A] focus:outline-none cursor-pointer appearance-none"
                    >
                      <option value="All Projects">All Projects (4)</option>
                      {GUEST_PROJECTS.map((p) => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>20 Dec 2026</span>
                  </div>
                </div>
              </div>

              {/* Process States KPIs */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-[#FFF5F2] text-[#F97316] flex items-center justify-center">
                    <Activity className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-bold text-[#0F172A]">Process States</span>
                  <span className="text-xs text-slate-400">· Click any stage card to inspect module</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "CC Pending Approval", val: projectStats.cc, sub: "Awaiting quote review", badge: "Review", icon: Clock, cls: "bg-amber-50 text-amber-600", target: "RFQs & CC" as GuestModule },
                    { title: "PO Sign Pending", val: projectStats.po, sub: "Awaiting manager sign-off", badge: "Sign-off", icon: PenLine, cls: "bg-indigo-50 text-[#2563EB]", target: "Purchase Order" as GuestModule },
                    { title: "Active Challans", val: projectStats.dc, sub: "Challans in active dispatch", badge: "In Transit", icon: PackageCheck, cls: "bg-blue-50 text-blue-600", target: "Delivery Challan" as GuestModule },
                    { title: "Overdue Requests", val: projectStats.overdue, sub: "Past required date", badge: "Attention", icon: AlertTriangle, cls: "bg-rose-50 text-rose-600", target: "Pending POs" as GuestModule },
                  ].map((c) => {
                    const Icon = c.icon;
                    return (
                      <button
                        key={c.title}
                        type="button"
                        onClick={() => setActivePage(c.target)}
                        className="text-left rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:border-[#F97316]/50 hover:shadow-sm transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${c.cls}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                            {c.badge}
                          </span>
                        </div>
                        <div className="text-2xl font-extrabold text-[#0F172A] tabular-nums">{c.val}</div>
                        <p className="text-xs font-bold text-slate-800 mt-1">{c.title}</p>
                        <p className="text-[11px] text-slate-400">{c.sub}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pipeline Rings + Spend Velocity Chart */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                  <MiniRing pct={18} label="CC Pipeline" sub="7 / 38 total" color="stroke-[#F97316]" />
                  <MiniRing pct={16} label="PO Pipeline" sub="13 / 82 total" color="stroke-[#2563EB]" />
                  <MiniRing pct={76} label="DC Pipeline" sub="19 / 25 total" color="stroke-[#F59E0B]" />
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <BarChart3 className="h-4 w-4 text-[#F97316]" />
                        <span className="text-xs font-bold text-[#0F172A]">PO Spend &amp; Request Velocity</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Sample Period POs: <strong className="text-[#0F172A] tabular-nums">{chart.total}</strong> ({chart.orders} orders)
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                      {(["7D", "30D", "ALL"] as ChartRange[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setChartRange(r)}
                          className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold cursor-pointer ${
                            chartRange === r ? "bg-[#0F172A] text-white" : "text-slate-500"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-28 w-full mt-2">
                    <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="guestChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="30" x2="400" y2="30" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1="0" y1="65" x2="400" y2="65" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                      <path d={chart.spendArea} fill="url(#guestChartGrad)" />
                      <path d={chart.req} fill="none" stroke="#F97316" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
                      <path d={chart.spend} fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/70">
                    <span className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#2563EB]" /> PO Spend</span>
                      <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#F97316]" /> Site Requests</span>
                    </span>
                    <span className="text-[#2563EB] font-semibold">Demo Dataset</span>
                  </div>
                </div>
              </div>

              {/* Follow-up Table */}
              <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
                <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-sm font-bold text-[#0F172A]">Vendor Follow-ups</span>
                    <span className="text-xs text-slate-400 ml-2">{filteredFollowups.length} sample POs</span>
                  </div>
                  <div className="relative flex items-center">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search PO, site, vendor..."
                      className="pl-8 pr-3 py-1.5 w-56 rounded-xl bg-slate-50 border border-slate-200 text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-100 hidden sm:grid grid-cols-12 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span className="col-span-2">PO / Urgency</span>
                  <span className="col-span-3">Project / Vendor</span>
                  <span className="col-span-1">Req Date</span>
                  <span className="col-span-3">Material &amp; Qty</span>
                  <span className="col-span-2">Follow-Up Status</span>
                  <span className="col-span-1 text-right">Action</span>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {filteredFollowups.map((row) => (
                    <div key={row.po} className="px-5 py-3.5 grid grid-cols-2 sm:grid-cols-12 items-center gap-2 hover:bg-slate-50/70">
                      <div className="sm:col-span-2">
                        <span className="font-bold text-[#F97316] block tabular-nums">{row.po}</span>
                        <span className="text-[10.5px] font-semibold text-slate-400">{row.urgency}</span>
                      </div>
                      <div className="sm:col-span-3 min-w-0">
                        <p className="text-[#0F172A] font-semibold truncate">{row.project}</p>
                        <p className="text-[11px] text-slate-500 truncate">{row.vendor}</p>
                      </div>
                      <span className="hidden sm:inline sm:col-span-1 text-slate-500">{row.reqDate}</span>
                      <span className="hidden sm:inline sm:col-span-3 text-slate-700 font-medium truncate">{row.item}</span>
                      <span className="hidden sm:inline sm:col-span-2 text-emerald-700 font-medium truncate">{row.talk}</span>
                      <div className="sm:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setSelectedPO(row)}
                          className="px-3 py-1 rounded-lg border border-indigo-200 text-[#2563EB] hover:bg-indigo-50 font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="h-3 w-3" /> View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activePage === "Projects (Site)" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A]">Active Construction Sites &amp; BOQs</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Sample sites with live Bill of Quantities utilization breakdowns</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSampleFormModal({ title: "Create Project Site Form (View-Only Preview)", module: "Projects (Site)" })}
                  className="px-4 py-2 rounded-xl bg-[#F2F2FF] text-[#2563EB] border border-indigo-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-indigo-100/70"
                >
                  <Eye className="h-3.5 w-3.5" /> View Sample Project Form
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {GUEST_PROJECTS.map((proj) => (
                  <div key={proj.id} className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-4 shadow-2xs">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10.5px] font-mono font-bold text-[#F97316]">{proj.id}</span>
                        <h3 className="text-lg font-bold text-[#0F172A] mt-0.5">{proj.name}</h3>
                        <p className="text-xs text-slate-500">{proj.location}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                        {proj.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-100 text-xs">
                      <div>
                        <p className="text-slate-400">Sanctioned BOQ Budget</p>
                        <p className="text-base font-extrabold text-[#0F172A] tabular-nums mt-0.5">{proj.budget}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Committed Spend</p>
                        <p className="text-base font-extrabold text-[#2563EB] tabular-nums mt-0.5">{proj.spent}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-500">BOQ Utilization</span>
                        <span className="text-[#0F172A] tabular-nums">{proj.utilization}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#2563EB] to-[#F97316] rounded-full" style={{ width: `${proj.utilization}%` }} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProjectBoq(proj)}
                      className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 text-xs font-bold text-[#0F172A] cursor-pointer transition-colors"
                    >
                      View {proj.boqItems.length} BOQ Line Items
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePage !== "Dashboard" && activePage !== "Projects (Site)" && (() => {
            const mod = GUEST_MODULE_DATA[activePage];
            const filteredRows = mod.rows.filter((r) => {
              const q = searchQuery.trim().toLowerCase();
              return !q || r.col1.toLowerCase().includes(q) || r.col2.toLowerCase().includes(q) || r.col3.toLowerCase().includes(q);
            });

            return (
              <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
                <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-[#0F172A]">{activePage}</h2>
                      <span className="px-2 py-0.5 rounded-full bg-[#FFF5F2] text-[#F97316] text-[10px] font-bold">
                        Read-Only Demo
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{mod.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative flex items-center">
                      <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Filter ${activePage}...`}
                        className="pl-8 pr-3 py-1.5 w-48 rounded-xl bg-slate-50 border border-slate-200 text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSampleFormModal({ title: `${activePage} — Sample Form & View`, module: activePage })}
                      className="px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#F59E0B]" /> {mod.primaryActionLabel}
                    </button>
                  </div>
                </div>

                <div className="hidden sm:grid grid-cols-12 px-5 py-3 bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span className="col-span-4">{mod.columns[0]}</span>
                  <span className="col-span-3">{mod.columns[1]}</span>
                  <span className="col-span-3">{mod.columns[2]}</span>
                  <span className="col-span-2 text-right">{mod.columns[3]}</span>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {filteredRows.map((row) => (
                    <div
                      key={row.col1}
                      onClick={() => setSampleFormModal({ title: row.col1, module: activePage })}
                      className="px-5 py-4 grid grid-cols-1 sm:grid-cols-12 items-center gap-2 hover:bg-slate-50/80 cursor-pointer transition-colors"
                    >
                      <div className="sm:col-span-4 font-bold text-[#0F172A]">{row.col1}</div>
                      <div className="sm:col-span-3 text-slate-600">{row.col2}</div>
                      <div className="sm:col-span-3 font-medium text-slate-700">{row.col3}</div>
                      <div className="sm:col-span-2 flex sm:justify-end">
                        <span className={`px-2.5 py-1 rounded-full border text-[10.5px] font-bold inline-flex items-center gap-1 ${row.badgeCls}`}>
                          <CheckCircle2 className="h-3 w-3" /> {row.badge}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </main>
      </div>

      {/* PO SNAPSHOT MODAL */}
      {selectedPO && (
        <div
          onClick={() => setSelectedPO(null)}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4 text-left"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">Read-Only PO Document Preview</span>
                <h3 className="text-lg font-extrabold text-[#0F172A] mt-0.5 tabular-nums">{selectedPO.po}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPO(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
              <div><span className="text-slate-400 block">Project</span><strong className="text-[#0F172A]">{selectedPO.project}</strong></div>
              <div><span className="text-slate-400 block">Vendor</span><strong className="text-[#0F172A]">{selectedPO.vendor}</strong></div>
              <div><span className="text-slate-400 block">Item Description</span><strong className="text-[#0F172A]">{selectedPO.item}</strong></div>
              <div><span className="text-slate-400 block">Payment Terms</span><strong className="text-[#2563EB]">{selectedPO.terms}</strong></div>
            </div>

            <div className="space-y-1.5 text-xs border-t border-slate-100 pt-3">
              <div className="flex justify-between text-slate-600"><span>Base Amount</span><span className="font-semibold tabular-nums">{selectedPO.amount}</span></div>
              <div className="flex justify-between text-slate-600"><span>Tax (GST)</span><span className="font-semibold tabular-nums">{selectedPO.gst}</span></div>
              <div className="flex justify-between text-sm font-extrabold text-[#0F172A] pt-1 border-t border-slate-100"><span>Grand Total</span><span className="tabular-nums">{selectedPO.net}</span></div>
            </div>

            <p className="text-[11px] text-slate-500 bg-[#FFF5F2] border border-[#F97316]/20 rounded-xl px-3 py-2 flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-[#F97316] shrink-0" /> Guest Mode: Document download, signing, and edits are read-only.
            </p>
          </div>
        </div>
      )}

      {/* PROJECT BOQ ITEMS MODAL */}
      {selectedProjectBoq && (
        <div
          onClick={() => setSelectedProjectBoq(null)}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 text-left"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">Project BOQ Ledger (Fake Sample)</span>
                <h3 className="text-lg font-extrabold text-[#0F172A] mt-0.5">{selectedProjectBoq.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectBoq(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {selectedProjectBoq.boqItems.map((b) => (
                <div key={b.code} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-[#0F172A]">{b.item}</p>
                    <p className="text-[11px] text-slate-500 font-mono">{b.code} · Target: {b.target}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#2563EB]">Ordered: {b.ordered} · GRN: {b.received}</p>
                    <p className="text-[11px] font-bold text-emerald-700">{b.pct}% Committed</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW-ONLY SAMPLE FORM MODAL FOR ANY MODULE */}
      {sampleFormModal && (
        <div
          onClick={() => setSampleFormModal(null)}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4 text-left"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                  {sampleFormModal.module} · View-Only Form Preview
                </span>
                <h3 className="text-base font-extrabold text-[#0F172A] mt-0.5">{sampleFormModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSampleFormModal(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 block mb-1">Project / Site</label>
                <input
                  type="text"
                  readOnly
                  disabled
                  value="Crestline Sky Residences"
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-medium"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 block mb-1">Target Date</label>
                <input
                  type="text"
                  readOnly
                  disabled
                  value="24 Dec 2026"
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-medium"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-slate-500 block mb-1">Specification &amp; Notes</label>
                <textarea
                  readOnly
                  disabled
                  rows={2}
                  value="Sample demonstration entry for walkthrough video — verified against project BOQ allocation and vendor rate history."
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 resize-none"
                />
              </div>

              {sampleFormModal.module === "RFQs & CC" && (
                <div className="sm:col-span-2 rounded-2xl bg-[#F5F5FF] border border-indigo-100 p-3.5 space-y-2">
                  <p className="text-[11px] font-bold text-[#2563EB]">Side-by-Side 3-Vendor Rate Comparison (L1 Highlight)</p>
                  <div className="flex justify-between text-[11px] font-semibold text-[#0F172A]"><span>1. Crest Steel Agencies (Selected L1)</span><span>₹58,900 / MT · Free Freight</span></div>
                  <div className="flex justify-between text-[11px] text-slate-500"><span>2. Vanguard Metal Works</span><span>₹60,400 / MT · +₹18k Freight</span></div>
                  <div className="flex justify-between text-[11px] text-slate-500"><span>3. Aether Infra Suppliers</span><span>₹61,500 / MT · 50% Adv</span></div>
                </div>
              )}

              {(sampleFormModal.module === "Purchase Order" || sampleFormModal.module === "Vouchers") && (
                <div className="sm:col-span-2 rounded-2xl bg-[#FFF7ED] border border-orange-200/70 p-3.5 space-y-1.5 text-[11px]">
                  <p className="font-bold text-[#F97316]">3-Way Accounting &amp; GST Summary (Read-Only)</p>
                  <div className="flex justify-between text-slate-700"><span>PO Value: ₹8,33,000 + 18% GST (₹1,49,940)</span><span className="font-bold text-[#0F172A]">₹9,82,940</span></div>
                  <div className="flex justify-between text-emerald-700 font-semibold"><span>PO ↔ GRN ↔ Tax Invoice Match</span><span>100% Reconciled ✓</span></div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-[#2563EB] font-semibold inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#F97316]" /> Read-Only Sandbox (Saves disabled)
              </span>
              <button
                type="button"
                onClick={() => setSampleFormModal(null)}
                className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GUEST AI COPILOT DEMO DRAWER */}
      {aiDrawerOpen && (
        <div
          onClick={() => setAiDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between text-left"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F97316]" />
                  <h3 className="text-base font-bold text-[#0F172A]">GroundUp AI Copilot (Demo)</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAiDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500">Click a sample question to preview natural-language search:</p>
                <div className="flex flex-wrap gap-2">
                  {guestAiPrompts.map((p, idx) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setAiPromptIdx(idx as 0 | 1 | 2)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                        aiPromptIdx === idx ? "bg-[#0F172A] text-white" : "bg-slate-100 text-[#0F172A] hover:bg-indigo-50"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#F5F5FF] border border-indigo-100 p-4 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  Query: &ldquo;{guestAiPrompts[aiPromptIdx].label}&rdquo;
                </p>
                <p className="text-sm text-[#0F172A] font-medium leading-relaxed">
                  {guestAiPrompts[aiPromptIdx].answer}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Zero external API calls · Fictional demo index</span>
              <button
                type="button"
                onClick={() => setAiDrawerOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#F97316] text-white font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
