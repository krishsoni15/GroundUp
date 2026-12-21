export const metadata = {
  title: "Privacy Policy — GroundUp",
  description: "GroundUp Privacy Policy and Data Handling Principles.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
      <h1 className="text-3xl font-bold text-[var(--foreground)] mb-6">Privacy Policy</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6">Last updated: September 1, 2026</p>
      <div className="space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">1. Overview</h2>
          <p>GroundUp (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) provides a construction management and procurement SaaS platform. This Privacy Policy explains how we collect, use, and safeguard information when you use our web application.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">2. Information We Collect</h2>
          <p>We collect account credentials (name, email, phone), workspace configurations, project metadata, material requests, purchase orders, vendor contacts, and uploaded document attachments necessary for software operation.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">3. How We Use Information</h2>
          <p>Information is strictly used to render software functionality, maintain multi-tenant authorization boundaries, send operational notifications, and improve service stability.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">4. Tenant Data Isolation</h2>
          <p>Your company data is isolated within your designated workspace. We do not sell or monetize tenant data or share it across organizational boundaries.</p>
        </section>
      </div>
    </div>
  );
}
