import { CustomerShell } from "@/components/dashboard/customer-shell";
import { Bell, FileText, Shield, Wallet } from "lucide-react";
import Link from "next/link";

const cards = [
  { label: "Active Policies", value: "3", icon: Shield, href: "/dashboard/policies" },
  { label: "Open Claims", value: "1", icon: FileText, href: "/dashboard/claims" },
  { label: "Payments", value: "₹24,500", icon: Wallet, href: "/dashboard/payments" },
  { label: "Notifications", value: "5", icon: Bell, href: "/dashboard/notifications" },
];

export default function DashboardPage() {
  return (
    <CustomerShell>
      <div>
        <h1 className="font-display text-2xl font-bold text-primary dark:text-white">
          Customer Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage policies, claims, documents, and service requests.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="rounded-2xl border border-border bg-background p-5 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
            >
              <c.icon className="h-5 w-5 text-secondary" />
              <p className="mt-3 text-sm text-muted">{c.label}</p>
              <p className="font-display text-2xl font-bold">{c.value}</p>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-5">
            <h2 className="font-semibold">Recent activity</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>Health policy renewal reminder · due in 18 days</li>
              <li>Vehicle claim #CL-1042 · under review</li>
              <li>Passport request · appointment guidance sent</li>
              <li>Payment receipt · ₹8,400 downloaded</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <h2 className="font-semibold">Quick actions</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                ["/dashboard/renew", "Renew Policy"],
                ["/dashboard/claims", "Track Claim"],
                ["/dashboard/documents", "Upload Document"],
                ["/dashboard/support", "Raise Ticket"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-xl bg-primary/5 px-3 py-3 text-sm font-medium text-primary hover:bg-primary/10 dark:bg-white/5 dark:text-white"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CustomerShell>
  );
}
