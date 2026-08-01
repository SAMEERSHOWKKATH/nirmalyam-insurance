"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AdminShell } from "@/components/dashboard/admin-shell";

const kpi = [
  { label: "Customers", value: "1,284" },
  { label: "Open Claims", value: "47" },
  { label: "Leads (30d)", value: "312" },
  { label: "Revenue (MTD)", value: "₹4.8L" },
];

const leads = [
  { name: "Mon", value: 22 },
  { name: "Tue", value: 28 },
  { name: "Wed", value: 19 },
  { name: "Thu", value: 35 },
  { name: "Fri", value: 31 },
  { name: "Sat", value: 24 },
  { name: "Sun", value: 14 },
];

const services = [
  { name: "Health", value: 42 },
  { name: "Vehicle", value: 28 },
  { name: "Life", value: 18 },
  { name: "Passport", value: 12 },
  { name: "Loans", value: 15 },
];

export default function AdminHomePage() {
  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-bold">Analytics Dashboard</h1>
      <p className="mt-1 text-sm text-white/60">Role-based overview · demo data</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpi.map((k) => (
          <div key={k.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/60">{k.label}</p>
            <p className="font-display mt-1 text-3xl font-bold text-accent">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="mb-4 font-semibold">Weekly Leads</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={leads}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16A34A" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0c1f33",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                  }}
                />
                <Area type="monotone" dataKey="value" stroke="#16A34A" fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="mb-4 font-semibold">Service Mix</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={services}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0c1f33",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="value" fill="#F59E0B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
