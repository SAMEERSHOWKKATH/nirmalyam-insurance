import { CustomerShell } from "@/components/dashboard/customer-shell";

export default function PassportPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Passport Requests</h1>
      <form className="mt-6 grid max-w-lg gap-4 rounded-2xl border border-border bg-background p-6">
        <select className="rounded-xl border border-border bg-surface px-4 py-3 text-sm">
          <option>New Passport</option>
          <option>Renewal</option>
          <option>Tatkal Guidance</option>
          <option>Appointment Assistance</option>
        </select>
        <textarea
          rows={4}
          placeholder="Notes / preferred appointment window"
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Submit Passport Request
        </button>
      </form>
    </CustomerShell>
  );
}
