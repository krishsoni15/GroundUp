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
  ChevronRight,
  ChevronLeft,
  PanelLeftClose,
  PanelLeftOpen,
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
  MessageSquare,
  StickyNote,
  Sun,
  Moon,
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

interface ChartPoint {
  label: string;
  spendLakhs: number;
  requests: number;
}

const CHART_DATASETS: Record<
  ChartRange,
  { total: string; allTime: string; orders: number; reqTotal: number; points: ChartPoint[] }
> = {
  "7D": {
    total: "₹24,80,000",
    allTime: "₹6,42,10,000",
    orders: 12,
    reqTotal: 19,
    points: [
      { label: "14 Dec", spendLakhs: 4.2, requests: 2 },
      { label: "15 Dec", spendLakhs: 7.5, requests: 4 },
      { label: "16 Dec", spendLakhs: 5.1, requests: 3 },
      { label: "17 Dec", spendLakhs: 11.4, requests: 5 },
      { label: "18 Dec", spendLakhs: 9.8, requests: 2 },
      { label: "19 Dec", spendLakhs: 15.2, requests: 2 },
      { label: "20 Dec", spendLakhs: 18.6, requests: 1 },
    ],
  },
  "30D": {
    total: "₹88,45,000",
    allTime: "₹6,42,10,000",
    orders: 34,
    reqTotal: 48,
    points: [
      { label: "22 Nov", spendLakhs: 10.4, requests: 5 },
      { label: "28 Nov", spendLakhs: 19.2, requests: 9 },
      { label: "04 Dec", spendLakhs: 14.8, requests: 7 },
      { label: "10 Dec", spendLakhs: 28.5, requests: 11 },
      { label: "15 Dec", spendLakhs: 24.1, requests: 9 },
      { label: "20 Dec", spendLakhs: 36.2, requests: 7 },
    ],
  },
  ALL: {
    total: "₹6,42,10,000",
    allTime: "₹6,42,10,000",
    orders: 118,
    reqTotal: 186,
    points: [
      { label: "Jul 26", spendLakhs: 42, requests: 18 },
      { label: "Aug 26", spendLakhs: 78, requests: 27 },
      { label: "Sep 26", spendLakhs: 96, requests: 31 },
      { label: "Oct 26", spendLakhs: 124, requests: 38 },
      { label: "Nov 26", spendLakhs: 142, requests: 39 },
      { label: "Dec 26", spendLakhs: 160, requests: 33 },
    ],
  },
};

function ProgressRing({
  percentage,
  label,
  total,
  pending,
  colorClass,
}: {
  percentage: number;
  label: string;
  total: number;
  pending: number;
  colorClass: string;
}) {
  const radius = 32;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 shadow-2xs hover:shadow-md hover:border-[#F97316]/30 transition-all">
      <div className="relative w-[76px] h-[76px] flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 76 76">
          <circle
            cx="38"
            cy="38"
            r={radius}
            className="stroke-slate-200/80 dark:stroke-slate-700"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx="38"
            cy="38"
            r={radius}
            className={`${colorClass} stroke-current transition-all duration-500`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-sm font-extrabold tracking-tight leading-none">{percentage}%</span>
          <span className="text-[8px] uppercase tracking-wider opacity-60 font-bold mt-0.5">Pending</span>
        </div>
      </div>
      <div className="text-center mt-3">
        <h4 className="text-xs font-bold">{label}</h4>
        <p className="text-[10px] opacity-65 mt-0.5">
          <span className={`font-semibold ${colorClass}`}>{pending}</span>
          <span> / {total} total</span>
        </p>
      </div>
    </div>
  );
}

function InteractiveSpendAreaChart({ points }: { points: ChartPoint[] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const maxVal = Math.max(...points.map((p) => p.spendLakhs), 10);
  const yCeiling = Math.ceil(maxVal / 10) * 10 || 40;

  const coords = points.map((pt, i) => {
    const x = points.length === 1 ? 200 : (i / (points.length - 1)) * 380 + 10;
    const ySpend = 92 - (pt.spendLakhs / yCeiling) * 78;
    const reqMax = Math.max(...points.map((p) => p.requests), 10);
    const yReq = 92 - (pt.requests / reqMax) * 58;
    return { ...pt, x, ySpend, yReq };
  });

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return "";
    return pts.reduce((acc, p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      const prev = pts[i - 1];
      const cx = (prev.x + p.x) / 2;
      return `${acc} C${cx},${prev.y} ${cx},${p.y} ${p.x},${p.y}`;
    }, "");
  };

  const spendLine = buildSmoothPath(coords.map((c) => ({ x: c.x, y: c.ySpend })));
  const reqLine = buildSmoothPath(coords.map((c) => ({ x: c.x, y: c.yReq })));
  const spendArea = `${spendLine} L${coords[coords.length - 1].x},94 L${coords[0].x},94 Z`;
  const hovered = hoverIdx !== null ? coords[hoverIdx] : null;

  return (
    <div className="relative h-[155px] w-full select-none">
      <div className="absolute left-0 top-1 bottom-6 flex flex-col justify-between text-[10px] text-slate-400 font-mono pointer-events-none">
        <span>{yCeiling}</span>
        <span>{Math.round(yCeiling / 2)}</span>
        <span>0</span>
      </div>

      <div className="pl-7 h-full flex flex-col justify-between">
        <div className="relative flex-1">
          <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="guestRealSpendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity="0.28" />
                <stop offset="95%" stopColor="#2563EB" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line x1="10" y1="14" x2="390" y2="14" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="10" y1="54" x2="390" y2="54" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="10" y1="94" x2="390" y2="94" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <path d={spendArea} fill="url(#guestRealSpendGrad)" />
            <path d={reqLine} fill="none" stroke="#F97316" strokeWidth="2" strokeDasharray="4 4" />
            <path d={spendLine} fill="none" stroke="#2563EB" strokeWidth="2.3" />
            {hovered && (
              <>
                <line x1={hovered.x} y1="10" x2={hovered.x} y2="94" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" />
                <circle cx={hovered.x} cy={hovered.ySpend} r="4" fill="#2563EB" stroke="#fff" strokeWidth="1.5" />
                <circle cx={hovered.x} cy={hovered.yReq} r="3.5" fill="#F97316" stroke="#fff" strokeWidth="1.5" />
              </>
            )}
          </svg>

          {/* Hover capture columns */}
          <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${coords.length}, minmax(0, 1fr))` }}>
            {coords.map((c, idx) => (
              <div
                key={c.label}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                className="h-full cursor-crosshair"
              />
            ))}
          </div>

          {hovered && (
            <div className="pointer-events-none absolute top-1 right-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg text-[10.5px] z-10">
              <p className="font-bold">{hovered.label}</p>
              <p className="text-blue-600 font-semibold">PO Spend: ₹{hovered.spendLakhs}L</p>
              <p className="text-[#F97316] font-semibold">Requests: {hovered.requests}</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
          {coords.map((c) => (
            <span key={c.label}>{c.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GuestWorkspacePage() {
  const [activePage, setActivePage] = useState<GuestModule>("Dashboard");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    Procurement: true,
    Dispatch: false,
    "Supply Chain": false,
    Accounting: false,
    Administration: false,
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [guestRole, setGuestRole] = useState<GuestRole>("Manager");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [selectedUserFilter, setSelectedUserFilter] = useState<string>("all");
  const [chartRange, setChartRange] = useState<ChartRange>("30D");
  const [searchQuery, setSearchQuery] = useState("");
  const [followupProjectId, setFollowupProjectId] = useState<string>("all");

  const [selectedPO, setSelectedPO] = useState<(typeof GUEST_FOLLOWUPS)[number] | null>(null);
  const [selectedProjectBoq, setSelectedProjectBoq] = useState<(typeof GUEST_PROJECTS)[number] | null>(null);
  const [sampleFormModal, setSampleFormModal] = useState<{ title: string; module: GuestModule } | null>(null);

  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [aiPromptIdx, setAiPromptIdx] = useState<0 | 1 | 2>(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const guestAiPrompts = [
    {
      label: "Pending POs > ₹5L",
      answer: "PO-DEMO-4829 · Crest Steel Agencies · ₹9,82,940 (Crestline Sky Residences) — Dispatched, Gate ETA 9:30 AM.",
    },
    {
      label: "Last Cement Rate",
      answer: "Narmada Cement Works · ₹340/bag (incl. freight, 15d credit) on PO-DEMO-4824.",
    },
    {
      label: "Low Stock Sites",
      answer: "Horizon Commercial Plaza: Dr. Fixit Waterproof LW+ at 45 L (below 100 L threshold).",
    },
  ];

  const activePersona = GUEST_PERSONAS.find((p) => p.role === guestRole) ?? GUEST_PERSONAS[0];
  const chart = CHART_DATASETS[chartRange];

  const handleRoleChange = (r: GuestRole) => {
    setGuestRole(r);
    const persona = GUEST_PERSONAS.find((p) => p.role === r);
    if (persona) {
      setActivePage(persona.defaultModule);
      if (persona.defaultModule === "RFQs & CC" || persona.defaultModule === "Purchase Order") {
        setOpenSections((prev) => ({ ...prev, Procurement: true }));
      } else if (persona.defaultModule === "Vouchers") {
        setOpenSections((prev) => ({ ...prev, Accounting: true }));
      }
    }
  };

  // Match exact role navigation from components/layout/sidebar.tsx
  const sidebarGroups: {
    label: string;
    icon: typeof ShoppingBag;
    roles: GuestRole[];
    items: { label: GuestModule; icon: typeof FileText; roles: GuestRole[] }[];
  }[] = [
    {
      label: "Procurement",
      icon: ShoppingBag,
      roles: ["Manager", "Purchase Officer"],
      items: [
        { label: "RFQs & CC", icon: FileText, roles: ["Manager", "Purchase Officer"] },
        { label: "Purchase Order", icon: ShoppingCart, roles: ["Manager", "Purchase Officer"] },
        { label: "Pending POs", icon: Clock, roles: ["Manager", "Purchase Officer"] },
        { label: "Delivery Challan", icon: Truck, roles: ["Manager", "Purchase Officer"] },
      ],
    },
    {
      label: "Dispatch",
      icon: Truck,
      roles: ["Manager", "Purchase Officer"],
      items: [{ label: "GRN", icon: Package, roles: ["Manager", "Purchase Officer"] }],
    },
    {
      label: "Supply Chain",
      icon: Boxes,
      roles: ["Manager", "Purchase Officer"],
      items: [
        { label: "Inventory", icon: Warehouse, roles: ["Manager", "Purchase Officer"] },
        { label: "Vendors", icon: Store, roles: ["Manager", "Purchase Officer"] },
      ],
    },
    {
      label: "Accounting",
      icon: Building2,
      roles: ["Manager", "Accounting"],
      items: [
        { label: "Measuring", icon: Scale, roles: ["Manager", "Accounting"] },
        { label: "Agencies", icon: Users, roles: ["Manager", "Accounting"] },
        { label: "Vouchers", icon: ScrollText, roles: ["Manager", "Accounting"] },
      ],
    },
    {
      label: "Administration",
      icon: ShieldCheck,
      roles: ["Manager"],
      items: [
        { label: "User Management", icon: Users, roles: ["Manager"] },
        { label: "Daily Reports", icon: FileText, roles: ["Manager"] },
        { label: "Logs", icon: ScrollText, roles: ["Manager"] },
      ],
    },
  ];

  // Breadcrumb parent section mapping matching components/layout/header.tsx
  const breadcrumbTrail = useMemo(() => {
    if (activePage === "Dashboard") return ["Dashboard"];
    if (activePage === "Projects (Site)") return ["Projects (Site)"];
    if (guestRole === "Site Engineer" && activePage === "Inventory") return ["Inventory"];
    const parent = sidebarGroups.find((g) => g.items.some((i) => i.label === activePage));
    return parent ? [parent.label, activePage] : [activePage];
  }, [activePage, guestRole]);

  const filteredFollowups = useMemo(() => {
    return GUEST_FOLLOWUPS.filter((row) => {
      const effectiveProj = followupProjectId !== "all" ? followupProjectId : projectFilter;
      const matchProj = effectiveProj === "all" || row.project === effectiveProj;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        row.po.toLowerCase().includes(q) ||
        row.project.toLowerCase().includes(q) ||
        row.vendor.toLowerCase().includes(q) ||
        row.item.toLowerCase().includes(q);
      return matchProj && matchSearch;
    });
  }, [projectFilter, followupProjectId, searchQuery]);

  const projectStats = useMemo(() => {
    if (projectFilter === "all") return { cc: 4, po: 7, dc: 19, overdue: 52 };
    if (projectFilter === "Crestline Sky Residences") return { cc: 2, po: 3, dc: 8, overdue: 18 };
    if (projectFilter === "Orion Logistics Hub") return { cc: 1, po: 2, dc: 5, overdue: 14 };
    if (projectFilter === "Horizon Commercial Plaza") return { cc: 1, po: 1, dc: 4, overdue: 12 };
    return { cc: 0, po: 1, dc: 2, overdue: 8 };
  }, [projectFilter]);

  const ringStats = useMemo(() => {
    if (selectedUserFilter === "Rohan Verma") {
      return { ccPct: 24, ccPend: 4, ccTot: 17, poPct: 12, poPend: 3, poTot: 25, dcPct: 80, dcPend: 8, dcTot: 10 };
    }
    if (selectedUserFilter === "Kavya Nair") {
      return { ccPct: 14, ccPend: 3, ccTot: 21, poPct: 19, poPend: 10, poTot: 52, dcPct: 73, dcPend: 11, dcTot: 15 };
    }
    return { ccPct: 18, ccPend: 7, ccTot: 38, poPct: 16, poPend: 13, poTot: 82, dcPct: 76, dcPend: 19, dcTot: 25 };
  }, [selectedUserFilter]);

  const showProjectsTop = guestRole === "Manager" || guestRole === "Purchase Officer";
  const showSiteInventoryTop = guestRole === "Site Engineer";

  const renderSidebarNav = (collapsed: boolean) => (
    <div className="flex flex-col h-full">
      {/* Header matching components/layout/sidebar.tsx */}
      <header
        className={`border-b border-slate-200/60 dark:border-slate-800 shrink-0 flex items-center h-14 min-h-[56px] max-h-[56px] ${
          collapsed ? "justify-center px-3" : "justify-between px-4"
        }`}
      >
        {collapsed ? (
          <button
            type="button"
            onClick={() => setSidebarCollapsed(false)}
            className="flex items-center justify-center h-10 w-10 rounded-lg bg-[#F97316]/15 text-[#F97316] hover:bg-[#F97316]/25 transition-all cursor-pointer"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex items-center justify-between gap-3 w-full">
            <button
              type="button"
              onClick={() => setActivePage("Dashboard")}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer hover:opacity-85 transition-opacity"
            >
              <GroundUpLogo variant="full" size={30} />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>
        )}
      </header>

      {/* Navigation matching exact sidebar.tsx mindmap tree lines & orange gradient pill */}
      <div className="flex-1 overflow-y-auto">
        <nav className={collapsed ? "px-3 py-3 space-y-2" : "px-4 py-4 space-y-1.5"}>
          {/* Dashboard */}
          <button
            type="button"
            onClick={() => { setActivePage("Dashboard"); setMobileMenuOpen(false); }}
            title="Dashboard"
            className={`flex items-center w-full cursor-pointer transition-all active:scale-[0.98] ${
              collapsed ? "justify-center h-10 w-10 rounded-lg mx-auto" : "gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
            } ${
              activePage === "Dashboard"
                ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-semibold shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
            }`}
          >
            <LayoutDashboard className="h-4.5 w-4.5 shrink-0" />
            {!collapsed && <span className="truncate">Dashboard</span>}
          </button>

          {/* Projects (Site) for Manager & Purchase Officer */}
          {showProjectsTop && (
            <button
              type="button"
              onClick={() => { setActivePage("Projects (Site)"); setMobileMenuOpen(false); }}
              title="Projects (Site)"
              className={`flex items-center w-full cursor-pointer transition-all active:scale-[0.98] ${
                collapsed ? "justify-center h-10 w-10 rounded-lg mx-auto" : "gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
              } ${
                activePage === "Projects (Site)"
                  ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-semibold shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
              }`}
            >
              <FolderKanban className="h-4.5 w-4.5 shrink-0" />
              {!collapsed && <span className="truncate">Projects (Site)</span>}
            </button>
          )}

          {/* Inventory top-level for Site Engineer */}
          {showSiteInventoryTop && (
            <button
              type="button"
              onClick={() => { setActivePage("Inventory"); setMobileMenuOpen(false); }}
              title="Inventory"
              className={`flex items-center w-full cursor-pointer transition-all active:scale-[0.98] ${
                collapsed ? "justify-center h-10 w-10 rounded-lg mx-auto" : "gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
              } ${
                activePage === "Inventory"
                  ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-semibold shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
              }`}
            >
              <Warehouse className="h-4.5 w-4.5 shrink-0" />
              {!collapsed && <span className="truncate">Inventory</span>}
            </button>
          )}

          {/* Grouped sections with Mindmap / Tree connector branch lines */}
          {sidebarGroups
            .filter((g) => g.roles.includes(guestRole))
            .map((group) => {
              const GroupIcon = group.icon;
              const visibleSubs = group.items.filter((sub) => sub.roles.includes(guestRole));
              const isAnySubActive = visibleSubs.some((s) => s.label === activePage);
              const isOpen = openSections[group.label] || isAnySubActive;

              if (collapsed) {
                return (
                  <button
                    key={group.label}
                    type="button"
                    title={group.label}
                    onClick={() => {
                      setSidebarCollapsed(false);
                      setOpenSections((prev) => ({ ...prev, [group.label]: true }));
                    }}
                    className={`flex items-center justify-center h-10 w-10 rounded-lg mx-auto cursor-pointer transition-all ${
                      isAnySubActive
                        ? "bg-[#F97316]/15 text-[#F97316]"
                        : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <GroupIcon className="h-4 w-4" />
                  </button>
                );
              }

              return (
                <div key={group.label} className="space-y-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSections((prev) => ({ ...prev, [group.label]: !prev[group.label] }))
                    }
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer select-none ${
                      isAnySubActive
                        ? "bg-slate-100/90 dark:bg-slate-800 font-semibold text-slate-900 dark:text-white"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GroupIcon
                        className={`h-4.5 w-4.5 shrink-0 ${
                          isAnySubActive ? "text-[#F97316]" : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{group.label}</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 text-slate-400 ${
                        isOpen ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="relative ml-5 pl-4 space-y-1 mt-1">
                      {visibleSubs.map((sub, idx) => {
                        const SubIcon = sub.icon;
                        const isSubActive = activePage === sub.label;
                        const isLast = idx === visibleSubs.length - 1;
                        return (
                          <div key={sub.label} className="relative flex items-center">
                            <span
                              className={`absolute -left-3 top-0 w-3 transition-colors pointer-events-none ${
                                isLast
                                  ? "h-[18px] border-l-2 border-b-2 rounded-bl-md"
                                  : "h-full border-l-2"
                              } ${
                                isSubActive
                                  ? "border-[#F97316]"
                                  : "border-slate-200 dark:border-slate-700"
                              }`}
                              aria-hidden="true"
                            />
                            {!isLast && (
                              <span
                                className={`absolute -left-3 top-[18px] w-3 border-t-2 transition-colors pointer-events-none ${
                                  isSubActive
                                    ? "border-[#F97316]"
                                    : "border-slate-200 dark:border-slate-700"
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setActivePage(sub.label);
                                setSearchQuery("");
                                setMobileMenuOpen(false);
                              }}
                              className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer active:scale-[0.98] ${
                                isSubActive
                                  ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-semibold shadow-sm"
                                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                              }`}
                            >
                              <SubIcon
                                className={`h-4 w-4 shrink-0 ${
                                  isSubActive ? "text-white" : "text-slate-400"
                                }`}
                              />
                              <span className="truncate">{sub.label}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
        </nav>
      </div>

      {/* Footer matching sidebar.tsx + subtle Guest Mode exit */}
      {!collapsed && (
        <footer className="p-4 border-t border-slate-200/70 dark:border-slate-800 shrink-0 space-y-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200/70 dark:border-orange-900/40 text-[#EA580C] text-[11px] font-semibold">
            <Lock className="h-3 w-3 shrink-0" />
            <span>Guest View-Only Mode</span>
          </div>
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
          >
            <LogOut className="h-3.5 w-3.5 text-[#F97316]" />
            <span>Exit Guest Mode</span>
          </Link>
          <p className="text-xs text-slate-400 text-center">v1.0.0 © {new Date().getFullYear()}</p>
        </footer>
      )}
    </div>
  );

  const dashboardTitle =
    guestRole === "Manager"
      ? "Manager Dashboard"
      : guestRole === "Purchase Officer"
      ? "Purchase Dashboard"
      : guestRole === "Site Engineer"
      ? "Site Engineer Dashboard"
      : "Accounting Dashboard";

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex bg-[#F7F9FC] dark:bg-[#0B1220] text-[#0F172A] dark:text-slate-100 font-sans">
        {/* Desktop Fixed Sidebar matching components/layout/sidebar.tsx */}
        <aside
          className={`hidden md:flex md:flex-col border-r border-slate-200/70 dark:border-slate-800 fixed left-0 top-0 h-screen bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-40 shadow-2xs transition-all duration-200 ${
            sidebarCollapsed ? "md:w-16" : "md:w-64"
          }`}
        >
          {/* Floating Vertically-Centered Border Collapse Pill matching sidebar.tsx */}
          <div className="absolute -right-[10px] top-1/2 -translate-y-1/2 z-50 flex items-center">
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="w-[20px] h-[36px] rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-500 hover:bg-[#F97316] hover:border-[#F97316] hover:text-white transition-all cursor-pointer"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5 stroke-[2.5]" />
              )}
            </button>
          </div>

          {renderSidebarNav(sidebarCollapsed)}
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-64 max-w-[82vw] bg-white dark:bg-slate-900 h-full z-10 shadow-2xl">
              {renderSidebarNav(false)}
            </div>
          </div>
        )}

        {/* Right Main Column matching SidebarWrapper */}
        <div
          className={`flex-1 min-w-0 flex flex-col transition-all duration-200 ${
            sidebarCollapsed ? "md:pl-16" : "md:pl-64"
          }`}
        >
          {/* Sticky Header matching components/layout/header.tsx (56px height) */}
          <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md h-14 min-h-[56px] max-h-[56px]">
            <div className="flex h-14 items-center justify-between px-4 md:px-6">
              {/* Mobile trigger + Desktop Breadcrumb trail */}
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="md:hidden p-1.5 rounded-lg border border-slate-200 dark:border-slate-700"
                  aria-label="Toggle menu"
                >
                  <Menu className="h-5 w-5" />
                </button>

                <nav className="hidden md:flex items-center gap-1.5 text-sm">
                  {breadcrumbTrail.map((crumb, idx) => (
                    <span key={crumb} className="flex items-center gap-1.5">
                      {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" />}
                      <span
                        className={
                          idx === breadcrumbTrail.length - 1
                            ? "font-bold px-1.5 py-0.5 rounded"
                            : "text-slate-500 font-medium px-1.5 py-0.5"
                        }
                      >
                        {crumb}
                      </span>
                    </span>
                  ))}
                </nav>

                <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200/70 dark:border-orange-800 text-[#F97316] text-[10.5px] font-semibold">
                  <Lock className="h-3 w-3" /> Read-Only Sample Data
                </span>
              </div>

              {/* Right Toolbar matching header.tsx (Notifications, Sticky Notes, Chat, AI, Theme, User) */}
              <div className="flex items-center gap-1.5 sm:gap-2 relative">
                {/* Role Switcher Pill */}
                <div className="hidden lg:flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-full border border-slate-200/80 dark:border-slate-700 mr-1">
                  {GUEST_PERSONAS.map((p) => (
                    <button
                      key={p.role}
                      type="button"
                      onClick={() => handleRoleChange(p.role)}
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold cursor-pointer transition-all ${
                        guestRole === p.role
                          ? "bg-[#F97316] text-white shadow-2xs"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {p.role}
                    </button>
                  ))}
                </div>

                {/* Notification Bell */}
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((o) => !o);
                    setNotesOpen(false);
                  }}
                  className="relative h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#F97316]" />
                </button>

                {/* Sticky Notes */}
                <button
                  type="button"
                  onClick={() => {
                    setNotesOpen((o) => !o);
                    setNotifOpen(false);
                  }}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Sticky Notes"
                >
                  <StickyNote className="h-4 w-4" />
                </button>

                {/* Chat */}
                <button
                  type="button"
                  onClick={() => {
                    setChatOpen(true);
                    setNotifOpen(false);
                    setNotesOpen(false);
                  }}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Team Chat"
                >
                  <MessageSquare className="h-4 w-4" />
                </button>

                {/* AI Assistant Trigger */}
                <button
                  type="button"
                  onClick={() => setAiDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-[#F97316]/10 hover:bg-[#F97316]/20 text-[#F97316] text-xs font-semibold cursor-pointer"
                  aria-label="AI Data Assistant"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">AI</span>
                </button>

                {/* Theme Toggler */}
                <button
                  type="button"
                  onClick={() => setDarkMode((d) => !d)}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Toggle theme"
                >
                  {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                </button>

                {/* User Chip */}
                <div className="flex items-center gap-2 pl-2 ml-1 border-l border-slate-200 dark:border-slate-700">
                  <div className="h-7 w-7 rounded-full bg-[#F97316]/15 text-[#F97316] font-bold text-[11px] flex items-center justify-center">
                    {activePersona.initials}
                  </div>
                  <span className="hidden xl:inline text-xs font-semibold">
                    {activePersona.name.replace(" (Guest)", "")}
                  </span>
                </div>

                {/* Notifications Popover */}
                {notifOpen && (
                  <div className="absolute right-12 top-11 w-72 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-2.5 text-left z-50">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                      <span className="text-xs font-bold">Notifications (Sample)</span>
                      <button type="button" onClick={() => setNotifOpen(false)} className="text-slate-400 cursor-pointer">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30">
                        <strong>PO-DEMO-4829</strong> dispatched for Crestline Sky Residences
                      </div>
                      <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30">
                        <strong>GRN-DEMO-0718</strong> verified 800/800 OPC Cement bags
                      </div>
                      <div className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30">
                        <strong>Low Stock:</strong> Dr. Fixit LW+ at Horizon Plaza (45 L left)
                      </div>
                    </div>
                  </div>
                )}

                {/* Sticky Notes Popover */}
                {notesOpen && (
                  <div className="absolute right-6 top-11 w-72 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-2.5 text-left z-50">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                      <span className="text-xs font-bold">Sticky Notes (Read-Only)</span>
                      <button type="button" onClick={() => setNotesOpen(false)} className="text-slate-400 cursor-pointer">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-100/70 dark:bg-amber-950/40 border border-amber-200 text-[11px] space-y-1">
                      <p className="font-bold">Verify TMT Weighbridge Slip</p>
                      <p className="opacity-80">Linked to PO-DEMO-4829 · Due today 4:00 PM</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Dashboard Workspace Container matching DashboardLayout */}
          <main className="flex-1 min-w-0 bg-gradient-to-br from-transparent via-transparent to-[#F97316]/[0.03]">
            <div className="w-full max-w-[1920px] mx-auto px-3 py-4 md:px-6 md:py-5 space-y-6 pb-10">
              {/* Mobile Role Selector */}
              <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1">
                {GUEST_PERSONAS.map((p) => (
                  <button
                    key={p.role}
                    type="button"
                    onClick={() => handleRoleChange(p.role)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer ${
                      guestRole === p.role
                        ? "bg-[#F97316] text-white"
                        : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {p.role}
                  </button>
                ))}
              </div>

              {activePage === "Dashboard" && (
                <div className="space-y-6 pt-1">
                  {/* ── Header Banner matching ManagerDashboardView ── */}
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-gradient-to-r from-white via-white to-[#F97316]/[0.05] dark:from-slate-900 dark:via-slate-900 dark:to-[#F97316]/[0.08] shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)] p-5 sm:p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                      <div>
                        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold mb-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live Procurement Overview
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{dashboardTitle}</h1>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <div className="relative flex items-center">
                          <FolderKanban className="h-3.5 w-3.5 text-[#F97316] absolute left-3 pointer-events-none" />
                          <select
                            aria-label="Filter projects"
                            value={projectFilter}
                            onChange={(e) => setProjectFilter(e.target.value)}
                            className="h-9 w-[190px] pl-8 pr-8 text-xs font-medium rounded-xl bg-white/90 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs cursor-pointer appearance-none focus:outline-none"
                          >
                            <option value="all">All Projects</option>
                            {GUEST_PROJECTS.map((p) => (
                              <option key={p.id} value={p.name}>{p.name}</option>
                            ))}
                          </select>
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
                        </div>

                        <div className="rounded-xl bg-white/90 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs px-3 py-1.5 inline-flex items-center gap-1.5 text-xs">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          <span className="text-slate-500">Date:</span>
                          <span className="font-medium italic text-slate-400">Pick date</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ══ SECTION 1: PROCESS STATES (exact 4 floating glass cards) ══ */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                      <div className="flex items-center justify-center h-7 w-7 rounded-lg bg-[#F97316]/10">
                        <Activity className="h-3.5 w-3.5 text-[#F97316]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold tracking-tight">Process States</h3>
                        <p className="text-[11px] text-slate-500">Actionable items requiring attention</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      {[
                        {
                          title: "CC Pending Approval",
                          val: projectStats.cc,
                          subtitle: "Awaiting quote review",
                          badge: "Review",
                          icon: Clock,
                          iconWrap: "bg-amber-500/10 text-amber-600",
                          badgeClass: "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-400",
                          target: "RFQs & CC" as GuestModule,
                        },
                        {
                          title: "PO Sign Pending",
                          val: projectStats.po,
                          subtitle: "Awaiting manager sign-off",
                          badge: "Sign-off",
                          icon: PenLine,
                          iconWrap: "bg-blue-500/10 text-blue-600",
                          badgeClass: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400",
                          target: "Purchase Order" as GuestModule,
                        },
                        {
                          title: "Active Challans",
                          val: projectStats.dc,
                          subtitle: "Challans in active dispatch",
                          badge: "In Transit",
                          icon: PackageCheck,
                          iconWrap: "bg-indigo-500/10 text-indigo-600",
                          badgeClass: "bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-400",
                          target: "Delivery Challan" as GuestModule,
                        },
                        {
                          title: "Overdue Requests",
                          val: projectStats.overdue,
                          subtitle: "Past required date, pending delivery",
                          badge: "Attention",
                          icon: AlertTriangle,
                          iconWrap: "bg-rose-500/10 text-rose-600",
                          badgeClass: "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-400",
                          target: "Pending POs" as GuestModule,
                        },
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <div
                            key={card.title}
                            onClick={() => setActivePage(card.target)}
                            className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md p-5 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(15,23,42,0.14)] hover:-translate-y-0.5 hover:border-[#F97316]/35 transition-all group cursor-pointer flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <div className={`flex items-center justify-center h-9 w-9 rounded-xl ${card.iconWrap}`}>
                                <Icon className="h-4.5 w-4.5" />
                              </div>
                              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${card.badgeClass}`}>
                                {card.badge}
                              </span>
                            </div>
                            <div>
                              <div className="text-3xl font-extrabold tracking-tight tabular-nums">
                                {card.val}
                              </div>
                              <p className="text-xs font-bold mt-1">{card.title}</p>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800">
                              <p className="text-[11px] text-slate-500 line-clamp-1">{card.subtitle}</p>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F97316] group-hover:translate-x-0.5 transition-all shrink-0" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* ══ SECTION 2: PIPELINES & VELOCITY ANALYTICS ══ */}
                  <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)] overflow-hidden">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-4 border-b border-slate-200/60 dark:border-slate-800 gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center justify-center h-8 w-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <Users className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold tracking-tight">
                            User Activity &amp; Procurement Velocity
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            Pipeline health &amp; spend trend across sites
                          </p>
                        </div>
                      </div>

                      <select
                        aria-label="Filter pipeline by user"
                        value={selectedUserFilter}
                        onChange={(e) => setSelectedUserFilter(e.target.value)}
                        className="h-8 w-[170px] px-3 text-xs font-medium rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 cursor-pointer focus:outline-none"
                      >
                        <option value="all">All Users</option>
                        <option value="Rohan Verma">Rohan Verma</option>
                        <option value="Kavya Nair">Kavya Nair</option>
                      </select>
                    </div>

                    <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                      <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                        <ProgressRing
                          percentage={ringStats.ccPct}
                          label="CC Pipeline"
                          total={ringStats.ccTot}
                          pending={ringStats.ccPend}
                          colorClass="text-amber-500"
                        />
                        <ProgressRing
                          percentage={ringStats.poPct}
                          label="PO Pipeline"
                          total={ringStats.poTot}
                          pending={ringStats.poPend}
                          colorClass="text-blue-500"
                        />
                        <ProgressRing
                          percentage={ringStats.dcPct}
                          label="DC Pipeline"
                          total={ringStats.dcTot}
                          pending={ringStats.dcPend}
                          colorClass="text-indigo-500"
                        />
                      </div>

                      <div className="lg:col-span-7 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 flex flex-col justify-between gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <BarChart3 className="h-4 w-4 text-[#F97316]" />
                              <span className="text-xs font-bold">PO Spend &amp; Request Velocity</span>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
                              <span>
                                Period POs: <strong className="text-slate-900 dark:text-white font-mono">{chart.total}</strong> ({chart.orders})
                              </span>
                              <span>·</span>
                              <span>
                                All-Time: <strong className="text-slate-900 dark:text-white font-mono">{chart.allTime}</strong>
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200/70 dark:border-slate-700">
                            {(["7D", "30D", "ALL"] as ChartRange[]).map((r) => (
                              <button
                                key={r}
                                type="button"
                                onClick={() => setChartRange(r)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                  chartRange === r
                                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                                    : "text-slate-500"
                                }`}
                              >
                                {r}
                              </button>
                            ))}
                          </div>
                        </div>

                        <InteractiveSpendAreaChart points={chart.points} />

                        <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-slate-800 text-[11px]">
                          <div className="flex items-center gap-4 text-slate-500">
                            <span className="flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-blue-600" /> PO Spend (₹ Lakhs)
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-[#FF7A00]" /> Requests ({chart.reqTotal})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActivePage("Purchase Order")}
                            className="text-[#F97316] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            View POs <ChevronRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ══ SECTION 3: VENDOR FOLLOW-UPS (exact HTML table matching ManagerDashboardView) ══ */}
                  <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-4 border-b border-slate-200/60 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-orange-500/10">
                          <MessageSquare className="h-4 w-4 text-orange-500" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold">Vendor Follow-ups</h3>
                          <p className="text-xs text-slate-500">
                            {filteredFollowups.length} pending PO{filteredFollowups.length !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                        <select
                          aria-label="Filter followups by project"
                          value={followupProjectId}
                          onChange={(e) => setFollowupProjectId(e.target.value)}
                          className="h-8 px-3 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 cursor-pointer focus:outline-none"
                        >
                          <option value="all">All Projects</option>
                          {GUEST_PROJECTS.map((p) => (
                            <option key={p.id} value={p.name}>{p.name}</option>
                          ))}
                        </select>

                        <div className="relative w-full sm:w-48">
                          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                          <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search POs..."
                            className="h-8 w-full pl-8 pr-3 text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 focus:outline-none focus:border-[#F97316]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[860px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            <th className="px-5 py-3">PO / Request ID</th>
                            <th className="px-5 py-3">Project / Vendor</th>
                            <th className="px-5 py-3">Required Date</th>
                            <th className="px-5 py-3">Item Details</th>
                            <th className="px-5 py-3 w-[260px]">Follow-up Notes / Talk Date</th>
                            <th className="px-5 py-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800">
                          {filteredFollowups.map((row) => (
                            <tr key={row.po} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors text-xs">
                              <td className="px-5 py-4">
                                <span className="font-bold font-mono text-[#F97316] text-sm">{row.po}</span>
                                {row.urgency === "Urgent" ? (
                                  <span className="block text-[9px] font-bold text-red-500 uppercase tracking-wider mt-0.5">Urgent</span>
                                ) : row.urgency !== "On Track" ? (
                                  <span className="block text-[9px] font-bold text-amber-500 uppercase tracking-wider mt-0.5">{row.urgency}</span>
                                ) : null}
                              </td>
                              <td className="px-5 py-4">
                                <p className="font-semibold">{row.project}</p>
                                <p className="text-[10px] text-slate-500">{row.vendor}</p>
                              </td>
                              <td className="px-5 py-4 font-medium">{row.reqDate}</td>
                              <td className="px-5 py-4">
                                <span className="font-semibold">{row.item}</span>
                              </td>
                              <td className="px-5 py-4">
                                <span className="text-slate-600 dark:text-slate-300">{row.talk}</span>
                              </td>
                              <td className="px-5 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedPO(row)}
                                  className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#F97316] hover:text-[#F97316] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <Eye className="h-3 w-3" /> View
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activePage === "Projects (Site)" && (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
                    <div>
                      <h2 className="text-xl font-bold">Projects &amp; Site BOQ Control</h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Sample sites with live Bill of Quantities utilization breakdowns
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSampleFormModal({ title: "Create Project Site (View-Only Preview)", module: "Projects (Site)" })}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Eye className="h-3.5 w-3.5" /> View Project Form
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {GUEST_PROJECTS.map((proj) => (
                      <div key={proj.id} className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-2xs">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[10.5px] font-mono font-bold text-[#F97316]">{proj.id}</span>
                            <h3 className="text-lg font-bold mt-0.5">{proj.name}</h3>
                            <p className="text-xs text-slate-500">{proj.location}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold">
                            {proj.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-100 dark:border-slate-800 text-xs">
                          <div>
                            <p className="text-slate-400">Sanctioned BOQ Budget</p>
                            <p className="text-base font-extrabold tabular-nums mt-0.5">{proj.budget}</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Committed Spend</p>
                            <p className="text-base font-extrabold text-blue-600 tabular-nums mt-0.5">{proj.spent}</p>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1.5">
                            <span className="text-slate-500">BOQ Utilization</span>
                            <span className="tabular-nums">{proj.utilization}%</span>
                          </div>
                          <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#2563EB] to-[#F97316] rounded-full"
                              style={{ width: `${proj.utilization}%` }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProjectBoq(proj)}
                          className="w-full py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer transition-colors"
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
                  <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)]">
                    <div className="p-5 border-b border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-bold">{activePage}</h2>
                          <span className="px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#F97316] border border-orange-200/70 dark:border-orange-800 text-[10px] font-bold">
                            Read-Only Sample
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
                            className="pl-8 pr-3 py-1.5 w-48 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-[#F97316]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setSampleFormModal({ title: `${activePage} — Sample Form`, module: activePage })}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <Eye className="h-3.5 w-3.5" /> {mod.primaryActionLabel}
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[720px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            <th className="px-5 py-3">{mod.columns[0]}</th>
                            <th className="px-5 py-3">{mod.columns[1]}</th>
                            <th className="px-5 py-3">{mod.columns[2]}</th>
                            <th className="px-5 py-3 text-right">{mod.columns[3]}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                          {filteredRows.map((row) => (
                            <tr
                              key={row.col1}
                              onClick={() => setSampleFormModal({ title: row.col1, module: activePage })}
                              className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                            >
                              <td className="px-5 py-4 font-bold">{row.col1}</td>
                              <td className="px-5 py-4 text-slate-500 dark:text-slate-300">{row.col2}</td>
                              <td className="px-5 py-4 font-medium">{row.col3}</td>
                              <td className="px-5 py-4 text-right">
                                <span className={`px-2.5 py-1 rounded-full border text-[10.5px] font-bold inline-flex items-center gap-1 ${row.badgeCls}`}>
                                  <CheckCircle2 className="h-3 w-3" /> {row.badge}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}
            </div>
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
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 text-left"
            >
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">Read-Only PO Preview</span>
                  <h3 className="text-lg font-extrabold mt-0.5 tabular-nums">{selectedPO.po}</h3>
                </div>
                <button type="button" onClick={() => setSelectedPO(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl">
                <div><span className="text-slate-400 block">Project</span><strong>{selectedPO.project}</strong></div>
                <div><span className="text-slate-400 block">Vendor</span><strong>{selectedPO.vendor}</strong></div>
                <div><span className="text-slate-400 block">Item Description</span><strong>{selectedPO.item}</strong></div>
                <div><span className="text-slate-400 block">Payment Terms</span><strong className="text-blue-600">{selectedPO.terms}</strong></div>
              </div>
              <div className="space-y-1.5 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
                <div className="flex justify-between"><span>Base Amount</span><span className="font-semibold tabular-nums">{selectedPO.amount}</span></div>
                <div className="flex justify-between"><span>Tax (GST)</span><span className="font-semibold tabular-nums">{selectedPO.gst}</span></div>
                <div className="flex justify-between text-sm font-extrabold pt-1 border-t border-slate-100 dark:border-slate-800"><span>Grand Total</span><span className="tabular-nums">{selectedPO.net}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* BOQ ITEMS MODAL */}
        {selectedProjectBoq && (
          <div
            onClick={() => setSelectedProjectBoq(null)}
            className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full p-6 space-y-4 text-left"
            >
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Project BOQ Ledger</span>
                  <h3 className="text-lg font-extrabold mt-0.5">{selectedProjectBoq.name}</h3>
                </div>
                <button type="button" onClick={() => setSelectedProjectBoq(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {selectedProjectBoq.boqItems.map((b) => (
                  <div key={b.code} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-bold">{b.item}</p>
                      <p className="text-[11px] text-slate-500 font-mono">{b.code} · Target: {b.target}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-blue-600">Ordered: {b.ordered} · GRN: {b.received}</p>
                      <p className="text-[11px] font-bold text-emerald-600">{b.pct}% Committed</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW-ONLY SAMPLE FORM MODAL */}
        {sampleFormModal && (
          <div
            onClick={() => setSampleFormModal(null)}
            className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 text-left"
            >
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                    {sampleFormModal.module} · View-Only Preview
                  </span>
                  <h3 className="text-base font-extrabold mt-0.5">{sampleFormModal.title}</h3>
                </div>
                <button type="button" onClick={() => setSampleFormModal(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 block mb-1">Project / Site</label>
                  <input type="text" readOnly disabled value="Crestline Sky Residences" className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 block mb-1">Target Date</label>
                  <input type="text" readOnly disabled value="24 Dec 2026" className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 block mb-1">Specification &amp; Notes</label>
                  <textarea readOnly disabled rows={2} value="Sample demonstration entry — verified against BOQ limits and vendor quote history." className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 resize-none" />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-[#F97316] font-semibold inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> Read-Only Sandbox
                </span>
                <button type="button" onClick={() => setSampleFormModal(null)} className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer">
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI ASSISTANT DRAWER */}
        {aiDrawerOpen && (
          <div onClick={() => setAiDrawerOpen(false)} className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex justify-end">
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl p-6 flex flex-col justify-between text-left">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#F97316]" />
                    <h3 className="text-base font-bold">GroundUp AI Data Assistant</h3>
                  </div>
                  <button type="button" onClick={() => setAiDrawerOpen(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {guestAiPrompts.map((p, idx) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setAiPromptIdx(idx as 0 | 1 | 2)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        aiPromptIdx === idx ? "bg-[#F97316] text-white" : "bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    Query: &ldquo;{guestAiPrompts[aiPromptIdx].label}&rdquo;
                  </p>
                  <p className="text-sm font-medium leading-relaxed">{guestAiPrompts[aiPromptIdx].answer}</p>
                </div>
              </div>
              <button type="button" onClick={() => setAiDrawerOpen(false)} className="px-4 py-2 rounded-xl bg-[#F97316] text-white font-bold text-xs cursor-pointer">
                Close Assistant
              </button>
            </div>
          </div>
        )}

        {/* TEAM CHAT DRAWER (Sample Read-Only) */}
        {chatOpen && (
          <div onClick={() => setChatOpen(false)} className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex justify-end">
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl p-6 flex flex-col justify-between text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-[#F97316]" />
                    <h3 className="text-base font-bold">Site Team Chat (Sample)</h3>
                  </div>
                  <button type="button" onClick={() => setChatOpen(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800">
                    <p className="font-bold text-[#F97316]">Rohan Verma (Site Engineer)</p>
                    <p className="mt-1">Gate 2 truck GJ-18-ZZ-1190 arrived with 800 bags OPC 53 cement. Uploading GRN photo now.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/70">
                    <p className="font-bold">Kavya Nair (Purchase Officer)</p>
                    <p className="mt-1">PO-DEMO-4829 signed and sent to Crest Steel Agencies.</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Messaging disabled in Read-Only Guest Mode</span>
                <button type="button" onClick={() => setChatOpen(false)} className="px-4 py-2 rounded-xl bg-[#0F172A] text-white font-bold cursor-pointer">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
