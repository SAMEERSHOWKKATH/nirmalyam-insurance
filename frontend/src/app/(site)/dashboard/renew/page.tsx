import { CustomerShell } from "@/components/dashboard/customer-shell";

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <div className="mt-6 rounded-2xl border border-border bg-background p-6">{children}</div>
    </CustomerShell>
  );
}

export default function RenewPage() {
  return (
    <Panel title="Renew Policy">
      <form className="grid max-w-lg gap-4">
        <select className="rounded-xl border border-border bg-surface px-4 py-3 text-sm">
          <option>Health Family Floater · POL-HI-8891</option>
          <option>Car Comprehensive · POL-VI-4412</option>
          <option>Term Life · POL-LI-2209</option>
        </select>
        <textarea
          rows={4}
          placeholder="Notes / preferred partner brand"
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Submit Renewal Request
        </button>
      </form>
    </Panel>
  );
}
