"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpenCheck,
  ClipboardList,
  CreditCard,
  FileStack,
  HelpCircle,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Newspaper,
  ScrollText,
  Shield,
  Users,
  UserCog,
  Wallet,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Analytics", icon: LayoutDashboard },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/requests", label: "Insurance Requests", icon: ClipboardList },
  { href: "/admin/claims", label: "Claims", icon: Shield },
  { href: "/admin/loans", label: "Loans", icon: Landmark },
  { href: "/admin/passport", label: "Passport", icon: BookOpenCheck },
  { href: "/admin/pan", label: "PAN Services", icon: CreditCard },
  { href: "/admin/employees", label: "Employees", icon: UserCog },
  { href: "/admin/payments", label: "Payments", icon: Wallet },
  { href: "/admin/documents", label: "Documents", icon: FileStack },
  { href: "/admin/leads", label: "Lead Management", icon: MessageSquareQuote },
  { href: "/admin/blogs", label: "Blogs", icon: Newspaper },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/audit", label: "Audit Logs", icon: ScrollText },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#071525] text-white">
      <div className="border-b border-white/10 bg-[#0b3c6d]/85 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/admin" className="font-display text-lg font-bold">
              Nirmalyam Admin
            </Link>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/70">
            <span className="rounded-full bg-secondary/20 px-2.5 py-1 text-xs text-emerald-300">
              Role: Admin
            </span>
            <Link href="/" className="hover:text-white">
              View site
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r border-white/10 bg-[#0c1f33] p-4 transition lg:static lg:z-0 lg:h-[calc(100vh-5rem)] lg:rounded-2xl lg:border",
            open ? "block" : "hidden lg:block"
          )}
        >
          <div className="mb-4 flex justify-between lg:hidden">
            <p className="font-semibold">Admin menu</p>
            <button onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="space-y-1">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                    active ? "bg-secondary text-white" : "text-white/75 hover:bg-white/5"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/login"
              className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Link>
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
