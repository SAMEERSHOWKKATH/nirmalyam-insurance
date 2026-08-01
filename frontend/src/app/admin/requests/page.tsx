import { AdminShell } from "@/components/dashboard/admin-shell";

function TablePage({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: string[];
  rows: string[][];
}) {
  return (
    <AdminShell>
      <h1 className="font-display mb-4 text-2xl font-bold">{title}</h1>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              {columns.map((c) => (
                <th key={c} className="px-4 py-3">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-white/5">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-3">
                    {cell}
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

export default function AdminRequestsPage() {
  return (
    <TablePage
      title="Insurance Requests"
      columns={["ID", "Customer", "Type", "Partner Interest", "Status"]}
      rows={[
        ["REQ-220", "Vijay Kumar", "Health", "Niva Bupa", "New"],
        ["REQ-221", "Asha Nair", "Life", "LIC", "In progress"],
        ["REQ-222", "Suresh P", "Vehicle", "ACKO", "Quoted"],
      ]}
    />
  );
}
