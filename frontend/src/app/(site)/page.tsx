import { HeroSection } from "@/components/home/hero";
import { FriendlyHelpBar } from "@/components/home/friendly-help-bar";
import { WhyChooseSection } from "@/components/home/why-choose";
import { ServicesSection } from "@/components/home/services";
import { PartnersSection } from "@/components/home/partners";
import { CalculatorsPreview } from "@/components/home/calculators-preview";
import { ClaimsSection } from "@/components/home/claims";
import { TestimonialsSection } from "@/components/home/testimonials";
import { FaqSection } from "@/components/home/faq";
import { BlogSection } from "@/components/home/blog";
import { ContactSection } from "@/components/home/contact";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FriendlyHelpBar />
      <WhyChooseSection />
      <ServicesSection />
      <PartnersSection />
      <CalculatorsPreview />
      <ClaimsSection />
      <TestimonialsSection />
      <FaqSection limit={5} />
      <BlogSection />
      <ContactSection />
    </>
  );
}
