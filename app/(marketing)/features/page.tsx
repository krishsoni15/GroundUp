import Link from "next/link";
import {
  ClipboardList,
  CheckCircle2,
  Layers,
  FileText,
  Truck,
  Receipt,
  Package,
  Warehouse,
  FolderKanban,
  Building2,
  BarChart3,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Features — GroundUp Construction Management",
  description: "Explore all features of GroundUp: Procurement, Inventory, Projects, BOQ, Vendor Management, Analytics, and Team Collaboration.",
};

const featureGroups = [
  {
    title: "Procurement Lifecycle",
    desc: "Complete end-to-end purchasing workflow from material request to inventory receipt.",
    features: [
      { icon: ClipboardList, name: "Material Requests", text: "Site engineers submit requests with required quantities, specs, site location, and urgency." },
      { icon: CheckCircle2, name: "Approval Workflows", text: "Managers review, approve, reject, or send back material requests with notes." },
      { icon: Layers, name: "Cost Comparison", text: "Compare vendor quotes side-by-side on price, delivery time, and payment terms." },
      { icon: FileText, name: "Purchase Orders", text: "Generate clean, standardized POs with auto-numbering and approval tracking." },
      { icon: Truck, name: "Delivery Challans", text: "Track shipments, vehicle numbers, and delivery photos directly from the site." },
      { icon: Receipt, name: "Goods Receipt Note (GRN)", text: "Verify delivered quantities against POs before accepting stock into inventory." },
    ],
  },
  {
    title: "Inventory & Warehouse",
    desc: "Multi-location inventory tracking for construction materials and equipment.",
    features: [
      { icon: Warehouse, name: "Multi-Location Stock", text: "Track stock balances across main warehouses, regional yards, and individual project sites." },
      { icon: Package, name: "Low-Stock Alerts", text: "Automatic warnings when critical materials fall below minimum thresholds." },
      { icon: BarChart3, name: "Stock Movements", text: "Complete audit history of material issues, transfers, and receipts." },
    ],
  },
  {
    title: "Project & Site Operations",
    desc: "Keep project timelines, bill of quantities, and site teams in sync.",
    features: [
      { icon: FolderKanban, name: "BOQ Management", text: "Maintain bill of quantities and track material consumption against budget." },
      { icon: Building2, name: "Vendor Directory", text: "Centralized vendor profiles with GST, contact details, payment terms, and spend history." },
      { icon: MessageSquare, name: "Team Communication", text: "Project-level chat, task assignments, sticky notes, and system notifications." },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Everything you need to run construction operations
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            GroundUp connects site teams, project managers, purchase officers, and accounting in one connected platform.
          </p>
        </div>

        <div className="space-y-16">
          {featureGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
              <h2 className="text-2xl font-bold text-[var(--foreground)]">{group.title}</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)] mb-8">{group.desc}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.features.map((feat) => (
                  <div key={feat.name} className="p-5 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                    <div className="w-10 h-10 rounded-lg bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center mb-3">
                      <feat.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--foreground)]">{feat.name}</h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">{feat.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-10">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">Ready to see these features in action?</h2>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/guest"
              className="px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Try Guest Mode <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="px-6 py-3 border border-[var(--border)] text-[var(--foreground)] font-semibold rounded-lg hover:bg-[var(--accent)] transition-colors"
            >
              Explore live demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
