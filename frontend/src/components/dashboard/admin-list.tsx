import { AdminShell } from "@/components/dashboard/admin-shell";

const pages: Record<string, { title: string; items: string[] }> = {
  employees: {
    title: "Manage Employees",
    items: ["Meera S · Advisor · Claims", "Arun K · Advisor · Health", "Divya R · Ops · Docs"],
  },
  payments: {
    title: "Manage Payments",
    items: ["PAY-901 · ₹8,400 · Razorpay · Success", "PAY-874 · ₹9,850 · UPI · Success"],
  },
  documents: {
    title: "Manage Documents",
    items: ["KYC pack · CUS-101", "Claim docs · CL-1042", "Passport scan · PP-19"],
  },
  leads: {
    title: "Lead Management",
    items: ["WhatsApp lead · Health quote", "Web form · Loan advisory", "Call-in · Vehicle renewal"],
  },
  blogs: {
    title: "Manage Blogs",
    items: ["Health Insurance Tips · Published", "EMI Planning · Draft", "Passport Checklist · Published"],
  },
  testimonials: {
    title: "Manage Testimonials",
    items: ["Anjali Menon · 5★ · Verified", "Ramesh Krishnan · 5★ · Verified"],
  },
  faqs: {
    title: "Manage FAQs",
    items: ["Insurance category · 2 FAQs", "Claims category · 2 FAQs", "Passport category · 1 FAQ"],
  },
  notifications: {
    title: "Notifications",
    items: ["SMS gateway ready", "Email templates synced", "Push: renewal reminders scheduled"],
  },
  reports: {
    title: "Reports",
    items: ["Monthly revenue PDF", "Claims aging report", "Lead conversion funnel"],
  },
  audit: {
    title: "Audit Logs",
    items: [
      "admin@nirmalyam · updated claim CL-1042 · 10:12",
      "meera@nirmalyam · uploaded docs · 09:40",
      "system · Razorpay webhook · 08:55",
    ],
  },
};

export function makeAdminListPage(key: keyof typeof pages) {
  const page = pages[key];
  return function Page() {
    return (
      <AdminShell>
        <h1 className="font-display text-2xl font-bold">{page.title}</h1>
        <ul className="mt-6 space-y-3 text-sm">
          {page.items.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      </AdminShell>
    );
  };
}

export default function Placeholder() {
  return null;
}
