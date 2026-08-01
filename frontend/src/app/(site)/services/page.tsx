import type { Metadata } from "next";
import {
  BookOpen,
  Briefcase,
  Car,
  CreditCard,
  HeartPulse,
  Landmark,
  Shield,
  Check,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SERVICES } from "@/data/services";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Health, vehicle, life insurance, passport, PAN, loan advisory and more from Nirmalyam Insurance.",
};

const iconMap = {
  HeartPulse,
  Car,
  Shield,
  BookOpen,
  CreditCard,
  Landmark,
  Briefcase,
} as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Insurance & Financial Advisory Services"
        description="Comprehensive solutions for protection, documentation, and financial planning across Kerala."
      />
      <section className="section-pad bg-background">
        <div className="container-narrow space-y-10">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow-soft)] md:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-primary dark:text-white">
                        {service.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-muted">{service.description}</p>
                    </div>
                  </div>
                  <Button href="/contact" size="sm">
                    Enquire
                  </Button>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 rounded-xl bg-background px-3 py-2.5 text-sm"
                    >
                      <Check className="h-4 w-4 text-secondary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
