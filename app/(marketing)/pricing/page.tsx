import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Pricing — GroundUp Construction Management",
  description: "Simple, transparent pricing plans for construction companies of all sizes.",
};

const plans = [
  {
    name: "Starter",
    desc: "For independent contractors and single-site teams getting started.",
    cta: "Start Free Trial",
    features: [
      "Up to 5 team members",
      "1 active project site",
      "Material requests & manager approvals",
      "Standard PO PDF exports",
      "Basic inventory tracking",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    desc: "For growing builders and contractors managing multiple sites.",
    cta: "Start Free Trial",
    features: [
      "Up to 25 team members",
      "Unlimited active project sites",
      "Full vendor cost comparison workflow",
      "GRN & delivery challan tracking",
      "Multi-location warehouse stock",
      "Spend analytics & BOQ tracking",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    desc: "For large construction enterprises, EPC firms, and infra companies.",
    cta: "Talk to Sales",
    features: [
      "Unlimited team members",
      "Unlimited projects & sites",
      "Custom role-based permissions (RBAC)",
      "Dedicated account manager",
      "Custom ERP integration options",
      "SLA & training support",
    ],
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Simple, predictable plans for construction teams
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Start with our free trial. Upgrade as your project portfolio and team grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 flex flex-col justify-between ${
                plan.highlighted
                  ? "border-[var(--primary)] bg-[var(--surface)] shadow-lg ring-1 ring-[var(--primary)]/20"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
            >
              <div>
                {plan.highlighted && (
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-[var(--accent)] text-[var(--primary)] rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h2 className="text-xl font-bold text-[var(--foreground)]">{plan.name}</h2>
                <p className="text-sm text-[var(--text-secondary)] mt-2 mb-6">{plan.desc}</p>
                <div className="py-4 border-t border-b border-[var(--border)] mb-6">
                  <span className="text-sm font-medium text-[var(--muted-foreground)]">Custom quotes & monthly options available</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--foreground)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={plan.cta === "Talk to Sales" ? "/contact" : "/signup"}
                className={`w-full py-3 px-4 rounded-lg font-semibold text-center text-sm transition-all flex items-center justify-center gap-2 ${
                  plan.highlighted
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
                    : "border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--accent)]"
                }`}
              >
                {plan.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
