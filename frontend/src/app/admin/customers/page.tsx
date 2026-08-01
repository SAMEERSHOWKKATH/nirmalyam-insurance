import { AdminShell } from "@/components/dashboard/admin-shell";

type Row = Record<string, string>;

function AdminTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: string[];
  rows: Row[];
}) {
  return (
    <AdminShell>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <button className="rounded-xl bg-secondary px-4 py-2 text-sm font-semibold">
          Add / Export
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              {columns.map((c) => (
                <th key={c} className="px-4 py-3 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                {columns.map((c) => (
                  <td key={c} className="px-4 py-3">
                    {row[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

export default function AdminCustomersPage() {
  return (
    <AdminTable
      title="Manage Customers"
      columns={["ID", "Name", "Phone", "Policies", "Status"]}
      rows={[
        { ID: "CUS-101", Name: "Anjali Menon", Phone: "+91 98xxx", Policies: "2", Status: "Active" },
        { ID: "CUS-102", Name: "Ramesh Krishnan", Phone: "+91 97xxx", Policies: "3", Status: "Active" },
        { ID: "CUS-103", Name: "Fathima Nizar", Phone: "+91 96xxx", Policies: "1", Status: "Pending KYC" },
      ]}
    />
  );
}
