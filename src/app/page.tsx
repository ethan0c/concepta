import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import { HeroSection, CoreServicesSection, WhoWeServeSection, PartnerNetworkSection, WhyChooseUsSection } from "@/components/sections";

// Title and description come from the root layout; only the canonical is set here.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageShell>
      <HeroSection />
      <CoreServicesSection />
      <WhoWeServeSection />
      <PartnerNetworkSection />
      <WhyChooseUsSection />
    </PageShell>
  );
}
