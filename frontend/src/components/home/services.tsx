"use client";

import Link from "next/link";
import {
  BookOpen,
  Briefcase,
  Car,
  CreditCard,
  HeartPulse,
  Landmark,
  Shield,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { FadeIn } from "@/components/ui/motion";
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

const portalColors: Record<string, string> = {
  "health-insurance": "#1aad8a",
  "vehicle-insurance": "#6b5b95",
  "life-insurance": "#1f3d7a",
  "passport-services": "#0d9488",
  "pan-card-services": "#f07a3a",
  "loan-advisory": "#2b7de9",
  "other-financial-services": "#e8a317",
};

export function ServicesSection() {
  const { t, serviceTitle, serviceDesc } = useLanguage();
  return (
    <section className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{t.servicesEyebrow}</p>
            <h2 className="section-title">{t.servicesTitle}</h2>
            <p className="mt-3 text-muted">{t.servicesSubtitle}</p>
          </div>
          <Button href="/services" variant="primary">
            {t.viewAllServices}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            const color = portalColors[service.slug] ?? "#1f3d7a";
            return (
              <FadeIn key={service.slug} delay={i * 0.06}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group glass block h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-secondary/30"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className="portal-circle h-14 w-14 group-hover:scale-105"
                      style={{ backgroundColor: color }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-secondary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">
                    {serviceTitle(service.slug, service.title)}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {serviceDesc(service.slug, service.description)}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.features.slice(0, 4).map((f) => (
                      <li
                        key={f}
                        className="rounded-full bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
