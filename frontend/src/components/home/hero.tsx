"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Car,
  Check,
  CreditCard,
  HeartPulse,
  Landmark,
  Phone,
  Shield,
  X,
} from "lucide-react";
import { ALSO_SEE, SERVICE_PORTALS, getServiceBySlug } from "@/data/product-portals";
import { SITE } from "@/lib/constants";
import { TEL_URL } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language";

const iconMap = {
  HeartPulse,
  Car,
  Shield,
  BookOpen,
  CreditCard,
  Landmark,
  Briefcase,
} as const;

const ALSO_KEYS = ["alsoClaims", "alsoCalculators", "alsoContact"] as const;

export function HeroSection() {
  const { t, serviceLabel, serviceTitle, serviceDesc } = useLanguage();
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const titleId = useId();
  const activeService = activeSlug ? getServiceBySlug(activeSlug) : null;
  const activePortal = SERVICE_PORTALS.find((p) => p.slug === activeSlug);
  const ActiveIcon = activePortal
    ? iconMap[activePortal.icon as keyof typeof iconMap]
    : null;

  useEffect(() => {
    if (!activeSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSlug(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeSlug]);

  return (
    <section className="campaign-hero relative min-h-[100svh] overflow-hidden text-white">
      <Image
        src="/images/hero-family.jpg"
        alt=""
        fill
        priority
        className="object-cover object-[center_30%]"
        sizes="100vw"
      />
      <div className="campaign-hero-overlay absolute inset-0" aria-hidden />

      <div className="relative z-10 flex min-h-[100svh] flex-col px-4 pb-10 pt-8 sm:px-6 sm:pt-10 lg:px-10">
        {/* Clear space under fixed language/menu controls on mobile */}
        <div className="mx-auto flex w-full max-w-6xl items-start justify-between gap-3 pt-12 sm:gap-6 sm:pt-2 lg:pt-0">
          <div className="min-w-0 flex-1 leading-tight pr-2">
            <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {SITE.name}
            </p>
            <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
              {t.taglineLocation}
            </p>
          </div>
          <a
            href={TEL_URL}
            className="shrink-0 text-right transition hover:opacity-90"
            aria-label={`Call ${SITE.phone}`}
          >
            <span className="flex items-center justify-end gap-1.5 whitespace-nowrap font-display text-base font-bold leading-none text-[#7CFF6B] sm:text-xl md:text-2xl">
              <Phone className="hidden h-5 w-5 shrink-0 sm:block" />
              <span className="whitespace-nowrap">{SITE.phone}</span>
            </span>
            <span className="mt-1 block whitespace-nowrap text-[10px] uppercase tracking-wider text-white/70 sm:text-xs">
              {t.tollFree}
            </span>
          </a>
        </div>

        <div className="mx-auto mt-8 max-w-4xl flex-1 text-center sm:mt-10 md:mt-12">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem]"
          >
            {t.heroTitleBefore}{" "}
            <span className="font-extrabold">{t.heroTitleAfter}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mx-auto mt-3 max-w-2xl text-sm text-white/90 sm:text-base md:text-lg"
          >
            {t.heroSubtitle}
          </motion.p>

          {/* Only real services */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mx-auto mt-8 grid max-w-3xl grid-cols-3 justify-items-center gap-x-4 gap-y-6 sm:mt-10 sm:grid-cols-4 sm:gap-x-6 md:grid-cols-4 lg:max-w-4xl lg:grid-cols-7 lg:gap-x-4"
          >
            {SERVICE_PORTALS.map((portal, i) => {
              const Icon = iconMap[portal.icon as keyof typeof iconMap];
              const selected = activeSlug === portal.slug;
              return (
                <motion.div
                  key={portal.slug}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.28 + i * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveSlug(portal.slug)}
                    className="group relative flex flex-col items-center outline-none"
                    aria-expanded={selected}
                    aria-controls={selected ? titleId : undefined}
                  >
                    {portal.badge && (
                      <span className="absolute -right-1 -top-1 z-20 rounded-full bg-amber-400 px-1.5 py-0.5 text-[8px] font-bold uppercase text-slate-900 shadow sm:text-[9px]">
                        {t.popular}
                      </span>
                    )}
                    <span
                      className="relative flex h-[4.75rem] w-[4.75rem] flex-col items-center justify-center rounded-full text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)] group-focus-visible:ring-2 group-focus-visible:ring-white/80 sm:h-[5.75rem] sm:w-[5.75rem] md:h-[6.25rem] md:w-[6.25rem]"
                      style={{
                        backgroundColor: portal.color,
                        boxShadow: selected
                          ? `0 0 0 3px #fff, 0 0 0 6px ${portal.color}`
                          : undefined,
                      }}
                    >
                      <Icon className="mb-0.5 h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" strokeWidth={1.75} />
                      <span className="px-1 text-center text-[9px] font-semibold leading-tight sm:text-[10px] md:text-[11px]">
                        {serviceLabel(portal.slug, portal.label)}
                      </span>
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mx-auto mt-8 flex w-full max-w-6xl flex-wrap items-center gap-2 sm:mt-10"
        >
          <span className="text-sm font-medium text-white/85">{t.alsoSee}</span>
          {ALSO_SEE.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow transition hover:brightness-110 sm:text-sm"
              style={{ backgroundColor: item.color }}
            >
              {t[ALSO_KEYS[i]]}
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Service details panel on this page */}
      <AnimatePresence>
        {activeService && activePortal && ActiveIcon && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
              aria-label={t.close}
              onClick={() => setActiveSlug(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative z-10 max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white text-foreground shadow-2xl sm:rounded-3xl"
            >
              <div
                className="flex items-start gap-4 px-5 pb-4 pt-5 sm:px-6"
                style={{ borderBottom: `4px solid ${activePortal.color}` }}
              >
                <span
                  className="portal-circle h-14 w-14 shrink-0"
                  style={{ backgroundColor: activePortal.color }}
                >
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1 text-left">
                  <h2 id={titleId} className="font-display text-xl font-bold text-primary sm:text-2xl">
                    {serviceTitle(activeService.slug, activeService.title)}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {serviceDesc(activeService.slug, activeService.description)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSlug(null)}
                  className="rounded-full p-2 text-muted hover:bg-surface hover:text-foreground"
                  aria-label={t.close}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-5 py-5 sm:px-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {t.whatsIncluded}
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {activeService.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 rounded-xl bg-surface px-3 py-2.5 text-sm text-foreground"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: activePortal.color }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <Button href="/contact" size="lg" className="flex-1">
                    {t.enquireNow}
                  </Button>
                  <Button href={TEL_URL} external variant="secondary" size="lg" className="flex-1">
                    <Phone className="h-4 w-4" />
                    {t.callUs}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
