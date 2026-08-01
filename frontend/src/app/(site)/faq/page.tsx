import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { FaqSection } from "@/components/home/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about insurance, claims, passport, PAN, loans, and documentation.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Find quick answers across insurance, claims, passport, PAN, loans, and documentation."
      />
      <FaqSection />
    </>
  );
}
