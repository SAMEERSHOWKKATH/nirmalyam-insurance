import { CustomerShell } from "@/components/dashboard/customer-shell";
import { Button } from "@/components/ui/button";

const policies = [
  {
    id: "POL-HI-8891",
    type: "Health Family Floater",
    insurer: "Star Health",
    premium: "₹18,400 / yr",
    status: "Active",
    expires: "18 Sep 2026",
  },
  {
    id: "POL-VI-4412",
    type: "Car Comprehensive",
    insurer: "HDFC ERGO",
    premium: "₹9,850 / yr",
    status: "Active",
    expires: "02 Mar 2027",
  },
  {
    id: "POL-LI-2209",
    type: "Term Life",
    insurer: "HDFC Life",
    premium: "₹12,200 / yr",
    status: "Active",
    expires: "11 Jan 2027",
  },
];

export default function PoliciesPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">My Policies</h1>
      <div className="mt-6 space-y-4">
        {policies.map((p) => (
          <div key={p.id} className="rounded-2xl border border-border bg-background p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted">{p.id}</p>
                <h2 className="font-display text-lg font-semibold">{p.type}</h2>
                <p className="text-sm text-muted">Partner brand: {p.insurer}</p>
              </div>
              <span className="rounded-full bg-secondary/15 px-3 py-1 text-xs font-semibold text-secondary">
                {p.status}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
              <span>Premium: {p.premium}</span>
              <span>Expires: {p.expires}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button href="/dashboard/renew" size="sm">
                Renew
              </Button>
              <Button href="/dashboard/documents" size="sm" variant="ghost">
                Documents
              </Button>
              <Button href="/dashboard/payments" size="sm" variant="ghost">
                Download Receipt
              </Button>
            </div>
          </div>
        ))}
      </div>
    </CustomerShell>
  );
}
