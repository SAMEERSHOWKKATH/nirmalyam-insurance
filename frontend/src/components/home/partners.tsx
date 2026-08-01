"use client";

import { PARTNERS } from "@/data/partners";
import { FadeIn } from "@/components/ui/motion";

export function PartnersSection() {
  return (
    <section className="section-pad bg-background">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Partners
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-primary dark:text-white md:text-4xl">
            Insurance Partners
          </h2>
          <p className="mt-3 text-sm text-muted">
            Partner brands shown for advisory comparison only — not ownership or official
            affiliation.
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {PARTNERS.map((partner, i) => (
            <FadeIn key={partner} delay={i * 0.03}>
              <div className="flex h-24 items-center justify-center rounded-2xl border border-border bg-surface px-3 text-center shadow-[var(--shadow-soft)] transition hover:border-primary/30 hover:shadow-md">
                <span className="font-display text-sm font-semibold text-primary dark:text-white">
                  {partner}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
