import { AdminShell } from "@/components/dashboard/admin-shell";

export default function AdminPanPage() {
  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-bold">PAN Services</h1>
      <ul className="mt-6 space-y-3 text-sm">
        {[
          "PAN-77 · New PAN · Submitted",
          "PAN-76 · Correction · Docs requested",
          "PAN-75 · Aadhaar linking guidance · Closed",
        ].map((r) => (
          <li key={r} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            {r}
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
