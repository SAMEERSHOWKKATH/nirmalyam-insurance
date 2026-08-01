import { AdminShell } from "@/components/dashboard/admin-shell";

export default function AdminPassportPage() {
  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-bold">Passport Requests</h1>
      <ul className="mt-6 space-y-3 text-sm">
        {[
          "PP-19 · New passport · Appointment guidance · Open",
          "PP-18 · Renewal · Tatkal · In progress",
          "PP-17 · Status tracking · Closed",
        ].map((r) => (
          <li key={r} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            {r}
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
