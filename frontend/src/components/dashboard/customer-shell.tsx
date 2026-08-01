"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CreditCard,
  FileText,
  FolderUp,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Receipt,
  RefreshCw,
  Settings,
  Shield,
  Ticket,
  X,
  BookOpen,
  Landmark,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { clearSession } from "@/lib/auth";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/policies", label: "My Policies", icon: Shield },
  { href: "/dashboard/renew", label: "Renew Policy", icon: RefreshCw },
  { href: "/dashboard/claims", label: "Claims Tracking", icon: FileText },
  { href: "/dashboard/documents", label: "Documents", icon: FolderUp },
  { href: "/dashboard/loans", label: "Loan Requests", icon: Landmark },
  { href: "/dashboard/passport", label: "Passport Requests", icon: BookOpen },
  { href: "/dashboard/pan", label: "PAN Requests", icon: CreditCard },
  { href: "/dashboard/payments", label: "Payment History", icon: Receipt },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/support", label: "Support Tickets", icon: Ticket },
  { href: "/dashboard/settings", label: "Profile Settings", icon: Settings },
];

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface pt-20">
      <div className="container-narrow flex gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto border-r border-border bg-background p-4 pt-24 transition lg:static lg:z-0 lg:block lg:h-fit lg:rounded-2xl lg:border lg:pt-4",
            open ? "block" : "hidden lg:block"
          )}
        >
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <p className="font-semibold">Menu</p>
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
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-primary text-white"
                      : "text-foreground/80 hover:bg-primary/5"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/"
              onClick={() => clearSession()}
              className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Link>
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm"
            >
              <Menu className="h-4 w-4" />
              Dashboard menu
            </button>
            <Link href="/dashboard/support" className="text-sm text-primary">
              <HelpCircle className="inline h-4 w-4" /> Help
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
