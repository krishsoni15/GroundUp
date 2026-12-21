"use client";

/**
 * GroundUp Interactive Demo Launcher
 * 
 * Allows users to explore GroundUp across 4 roles without creating an account:
 * - Site Engineer
 * - Manager
 * - Purchase Officer
 * - Accounting
 * 
 * Includes interactive previews with fictional seeded demo data.
 */

import { useState } from "react";
import Link from "next/link";
import { GroundUpLogo } from "@/components/brand/groundup-logo";
import {
  HardHat,
  ShieldCheck,
  ShoppingCart,
  Receipt,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  Truck,
  Package,
  FolderKanban,
  Users,
  Building2,
} from "lucide-react";

const roles = [
  {
    id: "site-engineer",
    title: "Site Engineer",
    persona: "Raj Patel",
    icon: HardHat,
    desc: "Submit material requests from the site, track status, and confirm delivered stock.",
    features: [
      "Submit material request with photos & specs",
      "Track pending approval progress",
      "Confirm material delivery on site (GRN)",
      "Log daily site progress & labor counts",
    ],
    sampleData: {
      metrics: [
        { label: "My Active Requests", value: "5", badge: "2 Pending Approval" },
        { label: "Deliveries Arriving Today", value: "3", badge: "Site A & Site B" },
        { label: "Site Inventory Alerts", value: "2", badge: "Low Cement Stock" },
      ],
      requests: [
        { id: "REQ-1048", item: "500 Bags OPC Cement", project: "Riverside Residency", urgency: "High", status: "Pending Manager Approval" },
        { id: "REQ-1045", item: "12mm TMT Steel Bars (5 Tons)", project: "Ahmedabad Commercial Hub", urgency: "Normal", status: "Approved - PO Created" },
      ],
    },
  },
  {
    id: "manager",
    title: "Project Manager",
    persona: "Priya Shah",
    icon: ShieldCheck,
    desc: "Approve site requests, monitor project BOQ budgets, and review vendor cost comparisons.",
    features: [
      "Review & approve material requests",
      "Query requests back to site engineers",
      "Approve vendor cost comparisons",
      "Monitor overall project spend vs BOQ",
    ],
    sampleData: {
      metrics: [
        { label: "Pending Approvals", value: "4", badge: "Requires Action" },
        { label: "Active Project Spend", value: "₹24.8L", badge: "On Budget" },
        { label: "Active BOQs", value: "12", badge: "3 Projects" },
      ],
      requests: [
        { id: "REQ-1048", item: "500 Bags OPC Cement", project: "Riverside Residency", urgency: "High", status: "Needs Your Approval" },
        { id: "CC-1022", item: "Electrical Conduit Pipes (2000m)", project: "Green Valley Villas", urgency: "Medium", status: "Vendor Quote Ready" },
      ],
    },
  },
  {
    id: "purchase-officer",
    title: "Purchase Officer",
    persona: "Amit Mehta",
    icon: ShoppingCart,
    desc: "Invite vendor quotes, create side-by-side cost comparisons, and generate Purchase Orders.",
    features: [
      "Manage central vendor master directory",
      "Create side-by-side vendor rate comparisons",
      "Generate official branded Purchase Orders",
      "Track supplier delivery timelines & challans",
    ],
    sampleData: {
      metrics: [
        { label: "Open Cost Comparisons", value: "6", badge: "3 Vendors Quoted" },
        { label: "Active Purchase Orders", value: "17", badge: "₹18.2L Value" },
        { label: "Verified Vendors", value: "32", badge: "Active Master" },
      ],
      requests: [
        { id: "PO-1089", item: "Ready-Mix Concrete (M25)", vendor: "PrimeBuild Materials", total: "₹4,50,000", status: "Dispatched" },
        { id: "PO-1088", item: "Structural Steel Beams", vendor: "Metro Steel Supply", total: "₹8,20,000", status: "Delivered" },
      ],
    },
  },
  {
    id: "accounting",
    title: "Accounting & Finance",
    persona: "Meera Joshi",
    icon: Receipt,
    desc: "Match Purchase Orders with GRNs and vendor invoices before processing payments.",
    features: [
      "3-Way matching (PO + GRN + Invoice)",
      "Track pending vendor payments & GST invoices",
      "Export procurement reports to Excel",
      "Review transaction audit trails",
    ],
    sampleData: {
      metrics: [
        { label: "Pending Invoices", value: "8", badge: "3-Way Match Ready" },
        { label: "Monthly Procurement Spend", value: "₹42.5L", badge: "August 2026" },
        { label: "Paid This Month", value: "₹38.0L", badge: "Verified GRNs" },
      ],
      requests: [
        { id: "INV-8821", vendor: "Metro Steel Supply", poRef: "PO-1088", amount: "₹8,20,000", status: "Verified & Matched" },
        { id: "INV-8819", vendor: "Shree Cement Traders", poRef: "PO-1076", amount: "₹3,40,000", status: "Pending GRN Match" },
      ],
    },
  },
];

export default function DemoPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0]);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--primary)] text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
            Interactive Demo Workspace
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Explore GroundUp in real time
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Select a role to see how GroundUp streamlines daily workflows for every member of your construction team. No credit card or sign-up required.
          </p>
        </div>

        {/* Role Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = selectedRole.id === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setSelectedRole(r)}
                className={`p-6 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--surface)] shadow-lg ring-1 ring-[var(--primary)]/20"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]/40"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  isSelected ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "bg-[var(--accent)] text-[var(--primary)]"
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[var(--foreground)]">{r.title}</h2>
                <p className="text-xs font-medium text-[var(--primary)] mt-0.5">Persona: {r.persona}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-2 line-clamp-2">{r.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Live Role Preview Panel */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl overflow-hidden mb-12">
          {/* Header Banner */}
          <div className="bg-[var(--muted)] px-6 py-4 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[var(--primary)]" />
              <div>
                <span className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider">Demo Workspace</span>
                <h3 className="text-base font-bold text-[var(--foreground)]">GroundUp Demo Construction Pvt Ltd</h3>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-secondary)]">Active Role:</span>
              <span className="px-3 py-1 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold">
                {selectedRole.title} ({selectedRole.persona})
              </span>
            </div>
          </div>

          {/* Role Dashboard Body */}
          <div className="p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Role Overview & Features */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">Role Overview</h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedRole.desc}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-3">Key Capabilities</h4>
                  <ul className="space-y-2.5">
                    {selectedRole.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--foreground)]">
                        <CheckCircle2 className="h-4 w-4 text-[var(--primary)] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Middle & Right Column: Interactive Role Dashboard Preview */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {selectedRole.sampleData.metrics.map((m) => (
                    <div key={m.label} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                      <span className="text-xs text-[var(--muted-foreground)] font-medium">{m.label}</span>
                      <p className="text-2xl font-bold text-[var(--foreground)] mt-1">{m.value}</p>
                      <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-semibold bg-[var(--accent)] text-[var(--primary)]">
                        {m.badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Live Activity Table Preview */}
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-3">
                    Recent {selectedRole.title} Activity & Pipeline
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                          <th className="pb-2 font-semibold">Reference ID</th>
                          <th className="pb-2 font-semibold">Details</th>
                          <th className="pb-2 font-semibold">Context / Vendor</th>
                          <th className="pb-2 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {selectedRole.sampleData.requests.map((item: any, idx) => (
                          <tr key={idx} className="text-[var(--foreground)]">
                            <td className="py-2.5 font-bold text-[var(--primary)]">{item.id}</td>
                            <td className="py-2.5 font-medium">{item.item}</td>
                            <td className="py-2.5 text-[var(--text-secondary)]">{item.project || item.vendor || item.poRef}</td>
                            <td className="py-2.5">
                              <span className="px-2 py-1 rounded bg-[var(--accent)] text-[var(--primary)] font-semibold text-[10px]">
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* CTA to Create Account */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-10 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">Ready to set up GroundUp for your company?</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Create a secure workspace, invite your team, and manage your projects in minutes.</p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/guest"
              className="w-full sm:w-auto px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold rounded-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
            >
              Explore Guest Mode <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={process.env.NEXT_PUBLIC_ERP_URL || "https://groundup-erp.vercel.app"}
              className="w-full sm:w-auto px-6 py-3 border border-[var(--border)] text-[var(--foreground)] font-semibold rounded-lg hover:bg-[var(--accent)] transition-colors inline-flex items-center justify-center"
            >
              Log into existing workspace
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
