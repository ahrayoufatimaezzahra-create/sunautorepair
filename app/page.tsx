import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { ServicesOverview } from "@/components/sections/services-overview";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { TrustBadges } from "@/components/sections/trust-badges";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactMapSection } from "@/components/sections/contact-map-section";
import { CtaSection } from "@/components/sections/cta-section";
import { generalFaqs } from "@/lib/data/faq";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.tagline} | Phoenix, AZ`,
  description:
    "Sun Auto Repair is Phoenix's trusted, family-owned auto repair shop. ASE-certified technicians for engine repair, brakes, oil changes, tires, and more. Schedule service or call now.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <TrustBadges />
      <TestimonialsSection />
      <ContactMapSection />
      <FaqSection faqs={generalFaqs} />
      <CtaSection />
    </>
  );
}
