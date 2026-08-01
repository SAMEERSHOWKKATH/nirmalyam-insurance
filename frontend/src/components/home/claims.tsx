"use client";

import { CheckCircle2, ClipboardList, FileCheck2, Handshake } from "lucide-react";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "Consultation",
    description: "Share your claim details and policy information with our advisors.",
    icon: Handshake,
  },
  {
    title: "Document Collection",
    description: "We help gather and verify the required claim documents.",
    icon: ClipboardList,
  },
  {
    title: "Claim Submission",
    description: "Guidance for accurate submission to the insurer.",
    icon: FileCheck2,
  },
  {
    title: "Settlement Support",
    description: "Follow-up support until settlement updates are received.",
    icon: CheckCircle2,
  },
];

export function ClaimsSection() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Claims Assistance
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-primary dark:text-white md:text-4xl">
            Simple 4-Step Claim Support
          </h2>
          <p className="mt-3 text-muted">
            Structured assistance designed to reduce stress and improve clarity during claims.
          </p>
        </FadeIn>

        <div className="relative mt-14 grid gap-6 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-primary via-secondary to-accent md:block" />
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.1}>
              <div className="relative rounded-2xl border border-border bg-background p-6 text-center shadow-[var(--shadow-soft)]">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
                  <step.icon className="h-6 w-6" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Step {i + 1}
                </p>
                <h3 className="font-display mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/claims" size="lg">
            Start Claim Assistance
          </Button>
        </div>
      </div>
    </section>
  );
}
