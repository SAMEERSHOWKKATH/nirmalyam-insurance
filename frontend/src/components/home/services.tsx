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

const iconMap = {
  HeartPulse,
  Car,
  Shield,
  BookOpen,
  CreditCard,
  Landmark,
  Briefcase,
} as const;

export function ServicesSection() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
              Our Services
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-primary dark:text-white md:text-4xl">
              Insurance & Financial Solutions
            </h2>
            <p className="mt-3 text-muted">
              Pick a service below — we’ll guide you step by step in simple language.
            </p>
          </div>
          <Button href="/services" variant="primary">
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Button>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <FadeIn key={service.slug} delay={i * 0.06}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group glass block h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-secondary/30"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-secondary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{service.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.features.slice(0, 4).map((f) => (
                      <li
                        key={f}
                        className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary dark:bg-white/10 dark:text-white/80"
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
