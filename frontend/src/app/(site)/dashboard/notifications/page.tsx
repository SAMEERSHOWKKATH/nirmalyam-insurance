import { CustomerShell } from "@/components/dashboard/customer-shell";

const notes = [
  { title: "Renewal reminder", body: "Health policy POL-HI-8891 renews in 18 days.", time: "2h ago" },
  { title: "Claim update", body: "Claim CL-1042 moved to submission stage.", time: "1d ago" },
  { title: "Document received", body: "Passport request documents verified.", time: "3d ago" },
];

export default function NotificationsPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Notifications</h1>
      <div className="mt-6 space-y-3">
        {notes.map((n) => (
          <div key={n.title} className="rounded-2xl border border-border bg-background p-4">
            <div className="flex justify-between gap-3">
              <h2 className="font-semibold">{n.title}</h2>
              <span className="text-xs text-muted">{n.time}</span>
            </div>
            <p className="mt-1 text-sm text-muted">{n.body}</p>
          </div>
        ))}
      </div>
    </CustomerShell>
  );
}
