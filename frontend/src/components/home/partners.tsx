"use client";

import { PARTNERS } from "@/data/partners";
import { FadeIn } from "@/components/ui/motion";
import { useLanguage } from "@/components/language";

/** Distinct solid brand colors — high-contrast white text for clear readability */
const PARTNER_COLORS = [
  "#1f3d7a", // LIC — deep blue
  "#c41e3a", // HDFC Life — red
  "#f37a20", // ICICI Prudential — orange
  "#00a651", // SBI Life — green
  "#5b2c6f", // Max Life — purple
  "#004b87", // Bajaj Allianz — navy
  "#0d7377", // Tata AIA — teal
  "#e85d04", // ICICI Lombard — bright orange
  "#1a6fb5", // HDFC ERGO — blue
  "#d62828", // Star Health — red
  "#2a9d8f", // Care Health — teal
  "#7b2cbf", // Niva Bupa — violet
  "#111827", // ACKO — near black
  "#16a34a", // Go Digit — green
  "#0369a1", // Reliance General — sky blue
] as const;

export function PartnersSection() {
  const { t } = useLanguage();
  return (
    <section className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">{t.partnersEyebrow}</p>
          <h2 className="section-title">{t.partnersTitle}</h2>
          <p className="mt-3 text-sm text-muted">{t.partnersNote}</p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {PARTNERS.map((partner, i) => {
            const color = PARTNER_COLORS[i % PARTNER_COLORS.length];
            return (
              <FadeIn key={partner} delay={i * 0.03}>
                <div
                  className="flex h-24 items-center justify-center rounded-2xl px-3 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ backgroundColor: color }}
                >
                  <span className="font-display text-sm font-bold leading-snug text-white sm:text-base">
                    {partner}
                  </span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
