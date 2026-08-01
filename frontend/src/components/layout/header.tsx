"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Menu,
  Moon,
  Phone,
  Search,
  Sun,
  X,
  MessageCircle,
} from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/language";
import { ColorPresetToggle } from "@/components/theme-presets";
import { cn, TEL_URL, WHATSAPP_URL } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const onHome = pathname === "/";
  const lightNav = onHome && !scrolled && !open && !searchOpen;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = NAV_LINKS.filter((l) =>
    l.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open || searchOpen || !onHome
          ? "glass border-b border-border/60 py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container-narrow flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white shadow-lg shadow-primary/30">
            NI
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "font-display block text-base font-bold sm:text-lg",
                lightNav ? "text-white" : "text-primary dark:text-white"
              )}
            >
              {SITE.name}
            </span>
            <span
              className={cn(
                "hidden text-[11px] sm:block",
                lightNav ? "text-white/75" : "text-muted"
              )}
            >
              Easy help · Trusted advice
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                lightNav
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-foreground/80 hover:bg-primary/5 hover:text-primary dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className={cn(
              "rounded-xl p-2",
              lightNav ? "text-white/90 hover:bg-white/10" : "text-foreground/70 hover:bg-primary/5 dark:hover:bg-white/10"
            )}
          >
            <Search className="h-5 w-5" />
          </button>
          <div className={cn(lightNav && "[&_button]:text-white/90")}>
            <LanguageToggle />
          </div>
          <div className={cn(lightNav && "[&_button]:text-white/90")}>
            <ColorPresetToggle />
          </div>
          {mounted && (
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn(
                "rounded-xl p-2",
                lightNav ? "text-white/90 hover:bg-white/10" : "text-foreground/70 hover:bg-primary/5 dark:hover:bg-white/10"
              )}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          )}
          <Button
            href="/contact"
            size="sm"
            variant={lightNav ? "accent" : "primary"}
            className="hidden sm:inline-flex"
          >
            Get Help
          </Button>
          <Button href="/login" size="sm" variant="ghost" className={cn("hidden md:inline-flex", lightNav && "text-white hover:bg-white/10")}>
            Login
          </Button>
          <button
            className={cn("rounded-xl p-2 lg:hidden", lightNav ? "text-white" : "")}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="container-narrow mt-3 px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-2xl p-3">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages, services..."
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-secondary"
            />
            {query && (
              <ul className="mt-2 space-y-1">
                {searchResults.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      onClick={() => setSearchOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-primary/5"
                    >
                      {r.label}
                    </Link>
                  </li>
                ))}
                {searchResults.length === 0 && (
                  <li className="px-3 py-2 text-sm text-muted">No pages found. Try Contact or Services.</li>
                )}
              </ul>
            )}
          </div>
        </div>
      )}

      {open && (
        <div className="glass mt-2 border-t border-border/50 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-primary/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <Button href="/contact" onClick={() => setOpen(false)}>
                Get Free Help
              </Button>
              <Button href={WHATSAPP_URL} external variant="whatsapp">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </Button>
              <Button href={TEL_URL} external variant="ghost">
                <Phone className="h-4 w-4" />
                {SITE.phone}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
