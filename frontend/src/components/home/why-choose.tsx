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
import { useLanguage } from "@/components/language";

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

const circleColors = [
  "#1f3d7a",
  "#00b4a6",
  "#f5a623",
  "#6b5b95",
  "#e07070",
  "#2b7de9",
  "#0d9488",
  "#e07a3a",
];

export function WhyChooseSection() {
  const { t } = useLanguage();
  return (
    <section className="section-pad bg-background">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">{t.whyEyebrow}</p>
          <h2 className="section-title">{t.whyTitle}</h2>
          <p className="mt-4 text-muted">{t.whySubtitle}</p>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <FadeIn key={item.title} delay={i * 0.05}>
                <article className="group h-full rounded-2xl border border-border bg-surface/80 p-6 text-center shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg">
                  <div
                    className="portal-circle mx-auto mb-4 h-14 w-14 group-hover:scale-105"
                    style={{ backgroundColor: circleColors[i % circleColors.length] }}
                  >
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
