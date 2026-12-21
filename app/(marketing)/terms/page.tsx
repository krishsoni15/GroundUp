export const metadata = {
  title: "Terms of Service — GroundUp",
  description: "GroundUp Terms of Service and Software Usage Terms.",
};

export default function TermsPage() {
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
      <h1 className="text-3xl font-bold text-[var(--foreground)] mb-6">Terms of Service</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6">Last updated: September 1, 2026</p>
      <div className="space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">1. Terms</h2>
          <p>By accessing or using GroundUp, you agree to comply with these Terms of Service. If you do not agree, you must discontinue platform use.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">2. Workspace Responsibility</h2>
          <p>Workspace administrators are responsible for managing member access, assigned roles, and ensuring that company credentials remain confidential.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">3. Acceptable Use</h2>
          <p>Users must not attempt to bypass tenant security, access unauthorized workspace data, or introduce harmful software into the platform.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-2">4. Service Availability</h2>
          <p>We strive to ensure continuous uptime and operational performance for construction workflows.</p>
        </section>
      </div>
    </div>
  );
}
