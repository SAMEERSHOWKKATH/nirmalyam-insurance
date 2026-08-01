import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SITE, STATS } from "@/lib/constants";
import { WhyChooseSection } from "@/components/home/why-choose";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE.name} — trusted insurance and financial advisory in Alathur, Palakkad.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={SITE.name}
        description={SITE.tagline}
      />
      <section className="section-pad bg-background">
        <div className="container-narrow grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary dark:text-white">
              Building Trust Across Kerala
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Based in Alathur, Palakkad, Nirmalyam Insurance helps individuals, families,
              students, professionals, and businesses navigate insurance and financial decisions
              with clarity. We combine personalised advisory with practical documentation support
              for insurance, passport, PAN, and loan-related needs.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Our approach is transparent, client-first, and focused on long-term protection —
              not just one-time transactions.
            </p>
            <Button href="/contact" className="mt-6">
              Meet Our Advisors
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-soft)]"
              >
                <p className="font-display text-3xl font-bold text-secondary">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhyChooseSection />
    </>
  );
}
