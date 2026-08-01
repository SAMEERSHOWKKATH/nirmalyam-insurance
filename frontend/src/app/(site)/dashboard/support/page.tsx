import { CustomerShell } from "@/components/dashboard/customer-shell";

export default function SupportPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Support Tickets</h1>
      <form className="mt-6 grid max-w-lg gap-4 rounded-2xl border border-border bg-background p-6">
        <input
          placeholder="Subject"
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <select className="rounded-xl border border-border bg-surface px-4 py-3 text-sm">
          <option>Policy</option>
          <option>Claim</option>
          <option>Payment</option>
          <option>Passport / PAN</option>
          <option>Other</option>
        </select>
        <textarea
          rows={5}
          placeholder="Describe your issue"
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Create Ticket
        </button>
      </form>
      <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-sm">
        <p className="font-medium">TKT-332 · Payment receipt not received</p>
        <p className="text-muted">Status: Open · Created 20 Jul 2026</p>
      </div>
    </CustomerShell>
  );
}
