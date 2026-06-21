import {
  BrandClarificationSection,
  BrandSafeSection,
  ComparisonSection,
  FinalCTA,
  FitSection,
  Footer,
  HeroSection,
  IntakeFormSection,
  PartnershipSection,
  PartnershipProcessSection,
  RegainControlSection,
  RiskAvoidanceSection,
  SnapshotSection
} from "@/components/brand-sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";

export default function Home() {
  return (
    <>
      <SEOJsonLd />
      <main>
        <HeroSection />
        <BrandClarificationSection />
        <BrandSafeSection />
        <RegainControlSection />
        <PartnershipSection />
        <PartnershipProcessSection />
        <RiskAvoidanceSection />
        <SnapshotSection />
        <IntakeFormSection />
        <ComparisonSection />
        <FitSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
