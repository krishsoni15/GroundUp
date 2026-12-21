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
  Table2,
  LayoutGrid,
  Filter,
  Plus,
  Download,
  ArrowDown,
  ArrowUp,
  Send,
  Bot,
} from "lucide-react";
import { GroundUpLogo } from "@/components/brand/groundup-logo";
import {
  GUEST_PERSONAS,
  GUEST_PROJECTS,
  GUEST_FOLLOWUPS,
  GUEST_CC_ROWS,
  GUEST_PO_ROWS,
  GUEST_DC_ROWS,
  GUEST_GRN_ROWS,
  GUEST_INVENTORY_ROWS,
  GUEST_VENDOR_ROWS,
  GUEST_MEASURING_ROWS,
  GUEST_AGENCY_ROWS,
  GUEST_VOUCHER_ROWS,
  GUEST_USER_ROWS,
  GUEST_REPORT_ROWS,
  GUEST_LOG_ROWS,
  type GuestModule,
  type GuestRole,
} from "@/lib/guest-demo-data";

type ChartRange = "7D" | "30D" | "ALL";
type ViewMode = "table" | "card";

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
          <circle cx="38" cy="38" r={radius} className="stroke-slate-200/80 dark:stroke-slate-700" strokeWidth={strokeWidth} fill="transparent" />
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

  const buildSmoothPath = (pts: { x: number; y: number }[]) =>
    pts.reduce((acc, p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      const prev = pts[i - 1];
      const cx = (prev.x + p.x) / 2;
      return `${acc} C${cx},${prev.y} ${cx},${p.y} ${p.x},${p.y}`;
    }, "");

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
          <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${coords.length}, minmax(0, 1fr))` }}>
            {coords.map((c, idx) => (
              <div key={c.label} onMouseEnter={() => setHoverIdx(idx)} onMouseLeave={() => setHoverIdx(null)} className="h-full cursor-crosshair" />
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

/** Shared exact 2-row ERP Toolbar matching POContent / CCContent / DCContent / Inventory / Vendors / Users */
function ErpModuleToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  viewMode,
  onToggleView,
  showViewToggle = true,
  filterSlot,
  rightSlot,
}: {
  searchValue: string;
  onSearchChange: (val: string) => void;
  searchPlaceholder: string;
  viewMode: ViewMode;
  onToggleView: () => void;
  showViewToggle?: boolean;
  filterSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-8 h-10 bg-slate-100/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 rounded-lg text-sm font-medium w-full focus:outline-none focus:ring-2 focus:ring-[#F97316]/25"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {showViewToggle && (
          <button
            type="button"
            onClick={onToggleView}
            title={viewMode === "card" ? "Switch to Table View" : "Switch to Card View"}
            className="h-10 w-10 shrink-0 rounded-lg bg-slate-100/70 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 hover:bg-[#F97316]/10 hover:border-[#F97316]/40 hover:text-[#F97316] flex items-center justify-center transition-all cursor-pointer"
          >
            {viewMode === "card" ? <Table2 className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
          </button>
        )}
      </div>

      {(filterSlot || rightSlot) && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
          {filterSlot}
          {rightSlot && <div className="ml-auto flex flex-wrap items-center gap-2">{rightSlot}</div>}
        </div>
      )}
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

  // Per-module UI state matching real ERP
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [selectedUserFilter, setSelectedUserFilter] = useState<string>("all");
  const [chartRange, setChartRange] = useState<ChartRange>("30D");
  const [searchQuery, setSearchQuery] = useState("");
  const [followupProjectId, setFollowupProjectId] = useState<string>("all");
  const [ccStatusFilter, setCcStatusFilter] = useState<string>("all");
  const [poStatusFilter, setPoStatusFilter] = useState<string>("all");
  const [grnTab, setGrnTab] = useState<"pending" | "completed">("completed");
  const [invCategoryFilter, setInvCategoryFilter] = useState<string>("all");
  const [userRoleFilter, setUserRoleFilter] = useState<string>("all");
  const [logRoleFilter, setLogRoleFilter] = useState<string>("all");
  const [measuringProjFilter, setMeasuringProjFilter] = useState<string>("all");

  // Modals & Drawers
  const [selectedPO, setSelectedPO] = useState<(typeof GUEST_FOLLOWUPS)[number] | null>(null);
  const [selectedProjectBoq, setSelectedProjectBoq] = useState<(typeof GUEST_PROJECTS)[number] | null>(null);
  const [sampleFormModal, setSampleFormModal] = useState<{ title: string; module: GuestModule } | null>(null);

  // Header Popovers & Real Floating AI Assistant Panel
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<{ id: string; sender: "user" | "bot"; text: string }[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi! I am the GroundUp Zero-API Data Assistant. Ask me about Purchase Orders, vendor rates, low stock, or project budgets.",
    },
  ]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const aiStarterPrompts = [
    "Show pending POs over ₹5L",
    "Last cement rate & vendor",
    "Which sites have low stock?",
    "Monthly spend summary",
  ];

  const handleAiPrompt = (queryText?: string) => {
    const q = (queryText ?? aiInput).trim();
    if (!q) return;
    if (!queryText) setAiInput("");
    const lower = q.toLowerCase();
    let answer =
      "I scanned your seeded sample dataset: 4 active sites (₹17.3 Cr total BOQ), 34 monthly POs (₹88.45L), and 19 active Delivery Challans.";
    if (lower.includes("po") || lower.includes("5l") || lower.includes("pending")) {
      answer =
        "PO-DEMO-4829 · Crest Steel Agencies · ₹9,82,940 (Crestline Sky Residences) — Dispatched, Gate ETA 9:30 AM. PO-DEMO-4819 (₹2,31,280) is Sign Pending.";
    } else if (lower.includes("cement") || lower.includes("rate")) {
      answer =
        "Last verified cement PO: PO-DEMO-4824 · Narmada Cement Works · ₹340/bag OPC 53 (800 Bags, 15d credit).";
    } else if (lower.includes("stock") || lower.includes("low")) {
      answer =
        "Low-stock alert at Horizon Commercial Plaza: Dr. Fixit Waterproof LW+ is down to 45 Liters (threshold: 100L).";
    } else if (lower.includes("spend") || lower.includes("summary")) {
      answer =
        "30-Day PO Spend: ₹88,45,000 across 34 POs · All-Time Spend: ₹6,42,10,000 across 118 POs.";
    }
    setAiMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: q },
      { id: `b-${Date.now() + 1}`, sender: "bot", text: answer },
    ]);
  };

  const activePersona = GUEST_PERSONAS.find((p) => p.role === guestRole) ?? GUEST_PERSONAS[0];
  const chart = CHART_DATASETS[chartRange];

  const handleRoleChange = (r: GuestRole) => {
    setGuestRole(r);
    const persona = GUEST_PERSONAS.find((p) => p.role === r);
    if (persona) setActivePage(persona.defaultModule);
  };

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

  const breadcrumbTrail = useMemo(() => {
    if (activePage === "Dashboard") return ["Dashboard"];
    if (activePage === "Projects (Site)") return ["Projects (Site)"];
    if (guestRole === "Site Engineer" && activePage === "Inventory") return ["Supply Chain", "Inventory"];
    const parent = sidebarGroups.find((g) => g.items.some((i) => i.label === activePage));
    return parent ? [parent.label, activePage] : [activePage];
  }, [activePage, guestRole]);

  const filteredFollowups = useMemo(() => {
    return GUEST_FOLLOWUPS.filter((row) => {
      const effectiveProj = followupProjectId !== "all" ? followupProjectId : projectFilter;
      const matchProj = effectiveProj === "all" || row.project === effectiveProj;
      const q = searchQuery.trim().toLowerCase();
      return (
        matchProj &&
        (!q ||
          row.po.toLowerCase().includes(q) ||
          row.project.toLowerCase().includes(q) ||
          row.vendor.toLowerCase().includes(q) ||
          row.item.toLowerCase().includes(q))
      );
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

  const switchPage = (target: GuestModule) => {
    setActivePage(target);
    setSearchQuery("");
    setMobileMenuOpen(false);
  };

  const renderSidebarNav = (collapsed: boolean) => (
    <div className="flex flex-col h-full">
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
            <button type="button" onClick={() => switchPage("Dashboard")} className="flex items-center gap-2.5 cursor-pointer hover:opacity-85">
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

      <div className="flex-1 overflow-y-auto">
        <nav className={collapsed ? "px-3 py-3 space-y-2" : "px-4 py-4 space-y-1.5"}>
          <button
            type="button"
            onClick={() => switchPage("Dashboard")}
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

          {showProjectsTop && (
            <button
              type="button"
              onClick={() => switchPage("Projects (Site)")}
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

          {showSiteInventoryTop && (
            <button
              type="button"
              onClick={() => switchPage("Inventory")}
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
                      isAnySubActive ? "bg-[#F97316]/15 text-[#F97316]" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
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
                    onClick={() => setOpenSections((prev) => ({ ...prev, [group.label]: !prev[group.label] }))}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer select-none ${
                      isAnySubActive
                        ? "bg-slate-100/90 dark:bg-slate-800 font-semibold text-slate-900 dark:text-white"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GroupIcon className={`h-4.5 w-4.5 shrink-0 ${isAnySubActive ? "text-[#F97316]" : "text-slate-400"}`} />
                      <span className="truncate">{group.label}</span>
                    </div>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 text-slate-400 ${isOpen ? "rotate-0" : "-rotate-90"}`} />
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
                              className={`absolute -left-3 top-0 w-3 pointer-events-none ${
                                isLast ? "h-[18px] border-l-2 border-b-2 rounded-bl-md" : "h-full border-l-2"
                              } ${isSubActive ? "border-[#F97316]" : "border-slate-200 dark:border-slate-700"}`}
                            />
                            {!isLast && (
                              <span
                                className={`absolute -left-3 top-[18px] w-3 border-t-2 pointer-events-none ${
                                  isSubActive ? "border-[#F97316]" : "border-slate-200 dark:border-slate-700"
                                }`}
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => switchPage(sub.label)}
                              className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer active:scale-[0.98] ${
                                isSubActive
                                  ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-semibold shadow-sm"
                                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                              }`}
                            >
                              <SubIcon className={`h-4 w-4 shrink-0 ${isSubActive ? "text-white" : "text-slate-400"}`} />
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
          <div className="absolute -right-[10px] top-1/2 -translate-y-1/2 z-50 flex items-center">
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="w-[20px] h-[36px] rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-500 hover:bg-[#F97316] hover:border-[#F97316] hover:text-white transition-all cursor-pointer"
            >
              {sidebarCollapsed ? <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" /> : <ChevronLeft className="h-3.5 w-3.5 stroke-[2.5]" />}
            </button>
          </div>
          {renderSidebarNav(sidebarCollapsed)}
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative w-64 max-w-[82vw] bg-white dark:bg-slate-900 h-full z-10 shadow-2xl">
              {renderSidebarNav(false)}
            </div>
          </div>
        )}

        {/* Right Main Column matching SidebarWrapper */}
        <div className={`flex-1 min-w-0 flex flex-col transition-all duration-200 ${sidebarCollapsed ? "md:pl-16" : "md:pl-64"}`}>
          {/* Sticky Header matching components/layout/header.tsx (56px height) */}
          <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md h-14 min-h-[56px] max-h-[56px]">
            <div className="flex h-14 items-center justify-between px-4 md:px-6">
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
                      <span className={idx === breadcrumbTrail.length - 1 ? "font-bold px-1.5 py-0.5 rounded" : "text-slate-500 font-medium px-1.5 py-0.5"}>
                        {crumb}
                      </span>
                    </span>
                  ))}
                </nav>
                <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200/70 dark:border-orange-800 text-[#F97316] text-[10.5px] font-semibold">
                  <Lock className="h-3 w-3" /> Read-Only Sample Data
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 relative">
                <div className="hidden lg:flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-full border border-slate-200/80 dark:border-slate-700 mr-1">
                  {GUEST_PERSONAS.map((p) => (
                    <button
                      key={p.role}
                      type="button"
                      onClick={() => handleRoleChange(p.role)}
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold cursor-pointer transition-all ${
                        guestRole === p.role ? "bg-[#F97316] text-white shadow-2xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {p.role}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => { setNotifOpen((o) => !o); setNotesOpen(false); }}
                  className="relative h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#F97316]" />
                </button>

                <button
                  type="button"
                  onClick={() => { setNotesOpen((o) => !o); setNotifOpen(false); }}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Sticky Notes"
                >
                  <StickyNote className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => { setChatOpen(true); setNotifOpen(false); setNotesOpen(false); }}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Team Chat"
                >
                  <MessageSquare className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setDarkMode((d) => !d)}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Toggle theme"
                >
                  {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                </button>

                <div className="flex items-center gap-2 pl-2 ml-1 border-l border-slate-200 dark:border-slate-700">
                  <div className="h-7 w-7 rounded-full bg-[#F97316]/15 text-[#F97316] font-bold text-[11px] flex items-center justify-center">
                    {activePersona.initials}
                  </div>
                  <span className="hidden xl:inline text-xs font-semibold">{activePersona.name}</span>
                </div>

                {notifOpen && (
                  <div className="absolute right-12 top-11 w-72 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-2.5 text-left z-50">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                      <span className="text-xs font-bold">Notifications (Sample)</span>
                      <button type="button" onClick={() => setNotifOpen(false)} className="text-slate-400 cursor-pointer"><X className="h-3.5 w-3.5" /></button>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30"><strong>PO-DEMO-4829</strong> dispatched for Crestline Sky Residences</div>
                      <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30"><strong>GRN-2026-0718</strong> verified 800/800 OPC Cement bags</div>
                      <div className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30"><strong>Low Stock:</strong> Dr. Fixit LW+ at Horizon Plaza (45 L left)</div>
                    </div>
                  </div>
                )}

                {notesOpen && (
                  <div className="absolute right-6 top-11 w-72 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-2.5 text-left z-50">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                      <span className="text-xs font-bold">Sticky Notes (Read-Only)</span>
                      <button type="button" onClick={() => setNotesOpen(false)} className="text-slate-400 cursor-pointer"><X className="h-3.5 w-3.5" /></button>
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

          {/* Main Dashboard Area */}
          <main className="flex-1 min-w-0 bg-gradient-to-br from-transparent via-transparent to-[#F97316]/[0.03]">
            <div className="w-full max-w-[1920px] mx-auto px-3 py-4 md:px-6 md:py-5 space-y-6 pb-14">
              {/* Mobile Role Bar */}
              <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1">
                {GUEST_PERSONAS.map((p) => (
                  <button
                    key={p.role}
                    type="button"
                    onClick={() => handleRoleChange(p.role)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer ${
                      guestRole === p.role ? "bg-[#F97316] text-white" : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {p.role}
                  </button>
                ))}
              </div>

              {/* ============================================================
                  1. DASHBOARD VIEW (matches ManagerDashboardView 1:1)
                 ============================================================ */}
              {activePage === "Dashboard" && (
                <div className="space-y-6 pt-1">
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

                  {/* Process States */}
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
                        { title: "CC Pending Approval", val: projectStats.cc, subtitle: "Awaiting quote review", badge: "Review", icon: Clock, iconWrap: "bg-amber-500/10 text-amber-600", badgeClass: "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-400", target: "RFQs & CC" as GuestModule },
                        { title: "PO Sign Pending", val: projectStats.po, subtitle: "Awaiting manager sign-off", badge: "Sign-off", icon: PenLine, iconWrap: "bg-blue-500/10 text-blue-600", badgeClass: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400", target: "Purchase Order" as GuestModule },
                        { title: "Active Challans", val: projectStats.dc, subtitle: "Challans in active dispatch", badge: "In Transit", icon: PackageCheck, iconWrap: "bg-indigo-500/10 text-indigo-600", badgeClass: "bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-400", target: "Delivery Challan" as GuestModule },
                        { title: "Overdue Requests", val: projectStats.overdue, subtitle: "Past required date, pending delivery", badge: "Attention", icon: AlertTriangle, iconWrap: "bg-rose-500/10 text-rose-600", badgeClass: "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-400", target: "Pending POs" as GuestModule },
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <div
                            key={card.title}
                            onClick={() => switchPage(card.target)}
                            className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md p-5 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(15,23,42,0.14)] hover:-translate-y-0.5 hover:border-[#F97316]/35 transition-all group cursor-pointer flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <div className={`flex items-center justify-center h-9 w-9 rounded-xl ${card.iconWrap}`}><Icon className="h-4.5 w-4.5" /></div>
                              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${card.badgeClass}`}>{card.badge}</span>
                            </div>
                            <div>
                              <div className="text-3xl font-extrabold tracking-tight tabular-nums">{card.val}</div>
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

                  {/* Pipelines + Spend Chart */}
                  <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)] overflow-hidden">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-4 border-b border-slate-200/60 dark:border-slate-800 gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center justify-center h-8 w-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400"><Users className="h-4 w-4" /></div>
                        <div>
                          <h3 className="text-sm font-bold tracking-tight">User Activity &amp; Procurement Velocity</h3>
                          <p className="text-[11px] text-slate-500">Pipeline health &amp; spend trend across sites</p>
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
                        <ProgressRing percentage={ringStats.ccPct} label="CC Pipeline" total={ringStats.ccTot} pending={ringStats.ccPend} colorClass="text-amber-500" />
                        <ProgressRing percentage={ringStats.poPct} label="PO Pipeline" total={ringStats.poTot} pending={ringStats.poPend} colorClass="text-blue-500" />
                        <ProgressRing percentage={ringStats.dcPct} label="DC Pipeline" total={ringStats.dcTot} pending={ringStats.dcPend} colorClass="text-indigo-500" />
                      </div>

                      <div className="lg:col-span-7 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 flex flex-col justify-between gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[#F97316]" /><span className="text-xs font-bold">PO Spend &amp; Request Velocity</span></div>
                            <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
                              <span>Period POs: <strong className="text-slate-900 dark:text-white font-mono">{chart.total}</strong> ({chart.orders})</span>
                              <span>·</span>
                              <span>All-Time: <strong className="text-slate-900 dark:text-white font-mono">{chart.allTime}</strong></span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200/70 dark:border-slate-700">
                            {(["7D", "30D", "ALL"] as ChartRange[]).map((r) => (
                              <button key={r} type="button" onClick={() => setChartRange(r)} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${chartRange === r ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs" : "text-slate-500"}`}>{r}</button>
                            ))}
                          </div>
                        </div>
                        <InteractiveSpendAreaChart points={chart.points} />
                        <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-slate-800 text-[11px]">
                          <div className="flex items-center gap-4 text-slate-500">
                            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-600" /> PO Spend (₹ Lakhs)</span>
                            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#FF7A00]" /> Requests ({chart.reqTotal})</span>
                          </div>
                          <button type="button" onClick={() => switchPage("Purchase Order")} className="text-[#F97316] font-semibold hover:underline flex items-center gap-1 cursor-pointer">
                            View POs <ChevronRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Vendor Follow-ups */}
                  <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-4 border-b border-slate-200/60 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-orange-500/10"><MessageSquare className="h-4 w-4 text-orange-500" /></div>
                        <div>
                          <h3 className="text-sm font-semibold">Vendor Follow-ups</h3>
                          <p className="text-xs text-slate-500">{filteredFollowups.length} pending PO{filteredFollowups.length !== 1 ? "s" : ""}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                        <select value={followupProjectId} onChange={(e) => setFollowupProjectId(e.target.value)} className="h-8 px-3 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 cursor-pointer focus:outline-none">
                          <option value="all">All Projects</option>
                          {GUEST_PROJECTS.map((p) => (<option key={p.id} value={p.name}>{p.name}</option>))}
                        </select>
                        <div className="relative w-full sm:w-48">
                          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search POs..." className="h-8 w-full pl-8 pr-3 text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 focus:outline-none focus:border-[#F97316]" />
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
                              <td className="px-5 py-4"><p className="font-semibold">{row.project}</p><p className="text-[10px] text-slate-500">{row.vendor}</p></td>
                              <td className="px-5 py-4 font-medium">{row.reqDate}</td>
                              <td className="px-5 py-4"><span className="font-semibold">{row.item}</span></td>
                              <td className="px-5 py-4"><span className="text-slate-600 dark:text-slate-300">{row.talk}</span></td>
                              <td className="px-5 py-4 text-right">
                                <button type="button" onClick={() => setSelectedPO(row)} className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#F97316] hover:text-[#F97316] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors">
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

              {/* ============================================================
                  2. PROJECTS (SITE) — matches ProjectManagement + ProjectTable/Card
                 ============================================================ */}
              {activePage === "Projects (Site)" && (
                <div className="space-y-4">
                  <ErpModuleToolbar
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search projects by name, code, location..."
                    viewMode={viewMode}
                    onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                    filterSlot={
                      <span className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 inline-flex items-center gap-2 text-xs font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" /> All Statuses ({GUEST_PROJECTS.length})
                      </span>
                    }
                    rightSlot={
                      <button
                        type="button"
                        onClick={() => setSampleFormModal({ title: "Create Project Site (Read-Only Preview)", module: "Projects (Site)" })}
                        className="h-9 px-4 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Plus className="h-4 w-4" /> New Project
                      </button>
                    }
                  />

                  {viewMode === "table" ? (
                    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                      <table className="w-full min-w-[820px] text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-tight text-slate-500">
                            <th className="py-4 pl-6">Project Code</th>
                            <th className="py-4">Project &amp; Location</th>
                            <th className="py-4">BOQ Budget / Spent</th>
                            <th className="py-4">Utilization</th>
                            <th className="py-4">Status</th>
                            <th className="py-4 pr-6 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                          {GUEST_PROJECTS.filter((p) => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())).map((p) => (
                            <tr key={p.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 border-l-[3px] border-l-[#F97316]">
                              <td className="py-4 pl-6 font-mono font-bold text-[#F97316]">{p.id}</td>
                              <td className="py-4">
                                <p className="font-bold text-sm">{p.name}</p>
                                <p className="text-[11px] text-slate-500">{p.location} · Mgr: {p.manager}</p>
                              </td>
                              <td className="py-4 tabular-nums">
                                <span className="font-bold">{p.budget}</span>
                                <span className="block text-[11px] text-blue-600 font-semibold">Committed: {p.spent}</span>
                              </td>
                              <td className="py-4 w-44">
                                <div className="flex justify-between text-[11px] font-semibold mb-1">
                                  <span>BOQ Used</span>
                                  <span>{p.utilization}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                  <div className="h-full bg-gradient-to-r from-blue-600 to-[#F97316] rounded-full" style={{ width: `${p.utilization}%` }} />
                                </div>
                              </td>
                              <td className="py-4">
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">{p.status}</span>
                              </td>
                              <td className="py-4 pr-6 text-right">
                                <button type="button" onClick={() => setSelectedProjectBoq(p)} className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold hover:bg-[#F97316] transition-colors cursor-pointer">
                                  Inspect BOQ ({p.boqItems.length})
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {GUEST_PROJECTS.map((proj) => (
                        <div key={proj.id} className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-sm">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-[#F97316]">{proj.id}</span>
                              <h3 className="text-base font-bold mt-0.5">{proj.name}</h3>
                              <p className="text-[11px] text-slate-500">{proj.location}</p>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">{proj.status}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-3 py-2 border-y border-slate-100 dark:border-slate-800 text-xs">
                            <div><span className="text-slate-400 block text-[10px]">Budget</span><strong>{proj.budget}</strong></div>
                            <div><span className="text-slate-400 block text-[10px]">Spent</span><strong className="text-blue-600">{proj.spent}</strong></div>
                          </div>
                          <button type="button" onClick={() => setSelectedProjectBoq(proj)} className="w-full py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-[#F97316] cursor-pointer">
                            Open BOQ Sheet
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================
                  3. RFQs & CC — exact CCContent 2-row toolbar + status pills + columns
                 ============================================================ */}
              {activePage === "RFQs & CC" && (() => {
                const ccFilters = [
                  { value: "all", label: "All Cost Comparisons", dot: "bg-slate-400" },
                  { value: "pending_create", label: "Ready for CC", dot: "bg-teal-500" },
                  { value: "review_pending", label: "Review Pending CC", dot: "bg-amber-500" },
                  { value: "query_cc", label: "Query CC", dot: "bg-indigo-500" },
                  { value: "approved", label: "Approved CC", dot: "bg-emerald-500" },
                ];
                const rows = GUEST_CC_ROWS.filter((r) => {
                  const matchStatus = ccStatusFilter === "all" || r.filterKey === ccStatusFilter;
                  const q = searchQuery.toLowerCase().trim();
                  return matchStatus && (!q || r.reqId.toLowerCase().includes(q) || r.item.toLowerCase().includes(q) || r.project.toLowerCase().includes(q));
                });
                return (
                  <div className="space-y-6">
                    <ErpModuleToolbar
                      searchValue={searchQuery}
                      onSearchChange={setSearchQuery}
                      searchPlaceholder="Search request ID, item..."
                      viewMode={viewMode}
                      onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                      filterSlot={
                        <div className="flex flex-wrap items-center gap-1.5">
                          {ccFilters.map((f) => (
                            <button
                              key={f.value}
                              type="button"
                              onClick={() => setCcStatusFilter(f.value)}
                              className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-2 border transition-all cursor-pointer ${
                                ccStatusFilter === f.value
                                  ? "bg-[#F97316]/10 border-[#F97316]/40 text-[#EA580C] font-semibold"
                                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full ${f.dot}`} />
                              {f.label}
                            </button>
                          ))}
                        </div>
                      }
                    />

                    {viewMode === "table" ? (
                      <div className="w-full rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-tight text-slate-500">
                              <th className="w-[140px] py-4 pl-5 cursor-pointer" onClick={() => setSortOrder((o) => (o === "desc" ? "asc" : "desc"))}>
                                <span className="inline-flex items-center gap-1.5">
                                  Request ID {sortOrder === "desc" ? <ArrowDown className="h-3.5 w-3.5 text-[#F97316]" /> : <ArrowUp className="h-3.5 w-3.5 text-[#F97316]" />}
                                </span>
                              </th>
                              <th className="py-4 pl-6">Item Details</th>
                              <th className="w-[120px] py-4">Quantity</th>
                              <th className="w-[180px] py-4">Project</th>
                              <th className="w-[190px] py-4 pr-6">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                            {(sortOrder === "asc" ? [...rows].reverse() : rows).map((r) => (
                              <tr key={r.reqId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors" style={{ borderLeft: `4px solid ${r.barColor}` }}>
                                <td className="py-4 pl-5 font-mono font-bold text-sm">{r.reqId}</td>
                                <td className="py-4 pl-6">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-sm">{r.item}</span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">{r.statusLabel}</span>
                                  </div>
                                  <p className="text-[11px] text-slate-500 mt-1">{r.subText} · {r.quotesCount} Quotes · <strong className="text-slate-700 dark:text-slate-300">{r.bestVendor}</strong> ({r.bestRate})</p>
                                </td>
                                <td className="py-4 font-bold tabular-nums">{r.qty}</td>
                                <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{r.project}</td>
                                <td className="py-4 pr-6">
                                  <button type="button" onClick={() => setSampleFormModal({ title: `${r.reqId} — Cost Comparison Matrix`, module: "RFQs & CC" })} className="px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-[#F97316] text-white font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                                    <Eye className="h-3.5 w-3.5" /> {r.actionLabel}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {rows.map((r) => (
                          <div key={r.reqId} onClick={() => setSampleFormModal({ title: `${r.reqId} — Cost Matrix`, module: "RFQs & CC" })} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-sm hover:border-[#F97316]/50 cursor-pointer" style={{ borderTop: `4px solid ${r.barColor}` }}>
                            <div className="flex justify-between items-center"><span className="font-mono font-bold text-xs text-[#F97316]">{r.reqId}</span><span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">{r.statusLabel}</span></div>
                            <h3 className="font-bold text-base">{r.item}</h3>
                            <p className="text-xs text-slate-500">{r.project} · {r.qty}</p>
                            <p className="text-xs font-semibold text-emerald-600">{r.bestVendor} ({r.bestRate})</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* ============================================================
                  4. PURCHASE ORDER — exact POContent toolbar + Request ID / Item Details / Quantity / Vendor / PO Expiry / Action
                 ============================================================ */}
              {activePage === "Purchase Order" && (() => {
                const poFilters = [
                  { value: "all", label: "All Purchase Orders", dot: "bg-slate-400" },
                  { value: "pending_create", label: "Ready for PO", dot: "bg-teal-500" },
                  { value: "sign_pending", label: "Sign Pending", dot: "bg-amber-500" },
                  { value: "query_po", label: "Query PO", dot: "bg-indigo-500" },
                  { value: "signed_po", label: "Signed PO", dot: "bg-emerald-500" },
                ];
                const rows = GUEST_PO_ROWS.filter((r) => {
                  const matchStatus = poStatusFilter === "all" || r.filterKey === poStatusFilter;
                  const q = searchQuery.toLowerCase().trim();
                  return matchStatus && (!q || r.reqId.toLowerCase().includes(q) || r.poNumber.toLowerCase().includes(q) || r.item.toLowerCase().includes(q) || r.vendor.toLowerCase().includes(q));
                });
                return (
                  <div className="space-y-6">
                    <ErpModuleToolbar
                      searchValue={searchQuery}
                      onSearchChange={setSearchQuery}
                      searchPlaceholder="Search request ID, item..."
                      viewMode={viewMode}
                      onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                      filterSlot={
                        <div className="flex flex-wrap items-center gap-1.5">
                          {poFilters.map((f) => (
                            <button
                              key={f.value}
                              type="button"
                              onClick={() => setPoStatusFilter(f.value)}
                              className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-2 border transition-all cursor-pointer ${
                                poStatusFilter === f.value
                                  ? "bg-[#F97316]/10 border-[#F97316]/40 text-[#EA580C] font-semibold"
                                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full ${f.dot}`} />
                              {f.label}
                            </button>
                          ))}
                        </div>
                      }
                      rightSlot={
                        <button type="button" onClick={() => setSampleFormModal({ title: "Direct Purchase Order (Read-Only)", module: "Purchase Order" })} className="h-9 px-4 rounded-lg bg-[#0F172A] hover:bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                          <Plus className="h-3.5 w-3.5" /> Direct PO
                        </button>
                      }
                    />

                    {viewMode === "table" ? (
                      <div className="w-full rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-tight text-slate-500">
                              <th className="w-[130px] py-4 pl-5 cursor-pointer" onClick={() => setSortOrder((o) => (o === "desc" ? "asc" : "desc"))}>
                                <span className="inline-flex items-center gap-1.5">Request ID {sortOrder === "desc" ? <ArrowDown className="h-3.5 w-3.5 text-[#F97316]" /> : <ArrowUp className="h-3.5 w-3.5 text-[#F97316]" />}</span>
                              </th>
                              <th className="py-4 pl-6">Item Details</th>
                              <th className="w-[110px] py-4">Quantity</th>
                              <th className="w-[170px] py-4">Vendor</th>
                              <th className="w-[120px] py-4">PO Expiry</th>
                              <th className="w-[160px] py-4 pr-5">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                            {(sortOrder === "asc" ? [...rows].reverse() : rows).map((r) => (
                              <tr key={r.reqId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors" style={{ borderLeft: `4px solid ${r.barColor}` }}>
                                <td className="py-4 pl-5">
                                  <span className="font-mono font-bold text-sm block">{r.reqId}</span>
                                  <span className="text-[10px] font-mono text-[#F97316] font-semibold">{r.poNumber}</span>
                                </td>
                                <td className="py-4 pl-6">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-sm">{r.item}</span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">{r.statusLabel}</span>
                                  </div>
                                  <p className="text-[11px] text-slate-500 mt-1">{r.project} · {r.subText}</p>
                                </td>
                                <td className="py-4 font-bold tabular-nums">{r.qty}</td>
                                <td className="py-4 font-medium">{r.vendor}</td>
                                <td className="py-4 font-mono text-slate-500">{r.expiry}</td>
                                <td className="py-4 pr-5">
                                  <button type="button" onClick={() => setSampleFormModal({ title: `${r.poNumber} (${r.reqId})`, module: "Purchase Order" })} className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-[#F97316] text-white font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                                    <FileText className="h-3.5 w-3.5" /> {r.actionLabel}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {rows.map((r) => (
                          <div key={r.reqId} onClick={() => setSampleFormModal({ title: r.poNumber, module: "Purchase Order" })} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-sm hover:border-[#F97316]/50 cursor-pointer" style={{ borderTop: `4px solid ${r.barColor}` }}>
                            <div className="flex justify-between items-center"><span className="font-mono font-bold text-xs text-[#F97316]">{r.poNumber}</span><span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">{r.statusLabel}</span></div>
                            <h3 className="font-bold text-base">{r.item}</h3>
                            <p className="text-xs text-slate-500">{r.vendor} · {r.qty}</p>
                            <p className="text-xs font-medium">{r.subText}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* ============================================================
                  5. PENDING POs
                 ============================================================ */}
              {activePage === "Pending POs" && (
                <div className="space-y-4">
                  <ErpModuleToolbar
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search pending POs, vendors, items..."
                    viewMode={viewMode}
                    onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                    showViewToggle={false}
                    filterSlot={
                      <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-2">
                        <Clock className="h-4 w-4 text-amber-500" /> Tracking {GUEST_FOLLOWUPS.length} Open Purchase Orders
                      </span>
                    }
                  />
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[820px] text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-tight text-slate-500">
                          <th className="py-4 pl-5">PO #</th>
                          <th className="py-4">Project &amp; Vendor</th>
                          <th className="py-4">Material</th>
                          <th className="py-4">Required Date</th>
                          <th className="py-4">Follow-Up Status</th>
                          <th className="py-4 pr-5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                        {GUEST_FOLLOWUPS.filter((r) => !searchQuery || r.po.toLowerCase().includes(searchQuery.toLowerCase()) || r.item.toLowerCase().includes(searchQuery.toLowerCase())).map((r) => (
                          <tr key={r.po} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 border-l-[3px] border-l-amber-500">
                            <td className="py-4 pl-5 font-mono font-bold text-[#F97316]">{r.po}</td>
                            <td className="py-4"><p className="font-semibold">{r.project}</p><p className="text-[11px] text-slate-500">{r.vendor}</p></td>
                            <td className="py-4 font-semibold">{r.item}</td>
                            <td className="py-4">{r.reqDate} <span className="ml-1 text-[10px] font-bold text-rose-500">({r.urgency})</span></td>
                            <td className="py-4 text-slate-600 dark:text-slate-300">{r.talk}</td>
                            <td className="py-4 pr-5 text-right">
                              <button type="button" onClick={() => setSelectedPO(r)} className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-xs font-semibold cursor-pointer">View</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  6. DELIVERY CHALLAN — exact DCContent columns
                 ============================================================ */}
              {activePage === "Delivery Challan" && (
                <div className="space-y-6">
                  <ErpModuleToolbar
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search DC ID, vehicle plate, request ID, item..."
                    viewMode={viewMode}
                    onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                    filterSlot={
                      <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-2">
                        <Truck className="h-4 w-4 text-blue-600" /> Active Private / Public / Vendor Transport Challans
                      </span>
                    }
                  />
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-tight text-slate-500">
                          <th className="py-4 pl-6">Request / DC ID</th>
                          <th className="py-4 pl-4">Item Details &amp; Transport</th>
                          <th className="py-4">Quantity</th>
                          <th className="py-4">Project</th>
                          <th className="py-4">Vendor</th>
                          <th className="py-4 pr-6 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                        {GUEST_DC_ROWS.filter((r) => !searchQuery || r.dcNumber.toLowerCase().includes(searchQuery.toLowerCase()) || r.item.toLowerCase().includes(searchQuery.toLowerCase())).map((r) => (
                          <tr key={r.dcNumber} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40" style={{ borderLeft: `4px solid ${r.barColor}` }}>
                            <td className="py-4 pl-6"><span className="font-mono font-bold block">{r.reqId}</span><span className="text-[11px] font-mono text-blue-600 font-semibold">{r.dcNumber}</span></td>
                            <td className="py-4 pl-4"><p className="font-bold text-sm">{r.item}</p><p className="text-[11px] text-slate-500">{r.mode}</p></td>
                            <td className="py-4 font-bold tabular-nums">{r.qty}</td>
                            <td className="py-4">{r.project}</td>
                            <td className="py-4 font-medium">{r.vendor}</td>
                            <td className="py-4 pr-6 text-right">
                              <button type="button" onClick={() => setSampleFormModal({ title: `${r.dcNumber} · Vector DC PDF Preview`, module: "Delivery Challan" })} className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#F97316] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer">
                                <FileText className="h-3.5 w-3.5 text-[#F97316]" /> DC PDF
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  7. GRN — exact 2 tabs + 7-column Register
                 ============================================================ */}
              {activePage === "GRN" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                      <button type="button" onClick={() => setGrnTab("completed")} className={`px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${grnTab === "completed" ? "bg-white dark:bg-slate-900 shadow-2xs" : "text-slate-500"}`}>Completed GRN Register</button>
                      <button type="button" onClick={() => setGrnTab("pending")} className={`px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${grnTab === "pending" ? "bg-white dark:bg-slate-900 shadow-2xs" : "text-slate-500"}`}>Pending POs for GRN (2)</button>
                    </div>
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search GRN #, PO #, invoice..." className="pl-8 pr-3 h-9 w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs" />
                    </div>
                  </div>

                  {grnTab === "completed" ? (
                    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                      <table className="w-full min-w-[820px] text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100/60 dark:bg-slate-800/60 text-[10px] text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                            <th className="py-3 px-4 font-bold">GRN #</th>
                            <th className="py-3 px-4 font-bold">GRN Date</th>
                            <th className="py-3 px-4 font-bold">PO #</th>
                            <th className="py-3 px-4 font-bold">Material Details</th>
                            <th className="py-3 px-4 font-bold text-right">Total</th>
                            <th className="py-3 px-4 font-bold">Site</th>
                            <th className="py-3 px-4 font-bold">Invoice No.</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                          {GUEST_GRN_ROWS.map((g) => (
                            <tr key={g.grnNumber} onClick={() => setSampleFormModal({ title: g.grnNumber, module: "GRN" })} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer">
                              <td className="py-3.5 px-4 font-mono font-bold text-[#F97316]">{g.grnNumber}</td>
                              <td className="py-3.5 px-4 text-slate-500">{g.grnDate}</td>
                              <td className="py-3.5 px-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-400 font-mono font-bold border border-blue-500/20">{g.poNumber}</span></td>
                              <td className="py-3.5 px-4 font-semibold">{g.material}</td>
                              <td className="py-3.5 px-4 text-right font-bold tabular-nums">{g.total}</td>
                              <td className="py-3.5 px-4">{g.site}</td>
                              <td className="py-3.5 px-4 font-mono text-emerald-700 dark:text-emerald-400 font-semibold">{g.invoiceNo}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-xs space-y-3">
                      {GUEST_PO_ROWS.slice(0, 2).map((p) => (
                        <div key={p.poNumber} className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                          <div><span className="font-mono font-bold text-[#F97316]">{p.poNumber}</span><p className="font-bold text-sm mt-0.5">{p.item} ({p.qty})</p><p className="text-slate-500">{p.vendor} · {p.project}</p></div>
                          <button type="button" onClick={() => setSampleFormModal({ title: `Create GRN for ${p.poNumber}`, module: "GRN" })} className="px-4 py-2 rounded-lg bg-[#F97316] text-white font-semibold cursor-pointer">Create GRN</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================
                  8. INVENTORY — exact 2-row InventoryManagement
                 ============================================================ */}
              {activePage === "Inventory" && (() => {
                const cats = ["all", "Binding Material", "Steel & Rebar", "Construction Chemicals", "Masonry"];
                const rows = GUEST_INVENTORY_ROWS.filter((r) => (invCategoryFilter === "all" || r.category === invCategoryFilter) && (!searchQuery || r.item.toLowerCase().includes(searchQuery.toLowerCase())));
                return (
                  <div className="space-y-4">
                    <ErpModuleToolbar
                      searchValue={searchQuery}
                      onSearchChange={setSearchQuery}
                      searchPlaceholder="Search by item name, unit, category or vendor..."
                      viewMode={viewMode}
                      onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                      filterSlot={
                        <select value={invCategoryFilter} onChange={(e) => setInvCategoryFilter(e.target.value)} className="h-9 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium">
                          {cats.map((c) => (<option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>))}
                        </select>
                      }
                      rightSlot={
                        <>
                          <button type="button" onClick={() => setSampleFormModal({ title: "Download XL disabled in Guest Mode", module: "Inventory" })} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Download className="h-3.5 w-3.5" /> Download XL</button>
                          <button type="button" onClick={() => setSampleFormModal({ title: "Add Inventory Item", module: "Inventory" })} className="h-9 px-4 rounded-lg bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="h-4 w-4" /> Add Item</button>
                        </>
                      }
                    />

                    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                      <table className="w-full min-w-[820px] text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500">
                            <th className="py-3.5 pl-5">Item Name</th>
                            <th className="py-3.5">Stock</th>
                            <th className="py-3.5">HSN Code</th>
                            <th className="py-3.5">Category / Sub-Category</th>
                            <th className="py-3.5">Linked Vendor</th>
                            <th className="py-3.5 pr-5 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                          {rows.map((r) => (
                            <tr key={r.item} onClick={() => setSampleFormModal({ title: r.item, module: "Inventory" })} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer">
                              <td className="py-4 pl-5"><p className="font-bold text-sm">{r.item}</p><p className="text-[11px] text-slate-500">{r.desc}</p></td>
                              <td className="py-4 font-extrabold tabular-nums text-sm">{r.stock} <span className="text-xs font-medium text-slate-500">{r.unit}</span></td>
                              <td className="py-4 font-mono text-slate-500">{r.hsn}</td>
                              <td className="py-4"><span className="font-semibold">{r.category}</span> <span className="text-slate-400">· {r.subCat}</span></td>
                              <td className="py-4">{r.vendor}</td>
                              <td className="py-4 pr-5 text-right">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${r.status === "Healthy" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : r.status === "Low Stock" ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{r.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}

              {/* ============================================================
                  9. VENDORS — exact VendorManagement
                 ============================================================ */}
              {activePage === "Vendors" && (
                <div className="space-y-4">
                  <ErpModuleToolbar
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search by company, email, phone, GST, or address..."
                    viewMode={viewMode}
                    onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                    rightSlot={
                      <>
                        <button type="button" onClick={() => setSampleFormModal({ title: "Export Vendors Excel", module: "Vendors" })} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Download className="h-3.5 w-3.5" /> Download XL</button>
                        <button type="button" onClick={() => setSampleFormModal({ title: "Add New Vendor", module: "Vendors" })} className="h-9 px-4 rounded-lg bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="h-4 w-4" /> Add New Vendor</button>
                      </>
                    }
                  />
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[860px] text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500">
                          <th className="py-3.5 pl-5">Company Name</th>
                          <th className="py-3.5">Contact &amp; Phone</th>
                          <th className="py-3.5">Email</th>
                          <th className="py-3.5">GST / PAN</th>
                          <th className="py-3.5">Address</th>
                          <th className="py-3.5 pr-5 text-right">Stats</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                        {GUEST_VENDOR_ROWS.filter((v) => !searchQuery || v.company.toLowerCase().includes(searchQuery.toLowerCase()) || v.gst.toLowerCase().includes(searchQuery.toLowerCase())).map((v) => (
                          <tr key={v.gst} onClick={() => setSampleFormModal({ title: v.company, module: "Vendors" })} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer">
                            <td className="py-4 pl-5 font-bold text-sm">{v.company}</td>
                            <td className="py-4"><p className="font-semibold">{v.contact}</p><p className="text-[11px] text-slate-500 font-mono">{v.phone}</p></td>
                            <td className="py-4 text-blue-600">{v.email}</td>
                            <td className="py-4 font-mono"><p className="font-semibold">{v.gst}</p><p className="text-[10px] text-slate-400">PAN: {v.pan}</p></td>
                            <td className="py-4 text-slate-500">{v.address}</td>
                            <td className="py-4 pr-5 text-right font-bold text-emerald-700">{v.stats}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  10. MEASURING — exact MeasuringContent
                 ============================================================ */}
              {activePage === "Measuring" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3"><Scale className="h-7 w-7 text-[#F97316]" /> Field Measurements</h1>
                    <div className="flex items-center gap-3">
                      <select value={measuringProjFilter} onChange={(e) => setMeasuringProjFilter(e.target.value)} className="h-10 w-[230px] px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium">
                        <option value="all">All Projects</option>
                        {GUEST_PROJECTS.map((p) => (<option key={p.id} value={p.name}>{p.name}</option>))}
                      </select>
                      <button type="button" onClick={() => setSampleFormModal({ title: "Record Field Measurement", module: "Measuring" })} className="h-10 px-4 rounded-lg bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="h-4 w-4" /> Log Work</button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[780px] text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          <th className="py-3.5 pl-4">Code</th>
                          <th className="py-3.5">BOQ Item</th>
                          <th className="py-3.5">Project</th>
                          <th className="py-3.5 text-right">Delivered Qty</th>
                          <th className="py-3.5 text-right">Measured Installed</th>
                          <th className="py-3.5">Last Log</th>
                          <th className="py-3.5 pr-4">Recorded By</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800 text-xs">
                        {GUEST_MEASURING_ROWS.filter((r) => measuringProjFilter === "all" || r.project === measuringProjFilter).map((r) => (
                          <tr key={r.code} onClick={() => setSampleFormModal({ title: `${r.code} · ${r.item}`, module: "Measuring" })} className="hover:bg-orange-50/40 dark:hover:bg-orange-950/10 cursor-pointer">
                            <td className="py-4 pl-4 font-mono font-bold text-[#F97316]">{r.code}</td>
                            <td className="py-4 font-bold text-sm">{r.item}</td>
                            <td className="py-4 text-slate-500">{r.project}</td>
                            <td className="py-4 text-right font-semibold">{r.delivered}</td>
                            <td className="py-4 text-right font-extrabold text-emerald-600">{r.installed}</td>
                            <td className="py-4">{r.lastDate}</td>
                            <td className="py-4 pr-4 font-medium">{r.by}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  11. AGENCIES — exact AgenciesContent (4 KPI cards + 9-column ledger)
                 ============================================================ */}
              {activePage === "Agencies" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold flex items-center gap-2"><Users className="h-6 w-6 text-[#F97316]" /> Subcontractor Agencies</h1>
                    <button type="button" onClick={() => setSampleFormModal({ title: "Register Agency & Contract", module: "Agencies" })} className="h-9 px-4 rounded-lg bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="h-4 w-4" /> Add Agency</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: "Total Agencies", val: "3", cls: "" },
                      { label: "Active Contracts", val: "7", cls: "text-blue-600" },
                      { label: "Work Billed (Debits)", val: "₹59,20,000", cls: "text-[#F97316]" },
                      { label: "Balance Owed", val: "₹8,70,000", cls: "text-emerald-600" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
                        <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                        <p className={`text-2xl font-extrabold mt-1 tabular-nums ${s.cls}`}>{s.val}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[960px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 bg-slate-50/70 dark:bg-slate-800/40">
                          <th className="py-3.5 pl-4">Agency Name</th>
                          <th className="py-3.5">Contact Info</th>
                          <th className="py-3.5 text-center">Contracts</th>
                          <th className="py-3.5 text-right">Allocated Budget</th>
                          <th className="py-3.5 text-right">Work Billed (Debits)</th>
                          <th className="py-3.5 text-right">Payments Made (Credits)</th>
                          <th className="py-3.5 text-right">Balance Owed</th>
                          <th className="py-3.5 text-center">Status</th>
                          <th className="py-3.5 pr-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                        {GUEST_AGENCY_ROWS.map((a) => (
                          <tr key={a.name} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                            <td className="py-4 pl-4 font-bold">{a.name}</td>
                            <td className="py-4 text-slate-500">{a.contact}</td>
                            <td className="py-4 text-center font-bold">{a.contracts}</td>
                            <td className="py-4 text-right tabular-nums">{a.budget}</td>
                            <td className="py-4 text-right font-semibold text-[#F97316] tabular-nums">{a.billed}</td>
                            <td className="py-4 text-right font-semibold text-blue-600 tabular-nums">{a.paid}</td>
                            <td className="py-4 text-right font-bold text-emerald-700 tabular-nums">{a.owed}</td>
                            <td className="py-4 text-center"><span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">{a.status}</span></td>
                            <td className="py-4 pr-4 text-right"><button type="button" onClick={() => setSampleFormModal({ title: a.name, module: "Agencies" })} className="px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold cursor-pointer">Contracts</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  12. VOUCHERS — exact VouchersContent (4 KPI cards + 8-column table)
                 ============================================================ */}
              {activePage === "Vouchers" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold flex items-center gap-2"><ScrollText className="h-6 w-6 text-[#F97316]" /> Agency Financial Vouchers</h1>
                    <button type="button" onClick={() => setSampleFormModal({ title: "New Voucher Entry (VOUCH-XXXX)", module: "Vouchers" })} className="h-9 px-4 rounded-lg bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="h-4 w-4" /> Record Voucher</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: "Total Vouchers", val: "4", cls: "" },
                      { label: "Total Debits (Billed)", val: "₹7,95,000", cls: "text-[#F97316]" },
                      { label: "Total Credits (Paid)", val: "₹6,50,000", cls: "text-blue-600" },
                      { label: "Net Payable", val: "₹1,45,000", cls: "text-emerald-600" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
                        <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                        <p className={`text-2xl font-extrabold mt-1 tabular-nums ${s.cls}`}>{s.val}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[920px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 bg-slate-50/70 dark:bg-slate-800/40">
                          <th className="py-3.5 pl-4">Voucher #</th>
                          <th className="py-3.5">Date</th>
                          <th className="py-3.5">Agency</th>
                          <th className="py-3.5">Project &amp; Scope</th>
                          <th className="py-3.5 text-center">Type</th>
                          <th className="py-3.5 text-right">Amount</th>
                          <th className="py-3.5">Description</th>
                          <th className="py-3.5 pr-4">Recorded By</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                        {GUEST_VOUCHER_ROWS.map((v) => (
                          <tr key={v.voucherNo} onClick={() => setSampleFormModal({ title: v.voucherNo, module: "Vouchers" })} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer">
                            <td className="py-4 pl-4 font-mono font-bold text-[#F97316]">{v.voucherNo}</td>
                            <td className="py-4 text-slate-500">{v.date}</td>
                            <td className="py-4 font-semibold">{v.agency}</td>
                            <td className="py-4">{v.project}</td>
                            <td className="py-4 text-center"><span className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${v.type === "Debit" ? "bg-orange-50 text-[#F97316]" : "bg-blue-50 text-blue-700"}`}>{v.type}</span></td>
                            <td className="py-4 text-right font-extrabold tabular-nums">{v.amount}</td>
                            <td className="py-4 text-slate-500">{v.desc}</td>
                            <td className="py-4 pr-4 font-medium">{v.recordedBy}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  13. USER MANAGEMENT — exact UserManagement toolbar & table
                 ============================================================ */}
              {activePage === "User Management" && (
                <div className="space-y-4">
                  <ErpModuleToolbar
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search by name, username, or phone..."
                    viewMode={viewMode}
                    onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                    filterSlot={
                      <select value={userRoleFilter} onChange={(e) => setUserRoleFilter(e.target.value)} className="h-9 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium">
                        <option value="all">All Roles</option>
                        <option value="Manager">Manager</option>
                        <option value="Site Engineer">Site Engineer</option>
                        <option value="Purchase Officer">Purchase Officer</option>
                        <option value="Accounting">Accounting</option>
                      </select>
                    }
                    rightSlot={
                      <>
                        <button type="button" onClick={() => setSampleFormModal({ title: "Export Users Excel", module: "User Management" })} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Download className="h-3.5 w-3.5" /> Download XL</button>
                        <button type="button" onClick={() => setSampleFormModal({ title: "Create New User", module: "User Management" })} className="h-9 px-4 rounded-lg bg-[#F97316] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Plus className="h-4 w-4" /> Add User</button>
                      </>
                    }
                  />
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[780px] text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500">
                          <th className="py-3.5 pl-5">Full Name</th>
                          <th className="py-3.5">Username</th>
                          <th className="py-3.5">Role</th>
                          <th className="py-3.5">Scoped Projects</th>
                          <th className="py-3.5">Phone</th>
                          <th className="py-3.5 pr-5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800 text-xs">
                        {GUEST_USER_ROWS.filter((u) => (userRoleFilter === "all" || u.role === userRoleFilter) && (!searchQuery || u.fullName.toLowerCase().includes(searchQuery.toLowerCase()))).map((u) => (
                          <tr key={u.username} onClick={() => setSampleFormModal({ title: `${u.fullName} · Permissions`, module: "User Management" })} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer">
                            <td className="py-4 pl-5 font-bold text-sm">{u.fullName}</td>
                            <td className="py-4 font-mono text-slate-500">{u.username}</td>
                            <td className="py-4"><span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold">{u.role}</span></td>
                            <td className="py-4">{u.sites}</td>
                            <td className="py-4 font-mono text-slate-500">{u.phone}</td>
                            <td className="py-4 pr-5 text-right"><span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">{u.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  14. DAILY REPORTS — exact ManagerDailyReportsView (4 stats + table)
                 ============================================================ */}
              {activePage === "Daily Reports" && (
                <div className="space-y-4">
                  <ErpModuleToolbar
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search daily reports by user, role, notes..."
                    viewMode={viewMode}
                    onToggleView={() => setViewMode((m) => (m === "table" ? "card" : "table"))}
                    showViewToggle={false}
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"><p className="text-2xl font-bold">3</p><p className="text-xs text-slate-500">Reports Submitted</p></div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"><p className="text-2xl font-bold text-blue-600">8</p><p className="text-xs text-slate-500">Requests Processed</p></div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"><p className="text-2xl font-bold text-[#F97316]">4</p><p className="text-xs text-slate-500">POs Dispatched</p></div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"><p className="text-2xl font-bold text-emerald-600">5</p><p className="text-xs text-slate-500">GRNs Logged</p></div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-500 font-semibold">
                          <th className="p-3.5">Date</th>
                          <th className="p-3.5">Team Member</th>
                          <th className="p-3.5">Role</th>
                          <th className="p-3.5 text-center">POs / Reqs / GRNs</th>
                          <th className="p-3.5">Summary Notes</th>
                          <th className="p-3.5 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800">
                        {GUEST_REPORT_ROWS.map((r, i) => (
                          <tr key={i} onClick={() => setSampleFormModal({ title: `${r.user} · ${r.date}`, module: "Daily Reports" })} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer">
                            <td className="p-3.5 font-mono">{r.date}</td>
                            <td className="p-3.5 font-bold">{r.user}</td>
                            <td className="p-3.5">{r.role}</td>
                            <td className="p-3.5 text-center font-mono">{r.pos} / {r.reqs} / {r.grns}</td>
                            <td className="p-3.5 text-slate-500">{r.summary}</td>
                            <td className="p-3.5 text-center"><span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10.5px]">{r.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ============================================================
                  15. LOGS — exact GRNLogsContent (header + 4 filters + 6 KPIs)
                 ============================================================ */}
              {activePage === "Logs" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold flex items-center gap-2.5"><ClipboardList className="h-7 w-7 text-[#F97316]" /> Activity Logs</h1>
                      <p className="text-sm text-slate-500 mt-1">Complete action audit trail across requests and system access — {GUEST_LOG_ROWS.length} sample entries</p>
                    </div>
                    <button type="button" onClick={() => setSampleFormModal({ title: "Download Activity Logs Excel", module: "Logs" })} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"><Download className="h-3.5 w-3.5" /> Download XL</button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search logs, request #, user..." className="pl-9 h-9 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                    </div>
                    <select value={logRoleFilter} onChange={(e) => setLogRoleFilter(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
                      <option value="all">All Roles</option>
                      <option value="manager">Manager</option>
                      <option value="purchase_officer">Purchase Officer</option>
                      <option value="site_engineer">Site Engineer</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {[
                      { val: "148", label: "Total Logs", cls: "" },
                      { val: "42", label: "Requests Tracked", cls: "" },
                      { val: "19", label: "Deliveries", cls: "text-emerald-600" },
                      { val: "12", label: "Activity Today", cls: "text-blue-600" },
                      { val: "4", label: "Active Users", cls: "text-emerald-600" },
                      { val: "100%", label: "GRN Audit Match", cls: "text-[#F97316]" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-white dark:bg-slate-900">
                        <div className={`text-2xl font-bold ${s.cls}`}>{s.val}</div>
                        <div className="text-xs text-slate-500">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                    {GUEST_LOG_ROWS.filter((l) => (logRoleFilter === "all" || l.role === logRoleFilter) && (!searchQuery || l.content.toLowerCase().includes(searchQuery.toLowerCase()) || l.reqNo.toLowerCase().includes(searchQuery.toLowerCase()))).map((l, idx) => (
                      <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#F97316]">{l.reqNo}</span>
                            <span className="font-semibold">{l.user}</span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-medium">{l.role}</span>
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 mt-1">{l.content}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">{l.status}</span>
                          <p className="text-[11px] text-slate-400 mt-1">{l.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>

        {/* ================================================================
            REAL FLOATING AI ASSISTANT FAB & PANEL (mirrors AIAssistantPanel)
           ================================================================ */}
        <button
          type="button"
          onClick={() => setAiPanelOpen((o) => !o)}
          aria-label="Toggle AI Data Assistant"
          className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full border-none cursor-pointer flex items-center justify-center text-white shadow-[0_6px_25px_rgba(99,102,241,0.45)] transition-all hover:scale-110 active:scale-95 ${
            aiPanelOpen
              ? "bg-gradient-to-br from-rose-500 to-red-600"
              : "bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600"
          }`}
        >
          {aiPanelOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
        </button>

        {aiPanelOpen && (
          <>
            <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]" onClick={() => setAiPanelOpen(false)} />
            <div className="fixed bottom-24 right-6 z-50 w-[420px] max-w-[calc(100vw-2rem)] h-[580px] max-h-[calc(100vh-8rem)] rounded-[20px] flex flex-col overflow-hidden bg-[#111622]/95 backdrop-blur-xl border border-slate-700/70 shadow-2xl text-white">
              <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#1a2235] to-[#131927] border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-base">
                    🤖
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-none">Data Assistant</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Online · No API Key Needed
                    </p>
                  </div>
                </div>
                <button type="button" onClick={() => setAiPanelOpen(false)} className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 text-left">
                {aiMessages.map((m) => (
                  <div key={m.id} className={`max-w-[90%] ${m.sender === "user" ? "ml-auto" : "mr-auto"}`}>
                    <div
                      className={`px-3.5 py-2.5 text-xs leading-relaxed ${
                        m.sender === "user"
                          ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-2xl rounded-br-sm"
                          : "bg-slate-800/90 text-slate-100 border border-slate-700/80 rounded-2xl rounded-bl-sm"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}

                {aiMessages.length <= 1 && (
                  <div className="pt-2 space-y-1.5">
                    {aiStarterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleAiPrompt(prompt)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-slate-800/70 hover:bg-indigo-600/30 border border-slate-700/70 text-xs text-slate-200 flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                        <span>{prompt}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-3 border-t border-slate-800 flex items-center gap-2 bg-[#0d121d]">
                <input
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleAiPrompt(); }}
                  placeholder="Ask about your data..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => handleAiPrompt()}
                  disabled={!aiInput.trim()}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white disabled:opacity-40 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* PO SNAPSHOT MODAL */}
        {selectedPO && (
          <div onClick={() => setSelectedPO(null)} className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 text-left">
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div><span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">Read-Only PO Preview</span><h3 className="text-lg font-extrabold mt-0.5 tabular-nums">{selectedPO.po}</h3></div>
                <button type="button" onClick={() => setSelectedPO(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"><X className="h-4 w-4" /></button>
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
          <div onClick={() => setSelectedProjectBoq(null)} className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full p-6 space-y-4 text-left">
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div><span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Project BOQ Ledger</span><h3 className="text-lg font-extrabold mt-0.5">{selectedProjectBoq.name}</h3></div>
                <button type="button" onClick={() => setSelectedProjectBoq(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"><X className="h-4 w-4" /></button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {selectedProjectBoq.boqItems.map((b) => (
                  <div key={b.code} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div><p className="font-bold">{b.item}</p><p className="text-[11px] text-slate-500 font-mono">{b.code} · Target: {b.target}</p></div>
                    <div className="text-right"><p className="font-semibold text-blue-600">Ordered: {b.ordered} · GRN: {b.received}</p><p className="text-[11px] font-bold text-emerald-600">{b.pct}% Committed</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW-ONLY SAMPLE FORM MODAL */}
        {sampleFormModal && (
          <div onClick={() => setSampleFormModal(null)} className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 text-left">
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div><span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">{sampleFormModal.module} · View-Only Preview</span><h3 className="text-base font-extrabold mt-0.5">{sampleFormModal.title}</h3></div>
                <button type="button" onClick={() => setSampleFormModal(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"><X className="h-4 w-4" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div><label className="text-[11px] font-semibold text-slate-500 block mb-1">Project / Site</label><input type="text" readOnly disabled value="Crestline Sky Residences" className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 block mb-1">Target Date</label><input type="text" readOnly disabled value="24 Dec 2026" className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" /></div>
                <div className="sm:col-span-2"><label className="text-[11px] font-semibold text-slate-500 block mb-1">Specification &amp; Notes</label><textarea readOnly disabled rows={2} value="Sample demonstration record for walkthrough & read-only Guest Mode exploration." className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 resize-none" /></div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-[#F97316] font-semibold inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> Read-Only Sandbox</span>
                <button type="button" onClick={() => setSampleFormModal(null)} className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer">Close Preview</button>
              </div>
            </div>
          </div>
        )}

        {/* TEAM CHAT DRAWER */}
        {chatOpen && (
          <div onClick={() => setChatOpen(false)} className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex justify-end">
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl p-6 flex flex-col justify-between text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-2"><MessageSquare className="h-4 w-4 text-[#F97316]" /><h3 className="text-base font-bold">Site Team Chat (Sample)</h3></div>
                  <button type="button" onClick={() => setChatOpen(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"><X className="h-4 w-4" /></button>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800"><p className="font-bold text-[#F97316]">Rohan Verma (Site Engineer)</p><p className="mt-1">Gate 2 truck GJ-18-ZZ-1190 arrived with 800 bags OPC 53 cement. Uploading GRN photo now.</p></div>
                  <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/70"><p className="font-bold">Kavya Nair (Purchase Officer)</p><p className="mt-1">PO-DEMO-4829 signed and sent to Crest Steel Agencies.</p></div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Messaging disabled in Read-Only Guest Mode</span>
                <button type="button" onClick={() => setChatOpen(false)} className="px-4 py-2 rounded-xl bg-[#0F172A] text-white font-bold cursor-pointer">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
