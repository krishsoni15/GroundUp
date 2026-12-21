import Link from "next/link";
import { GroundUpLogo } from "@/components/brand/groundup-logo";
import { ArrowRight, ShieldCheck, Building2, Users } from "lucide-react";

export const metadata = {
  title: "About — GroundUp Construction Management",
  description: "Learn about GroundUp's mission to modernize construction operations and procurement.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex justify-center mb-6">
            <GroundUpLogo variant="full" size={32} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Building software for the people who build everything else
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            GroundUp was created to solve the real operational friction construction companies face every day on the site and in the office.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center mx-auto mb-4">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">Construction First</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              We build tools tailored to real job site workflows, not generic corporate office project software.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">Clarity & Trust</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Every request, quote, purchase order, and delivery note is logged with digital auditability.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">Role Alignment</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Connecting site engineers, project managers, purchase officers, and accounting without friction.
            </p>
          </div>
        </div>

        <div className="text-center bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-10 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">Get in touch with our team</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Have questions about how GroundUp fits your company?</p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
