"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone, Search, X, MessageCircle } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { LanguageToggle, useLanguage } from "@/components/language";
import { cn, TEL_URL, WHATSAPP_URL } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { t, navLabel } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const onHome = pathname === "/";
  const campaignTop = onHome && !scrolled && !open && !searchOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = NAV_LINKS.filter((l) =>
    navLabel(l.href, l.label).toLowerCase().includes(query.toLowerCase())
  );

  if (campaignTop) {
    return (
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="relative flex h-14 items-center px-3 sm:px-5">
          {/* Language — always top-left on mobile hero */}
          <div className="pointer-events-auto absolute left-3 top-1/2 -translate-y-1/2 sm:left-5">
            <LanguageToggle />
          </div>
          {/* Menu — always top-right */}
          <button
            className="pointer-events-auto absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-sm lg:hidden sm:right-5"
            aria-label={t.menu}
            onClick={() => setOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/10 bg-primary text-white shadow-lg shadow-primary/20 transition-all duration-300">
      <div className="container-narrow flex items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-bold ring-2 ring-highlight/40">
            NI
          </span>
          <span className="leading-tight">
            <span className="font-display block text-base font-bold sm:text-lg">
              {SITE.name}
            </span>
            <span className="hidden text-[11px] text-white/70 sm:block">{t.tagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition",
                pathname === link.href
                  ? "bg-white/15 text-white"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              )}
            >
              {navLabel(link.href, link.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={TEL_URL}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-3 py-1.5 md:flex"
            aria-label={`Call ${SITE.phone}`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-phone" />
            <span className="whitespace-nowrap text-sm font-bold text-phone">{SITE.phone}</span>
          </a>
          <button
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-full p-2 text-white/90 hover:bg-white/10"
          >
            <Search className="h-5 w-5" />
          </button>
          <LanguageToggle />
          <Button
            href="/contact"
            size="sm"
            variant="accent"
            className="hidden rounded-full sm:inline-flex"
          >
            {t.getHelp}
          </Button>
          <button
            className="rounded-full p-2 lg:hidden"
            aria-label={t.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="container-narrow mt-1 px-4 pb-3 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border-0 bg-white px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-highlight"
            />
            {query && (
              <ul className="mt-2 space-y-1">
                {searchResults.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      onClick={() => setSearchOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-white hover:bg-white/10"
                    >
                      {navLabel(r.href, r.label)}
                    </Link>
                  </li>
                ))}
                {searchResults.length === 0 && (
                  <li className="px-3 py-2 text-sm text-white/70">{t.searchEmpty}</li>
                )}
              </ul>
            )}
          </div>
        </div>
      )}

      {open && (
        <div className="border-t border-white/15 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                {navLabel(link.href, link.label)}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <Button href="/contact" onClick={() => setOpen(false)} className="rounded-full">
                {t.getFreeHelp}
              </Button>
              <Button href={WHATSAPP_URL} external variant="whatsapp" className="rounded-full">
                <MessageCircle className="h-4 w-4" />
                {t.whatsappUs}
              </Button>
              <a
                href={TEL_URL}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full py-2 text-sm font-bold text-phone"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">{SITE.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
