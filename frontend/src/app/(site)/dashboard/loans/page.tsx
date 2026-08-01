import { CustomerShell } from "@/components/dashboard/customer-shell";

function RequestPage({
  title,
  placeholder,
}: {
  title: string;
  placeholder: string;
}) {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <form className="mt-6 grid max-w-lg gap-4 rounded-2xl border border-border bg-background p-6">
        <input
          placeholder={placeholder}
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <textarea
          rows={4}
          placeholder="Additional details"
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm"
        />
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Submit Request
        </button>
      </form>
    </CustomerShell>
  );
}

export default function LoansPage() {
  return <RequestPage title="Loan Requests" placeholder="Loan type (Personal / Home / Education...)" />;
}
