"use client";

import { Calculator, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language";

const calculators = [
  "Health Insurance Premium Calculator",
  "Vehicle Insurance Calculator",
  "Life Insurance Calculator",
  "Loan EMI Calculator",
  "Eligibility Calculator",
];

export function CalculatorsPreview() {
  const { t } = useLanguage();
  return (
    <section className="section-pad relative overflow-hidden bg-primary text-white">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative container-narrow">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-highlight">
              {t.calcEyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">{t.calcTitle}</h2>
            <p className="mt-4 text-white/75">{t.calcSubtitle}</p>
            <Button href="/calculators" variant="accent" size="lg" className="mt-6">
              {t.openCalculators}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeIn>
          <div className="grid gap-3 sm:grid-cols-2">
            {calculators.map((name, i) => (
              <FadeIn key={name} delay={i * 0.06}>
                <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <span className="portal-circle mt-0.5 h-9 w-9 shrink-0 bg-accent text-slate-900">
                    <Calculator className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-medium">{name}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
