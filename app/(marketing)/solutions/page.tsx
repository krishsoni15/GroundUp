import Link from "next/link";
import { Building2, HardHat, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Solutions — GroundUp Construction Management",
  description: "GroundUp solutions for Builders, General Contractors, EPC Firms, and Subcontractors.",
};

const solutions = [
  {
    icon: Building2,
    title: "Builders & Real Estate Developers",
    desc: "Streamline multi-project procurement, track budgets against BOQs, and get complete visibility across sites.",
    points: [
      "Centralized purchasing across multiple housing projects",
      "Executive spend dashboards and budget variance alerts",
      "Vendor performance and pricing analytics",
    ],
  },
  {
    icon: HardHat,
    title: "General Contractors & Infra Firms",
    desc: "Empower site engineers to request materials quickly while giving managers strict approval and PO controls.",
    points: [
      "Fast site-to-office request approval pipeline",
      "Delivery tracking with GRN and photo verification",
      "Warehouse and site stock level monitoring",
    ],
  },
  {
    icon: ShieldCheck,
    title: "EPC & Interior Subcontractors",
    desc: "Manage high-turnover materials, specialized vendor quotes, and tight delivery timelines with ease.",
    points: [
      "Side-by-side cost comparison for specialized items",
      "Quick PO generation and PDF sharing",
      "Role-based security for project managers and accounting",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Tailored solutions for every construction team
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Whether you manage residential developments, commercial infrastructure, or interior fit-outs, GroundUp adapts to your operational workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((sol) => (
            <div key={sol.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center mb-6">
                  <sol.icon className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">{sol.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">{sol.desc}</p>
                <ul className="space-y-3 mb-8">
                  {sol.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--foreground)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/guest"
                className="w-full py-2.5 px-4 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-medium text-center text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                Explore Guest Mode <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
