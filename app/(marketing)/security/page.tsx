import { ShieldCheck, Lock, Key, Users, FileText, Database } from "lucide-react";

export const metadata = {
  title: "Security — GroundUp Construction Management",
  description: "Learn about GroundUp's multi-tenant isolation, role-based access control, and data protection architecture.",
};

const pillars = [
  {
    icon: Lock,
    title: "Multi-Tenant Workspace Isolation",
    desc: "Every company operates in a dedicated, isolated workspace. Server-side queries enforce tenant scoping on every single operation.",
  },
  {
    icon: Users,
    title: "Granular Role-Based Access (RBAC)",
    desc: "Site Engineers, Managers, Purchase Officers, and Accounting staff only access features and records authorized for their role.",
  },
  {
    icon: Key,
    title: "Secure Session Management",
    desc: "Authentication uses standard JWT tokens stored in HTTP-only, SameSite cookies with server-side validation.",
  },
  {
    icon: FileText,
    title: "Immutable Audit Trails",
    desc: "Key procurement actions — approvals, PO creations, GRN updates — are logged with timestamped user activity history.",
  },
  {
    icon: Database,
    title: "Encrypted Transport & Storage",
    desc: "All network traffic is encrypted over TLS. Storage connections for uploaded attachments and documents are protected.",
  },
  {
    icon: ShieldCheck,
    title: "No Cross-Tenant Data Leaks",
    desc: "Switching workspaces resets cached application state on the client, ensuring clean context boundaries.",
  },
];

export default function SecurityPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Built with tenant security at the core
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            GroundUp is engineered to protect your construction company's proprietary pricing, vendor rates, and financial reports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center mb-4">
                <p.icon className="h-5 w-5" />
              </div>
              <h2 className="text-base font-bold text-[var(--foreground)] mb-2">{p.title}</h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
