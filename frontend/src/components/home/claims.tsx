"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardList, FileCheck2, Handshake } from "lucide-react";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language";
import { ClaimAssistanceWizard } from "@/components/claims/claim-assistance-wizard";

const steps = [
  {
    title: "Consultation",
    description: "Share your claim details and policy information with our advisors.",
    icon: Handshake,
    color: "#1f3d7a",
  },
  {
    title: "Document Collection",
    description: "We help gather and verify the required claim documents.",
    icon: ClipboardList,
    color: "#00b4a6",
  },
  {
    title: "Claim Submission",
    description: "Guidance for accurate submission to the insurer.",
    icon: FileCheck2,
    color: "#f5a623",
  },
  {
    title: "Settlement Support",
    description: "Follow-up support until settlement updates are received.",
    icon: CheckCircle2,
    color: "#6b5b95",
  },
];

export function ClaimsSection() {
  const { t } = useLanguage();
  const [wizardOpen, setWizardOpen] = useState(false);

  return (
    <section className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">{t.claimsEyebrow}</p>
          <h2 className="section-title">{t.claimsTitle}</h2>
          <p className="mt-3 text-muted">{t.claimsSubtitle}</p>
        </FadeIn>

        <div className="relative mt-14 grid gap-6 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-primary via-secondary to-accent md:block" />
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.1}>
              <div className="relative rounded-2xl border border-border bg-background p-6 text-center shadow-[var(--shadow-soft)]">
                <div
                  className="portal-circle mx-auto mb-4 h-14 w-14"
                  style={{ backgroundColor: step.color }}
                >
                  <step.icon className="h-6 w-6" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {t.step} {i + 1}
                </p>
                <h3 className="font-display mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" onClick={() => setWizardOpen(true)}>
            {t.startClaim}
          </Button>
        </div>
      </div>

      <ClaimAssistanceWizard open={wizardOpen} onClose={() => setWizardOpen(false)} />
    </section>
  );
}
