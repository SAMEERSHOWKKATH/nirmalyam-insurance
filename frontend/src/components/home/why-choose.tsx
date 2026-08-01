"use client";

import {
  Award,
  Eye,
  Files,
  Handshake,
  Headphones,
  Target,
  Wallet,
  Zap,
} from "lucide-react";
import { WHY_CHOOSE } from "@/data/services";
import { FadeIn } from "@/components/ui/motion";

const iconMap = {
  Award,
  Target,
  Zap,
  Wallet,
  Handshake,
  Eye,
  Headphones,
  Files,
} as const;

export function WhyChooseSection() {
  return (
    <section className="section-pad bg-background">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Why Choose Us
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-primary dark:text-white md:text-4xl">
            Why Choose Nirmalyam Insurance
          </h2>
          <p className="mt-4 text-muted">
            Clear guidance, quick help, and support you can understand — from first consultation
            to claim settlement.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <FadeIn key={item.title} delay={i * 0.05}>
                <article className="group h-full rounded-2xl border border-border bg-surface/80 p-6 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-secondary group-hover:text-white dark:bg-white/10 dark:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
