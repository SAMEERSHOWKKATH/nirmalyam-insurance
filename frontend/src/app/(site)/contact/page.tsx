import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ContactSection } from "@/components/home/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Nirmalyam Insurance in Alathur, Palakkad. Call +91 62381 55582.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s Plan Your Protection"
        description="Visit our Alathur office or reach us by phone, WhatsApp, or the enquiry form."
      />
      <ContactSection />
    </>
  );
}
