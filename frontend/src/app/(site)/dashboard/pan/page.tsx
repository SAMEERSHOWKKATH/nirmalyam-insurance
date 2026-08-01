import { CustomerShell } from "@/components/dashboard/customer-shell";

export default function PanPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">PAN Requests</h1>
      <form className="mt-6 grid max-w-lg gap-4 rounded-2xl border border-border bg-background p-6">
        <select className="rounded-xl border border-border bg-surface px-4 py-3 text-sm">
          <option>New PAN</option>
          <option>PAN Correction</option>
          <option>Duplicate PAN</option>
          <option>PAN-Aadhaar Linking Guidance</option>
        </select>
        <input
          placeholder="Existing PAN (if any)"
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Submit PAN Request
        </button>
      </form>
    </CustomerShell>
  );
}
