"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { FadeIn } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const categories = ["All", "Insurance", "Claims", "Passport", "PAN", "Loans", "Documentation"] as const;

export function FaqSection({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filtered = FAQS.filter((f) => category === "All" || f.category === category);
  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">FAQ</p>
          <h2 className="font-display mt-2 text-3xl font-bold text-primary dark:text-white md:text-4xl">
            Frequently Asked Questions
          </h2>
        </FadeIn>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-sm font-medium transition",
                category === c
                  ? "bg-primary text-white"
                  : "bg-background text-muted hover:bg-primary/5"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {items.map((faq, i) => (
            <FadeIn key={faq.id} delay={i * 0.04}>
              <div className="overflow-hidden rounded-2xl border border-border bg-background">
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                >
                  <span className="font-medium">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-muted transition",
                      openId === faq.id && "rotate-180 text-secondary"
                    )}
                  />
                </button>
                {openId === faq.id && (
                  <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        {limit && (
          <div className="mt-8 text-center">
            <Button href="/faq" variant="primary">
              View All FAQs
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
