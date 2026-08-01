import { CustomerShell } from "@/components/dashboard/customer-shell";

export default function SettingsPage() {
  return (
    <CustomerShell>
      <h1 className="font-display text-2xl font-bold">Profile Settings</h1>
      <form className="mt-6 grid max-w-lg gap-4 rounded-2xl border border-border bg-background p-6">
        <input defaultValue="Asha Nair" className="rounded-xl border border-border bg-surface px-4 py-3 text-sm" />
        <input defaultValue="asha@example.com" type="email" className="rounded-xl border border-border bg-surface px-4 py-3 text-sm" />
        <input defaultValue="+91 98765 43210" className="rounded-xl border border-border bg-surface px-4 py-3 text-sm" />
        <select className="rounded-xl border border-border bg-surface px-4 py-3 text-sm" defaultValue="en">
          <option value="en">Language: English</option>
          <option value="ml">Language: Malayalam</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultChecked /> Email notifications
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultChecked /> SMS notifications
        </label>
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">
          Save Settings
        </button>
      </form>
    </CustomerShell>
  );
}
