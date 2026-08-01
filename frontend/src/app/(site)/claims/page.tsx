import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ClaimsSection } from "@/components/home/claims";
import { ContactSection } from "@/components/home/contact";

export const metadata: Metadata = {
  title: "Claims Assistance",
  description:
    "Get structured claim support from consultation to settlement with Nirmalyam Insurance.",
};

export default function ClaimsPage() {
  return (
    <>
      <PageHero
        eyebrow="Claims"
        title="Claims Assistance You Can Rely On"
        description="We guide you through documentation, submission, and settlement follow-up with clear communication."
      />
      <ClaimsSection />
      <ContactSection />
    </>
  );
}
