import Link from "next/link";
import { ArrowRight, ClipboardList, CheckCircle2, Layers, FileText, Truck, Warehouse } from "lucide-react";

export const metadata = {
  title: "How It Works — GroundUp Construction Management",
  description: "Learn how GroundUp connects site material requests, manager approvals, vendor comparison, PO generation, and delivery tracking.",
};

const steps = [
  {
    step: "01",
    title: "Site Request",
    desc: "Site engineers identify material shortages and submit a digital request directly from mobile or desktop with photos, specs, and urgency.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Manager Approval",
    desc: "Project managers review pending requests, check project BOQ budgets, and approve, reject, or request query revisions.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Vendor Cost Comparison",
    desc: "Purchase officers invite vendor quotes, enter item rates, and generate side-by-side cost comparisons for final approval.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Purchase Order Generation",
    desc: "Once a vendor is selected, GroundUp automatically generates an official branded Purchase Order ready for digital dispatch.",
    icon: FileText,
  },
  {
    step: "05",
    title: "Delivery & GRN Verification",
    desc: "When materials arrive at the site, the site team verifies delivery challans, uploads photo proof, and creates a Goods Receipt Note.",
    icon: Truck,
  },
  {
    step: "06",
    title: "Inventory Update & Analytics",
    desc: "Stock balances update automatically across warehouses and project sites, reflecting real-time project costs and inventory levels.",
    icon: Warehouse,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            From site request to warehouse stock in 6 simple steps
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            GroundUp replaces informal WhatsApp messages and lost Excel sheets with a transparent, audit-ready procurement workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((st) => (
            <div key={st.step} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center font-bold">
                  <st.icon className="h-5 w-5" />
                </div>
                <span className="text-2xl font-bold text-[var(--muted-foreground)] opacity-40">{st.step}</span>
              </div>
              <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">{st.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-10 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">Experience the workflow live</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Explore GroundUp as a Site Engineer, Manager, Purchase Officer, or Accounting without creating an account.</p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/demo"
              className="px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Try Interactive Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
