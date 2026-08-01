import { CustomerShell } from "@/components/dashboard/customer-shell";

export default function DocumentsPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Document Upload</h1>
      <div className="mt-6 rounded-2xl border border-dashed border-primary/30 bg-background p-8 text-center">
        <p className="font-medium">Drag & drop files or click to upload</p>
        <p className="mt-1 text-sm text-muted">PDF, JPG, PNG up to 10MB · KYC, policy, claim docs</p>
        <input type="file" className="mx-auto mt-4 block text-sm" multiple />
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        <li className="rounded-xl border border-border bg-background px-4 py-3">Aadhaar_front.pdf · uploaded</li>
        <li className="rounded-xl border border-border bg-background px-4 py-3">Policy_health_2025.pdf · uploaded</li>
      </ul>
    </CustomerShell>
  );
}
