import { AdminShell } from "@/components/dashboard/admin-shell";

function SimpleAdmin({ title, rows }: { title: string; rows: string[] }) {
  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <ul className="mt-6 space-y-3">
        {rows.map((r) => (
          <li key={r} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            {r}
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}

export default function AdminClaimsPage() {
  return (
    <SimpleAdmin
      title="Manage Claims"
      rows={[
        "CL-1042 · Vehicle · Submission · Assigned: Meera",
        "CL-1038 · Health · Document collection · Assigned: Arun",
        "CL-1031 · Health · Settlement support · Assigned: Meera",
      ]}
    />
  );
}
