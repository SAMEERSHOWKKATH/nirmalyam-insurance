"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/page-hero";
import {
  EmiCalculator,
  EligibilityCalculator,
  HealthCalculator,
  LifeCalculator,
  VehicleCalculator,
} from "@/components/calculators/calculators";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "health", label: "Health Premium", component: HealthCalculator },
  { id: "vehicle", label: "Vehicle", component: VehicleCalculator },
  { id: "life", label: "Life Cover", component: LifeCalculator },
  { id: "emi", label: "Loan EMI", component: EmiCalculator },
  { id: "eligibility", label: "Eligibility", component: EligibilityCalculator },
] as const;

export default function CalculatorsPage() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("health");
  const Active = tabs.find((t) => t.id === active)!.component;

  return (
    <>
      <PageHero
        eyebrow="Calculators"
        title="Insurance & Loan Calculators"
        description="Get indicative estimates for premiums, cover, EMI, and eligibility before consulting our advisors."
      />
      <section className="section-pad bg-background">
        <div className="container-narrow">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-medium transition",
                  active === tab.id
                    ? "bg-primary text-white"
                    : "bg-surface text-muted hover:bg-primary/5"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-8 max-w-xl rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow-soft)]">
            <Active />
          </div>
        </div>
      </section>
    </>
  );
}
