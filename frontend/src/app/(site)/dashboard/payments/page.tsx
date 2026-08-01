import { CustomerShell } from "@/components/dashboard/customer-shell";
import { Button } from "@/components/ui/button";

const payments = [
  { id: "PAY-901", date: "12 Jun 2026", amount: "₹8,400", for: "Health premium", method: "Razorpay" },
  { id: "PAY-874", date: "02 Mar 2026", amount: "₹9,850", for: "Vehicle renewal", method: "UPI" },
  { id: "PAY-811", date: "11 Jan 2026", amount: "₹6,250", for: "Term life", method: "Razorpay" },
];

export default function PaymentsPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Payment History</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-background">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-muted">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">For</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Receipt</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-b border-border/70">
                <td className="px-4 py-3">{p.id}</td>
                <td className="px-4 py-3">{p.date}</td>
                <td className="px-4 py-3 font-semibold">{p.amount}</td>
                <td className="px-4 py-3">{p.for}</td>
                <td className="px-4 py-3">{p.method}</td>
                <td className="px-4 py-3">
                  <Button size="sm" variant="ghost">
                    Download
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CustomerShell>
  );
}
