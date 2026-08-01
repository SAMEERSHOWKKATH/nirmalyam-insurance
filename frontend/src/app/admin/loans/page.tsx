import { AdminShell } from "@/components/dashboard/admin-shell";

export default function AdminLoansPage() {
  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-bold">Manage Loans</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              {["ID", "Customer", "Type", "Amount", "Status"].map((c) => (
                <th key={c} className="px-4 py-3">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["LN-44", "Ramesh K", "Business", "₹5,00,000", "Eligibility review"],
              ["LN-45", "Anjali M", "Education", "₹3,50,000", "Documents pending"],
            ].map((row) => (
              <tr key={row[0]} className="border-b border-white/5">
                {row.map((cell) => (
                  <td key={cell} className="px-4 py-3">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
