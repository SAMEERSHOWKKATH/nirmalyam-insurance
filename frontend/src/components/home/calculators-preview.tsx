"use client";

import { Calculator, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

const calculators = [
  "Health Insurance Premium Calculator",
  "Vehicle Insurance Calculator",
  "Life Insurance Calculator",
  "Loan EMI Calculator",
  "Eligibility Calculator",
];

export function CalculatorsPreview() {
  return (
    <section className="section-pad relative overflow-hidden bg-primary text-white">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative container-narrow">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Insurance Calculator
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
              Estimate Premiums, Cover & EMIs Instantly
            </h2>
            <p className="mt-4 text-white/75">
              Use our interactive calculators to plan coverage and loan affordability before
              you consult our advisors.
            </p>
            <Button href="/calculators" variant="accent" size="lg" className="mt-6">
              Open Calculators
              <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeIn>
          <div className="grid gap-3 sm:grid-cols-2">
            {calculators.map((name, i) => (
              <FadeIn key={name} delay={i * 0.06}>
                <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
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
