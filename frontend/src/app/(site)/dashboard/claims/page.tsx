import { CustomerShell } from "@/components/dashboard/customer-shell";

const claims = [
  {
    id: "CL-1042",
    policy: "Car Comprehensive",
    stage: "Claim Submission",
    progress: 65,
    updated: "29 Jul 2026",
  },
];

export default function ClaimsTrackingPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Claims Tracking</h1>
      <div className="mt-6 space-y-4">
        {claims.map((c) => (
          <div key={c.id} className="rounded-2xl border border-border bg-background p-5">
            <div className="flex justify-between gap-3">
              <div>
                <p className="text-xs text-muted">{c.id}</p>
                <h2 className="font-semibold">{c.policy}</h2>
              </div>
              <span className="text-sm text-secondary">{c.stage}</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
              <div className="h-full rounded-full bg-secondary" style={{ width: `${c.progress}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted">Updated {c.updated}</p>
          </div>
        ))}
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Start New Claim Assistance
        </button>
      </div>
    </CustomerShell>
  );
}
